# Econ101

Static textbook for social scientists. The main site owns the story, the course, reference pages, search and navigation. Edit full lessons in the course repositories. Only the five public commits in courses.json are fetched. The full AI guide lives at /ai/ and the interactive project primer at /conversation/. Do not import private course materials or secrets.

## Build from a clean checkout

Use Node 22, Python 3.12 with venv (3.10 or newer is required), git, Quarto 1.11.9 and poppler-utils. Run:

```sh
npm ci
python3 -m unittest discover -s tests
python3 prepare.py
npm run build
npm run preview
python3 -m pip install playwright && python3 -m playwright install chromium
python3 smoke.py
```

Preparation stages a fresh .courses directory. It executes the pinned public Python notebooks, builds each MkDocs textbook in its own environment, and stages the AI site and GitHub simulator. Reuse the staging directory for layout edits. Start from a clean checkout after changing pins.

## Update a course

Review upstream changes, including executable lessons and licensing, then update the corresponding full main commit in courses.json by pull request. Run the integrated build. No live fetch happens on a student visit. Local file targets, hub anchors and every hand-written course link are checked before packaging.

## Where content lives

| Content | File |
| --- | --- |
| Story | src/pages/start.astro |
| Course units | src/content/units.js |
| Tool order and landing links | src/content/tools.js |
| Cross-tool tasks, glossary | src/content/tasks.js, src/content/terms.js |
| Deep links by ID and curated search answers | course-map.json |
| Simulated survey and its numbers | case/generate.py, case/expected.json |
| Downloadable starter files | public/course-files/ |

## Course catalogs and search

A course may ship `econ101.catalog.json` (schema 1) at its repository root. Without one the course keeps its earlier behaviour. A catalog with a bad ID, route, anchor or prerequisite stops the build (lesson/catalog.py). Catalog entries override the fallback links in course-map.json and add aliases and literals to search.

The build writes search-index.json with one record per page section. Ranking lives in lesson/search-engine.js and is shared by the top bar and /search/. Symbols such as `#`, `.loc` and `\begin` are matched as typed. Queries never leave the browser. Add `data-noindex` to keep a block, such as teacher notes, out of the index.

## Editorial conventions

Use English and introduce the research task before introducing syntax. Keep the first example accessible without a login. Preserve optional advanced material. Show a small change and a way to independently check it. Label prewritten AI replies and simulated data. Keep data sources and original course terms attached. Do not add reading times, invented objectives or generic margin cards.

Hand-written margin notes use `<aside class="x-side">` before the paragraph they sit beside. Interactive pieces are in src/components (Switch, People, Flow, Quiz); their numbers come from case/expected.json.

Keep old routes and anchors. The income and life expectancy walkthrough lives at /examples/income-life/. Check `case/generate.py --check` after touching any number.

## Cloudflare Pages

A push to main or a manual main build runs all checks. Only after success, a separate job pushes the contents of the tested econ101 artifact to deploy. Pull requests build a preview only. Generated files have independent history. Edit main through pull requests and never edit deploy by hand.

In Pages select deploy as the production branch, enable automatic production deployments, leave the root directory and build command blank and serve the repository root (/). The legacy main homepage remains a fallback. Check /start/, /course/, /reference/, /ai/ and /search/ after switching. To refresh the deployment, run Integrated textbook on main. To roll back, restore the previous working deployment in Pages, then revert the source change on main.

## Approved reading design (2.4)

The canonical kit lives in [design-system](design-system/). The five standalone examples are generated locally. Run `python3 design-system/build.py`, then open `design-system/Econ101-Library.html` for all 40 components. With Playwright and Chromium installed, run `python3 design-system/tests/check.py`. Keep the original specification as a record of the supplied kit. Its pre-integration audit describes the previous site.

The homepage at / retains its existing layout. The other reading pages use the kit through lesson/kit.py and the existing course importer. The kit Home example, authoring templates and component gallery are not published as student pages. The hub publishes the font files and licenses, and keeps cross-site search and existing Markdown and LaTeX theme controls. Course pins have not changed.

For an embedded component, wrap its library markup in a div with the data-econ-kit attribute. See the two linked definitions in src/pages/start.astro. Keep the markup inside the wrapper and follow the library's ID and per-page limits. The reader scopes component styles and behavior to marked fragments to protect old course widgets. Use stable IDs. Reserve the right margin for optional material. Check the rendered result inside the host course as well as in the kit.

The five standalone course repositories continue to use their own pinned reader snapshots until separately updated. Generate an updated snapshot with the commands in [lesson/README.md](lesson/README.md) and include font licenses when distributing it. Course authors may choose approved components but must not override the shared design.

Keep one-off corrections in the affected article. Reproduce an issue across multiple pages before considering any shared template change.
