---
id: "research.recipe.read-a-paper"
title: "How do I read a paper with AI?"
description: "Turn an abstract and a table note into a short evidence matrix. Keep the author’s result separate from the assistant’s interpretation."
section: "recipes"
order: 100
level: "beginner"
topics: ["recipes", "research"]
aliases: ["read a paper with AI", "literature matrix", "literature review"]
literals: []
requires: []
related: ["research.recipe.verify-a-citation", "research.handbook.context"]
downloads: ["practice/literature-matrix.csv"]
---

# How do I read a paper with AI?

**Read one claim first.** Pick a sentence you might cite. Find where the paper defines the sample and where it reports the outcome. Ask the assistant to help you find disagreements between those passages.

## Read a short fictional paper

**Working paper, May, page 1.** “Students who used the study room completed more assignments.”

**Page 8, Table 2.** Among students with a complete activity log, users completed 8 assignments on average and others completed 6. Attendance was voluntary. No uncertainty estimate is shown.

A simulated summary says, “Opening the room raised completion by two assignments for every student.” Mark the words you would remove before checking the example.

<details><summary>Compare the scope</summary><p>The difference of two comes from Table 2. The sample consists of students with complete logs. Users chose to attend. These data cannot isolate the effect of opening the room or establish that every student improved.</p></details>

## Ask for evidence in two passes

~~~text
Use only the supplied excerpts. First extract the sample, outcome,
comparison, estimate and uncertainty. Give a page or table for each.
Mark anything you cannot locate. Then compare the abstract with the
table note. Separate author wording from your interpretation.
~~~

Write one row in the [literature matrix](../practice/literature-matrix.csv). Record “May working paper, page 8, Table 2” and “uncertainty not shown in excerpt.” A missing standard error in the excerpt does not show that the paper omitted it everywhere.

## Compare a second source

A second fictional study counts **submissions per enrolled student**, including students with no log. It reports a gap of one. Can you average the two estimates?

First reconcile completion versus submission, the denominator and the comparison groups. Put the second paper in a separate row. Ask for the missing definitions before combining estimates. If you cannot reconcile them, describe the two findings separately.

[Verify the citation](verify-a-citation.md) · [Plan the comparison](../handbook/research-design.md)
