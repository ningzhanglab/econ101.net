# The site before the migration

Recorded on 2026-12-30. Exact commits are in [source-revisions.json](source-revisions.json). Every published address and anchor is in [route-inventory.json](route-inventory.json), taken from the production `deploy` branch.

| | |
| --- | --- |
| Production | `deploy` a2f1df5, built from `main` b9cdcd9 and the `main` commit of each course |
| Pages, files | 392 HTML pages in 1,156 files, without the design release |
| Headings, anchors, links | 3,370 · 13,150 · 15,505 |
| Catalog entries | AI 44 · GitHub 80 · Markdown 67 · Python 80 · LaTeX 85 |
| Methods course | 15 units in three rounds |
| Tools | Node 22, Python 3.12, Quarto 1.11.9, Astro 5.18.2, Playwright |

**Old build.** `courses.json` pinned five commits. On `main`, `lesson/refresh_courses.py` replaced the pins with the newest commits, `prepare.py` fetched the five repositories and built each one, and `assemble.py` made the site. Pull requests and production could therefore use different course versions, and no single commit named the site.

**Old course repositories.** Each also published its own GitHub Pages site every day, in the template that it downloaded from `econ101.net/design-release/`. None has tags, releases, submodules or Git LFS files.

| Kind of file | Files |
| --- | --- |
| Sources | `courses/ai/0*/`, `courses/ai/website/` · `courses/github/pages/`, `tools/` · `courses/markdown/0*/`, `website/pages/` · `courses/python/**/*.qmd`, look-up `.ipynb`, `data/`, `examples/` · `courses/latex/course/`, `0*/*.tex`, `examples/` |
| Generated and committed | `courses/ai/site/` · `courses/github/*.html`, `lessons/`, catalog · `courses/python/notebooks/`, project starters · `courses/latex/docs/learn/part-*.md`, PDFs |
| Copied five times | `econ101.py`, `check_reader.py` (three variants), `design-system/econ101.zip`, `ECON101.md`, the owner's rule in `AGENTS.md`, deployment workflows |

**Check of the old build.** Built again from these commits on macOS: all tests passed, and there were no failing baseline checks. Compared with production, which is built on Linux, it differs in chart images, last digits of a few printed numbers, temporary folder names, random cell IDs and stylesheet hashes. That is why the migration is compared with a baseline built on the same computer.
