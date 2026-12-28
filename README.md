# Econ101 · One paper, five tools

[Read the story](https://econ101.net/start/) · [Choose a tool](https://econ101.net/guides/) · [Search the guides](https://econ101.net/search/) · [Teach a class](https://econ101.net/course/teach/)

An AI assistant reports an average hourly wage of **$11.64**. Would you put that number in a paper?

In [Mia’s simulated survey](https://econ101.net/start/), 267 people are aged 25 to 55 and work at least 35 hours a week. Only 246 reported a wage. The assistant counted the other 21 responses, coded `-99`, as actual wages. Among the people who reported a wage, the average is **$21.09**. Now the paper needs to say whose wages that number describes.

[Econ101](https://econ101.net/) is a practical guide for social science researchers, students and instructors. You can start without coding experience. The goal is to understand enough of an AI-generated answer, script or document to check the work, change it and explain your decisions to someone else.

## Start with the task in front of you

Each guide stands on its own. The story shows how the tools fit together, and the guides use their own examples.

| I want to… | Guide | Quick reference | Source |
| --- | --- | --- | --- |
| Ask a clear question and check the answer against a source | [AI](https://econ101.net/ai/) | [AI cheat sheet](https://econ101.net/ai/03_Templates/Cheat_Sheet.html) | [AI repository](https://github.com/ningzhanglab/For-Beginner-AI-as-RA-setup) |
| Show a coauthor what changed between two drafts | [GitHub](https://econ101.net/github/) | [GitHub cheat sheet (PDF)](https://econ101.net/github/lessons/cheat-sheet.html) | [GitHub repository](https://github.com/ningzhanglab/Github-for-Beginners) |
| Write a readable research log or data dictionary | [Markdown](https://econ101.net/markdown/) | [Syntax quick card (PDF)](https://econ101.net/markdown/reference/quick-card/) | [Markdown repository](https://github.com/ningzhanglab/Markdown-for-Beginners) |
| Read a script, check missing values and reproduce a figure | [Python](https://econ101.net/python/) | [Python cheat sheet (PDF)](https://econ101.net/python/reference/cheat-sheet.html) | [Python repository](https://github.com/ningzhanglab/Python-for-Beginners) |
| Edit a paper with equations, figures and citations | [LaTeX](https://econ101.net/latex/) | [LaTeX cheat sheet (PDF)](https://econ101.net/latex/cheatsheet/print/) | [LaTeX repository](https://github.com/ningzhanglab/LaTeX-for-Beginners) |

- **New to a tool?** Read **Overview**, then try **Quick Start**. Continue with **Beginner**, **Intermediate** or **Advanced** whenever you need more depth.
- **Already using it?** Paste an error such as `KeyError: 'wage'` or `Undefined control sequence` into [Search](https://econ101.net/search/). You can also search for syntax such as `.loc` or `\begin`. Searches run in your browser.
- **Want to try an example?** Try [a first conversation with AI](https://econ101.net/conversation/), use the [GitHub simulator](https://econ101.net/github/course.html) or explore [income and life expectancy](https://econ101.net/examples/income-life/).

## Use Econ101 in a methods course

The [15 practice units](https://econ101.net/course/) return to five questions.

> What did I ask? What are the rules? What changed? Where did it come from? What can I claim?

Work through them in three rounds or pick one round for a workshop.

1. [Check a finished report](https://econ101.net/course/check/) and correct what it leaves out.
2. [Analyze a new file](https://econ101.net/course/analyze/) and keep a record of your decisions.
3. [Apply the checks to your own research](https://econ101.net/course/own/) and prepare work someone else can rerun.

The [first unit](https://econ101.net/course/units/define-the-question/) needs no software installation. Each unit includes an answer for comparison. Nothing is graded. The [teaching notes](https://econ101.net/course/teach/) suggest ways to use the materials in class.

---

## Contributing

This repository builds the main site and maintains the shared reading template. **Edit individual lessons in the five source repositories linked above.** Each one also publishes its own GitHub Pages site.

| Change | Edit here |
| --- | --- |
| Homepage and opening story | [Homepage](src/pages/index.astro) and [story](src/pages/start.astro) |
| Tool descriptions and entry points | [Tool guide links](src/content/tools.js) |
| Practice units and starter files | [Units](src/content/units.js) and [downloads](public/course-files/) |
| Cross-tool tasks and glossary | [Tasks](src/content/tasks.js) and [terms](src/content/terms.js) |
| Curated search answers and fallback links | [Course map](course-map.json) |
| Simulated survey and expected results | [Generator](case/generate.py) and [expected values](case/expected.json) |
| Lesson text, chapter order and search aliases | The relevant course repository and its `econ101.catalog.json` |

### Editing guidelines

Start with a research question. Give readers a small example they can try without signing in and a way to check the result. Label simulated data and prewritten AI replies. Preserve source credits, licenses, existing URLs and anchors. Keep private materials and credentials out of the build.

Each catalog’s `paths` lists lesson IDs in reading order. The five opening chapters are shared. Later chapters such as **Work with AI**, **Examples** and **Reference** vary by guide. A page listed twice appears in the first matching chapter. Unlisted pages fall back to Reference. Use `archive` for older editions that should remain searchable without cluttering the current contents list. Check catalog IDs, routes, anchors and prerequisites when moving content.

Keep margin notes next to the passage they explain. In hand-written hub content, place `<aside class="x-side">` immediately before that paragraph.

Use the [approved components](design-system/README.md) within the existing template. Keep teaching interactions in the lesson body. Fix a single lesson in its source or importer. **Only the project owner can authorize changes to the design, page structure or navigation behavior.** See [AGENTS.md](AGENTS.md) and the [template specification](design-system/SPEC.md).

## Build and check the site locally

Use a fresh checkout on Linux or macOS with Git, Node.js 22, Python 3.12 with `venv`, Quarto 1.11.9 and Poppler tools (`poppler-utils` on Ubuntu). The first build needs network access. Review the [course revisions](courses.json) before running it. Preparation executes teaching notebooks and course build scripts.

From the repository root, run the build and browser checks used by the [integrated workflow](.github/workflows/preview.yml).

```sh
python3 -m venv .venv
source .venv/bin/activate
npm ci
python -m unittest discover -s tests -v
python prepare.py
npm run build
python -m pip install playwright
python -m playwright install chromium
python smoke.py
```

Run `npm run preview` to browse the result. Stop the preview with Ctrl+C. For changes to the main site, reuse the staged courses in `.courses/` and rerun `npm run build` and `python smoke.py`. If the course revisions change, start with a clean staging directory. Running `prepare.py` over an existing course directory will stop the build.

- **Survey changes** — Run `python case/generate.py --check` to verify the reported numbers. The site build also runs this check.
- **Search** — [Index generation](lesson/search_index.py) creates section records. The homepage and search page share the [ranking code](lesson/search-engine.js). Use `data-noindex` to exclude a block from site search.
- **Component review** — Run `python design-system/build.py`, open `design-system/Econ101-Library.html` locally and run `python design-system/tests/check.py`. Keep the gallery out of the published lessons.

## How updates reach readers

| Site | What triggers an update | What gets published |
| --- | --- | --- |
| [Econ101](https://econ101.net/) | A push to `main`, a manual run on `main` or the daily build scheduled for 04:13 UTC | The checked site with the latest public course revisions resolved at build time |
| Each standalone guide | A push to its own `main`, a manual run on `main` or its daily build | That guide with the latest verified [shared template release](https://econ101.net/design-release/release.json) |

A lesson change can reach the independent guide before it reaches Econ101. To refresh the main site sooner, run **Integrated textbook** on `main` in GitHub Actions. To refresh a standalone guide after a template release, start a new run in that guide’s repository.

### Maintainer notes

- **Reproduce a build.** Local builds and pull requests use the commits pinned in [courses.json](courses.json). Production resolves the five public `main` branches and records the result in [course-versions.json](https://econ101.net/course-versions.json). To reproduce a release, check out the hub revision named in the corresponding `deploy` commit and use that release’s recorded versions as your local `courses.json`.
- **Publish and roll back.** Submit source changes to `main` by pull request. A PR builds a preview only. After checks pass on `main`, the workflow copies the tested files to `deploy`. Cloudflare Pages serves that branch from the repository root with automatic deployments enabled and the build command and root directory left blank. Never edit `deploy` by hand. To roll back, restore the previous working deployment in Pages and revert the source change.
- **Release the shared template.** The hub and standalone guides share [the renderer](lesson/fill.mjs). When any file included by [the packager](lesson/package_design.py) changes, increment [VERSION](design-system/VERSION). Each version identifies one immutable bundle. Course builds verify the published digest. To refresh a course’s local snapshot, run `python econ101.py --sync` in that repository after its native build and commit both snapshot files together.
