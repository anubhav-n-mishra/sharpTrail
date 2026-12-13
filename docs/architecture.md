# How SharpTrail works

## Course and storage

The build imports the Markdown syllabus as text. `src/course.js` maps its sections to stages, labs and project briefs. The React application routes by URL hash. Lesson IDs also identify saved answers, bookmarks, notes and code in the `sharp-trail-v1` browser storage record. A change to the course order can affect existing learners.

## Execution

CodeMirror holds an editor state for each open file. `src/engine.js` sends snapshots of the current C# files to `public/worker.js`. The worker loads the published .NET WebAssembly runtime and calls the Roslyn entry points in `compiler/`. The compiler returns actual output, diagnostics or symbol information. Stopping execution terminates the worker. Practice checks compare the captured output against each case in the browser.

## Production build

`npm run compiler` publishes the .NET project and prepares the browser runtime under `public/runtime/`. The web build bundles React and the editor with esbuild, generates PNG icons from the SVG mark, and collects license notices. Vite serves the production preview. The service worker precaches the shell. Learners request the compiler cache separately, so an editor-only update can reuse an unchanged runtime.

Deploy the contents of `dist/` at the root of an HTTPS origin. Serve WebAssembly as `application/wasm`. Allow browsers to revalidate the service worker and entry files. Check a first run, an offline reload and a backup restore on a test profile before releasing.
