# LaTeX course: rules for this folder

First read the repository's [AGENTS.md](../../AGENTS.md). The owner's rule about the approved template and the general rules are there and apply here. This file adds only what is special to this course.

Lessons are Markdown files in `course/`; `scripts/make_lessons.py` turns them into pages. `econ101.catalog.json` sets paths, titles, addresses, levels and page order. [CONTRIBUTING.md](CONTRIBUTING.md) lists the scripts that keep PDFs, formulas and handbook pages in step with their sources. From the repository root, check a change with:

```sh
npm run check -- --course latex
npm run test -- --course latex
```
