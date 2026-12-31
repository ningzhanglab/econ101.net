---
id: "research.recipe.read-a-codebase"
title: "How do I understand unfamiliar research code?"
description: "Trace a number backward from a table to its input without executing unknown code. Check the resulting file map against a small project."
section: "recipes"
order: 130
level: "beginner"
topics: ["recipes", "research"]
aliases: ["read a codebase", "unfamiliar code", "trace a table"]
literals: []
requires: []
related: ["research.recipe.inspect-a-package", "research.handbook.agent-project"]
downloads: ["practice/research-project.zip"]
---

# How do I understand unfamiliar research code?

**Start with the output you need.** Suppose a manuscript reports that half of listed people completed at least one visit. A repository contains a paper, a Python script, tests and a CSV. Which file would you open first?

## Trace the route in reverse

Open the [fictional project](../practice/research-project.zip) as text. Start at the line in `paper/main.tex` that includes the results table. Find the line that writes that file in `src/analysis.py`. Follow the variable holding the numerator back to the function that builds it. Do this before running a command.

| Look for | What the practice files show |
|---|---|
| Table consumed by the manuscript | outputs/table.tex |
| Writer | The run function creates the table from counts |
| Unit decision | The sample function stores unique person IDs |
| Input | data/raw/visits.csv has one row per visit |

A file reference proves a dependency. It cannot prove that the saved table came from the current input. Look for a recorded run or rebuild from a fresh copy after reviewing the code.

## Challenge the assistant’s map

~~~text
Read only the files supplied. Trace outputs/table.tex back to its
input. Quote the exact line that determines who counts. Distinguish
file reads, writes and inferred dependencies. Run nothing. Flag
network access, credentials and any path outside this project.
~~~

An assistant says the script counts completed rows. Find the operation that would make this wrong.

<details><summary>Check the line</summary><p>The call to completed.add(person) inserts a person into a set. C has two completed visits but appears once in the set. The denominator also uses unique people.</p></details>

## Leave a map someone can check

Write the entry command, required input, inclusion rule and output path in your README. Label each step read, executed or independently checked. For unfamiliar projects, stop if setup would execute unreviewed scripts or require credentials you have not been authorized to use.

[Try the project test](../handbook/agent-project.md) · [Inspect a package with a missing input](inspect-a-package.md)
