# Third-party notices

SharpTrail's original source, course material and documentation use the [Apache License 2.0](LICENSE). See [NOTICE](NOTICE) and [Branding](BRANDING.md). Dependencies retain their own licenses.

| Distributed component | Source of notice | Production path |
| --- | --- | --- |
| React, React DOM, Scheduler, CodeMirror, Lezer, editor helpers and fflate | MIT licenses in the npm packages | `/licenses/browser.txt` |
| Lucide icons | ISC and accompanying notices | `/licenses/browser.txt` |
| DM Sans and JetBrains Mono | SIL Open Font License 1.1 | `/licenses/browser.txt` |
| .NET browser runtime, ASP.NET Core components and Microsoft.Extensions | .NET Foundation and contributors, MIT and packaged third-party notices | `/runtime/notices.txt` |
| Roslyn | Microsoft.CodeAnalysis.Common and Microsoft.CodeAnalysis.CSharp, MIT | `/runtime/microsoft.codeanalysis.common.rtf` and `/runtime/microsoft.codeanalysis.csharp.rtf` |
| Support buttons | [RustTrail by Amvelt](https://github.com/anubhav-n-mishra/rusttrail), including Buy Me a Coffee artwork | `/github-sponsors.svg`, `/bmc-button.svg` and `/bmc-logo.svg` |

The npm lockfile records the web dependencies. The compiler project specifies the NuGet packages. The build collects upstream license texts from the installed packages. Keep these notices with the app when distributing a build.
