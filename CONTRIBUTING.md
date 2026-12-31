# Working on Econ101

## Set up once

You need macOS or Linux, Git, [Node.js 22](https://nodejs.org/), Python 3.12 and [Quarto 1.11.9](https://github.com/quarto-dev/quarto-cli/releases/tag/v1.11.9). Quarto is only for the Python course and full builds. The LaTeX checks also use `pdftotext` (Poppler), and compiling its examples uses TeX Live.

```sh
npm ci
python3.12 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python -m playwright install chromium
```

The commands below find `.venv` on their own.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Build the site, open it at <http://127.0.0.1:4321/> and build again after each edit |
| `npm run build` | Build everything into `dist/`. Unchanged courses are reused |
| `npm run check` | Catalogs, survey numbers and unit tests. A second or two, no build |
| `npm test` | Open the finished site in a browser at seven widths and look for lost addresses |
| `npm run preview` | Serve the last build |

Add `-- --course python` (or `ai`, `github`, `markdown`, `latex`) to work on one course:

| Command | What it does |
| --- | --- |
| `npm run dev -- --course ai` | Serve only this course, in the site's template |
| `npm run build -- --course ai` | Build it into `.build/ai/reader` |
| `npm run check -- --course ai` | Build it and run its own checks |
| `npm run test -- --course ai` | Try its exercises in a browser |

The first build installs packages. After that a course takes about ten seconds, and the Python course three to four minutes, because it runs every lesson. `npm run build -- --clean` starts from nothing.

## Where to edit

| To change | Edit |
| --- | --- |
| A lesson | `courses/<name>/`. Start with its `AGENTS.md` |
| Home page, story, other main pages | `src/pages/` |
| Links to the courses on the main site | `src/content/tools.js`, `src/content/tasks.js` |
| Methods units and their files | `src/content/units.js`, `public/course-files/` |
| Glossary | `src/content/terms.js` |
| Curated search answers | `course-map.json` |
| Simulated survey | `case/generate.py`, `case/expected.json` |

### Add a lesson

1. Add the page to its course. The course's `AGENTS.md` says where and in which format.
2. Add an entry to `econ101.catalog.json` (GitHub: `tools/catalog.cjs`) with a new, permanent ID, and put the ID in one chapter under `paths`.
3. Run `npm run check -- --course NAME`, `npm run test -- --course NAME`, then `npm run build` and `npm test`.
4. Look at the page at desktop and phone width.

### Move or rename a page or heading

Keep the old address. Each course has a list for it: `legacy` in the Python catalog, `website/forwards.json` (AI), `moved` in `tools/catalog.cjs` (GitHub), `course/old-addresses.json` (LaTeX). Keep an old heading's anchor on the page. `npm test` names every address that got lost.

### Add a research recipe

Add a Markdown file to `research/recipes/`. Follow [the metadata and address instructions](research/AGENTS.md). The full build renders it with Quarto’s Pandoc and the shared reader.

### Change something shared

The template needs the owner's explicit approval first ([AGENTS.md](AGENTS.md)). For the template or renderer, also run `python design-system/tests/check.py`, raise `design-system/VERSION` and record the release in `tests/design-release.json`. Then run all checks: `npm run check`, `npm run build`, `npm test`. To see exactly what a change does to every page, keep the old `dist/` and run:

```sh
python scripts/compare_sites.py OLD-DIST dist
```

## When something fails

| You see | Do this |
| --- | --- |
| `python failed`, `latex failed` and so on | The end of the log is printed. The full log is `.build/<name>/build.log` |
| `Generated files are out of date` | Run the printed command in the course folder and commit the result |
| `Not in the template` | Use a kit component instead. Do not extend the list |
| `published addresses no longer open` | Bring the address back or forward it |
| `quarto`: no such file | Install Quarto 1.11.9 and put it on your `PATH` |
| Something odd after changing tools | `npm run build -- --clean` |

## Publish

Open a pull request. Its run attaches the finished site as the `econ101` artifact. **Merging into `main` publishes it.** See [Publishing](docs/architecture.md#publishing), also for a rollback.
