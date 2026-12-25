# Econ101

Static textbook for social scientists. The main site owns the story, the course, reference pages, search and navigation. Edit full lessons in the course repositories. Only the five public repositories in courses.json are fetched. The full AI guide lives at /ai/ and the interactive project primer at /conversation/. Do not import private course materials or secrets.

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

A course may ship `econ101.catalog.json` (schema 1) at its repository root. Its `paths` alone decide the contents list: every page belongs in one chapter, in reading order. A page left out goes to the end of Reference. A catalog with a bad ID, route, anchor or prerequisite stops the build (lesson/catalog.py). Overview, Quick Start, Beginner, Intermediate and Advanced open every course. If a course has a cheat sheet as a PDF, its page is called "Cheat sheet (PDF)", comes first in Reference and starts with the download. A course without a PDF does not mention printing. Pages of an older version go under `archive`: they stay online and in search, but appear in the contents list only while they are read. Any other name in `paths`, such as `work-with-ai` or `templates`, adds an optional chapter after them. Catalog entries override the fallback links in course-map.json and add aliases and literals to search.

The build writes search-index.json with one record per page section. Ranking lives in lesson/search-engine.js and is shared by the homepage and /search/. Reading pages use the template’s local section search. Symbols such as `#`, `.loc` and `\begin` are matched as typed. Queries never leave the browser. For search engines, every page has one address (canonical) and a description, and the build writes sitemap.xml. The importer takes the line under a title from the page, or from the catalog summary. Add `data-noindex` to keep a block, such as teacher notes, out of the index.

## Editorial conventions

Use English and introduce the research task before introducing syntax. Keep the first example accessible without a login. Preserve optional advanced material. Show a small change and a way to independently check it. Label prewritten AI replies and simulated data. Keep data sources and original course terms attached. Do not add reading times, invented objectives or generic margin cards.

Hand-written margin notes use `<aside class="x-side">` before the paragraph they sit beside. Interactive pieces are in src/components (Switch, People, Flow, Quiz); their numbers come from case/expected.json.

Keep old routes and anchors. The income and life expectancy walkthrough lives at /examples/income-life/. Check `case/generate.py --check` after touching any number.

## Cloudflare Pages

A push to main or a manual main build runs all checks. Only after success, a separate job pushes the contents of the tested econ101 artifact to deploy. Pull requests build a preview only. Generated files have independent history. Edit main through pull requests and never edit deploy by hand.

In Pages select deploy as the production branch, enable automatic production deployments, leave the root directory and build command blank and serve the repository root (/). The legacy main homepage remains a fallback. Check /start/, /course/, /reference/, /ai/ and /search/ after switching. To refresh the deployment, run Integrated textbook on main. To roll back, restore the previous working deployment in Pages, then revert the source change on main.

## Approved reading design (2.8.3, practice components 2.10.0, navigation 2.11.0, components for every tool 2.12.0, lesson numbers in every course 2.13.0, homepage 2.14.0, one path through the numbered chapters and space below notes 2.15.0)

The canonical kit lives in [design-system](design-system/). The five standalone examples are generated locally. Run `python3 design-system/build.py`, then open `design-system/Econ101-Library.html` for all 46 components. With Playwright and Chromium installed, run `python3 design-system/tests/check.py`. Keep the original specification as a record of the supplied kit. Its pre-integration audit describes the previous site.

The homepage uses the kit’s Home page. Its text lives in src/pages/index.astro, in the kit’s markup, and assemble.py puts it into the compiled page. Its styles live in design-system/src/home.css. When the markup changes, change design-system/src/home.html too; smoke.py compares them. For every reading page, lesson/fill.mjs takes the compiled Starter or Lesson-Numbered page and supplies its content. No page loads the legacy reader. Do not publish the component gallery as course material.

Keep course navigation, footers, theme controls and styles out of the imported body. Keep learning activities in place. For examples see the simulation in /github/course.html, the scatterplot in /read/ and the two definitions in src/pages/start.astro. Check the interactions with python3 smoke.py. The five standalone course repositories are maintained separately.

Fix individual content problems in the corresponding article or importer. Shared design changes require explicit owner approval.

## Standalone releases

The approved design stays in design-system. The hub and each course use lesson/fill.mjs. A successful main build publishes a deterministic bundle under /design-release/ containing only the templates, documentation, fonts, licenses and rendering utilities. No private repository access is required. Treat the version as immutable. Increment design-system/VERSION when updating any bundled file, including the importer. Never reuse a version with different bytes.

Course builds include their own snapshot and validate it on pull requests. Daily and main builds resolve the public manifest and verify the digest before running the standalone renderer. Run python econ101.py --sync after a native build to refresh a pinned snapshot for review. The five scheduled builds are staggered from 07:07 to 07:47 UTC. Python, LaTeX and Markdown keep their Pages publishers. AI and GitHub export static build artifacts without enabling hosting.

The integrated production workflow resolves the configured public main branches before staging. It records the exact inputs in /course-versions.json. Pull requests and local builds use courses.json. To reproduce a deployment, use its recorded course-versions.json as courses.json and check out the hub revision in the deploy commit message. A failed build leaves the previous deployment intact.
