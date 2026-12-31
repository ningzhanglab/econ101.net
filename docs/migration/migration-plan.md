# What was done, and why this way

| Step | Decision |
| --- | --- |
| Import | `git subtree add` without squashing. The original commits, authors and SHAs are part of this repository's history. Each import is one merge commit, and its folder is identical to the source tree |
| Build | `prepare.py` copies `courses/<name>` to `.build/` and runs the course's own tools there. `courses.json` changed from a list of pins to a description of the local courses |
| Notebook data | Lessons keep their public data address. During a build it is answered from `courses/python`, so the text of the lessons did not change |
| Shared files | The five copies went away after the new build had matched the old one. The standalone edition of a course is still built and tested, now by `npm run test -- --course NAME` |
| Root scripts | `prepare.py`, `assemble.py`, `design.py`, `smoke.py` and `lesson/` stayed in place. Moving them would have changed the design release for no gain |
| Methods course | Stays in `src/`. Its addresses are in use |
| Resources folder | Not created. Data and examples belong to one course each, and the glossary is a page of the main site |
| Research | Boundaries and a page format, no pages ([research/AGENTS.md](../../research/AGENTS.md)) |
| Metadata | Catalogs stay as they are. The way to one file for each page is in [architecture.md](../architecture.md#catalogs) |

The design release is byte for byte the same as before (2.16.1), so the former course sites keep working.
