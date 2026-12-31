# Research: rules for this folder

Read the repository's [AGENTS.md](../AGENTS.md) first. The Research tab opens research/index.md. Its chapters are Overview, Workflow, Methods, Recipes, Templates and Skills. Keep the shortcuts from Reference and Examples.

## What goes where

| Part | Question it answers | Source | Address |
| --- | --- | --- | --- |
| Overview | Where should I start? | `research/index.md` | `/research/` |
| Skills | How do I write and test reusable instructions? | `research/skills/` | `/research/skills/` |
| Methods | How do I check, plan and carry out an analysis? 15 units, already published | [src/content/units.js](../src/content/units.js) and `src/pages/course/` | `/course/` (keep) |
| Handbook | How do I run a research project with AI, from question to replication? Read in order | `research/handbook/` | `/research/handbook/` |
| Recipes | How do I do this one task now? Each page stands alone | `research/recipes/` | `/research/recipes/` |
| Templates | Which file can I copy? | `research/templates/` | `/research/templates/` |

- **Teach a tool in its course, and a research task here.** A recipe links to the lesson that explains a command. It does not explain the command again.
- The methods units stay where they are. Their addresses, files and numbers are in use.
- Create a folder with its first finished page. Do not add placeholder pages or empty sections.
- [Econ-Agent-Skills](https://github.com/ningzhanglab/Econ-Agent-Skills) is a separate project. Link to it. Do not copy it here.

## A page

One Markdown file for each page. Its name is the last part of its address. The front matter is the only place for these facts:

```yaml
id: research.recipe.compare-two-drafts   # permanent, never reused
title: Compare two drafts of a table
description: See which numbers changed between two versions.  # 38 to 220 characters
section: recipes           # overview, handbook, recipes, templates or skills
order: 30                  # place in its section, in steps of 10
level: beginner            # beginner, intermediate, advanced or all
topics: [replication, github]
aliases: [what changed in my table]      # words that readers search for
literals: [git diff]                     # symbols and commands, exactly as typed
requires: [github.compare]               # IDs in any catalog
related: [research.recipe.log-decisions]
downloads: [practice/decision.md]
```

These are the fields of the course catalogs, so [lesson/catalog.py](../lesson/catalog.py) can check them and search can use them. Reading time, if it is ever shown, is computed from the text and never typed in. Showing it needs the owner's approval.

## Publish a page

Add a Markdown file in handbook, recipes, templates or skills. Keep the title in sync with its first heading. Link other pages with relative Markdown paths. Declare each practice file in downloads. Only listed practice files are published.

The integrated build uses lesson/research.py to render Markdown, package practice files and generate the catalog. assemble.py places each section in reading order. Run npm run build, python scripts/check_addresses.py dist --record and npm test. Commit the updated inventory along with the source.
