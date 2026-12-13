using System.Reflection;
using System.Reflection.Metadata;
using System.Runtime.InteropServices.JavaScript;
using System.Text;
using System.Text.Json;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
using Microsoft.CodeAnalysis.CSharp.Syntax;
[assembly: System.Runtime.Versioning.SupportedOSPlatform("browser")]

public partial class Trail
{
    public static void Main() { }
    static readonly string[] Assemblies = """
        System.Private.CoreLib System.Private.Uri System.Runtime System.Console System.Linq System.Linq.Expressions
        System.Collections System.Collections.Immutable System.Collections.Concurrent System.ObjectModel
        System.Threading System.Threading.Tasks System.Threading.Channels System.Threading.Tasks.Parallel
        System.Text.Json System.Text.RegularExpressions System.Text.Encoding.Extensions System.Memory
        System.Runtime.Extensions System.Net.Http System.Net.Primitives System.IO.FileSystem System.IO
        System.ComponentModel.Primitives System.ComponentModel.TypeConverter System.Runtime.InteropServices
        System.Diagnostics.TraceSource System.Diagnostics.Process System.ComponentModel System.Numerics.Vectors
        System.Runtime.Numerics System.ValueTuple System.Xml.ReaderWriter System.Xml.XDocument netstandard
        """.Split((char[]?)null,StringSplitOptions.RemoveEmptyEntries);

    static unsafe MetadataReference Reference(string name)
    {
        var assembly = Assembly.Load(name);
        if (!assembly.TryGetRawMetadata(out byte* data,out int length)) throw new Exception("Missing metadata for " + name);
        return AssemblyMetadata.Create(ModuleMetadata.CreateFromMetadata((IntPtr)data,length)).GetReference();
    }
    static readonly MetadataReference[] References = Assemblies.Select(Reference).ToArray();
    static readonly CSharpParseOptions Options = new(LanguageVersion.CSharp14);
    static readonly SyntaxTree Imports = CSharpSyntaxTree.ParseText(
        "global using System; global using System.IO; global using System.Linq; global using System.Collections.Generic; global using System.Net.Http; global using System.Threading; global using System.Threading.Tasks;", Options, "ImplicitUsings.g.cs");

    static CSharpCompilation Compile(string files)
    {
        var trees = JsonSerializer.Deserialize<Dictionary<string,string>>(files)!
            .Select(pair => CSharpSyntaxTree.ParseText(pair.Value,Options,pair.Key)).Append(Imports);
        return CSharpCompilation.Create("Study"+Guid.NewGuid().ToString("N"),trees,References,
            new CSharpCompilationOptions(OutputKind.ConsoleApplication,nullableContextOptions:NullableContextOptions.Enable,concurrentBuild:false));
    }

    [JSExport]
    public static string Members(string files,string file,int pos)
    {
        var compilation = Compile(files);
        var tree = compilation.SyntaxTrees.First(t => t.FilePath == file);
        var model = compilation.GetSemanticModel(tree);
        var access = tree.GetRoot().FindToken(pos-1).Parent?.FirstAncestorOrSelf<MemberAccessExpressionSyntax>();
        if(access == null) return "[]";
        var symbol = model.GetSymbolInfo(access.Expression).Symbol;
        var type = symbol as INamespaceOrTypeSymbol ?? model.GetTypeInfo(access.Expression).Type;
        if(type == null) return "[]";
        return JsonSerializer.Serialize(model.LookupSymbols(pos,type,includeReducedExtensionMethods:true)
            .Where(s=>s.CanBeReferencedByName && (type is INamespaceSymbol || s.IsStatic == (symbol is ITypeSymbol)))
            .DistinctBy(s=>s.Name).Take(250).Select(s=> new {label=s.Name, detail=s.ToDisplayString(SymbolDisplayFormat.MinimallyQualifiedFormat)}));
    }

