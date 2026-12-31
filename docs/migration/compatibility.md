# The five former repositories

They were not changed. Keep them: they hold the issues, pull requests and old links. Do not delete or rename them, and do not make them private.

| Former repository | Folder | On econ101.net | Issues that stay there |
| --- | --- | --- | --- |
| [For-Beginner-AI-as-RA-setup](https://github.com/ningzhanglab/For-Beginner-AI-as-RA-setup) | `courses/ai` | `/ai/` | – |
| [Github-for-Beginners](https://github.com/ningzhanglab/Github-for-Beginners) | `courses/github` | `/github/` | 2 closed |
| [Markdown-for-Beginners](https://github.com/ningzhanglab/Markdown-for-Beginners) | `courses/markdown` | `/markdown/` | – |
| [Python-for-Beginners](https://github.com/ningzhanglab/Python-for-Beginners) | `courses/python` | `/python/` | 4 closed, 2 open (#1, #9) |
| [LaTeX-for-Beginners](https://github.com/ningzhanglab/LaTeX-for-Beginners) | `courses/latex` | `/latex/` | – |

## What happens to old links

| Link | After the cutover |
| --- | --- |
| Any `econ101.net` address | Unchanged |
| `github.com/ningzhanglab/<repo>/…` (files, issues, commits, clones) | Works while the repository exists. Shows the last version before the move |
| `ningzhanglab.github.io/<repo>/…` pages | Work today. Later forward page by page, sections included (step 3) |
| `ningzhanglab.github.io/<repo>/…` files, such as PDFs, notebooks and `requirements.txt` | Cannot forward. The forwarding edition keeps a copy at the old address |
| `raw.githubusercontent.com/…/Python-for-Beginners/main/data/` | Cannot forward. Used by the published notebooks, and by copies that readers saved. **Keep this repository online for good** |
| Colab links to `Python-for-Beginners` | Cannot forward. They open the notebooks of the old repository until step 2 |

All 34 notebook and data files behind these last two kinds were online on 2026-12-30.

## Retire them in four steps

Each step needs the owner's approval, and each can wait.

**1. Freeze, on the day of the cutover.** Stop editing the old repositories. Put this at the top of each README, with the right folder and address:

```markdown
> **This course has moved.** Read it at [econ101.net/python](https://econ101.net/python/). Its source is now in [ningzhanglab/econ101.net](https://github.com/ningzhanglab/econ101.net/tree/main/courses/python), with its full history. Please report problems [there](https://github.com/ningzhanglab/econ101.net/issues). This repository stays online so that old links keep working.
```

**2. Move the Python data and Colab addresses.** Do this in the first pull request after the cutover, and before anyone edits a Python lesson. Otherwise Colab opens an old version of the lesson. From the repository root:

```sh
git ls-files -z courses.json courses/python | grep -zvE 'courses/python/(records/|CHANGELOG)' | xargs -0 perl -pi -e 's#Python-for-Beginners/main/#econ101.net/main/courses/python/#g; s#ningzhanglab/Python-for-Beginners/blob/main/#ningzhanglab/econ101.net/blob/main/courses/python/#g'
```

It changes 59 files. The course built and passed its build checks with this change on 2026-12-30. It cannot be part of the migration itself: the new addresses exist only once `courses/python` is on `main`.

**3. Forward the old Pages sites.** `scripts/make_forwards.py` turns the last edition of a course into forwarding pages and keeps its files. Publish the result in place of the old site, one repository at a time, and open a few deep links. A script keeps the section (`#…`) of the address. Without JavaScript, a reader lands at the top of the right page. The old daily build must be switched off in the same change, or it publishes the old site again.

**4. Archive.** Move the two open Python issues first. Archiving makes a repository read-only. Its files, raw addresses and issues stay readable. Check that its Pages site is still online afterwards.

Until step 3 the old sites keep building every day with the template from `econ101.net/design-release/`. After it, the design release has no more users and can be retired.
