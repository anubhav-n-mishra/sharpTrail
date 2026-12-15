<p align="center"><img src="public/mark.svg" alt="" width="88"></p>
<h1 align="center">SharpTrail by Amvelt</h1>
<p align="center">Learn C# and .NET with a real compiler in your browser.</p>
<p align="center">
  <a href="https://github.com/sponsors/anubhav-n-mishra"><img src="public/github-sponsors.svg" alt="GitHub Sponsors" height="42"></a>
  <a href="https://buymeacoffee.com/anubhav_mishra"><img src="public/bmc-button.svg" alt="Buy Me a Coffee" height="42"></a>
</p>

SharpTrail is a free, open-source C# course created by [Anubhav Mishra](https://github.com/anubhav-n-mishra). Start with a single line of C#, practice with a local judge and build a portfolio of .NET projects. The browser runs console programs with Roslyn and .NET 10. You can keep studying offline once you save the compiler.

[Read the learner guide](docs/using-sharptrail.md) · [Explore the syllabus](CSharp-DotNet-Syllabus.md) · [Download the PDF](output/pdf/CSharp-DotNet-Syllabus.pdf)

![SharpTrail learning path, progress and playground shortcuts](docs/sharptrail.png)

## C# fundamentals

Open **Learn → C# fundamentals** to search 42 topics, follow the checklist or review the revision sheet. Start with [the roadmap](https://sharp.kuroex.in/#fundamentals), try the [dispatch simulator](https://sharp.kuroex.in/#fundamentals/dispatch), then use the [bank account project](https://sharp.kuroex.in/#fundamentals/bank-accounts) to test your design.

The 90 original lessons have a second runnable example, an output walkthrough, four-choice predictions and a worked exercise. The original and variation keep independent editor state. The fundamentals track uses stable topic slugs and stores its checklist and quiz scores alongside your existing progress.

## What you can do

- Follow 90 lessons across 18 stages. Predict output, edit working examples and keep notes.
- Solve 18 practice problems with immediate feedback on individual test cases.
- Explore multi-file C# projects with completion, diagnostics, definition lookup and reference search.
- Build six projects and a room booking capstone. Export a .NET project to work with external packages, ASP.NET Core or SQL Server locally.

## Run locally

Install Node.js 24, npm and the .NET 10 SDK. The compiler build restores its NuGet dependencies and generates the browser runtime. The Windows build also recognizes an SDK at `tmp/sdk/dotnet.exe`.

```sh
git clone https://github.com/anubhav-n-mishra/sharpTrail.git
cd sharpTrail
npm ci
npm run compiler
npm run dev
```

Open [the development server](http://127.0.0.1:5173). Run `npm run compiler` again after editing the C# compiler. Restart the dev server after changing the runtime or files in `public/`.

For an installable build, run `npm run build` and `npm run preview`. Open the printed URL and choose **Progress → Save compiler**. Wait for **Ready offline** before disconnecting. Use **Progress → Back up** to move your work between browsers or ports.

## Open a local C# solution

In **Playground**, click the **Open solution folder** icon in the editor toolbar and select the folder containing one `.slnx` and its project directories. A solution file contains project paths, so SharpTrail needs the folder to read the source files. Choose a C# project in the toolbar to edit its files. In Solution Explorer, use **New folder** to organize code and choose a location when creating a file. SharpTrail suggests a namespace from the project’s root namespace and folder path. You can edit the suggestion or leave it blank. **Export solution ZIP** keeps the solution structure, project files, assets and your updated C# files. Importing leaves your regular playground code available, and exporting leaves the original files on disk intact.

The browser can build and run simple SDK-style C# console projects using SharpTrail's .NET 10 runtime. Projects that require NuGet packages, project references, or unsupported MSBuild settings are available for editing. Export them and build with the .NET SDK on your device. The browser uses its own runtime and does not evaluate MSBuild. Imports stay in browser storage. The folder limit is 1 MB and 1,000 files, excluding build output and version-control folders.

## Deploy on Vercel

Import the repository with the project root set to its top-level directory. The checked-in `vercel.json` runs `npm ci` and `bash tools/vercel-build.sh`, then serves `dist/`. The build downloads a pinned .NET 10 SDK, verifies its SHA-512 checksum and compiles the browser runtime before bundling the site. GitHub Actions tests the same build.

## Contribute

Run `npm test` with Chrome installed after building the compiler. The suite checks course navigation, simulators, backups, offline behavior, mobile layouts and compiler results. Roslyn runs the original lessons, variations, fundamental examples, account tests and practice solutions. The harness checks intentional failures separately by diagnostic or exception. With the .NET 10 SDK on PATH, run `node tools/test-projects.mjs` to restore the MSTest and xUnit examples and execute the lesson cases in temporary projects. See [Contributing](CONTRIBUTING.md) for other browser options.

| Goal | Guide |
| --- | --- |
| Improve a lesson, add a case or fix the app | [Contribution guide](CONTRIBUTING.md) |
| Understand the compiler, storage or deployment | [Architecture](docs/architecture.md) |
| Get help or report a bug | [Support](SUPPORT.md) |
| Report a sensitive issue privately | [Security policy](SECURITY.md) |
| Review community expectations | [Code of conduct](CODE_OF_CONDUCT.md) |
| See changes by version | [Changelog](CHANGELOG.md) |

## License

Original code, lessons, examples and documentation are available under the [Apache License 2.0](LICENSE). See [NOTICE](NOTICE) for attribution, the [branding policy](BRANDING.md) for the reserved logo and app icons, and [third-party notices](THIRD_PARTY_NOTICES.md) for dependencies and support artwork.
