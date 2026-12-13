using System.Runtime.InteropServices.JavaScript;
using System.Text.Json;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
using Microsoft.CodeAnalysis.CSharp.Syntax;

public partial class Trail
{
    // Compare the original declarations so constructed generics and reduced
    // extension method calls resolve to the same symbol as their definitions.
    static ISymbol? ResolveIdentifier(SemanticModel model, SyntaxToken token)
    {
        if (!token.IsKind(SyntaxKind.IdentifierToken) || token.Parent is not { } node)
            return null;

        ISymbol? symbol;
        if (node is SimpleNameSyntax name)
            symbol = model.GetSymbolInfo(name).Symbol;
        else
        {
            symbol = model.GetDeclaredSymbol(node);
            if (symbol is null || !symbol.Locations.Any(loc =>
                loc.SourceTree == token.SyntaxTree && loc.SourceSpan == token.Span))
                return null;
        }
        return symbol is IMethodSymbol { ReducedFrom: { } method }
            ? method.OriginalDefinition : symbol?.OriginalDefinition;
    }

    static object SourcePosition(SyntaxTree tree, Microsoft.CodeAnalysis.Text.TextSpan span)
    {
        var start = tree.GetLineSpan(span).StartLinePosition;
        return new { file = tree.FilePath, line = start.Line + 1, column = start.Character + 1, length = span.Length };
    }

    [JSExport]
    public static string Inspect(string files, string file, int pos, bool references)
    {
        var compilation = Compile(files);
        var tree = compilation.SyntaxTrees.First(t => t.FilePath == file);
        var root = tree.GetRoot();
        var token = root.FindToken(pos);
        // A caret immediately after a name often falls on the opening parenthesis.
        if (!token.Span.Contains(pos) || !token.IsKind(SyntaxKind.IdentifierToken))
        {
            if (pos == 0) return "null";
            token = root.FindToken(pos - 1);
            if (token.Span.End != pos) return "null";
        }

        var symbol = ResolveIdentifier(compilation.GetSemanticModel(tree), token);
        if (symbol == null) return "null";
        var definitions = symbol.Locations
            .Where(loc => loc.IsInSource && loc.SourceTree != Imports)
            .Select(loc => SourcePosition(loc.SourceTree!, loc.SourceSpan)).ToArray();
        var uses = new List<object>();
        if (references)
        {
            foreach (var source in compilation.SyntaxTrees.Where(t => t != Imports))
            {
                var model = compilation.GetSemanticModel(source);
                foreach (var name in source.GetRoot().DescendantNodes().OfType<SimpleNameSyntax>())
                {
                    if (name.Identifier.ValueText != symbol.Name) continue;
                    var target = ResolveIdentifier(model, name.Identifier);
                    if (SymbolEqualityComparer.Default.Equals(symbol, target))
                        uses.Add(SourcePosition(source, name.Identifier.Span));
                }
            }
        }
        return JsonSerializer.Serialize(new {
            kind = symbol.Kind.ToString(),
            signature = symbol.ToDisplayString(SymbolDisplayFormat.MinimallyQualifiedFormat),
            definitions, uses
        });
    }
}
