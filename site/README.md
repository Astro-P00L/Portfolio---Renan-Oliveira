# Portfolio website

The static site is generated from the English and Portuguese Markdown files on `main`. Each project needs an entry in both homepage tables and a matching pair of project files. Use the existing paths and headings. Photo captions belong on their own line below each image. The About page lives in `about/README.md` and `about/README.pt-BR.md`.

Run these commands from the repository root with Node.js 22 or newer:

```sh
npm run build
npm run check
```

The generator writes a static website to `dist`; no package installation is required. `npm run check` validates the generated pages, local links, assets and sitemap. Open `dist/index.html` to preview the English homepage or `dist/index-pt.html` for Portuguese.

Pushing to `main` runs the workflow in `.github/workflows/publish.yml`, which builds the site, runs the checks and publishes `dist` to the root of the `gh-pages` branch. GitHub Pages must use `gh-pages` as its source branch. As a manual fallback, check out `gh-pages` in a separate worktree, run `node site/build.mjs ../published`, inspect the diff, and commit and push the generated files there.

The generator contains the short homepage introductions, selected English copy edits, navigation labels, project covers and gallery. Each language has its own HTML files. Photos are shared between the languages.

Keep photographs web-sized before adding them: the current set is resized to at most 1600 px on the longest side, recompressed as progressive JPEGs, and stripped of camera metadata. The build reads each image's dimensions and emits width and height attributes for the browser.
