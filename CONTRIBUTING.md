# Contributing to SharpTrail

A useful first contribution is a clearer lesson explanation, a missing boundary case or a fix for keyboard navigation. For a major curriculum change, describe the learning goal in an issue so others can help shape it.

## Start a change

Fork the repository, clone your fork and create a branch. Follow [the setup steps](README.md#run-locally) with Node.js 24 and the .NET 10 SDK. The first compiler build restores NuGet packages. Run it again after changing C# compiler code.

| Change | Files to start with |
| --- | --- |
| Lesson example, prediction, input or exercise | `src/labs.json` |
| Lesson structure, stage checks and project briefs | `CSharp-DotNet-Syllabus.md`, `src/course.js` |
| Practice task, solution and cases | `src/course.js` |
| Editor, navigation and compiler | `src/Studio.jsx`, `src/Navigation.jsx`, `compiler/` |
| Progress, backups and project export | `src/state.jsx`, `src/main.jsx` |
| Builds and offline access | `tools/build.mjs`, `tools/offline.mjs`, `tools/notices.mjs` |

## Change a lesson

Preserve existing IDs because saved work and completion records use them. The order of the syllabus sections and labs determines their mapping. Run the original example with its stated input, check the explanation and confirm the incorrect prediction is distinct. For a practice problem, include a normal case and a boundary case. Verify that the starter fails and the supplied solution passes.

## Test your change

Run `npm test` after `npm run compiler`. Chrome is the default. To use the managed Chromium build on Linux, run the following commands.

```sh
npx --no-install playwright-core install --with-deps --no-shell chromium
TRAIL_BROWSER=chromium npm test
```

For a focused check, run `node tools/labs.mjs` for curriculum examples or `npm run build` followed by `node tools/verify.mjs` for browser behavior. For layout changes, check a wide and a narrow viewport and both color themes.

## Submit a pull request

Describe the learner impact and the checks you ran. Include screenshots for visible changes and cite sources for new course material. Leave generated runtime files, build output, private backups and temporary SDK files out of the commit. Contributions follow the [project license](LICENSE) and [code of conduct](CODE_OF_CONDUCT.md).
