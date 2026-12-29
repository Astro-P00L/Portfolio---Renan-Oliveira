# Portfolio website

The site uses the English and Portuguese Markdown files on main. Each project needs an entry in both homepage tables and a matching pair of project files. Use the existing paths and headings. Photo captions belong on their own line below each image.

Run `node site/build.mjs` from the repository root with Node.js 22 or newer. The generator writes a static website to `dist`. No package installation is required. Open `dist/index.html` to preview the English homepage or `dist/index-pt.html` for Portuguese.

To update the published version, check out the gh-pages branch in a separate worktree, run `node site/build.mjs ../published` with the output directory set to that worktree, inspect the diff, and commit and push the generated files there. The intended GitHub Pages source is the root of gh-pages.

The generator contains the short homepage introductions, selected English copy edits, navigation labels, project covers and gallery. Each language has its own HTML files. Photos are shared between the languages.
