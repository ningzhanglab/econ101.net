# AI course: rules for this folder

First read the repository's [AGENTS.md](../../AGENTS.md). The owner's rule about the approved template and the general rules are there and apply here. This file adds only what is special to this course.

Edit the guide pages or `website/`. `econ101.catalog.json` sets paths, levels and page order. From the repository root, check a change with:

```sh
npm run check -- --course ai
npm run test -- --course ai
```

This repository teaches beginners how to set up and use an AI assistant as a research assistant (RA), with economics examples.

## Scope and style

- The guide itself is plain Markdown. The maintainer asked for a website that shows this guide: `website/build.py` turns the guide's pages, plus the longer research pages in `website/pages/`, into HTML in `site/` (see [website/README.md](website/README.md)). Add no other build step or scripts unless the maintainer asks.
- After changing any guide page or anything in `website/`, run `python3 website/build.py` and commit the rebuilt `site/` in the same pull request. Don't edit `site/` by hand. A new guide page also needs a line in `GUIDE` in `website/build.py`.
- Don't turn on hosting, add a custom domain or change `wrangler.jsonc` unless the maintainer asks.
- Write for beginners: plain English, short sentences, terms defined in [00_Start_Here/Glossary.md](00_Start_Here/Glossary.md).
- Keep the folder pattern: `00_Start_Here`, `01_Setup_Guides`, `02_RA_Workflows`, `03_Templates`, each with a `README.md` index.
- Workflow pages give the goal, prompts in `text` blocks, a **Check** list, and **Watch out** notes. A "Hand over / keep" table is optional.
- The running example is Mia's made-up minimum wage project. Keep data, names and numbers fictional.

## Accuracy

- Describe what kinds of tools do, and link to official help pages for product details. Don't state subscription prices or message counts; they go stale fast. Keep model names and developer prices in one dated table, taken from the companies' official pages.
- Before changing any product fact, check the vendor's current documentation and update the "last checked" date. On the website, that means `LAST_CHECKED` in `website/build.py` and the table in `website/pages/sources.md`.
- Never add a reference, statistic or quote you have not verified at its source.

## Edits and branch safety

- Work on a feature branch and open a pull request. Don't push to `main`, merge, force push, or change repository settings.
- Don't reorganize folders or delete teaching material unasked.
- After edits, check that every relative link in changed files resolves.
- Report files changed, checks performed, and anything unresolved.
