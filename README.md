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

## Deploy on Vercel

Import the repository with the project root set to its top-level directory. The checked-in `vercel.json` runs `npm ci` and `bash tools/vercel-build.sh`, then serves `dist/`. The build downloads a pinned .NET 10 SDK, verifies its SHA-512 checksum and compiles the browser runtime before bundling the site. GitHub Actions tests the same build.

## Contribute

Run `npm test` with Chrome installed after building the compiler. The suite checks the application, offline behavior, lesson examples and practice solutions. See [Contributing](CONTRIBUTING.md) for other browser options.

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