    sealed class LimitedWriter: StringWriter
    {
        public override void Write(char c){ Limit(1);base.Write(c); }
        public override void Write(string? s){ Limit(s?.Length??0);base.Write(s); }
        public override void Write(char[] buffer,int i,int count){ Limit(count);base.Write(buffer,i,count); }
        public override void WriteLine(string? s){ Limit((s?.Length??0)+2);base.WriteLine(s); }
        void Limit(int n){if(GetStringBuilder().Length+n>65536)throw new InvalidOperationException("Output limit reached (64 KB).");}
    }

    // WebAssembly has no native stdin. Redirect only calls bound to System.Console.
    sealed class InputRewriter(SemanticModel model): CSharpSyntaxRewriter
    {
        public override SyntaxNode? VisitMemberAccessExpression(MemberAccessExpressionSyntax node)
        {
            if (node.Name.Identifier.Text is "ReadLine" or "Read" or "In" &&
                model.GetSymbolInfo(node).Symbol?.ContainingType?.ToDisplayString()=="System.Console")
                return SyntaxFactory.ParseExpression("global::TrailInput.Reader"+(node.Name.Identifier.Text=="In"?"":"."+node.Name)).WithTriviaFrom(node);
            return base.VisitMemberAccessExpression(node);
        }
    }
    [JSExport]
    public static async Task<string> Execute(string files,string input,bool build)
    {
        var compilation = Compile(files);
        using var stream = new MemoryStream();
        var original=compilation;
        foreach(var tree in original.SyntaxTrees.Where(t=>t.ToString().Contains("Read")||t.ToString().Contains(".In")))
        {
            var root=new InputRewriter(original.GetSemanticModel(tree)).Visit(tree.GetRoot())!;
            compilation=compilation.ReplaceSyntaxTree(tree,tree.WithRootAndOptions(root,Options));
        }
        compilation=compilation.AddSyntaxTrees(CSharpSyntaxTree.ParseText(
            "internal static class TrailInput { internal static System.IO.StringReader Reader = new("+SymbolDisplay.FormatLiteral(input,true)+"); }",Options,"TrailInput.g.cs"));
        var result = compilation.Emit(stream);
        var diagnostics = result.Diagnostics.Where(d=>d.Severity>=DiagnosticSeverity.Warning).Take(40).Select(d=>d.ToString()).ToArray();
        if(!result.Success || build) return JsonSerializer.Serialize(new {ok=result.Success,diagnostics,output=""});
        var priorOut=Console.Out;
        var priorErr=Console.Error;
        using var output=new LimitedWriter();
        using var errors=new LimitedWriter();
        string? error=null;
        int exitCode=0;
        try
        {
            Console.SetOut(output);
            Console.SetError(errors);
            var program = Assembly.Load(stream.ToArray());
            var entry=program.EntryPoint!;
            // Invoke the original async entry point instead of blocking the browser on its sync wrapper.
            var method=compilation.GetEntryPoint(default)!;
            if(method.IsAsync || method.ReturnType.Name=="Task")
                entry=entry.DeclaringType!.GetMethods(BindingFlags.Static|BindingFlags.NonPublic|BindingFlags.Public)
                    .First(m=>m.Name==method.MetadataName && typeof(Task).IsAssignableFrom(m.ReturnType));
            var value=entry.Invoke(null,entry.GetParameters().Length==0?null:new object[]{Array.Empty<string>()});
            if(value is Task pending) { await pending; if(pending is Task<int> t) exitCode=t.Result; }
            if(value is int code) exitCode=code;
        }
        catch(Exception ex) { var cause=ex.GetBaseException();error=cause.GetType().Name+": "+cause.Message; }
        finally { Console.SetOut(priorOut);Console.SetError(priorErr); }
        return JsonSerializer.Serialize(new {ok=error==null && exitCode==0,output=output.ToString(),stderr=errors.ToString(),error,exitCode,diagnostics});
    }
}
