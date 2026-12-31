# Research: rules for this folder

Read the repository's [AGENTS.md](../AGENTS.md) first. Nothing in this folder is published yet. It sets the boundaries for a Research section, so that its first pages do not need a new structure.

## What goes where

| Part | Question it answers | Source | Address |
| --- | --- | --- | --- |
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
section: recipes           # handbook, recipes or templates
order: 30                  # place in its section, in steps of 10
level: beginner            # beginner, intermediate, advanced or all
topics: [replication, github]
aliases: [what changed in my table]      # words that readers search for
literals: [git diff]                     # symbols and commands, exactly as typed
requires: [github.compare]               # IDs in any catalog
related: [research.recipe.log-decisions]
downloads: [templates/decision-log.md]
```

These are the fields of the course catalogs, so [lesson/catalog.py](../lesson/catalog.py) can check them and search can use them. Reading time, if it is ever shown, is computed from the text and never typed in. Showing it needs the owner's approval.

## Before the first page is published

1. The owner approves the section's place in the site navigation. The header, sidebar and page layout are part of the approved template.
2. Add `research` to the tools in `lesson/catalog.py`, generate its catalog from the front matter, and give its pages a place in the reading order in `assemble.py`.
3. Add its addresses to the inventory with `python scripts/check_addresses.py dist --record`.
