---
id: research.overview.index
title: Research with AI
description: Decide what to delegate, what evidence to keep and how to check a result before it reaches a paper.
section: overview
order: 10
level: all
topics: [research, workflow, methods]
aliases: [research overview, start a research project]
literals: []
requires: []
related: [research.handbook.index, research.recipe.index, research.template.index, research.skill.index]
downloads: []
---

# Research with AI

An assistant reports that 80 people attended a workshop. The spreadsheet contains 80 registrations. What would you need to see before putting that sentence in a report?

## Why learn the tools?

A spreadsheet can tell you how many rows it holds. To count people who attended, you need evidence of attendance and a way to recognize repeat sign-ins. No amount of work on the registration file alone can supply those facts.

Try asking your assistant to separate the two questions.

~~~text
I have registration records and need to report attendance.
Tell me what one row represents and which claims this file supports.
Before writing code, name the missing evidence and propose one check
I can perform by hand. Leave the original file unchanged.
~~~

You can check the proposed rule in [Python](/python/), record why you chose it in [Markdown](/markdown/) and review changes with a coauthor on [GitHub](/github/). When you write up the result, use [LaTeX](/latex/) to keep the table and its notes together. The [AI guide](/ai/) helps you decide what information to share at each step.

## Choose a starting point

| What are you trying to do? | Where to start |
|---|---|
| Count people across two days | [Workflow builder](handbook/start.md#change-the-evidence) · Save a plan |
| Decide what an assistant needs to see | [Prompt builder](handbook/context.md#send-the-smallest-useful-request) · Change the assignment |
| Start a project and decide when AI should ask for help | [Workflow](handbook/index.md) |
| Try an agent on a working project | [Download and test the starter](handbook/agent-project.md) |
| Decide how precise a calculation needs to be | [Follow a solver step by step](handbook/numerical-checks.md#change-the-starting-price) |
| Practice checking an analysis from question to report | [Methods · 15 units](/course/) |
| My number differs from a paper | [Check the sample and weights](recipes/reconcile-results.md) |
| A collaborator needs to rerun a result | [Hand off one table](handbook/handoff.md) |
| Rebuild a published employment estimate | [Card and Krueger, Table 3](recipes/rebuild-a-published-result.md) |
| Review a Skill before releasing it | [Test an automated check](skills/review-a-release.md) |
| Finish a particular task today | [Recipes](recipes/index.md) |
| Give a collaborator a project brief or decision record | [Templates](templates/index.md) |
| Turn a repeated check into instructions you can test | [Skills builder](skills/index.md#write-one-rule) · Download instructions |

## Try a first check

Suppose you now receive 73 sign-in rows. Two people each signed twice. Everyone else signed once, and each sign-in belongs to an attendee. What can you say?

<details><summary>Compare your answer</summary><p>There are 71 distinct people on the sign-in sheet. Each double signature adds one extra row. Call them recorded attendees. To claim that only 71 people attended, you would also need to know that everyone signed in.</p></details>

If the count is clear but a regression changes when you add controls, [check what variation remains after fixed effects](/python/lessons/02-research/06-fixed-effects.html#check-the-remaining-variation).

Ready to try a different question? [Start with the library records](handbook/start.md) or [choose one methods exercise](/course/units/define-the-question/).
