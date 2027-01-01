---
id: "research.recipe.refresh-tables"
title: "How do I update tables when the data change?"
description: "Follow one input through a CSV, a LaTeX table and a written result. Catch stale outputs before submitting a draft."
section: "recipes"
order: 170
level: "intermediate"
topics: ["recipes", "research"]
aliases: ["update tables", "refresh figures", "stale output", "automate latex table"]
literals: []
requires: []
related: ["research.recipe.notebook-to-project", "research.recipe.package-a-study"]
downloads: ["practice/research-project.zip"]
---

# How do I update tables when the data change?

Your coauthor has received a corrected register. The spreadsheet has the new percentage, but the paper still shows last week’s number. Find the one command that rebuilds every representation of this result.

## Establish a baseline

Extract the [practice project](../practice/research-project.zip) twice. Keep the first copy unchanged. In its root run `python src/analysis.py`. The results describe two of four people, or 50.0%. Inspect the three files under `outputs/`.

- The CSV gives the counts and percentage.
- The LaTeX fragment supplies a table for the paper.
- The Markdown sentence gives the same result in words.

## Make a controlled update

Only in the second disposable copy, pretend a new source release adds the following line to `data/raw/visits.csv`. Keep the header unchanged. In a real project keep each input release separately.

~~~text
D,7,completed
~~~

Predict the counts before rerunning. D is already on the roster. A, C and D now qualify. The denominator stays at four. Run the same command in the second copy and check for 75.0 in **all three** outputs.

<details><summary>What if you see 57.1%?</summary><p>Four completed visits divided by seven visits gives about 57.1%. Check whether the code switched from people to visits. Recompiling the paper cannot repair the wrong unit.</p></details>

## Follow the result into the paper

The manuscript reads the generated table with `\input{outputs/table.tex}`. If you have a LaTeX installation, run `pdflatex paper/main.tex` from the project root. Check the PDF itself. Confirm the numerator, denominator, column headings and note. A manually typed sentence elsewhere in a manuscript needs a separate check.

~~~text
Trace the corrected register to each output and the final PDF.
List the files actually rebuilt. Flag any manually typed values.
Do not edit generated files or infer success from their presence.
~~~

A failed run may leave old outputs on disk. Rebuild in a clean directory and verify the command’s exit status before circulating a draft. [Prepare a clean package](package-a-study.md).
