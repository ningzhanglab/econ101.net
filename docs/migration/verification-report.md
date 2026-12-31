# Verification report

2026-12-30, on macOS (Apple silicon) with Node 22, Python 3.12 and Quarto 1.11.9, the versions that the workflow uses. The old site was built from the production commits, the new one from this branch with `--clean`, on the same computer.

## Result

| Compared | Old | New |
| --- | --- | --- |
| Pages | 392 | 392 |
| Titles, headings, anchors, links, formulas | 1,244 · 3,370 · 13,150 · 15,505 · 20 | the same |
| Published addresses and anchors that still open | 392 pages, 6,746 anchors, 707 files | all |
| Files with the same content | | 1,151 of 1,156 |
| Full-page screenshots, 29 pages at 390, 768 and 1,440 px | | 84 of 87 identical to the pixel |

**Every difference, all intended**

| Where | What |
| --- | --- |
| `/about/` | "Sources and terms" links to the course folders here instead of the five repositories, and one sentence says so. This is the only visible difference in the three other screenshots |
| `/latex/about/contributing/` | Names the new check command, because the old script is gone |
| `/ai/LICENSE` | Added. The other four courses already published theirs |
| `/course-versions.json` | One commit for the whole site instead of five |
| Two search indexes | Follow from the two pages above |

Random cell IDs, temporary folder names and dates in sitemaps are ignored in the comparison. They change in every build of the old site too.

## Checks that ran and passed

| Check | Covers |
| --- | --- |
| `npm run check` | Five catalogs, survey numbers, 24 unit tests |
| `npm run build -- --clean` | All courses, all lesson code, links, search index, template check on every page |
| `npm test` | Seven widths from 320 to 1,440 px. Navigation, mobile menu, chapters, Previous and Next, section finder, focus mode, search with 12 known queries, quiz, GitHub simulator, Markdown editor, Python and LaTeX activities, reading without JavaScript, print |
| `npm run check -- --course NAME`, all five | GitHub simulator and old addresses, Markdown site and browser tests, 22 Python tests, LaTeX downloads, links and all teaching examples, including those that must fail |
| `npm run test -- --course NAME`, all five | Each course alone in the template, on phone and desktop |
| `design-system/tests/check.py` | The template and its components |
| Nine LaTeX handbooks, cheat sheets and templates | Compiled from their sources |
| `check_fresh_runtime.py` | Every notebook, run in an empty folder |
| No use of the old repositories | The Python course built with data addresses that do not exist online |
| History | All five source commits are ancestors of this branch, and each import is identical to its source |
| Rollback | Reverting the merge in a test copy restored the old `main` exactly |
| Checks that must fail | A removed page, a removed anchor and an outdated generated page each stopped the run |

## On GitHub and in production

- The first run on the pull request failed: Playwright 1.56 does not support Ubuntu 26.04, which `ubuntu-latest` now is. With 1.66.1 every job passed, including TeX Live and Windows.
- The Linux build was compared with production before the merge. Only the differences above appeared, besides two stylesheet file names that change with the build.
- Merged as `1f55fa3` and published as `deploy` a36a070. Afterwards all 391 pages with their anchors and all 707 files of the inventory opened on econ101.net, and search and the exercises worked at phone and desktop width.

## Not checked

- Opening the notebooks in Google Colab itself, the editors' screens, and a screen reader.
- Cloudflare's own settings.

## Known issues

| Issue | Since | Effect |
| --- | --- | --- |
| `textbook.js` in the Python and Markdown courses is not up to date with its generator | Before | None on econ101.net, which uses the template instead |
| Lesson 2.7 reads a dataset from Rdatasets | Before | The build fails when that site is down |
| `design-system/README.md` and `SPEC.md` mention the five repositories | Before | Text only. They belong to the design release, so changing them needs a new version |
