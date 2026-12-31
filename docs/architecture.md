# How the site is built

```
courses/<name>/ ──copy──> .build/<name>/src ──its own tools──> .courses/<name> ─┐
                                                                                ├─ assemble.py ──> dist/ ──> deploy branch ──> Cloudflare Pages
src/, public/, case/ ───────────────── Astro ──────────────> dist/ (main site) ─┘        ▲
                                                             design-system/ + lesson/fill.mjs
```

1. **`prepare.py`** builds each course as [courses.json](../courses.json) says, five at a time, on a copy of its files. Every course has its own Python environment and keeps its own tools: a Markdown script (AI), Node (GitHub), MkDocs (Markdown, LaTeX) and Quarto with Jupyter (Python).
2. **Astro** builds the main site from `src/`.
3. **`assemble.py`** puts both together, checks the course catalogs, writes the search index and sitemap, fills the approved template through `lesson/fill.mjs`, and stops when a page contains something that the template does not have or a link leads nowhere.
4. **`scripts/run.py`** adds the design release and `course-versions.json`, which names the commit.

**Nothing old can slip in.** `prepare.py` reuses a course only while a fingerprint of all its files, its rules and its tool versions is unchanged. Production and the daily run do not use stored results at all.

**No other repository is needed.** The build does not fetch the former course repositories. Python lessons load their data from a public GitHub address, because readers run them in Colab. During a build, `scripts/course_data/sitecustomize.py` answers that address with the files in `courses/python`. Installing packages needs the network, and Lesson 2.7 reads one public dataset from Rdatasets.

## Catalogs

Each course has one `econ101.catalog.json` (schema 1). It is the only source for page IDs, titles, addresses, summaries, levels, search words, prerequisites and chapter order.

- `paths` gives the chapters in reading order. Quick Start, Beginner, Intermediate and Advanced are required, and Overview is always first. Other names, such as `work-with-ai` or `templates`, add a chapter after them.
- A page listed in two chapters appears in the first. A page in none goes to the end of Reference.
- `archive` keeps pages of an older version online and in search, without listing them.
- `legacy` in an item lists its former addresses.
- `aliases` are words that readers search for. `literals` are symbols and commands, matched as typed.

| Course | Catalog |
| --- | --- |
| AI, Markdown, Python, LaTeX | Edited directly |
| GitHub | Written by `tools/build-guide.cjs` from `tools/catalog.cjs` |

| Problem | Found by |
| --- | --- |
| Duplicate ID or address, unknown or circular prerequisite, bad chapter | `npm run check` (`lesson/catalog.py`) |
| Missing page or section anchor, broken link or download | `npm run build` (`lesson/catalog.py`, `assemble.py`) |
| A published address or anchor that disappeared | `npm test` (`scripts/check_addresses.py`) |
| Committed generated pages that differ from their source | `npm run check -- --course NAME` |

**One step at a time towards less typing.** The aim is that a new page needs one file. GitHub already keeps a page's title in the page, and research pages will keep all their facts in front matter ([schema](../research/AGENTS.md)). Move another course only when its catalog is a burden: generate it from front matter, compare it with the committed one until they are equal, then stop editing it by hand. IDs and addresses stay.

## Who owns which address

| Address | Source |
| --- | --- |
| `/ai/`, `/github/`, `/markdown/`, `/python/`, `/latex/` | `courses/<name>/` |
| `/course/` | `src/content/units.js`, `src/pages/course/` |
| `/research/` | `research/handbook/` in Reference and `research/recipes/` in Examples, built by `lesson/research.py` |
| Everything else | `src/pages/`, `public/` |
| `/search-index.json`, `/sitemap.xml`, `/course-versions.json` | Generated |
| `/design-release/` | Generated. The former course sites download the template from it every day. Keep it until they are retired ([plan](migration/compatibility.md)) |

## The design release

`lesson/package_design.py` packs the template and renderer for sites outside this repository. A version names one exact file, and those sites refuse a version that comes back with other contents. After an approved change to a packed file, raise `design-system/VERSION` and record the new release in `tests/design-release.json`. A test compares the two.

## Publishing

`.github/workflows/site.yml` runs on every pull request and builds a preview artifact. It checks the courses that the pull request touches, or all five when shared code changed. On `main`, by hand on `main` and once a day it checks everything from nothing. Then one separate job, the only one that may write, copies the exact artifact that passed to the `deploy` branch, which Cloudflare Pages serves from its root without a build command. A failed run leaves the site as it is.

To roll back, restore the previous deployment in Cloudflare Pages, then revert the change on `main`. Otherwise the next daily run publishes it again.
