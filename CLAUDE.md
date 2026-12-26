@AGENTS.md

# Code stylwes
- Split big components to subcomponents
- Logic in big components should be moved in custom hook and placed in separate file

# Important
 - IMPORTANT: Never commit or push unless I directly ask for it in that message. Leave changes uncommitted for my review; earlier permission doesn't carry over. This includes reports, docs and memory-driven habits.
 - At the end show total tokens spend
 - Avoid useless comments
 - Imports: use relative paths (`./`) for files in the same folder or its subfolders; use absolute aliases (`@/...` for `src/`, `@assets/...` for `assets/`, `@engine/...` for the engine package) for everything else — never `../`
 - ALWAYS work only within the project, unless I explicitly ask otherwise
 - Test only when asked
 - Ask instead of guessing
 - Make big changes only when asked
 - Build only the features I ask for