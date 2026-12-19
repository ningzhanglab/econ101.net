# Econ101

Static textbook for social scientists. The main site owns the example, guided path, search and navigation. Edit full lessons in the course repositories. Only the five public commits in courses.json are fetched. The full AI guide lives at /ai/ and the interactive project primer at /conversation/. Do not import private course materials or secrets.

## Build from a clean checkout

On Linux use Node 22, Python 3.12 with venv, git, Quarto 1.11.9 and poppler-utils. Run:

```sh
npm ci
python3 prepare.py
npm run build
npm run preview
```

Preparation stages a fresh .courses directory. It executes the pinned public Python notebooks, builds each MkDocs textbook in its own environment, and stages the AI site and GitHub simulator. Reuse the staging directory for layout edits. Start from a clean checkout after changing pins.

## Update a course

Review upstream changes, including executable lessons and licensing, then update the corresponding full main commit in courses.json by pull request. Run the integrated build. For new routes, edit src/data.js and test the guided path. No live fetch happens on a student visit. Search is generated after all adapters run. Local file targets and project anchors are checked before packaging.

## Editorial conventions

Use English and introduce the research task before introducing syntax. Keep the first example accessible without a login. Preserve optional advanced material. Show a small change and a way to independently check it. Label prewritten AI replies. Keep data sources and original course terms attached. The chart uses the CC0 Gapminder teaching extract via Jennifer Bryan. Source details are in the Python data README.

Use src/style.css for colors, type, spacing, cards and breakpoints. Use src/Figure.astro for the shared scatterplot. Site-wide reading history stores one path and title locally. Tools inside individual courses retain their own behavior. Check 320, 390 and 1440 px, the year selector, all five file tabs, keyboard navigation, search, download links, and the GitHub simulator.

## Cloudflare Pages

A push to main or a manual main build runs all checks. Only after success, a separate job pushes the contents of the tested econ101 artifact to deploy. Pull requests build a preview only. Generated files have independent history. Edit main through pull requests and never edit deploy by hand.

In Pages select deploy as the production branch, enable automatic production deployments, leave the root directory and build command blank and serve the repository root (/). The legacy main homepage remains a fallback. Check /start/, /ai/ and /search/ after switching. To refresh the deployment, run Integrated textbook on main. To roll back, restore the previous working deployment in Pages, then revert the source change on main.
