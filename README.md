# Econ101 · One paper, five tools

[Econ101](https://econ101.net/) helps social science students and researchers use AI, GitHub, Markdown, Python and LaTeX in their everyday work. You’ll learn to check an AI answer, read a coauthor’s code and make small changes to a paper, even if you’ve never programmed before.

**[Start here with a short story about a research mistake](https://econ101.net/start/)**

You can follow the whole story in your browser. You don’t need a GitHub account, a paid AI subscription or any coding experience. There’s nothing to download or install.

## Why learn these tools if AI can write the code?

Imagine you ask an AI assistant to calculate the average hourly wage in a survey. It gives you **$11.64** and a few lines of Python. The code runs. Would you put that number in your paper?

Here’s one clue from the survey’s data dictionary, the file that explains what each value means.

> A wage of `-99` means the person did not report a wage.

What would happen if the assistant included those entries in the average?

<details>
<summary>See what happened in Mia’s survey</summary>

Mia is studying people aged 25 to 55 who work at least 35 hours a week. Of the 267 people in this group, 21 did not report a wage. The assistant treated each missing answer as a wage of negative 99 dollars an hour. That pulled the average down to $11.64.

After checking the data dictionary, Mia can write a more precise sentence in her paper.

> Among the 246 people who reported a wage, average hourly pay was **$21.09**.

The survey and the assistant’s reply are fictional. You can [try the example yourself](https://econ101.net/start/) and see what changes when you change the rules.

</details>

You can start by learning to read just enough of the code to spot which rows it includes. Then you can ask for a correction, check the result and show a coauthor exactly what changed.

## Which guide should I open?

Pick the question closest to yours. Each guide works on its own, so you can start anywhere.

| Your question | Start here | Keep for later |
| --- | --- | --- |
| How do I ask an AI assistant about a paper and check what it tells me? | [AI](https://econ101.net/ai/) | [AI cheat sheet](https://econ101.net/ai/03_Templates/Cheat_Sheet.html) |
| Which draft did my coauthor change, and can I get the old one back? | [GitHub](https://econ101.net/github/) | [GitHub cheat sheet](https://econ101.net/github/lessons/cheat-sheet.html) |
| How do I turn a plain text file into organized research notes? | [Markdown](https://econ101.net/markdown/) | [Markdown quick card](https://econ101.net/markdown/reference/quick-card/) |
| How did this file of survey responses become a chart? | [Python](https://econ101.net/python/) | [Python cheat sheet](https://econ101.net/python/reference/cheat-sheet.html) |
| How do I edit an equation or add a citation in a paper someone sent me? | [LaTeX](https://econ101.net/latex/) | [LaTeX cheat sheet](https://econ101.net/latex/cheatsheet/print/) |

**Trying a tool for the first time?** Open **Overview** to see what it does, then follow **Quick Start** for a first example. You can stop there and come back to **Beginner**, **Intermediate** or **Advanced** when you need more.

**Already stuck on something?** [Search the guides](https://econ101.net/search/) for the words you see on screen, such as `KeyError: 'wage'` or `Undefined control sequence`. You can also look up a single command like `\begin`. Search runs in your browser.

**Prefer to try something first?** Walk through [a first conversation with AI](https://econ101.net/conversation/), practice in the [GitHub simulator](https://econ101.net/github/course.html) or explore [income and life expectancy](https://econ101.net/examples/income-life/).

## Learning with a class or research group

For a first meeting, try [Which average is this?](https://econ101.net/course/units/define-the-question/). Ask everyone to write one sentence describing who belongs in the calculation. Compare the sentences before opening the suggested answer. What did people assume differently?

The [full methods course](https://econ101.net/course/) has 15 short, ungraded units. You can use one in a workshop or work through three rounds over a term.

1. [Check a finished report](https://econ101.net/course/check/) and correct what it leaves out.
2. [Analyze a new file](https://econ101.net/course/analyze/) and keep a record of your decisions.
3. [Apply the checks to your own research](https://econ101.net/course/own/) and prepare work someone else can rerun.

See the [teaching notes](https://econ101.net/course/teach/) for ways to use the materials in class.

## Found something confusing?

A sentence that assumes too much is worth reporting, even if the code works. If you have a GitHub account, look for the **Issues** tab in the relevant repository and include the page link, the step you tried and what you expected to happen. A small made-up example is enough. Please leave out private data, participant details and passwords.

This repository holds the [main website](https://econ101.net/), the shared story and the methods course. Each guide has its own repository, where its authors keep the lesson files and track changes.

[AI repository](https://github.com/ningzhanglab/For-Beginner-AI-as-RA-setup) · [GitHub repository](https://github.com/ningzhanglab/Github-for-Beginners) · [Markdown repository](https://github.com/ningzhanglab/Markdown-for-Beginners) · [Python repository](https://github.com/ningzhanglab/Python-for-Beginners) · [LaTeX repository](https://github.com/ningzhanglab/LaTeX-for-Beginners)

<details>
<summary><strong>For contributors and maintainers · Editing, building and publishing the site</strong></summary>

## Where to make a change

Edit individual lessons in the repositories above. Each guide also publishes its own GitHub Pages site.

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

</details>
