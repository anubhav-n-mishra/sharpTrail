# Learning with SharpTrail

Choose **Learn** to start the course. Predict the output of the original example, press **Run** and compare the result with your prediction. Edit the program to try the exercise. Use the **Input** tab for one line of input per call to `Console.ReadLine()`. **Problems** shows compiler diagnostics. Select a diagnostic to jump to its source.

Select **Complete & continue** to record a lesson. Your last lesson, bookmarks, notes and edits are stored in the current browser. **Practice** checks your program against multiple inputs. **Projects** provides briefs, checklists and downloadable starters.

## On a phone

The bottom bar keeps **Learn**, **Playground**, **Practice** and **Progress** in reach while you scroll. **Sponsor** and **Coffee** open GitHub Sponsors and Buy Me a Coffee in a new tab. Use the folder icon in the header to open **Projects**.

The playground starts with the file list collapsed on phones. Use the folder icon inside the editor to open the file list, or choose **Full screen** to hide the navigation while coding.

## Work offline

For offline use, run `npm run build` and then `npm run preview`. Open the printed URL and choose **Progress → Save compiler**. Wait for **Ready offline** before disconnecting. Progress and code live in browser storage for that address. Use **Progress → Back up** to transfer them between browsers or ports.

## Explore a program

| Action | Shortcut |
| --- | --- |
| Find in the open file | Ctrl+F |
| Search every C# file in this workspace | Ctrl+Shift+F |
| Go to a definition in this workspace | F12 |
| Inspect a name and list references | Shift+F12 |
| Run the program | Ctrl+Enter |

The **Find** panel searches literal text, including comments. Select a result to open its file, or press Enter in the search box for the first result. Each file keeps its undo history while the workspace stays open.

Place the caret on a C# identifier and choose **Symbol** to see its signature and locations. After the compiler loads, hovering over a name also shows the signature. References include explicit names that Roslyn resolves to the same declaration. Implicit calls and unresolved code may be absent. Framework sources are outside the workspace.

Use **Export .NET project** for local development. The browser supports console examples with a fixed set of assembly references. Use a local SDK for external packages, ASP.NET Core hosting and database projects.
