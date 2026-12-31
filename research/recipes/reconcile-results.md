---
id: research.recipe.reconcile-results
title: Why does my result differ from the paper?
description: Trace a mismatch to the sample or the weights. Reproduce a published cell, check it by hand and report an extension separately.
section: recipes
order: 80
level: intermediate
topics: [replication, data, weights]
aliases: [my numbers do not match, replication mismatch, mean of ratios, ratio of totals]
literals: []
requires: []
related: [research.recipe.inspect-a-package, research.handbook.handoff]
downloads: [practice/output-study/plants.csv, practice/output-study/reproduce.py, practice/run-record.md]
---

# Why does my result differ from the paper?

**Start on paper.** A fictional report gives 22 units per worker. A coauthor gets 20 using the same two plants. Before changing any code, ask who gets equal weight. You can settle this example with a pencil.

## Fix the target

Table 1 reports total units produced last week divided by total workers at the core plants. The pilot plant had a different reporting protocol. Its figures are included here for a separate sensitivity calculation.

| Plant | Sample | Workers | Units produced |
|---|---|---:|---:|
| A | Core | 2 | 20 |
| B | Core | 3 | 90 |
| C | Pilot | 5 | 60 |

Write the included IDs, total output and number of workers. Divide only after you have those three answers. The file contains plant totals. It cannot tell you how much any individual worker produced.

<details><summary>Compare your calculation</summary><p>A and B produced 110 units with five workers. The reported ratio is 22 units per worker. A produced 10 per worker and B produced 30. Giving each plant one vote gives 20.</p></details>

## Find the first difference

An assistant returns this simulated explanation. “The same plants appear in both files, so the difference must be rounding.” Ask for the intermediate calculations.

<fieldset class="quiz"><legend>Both runs show A and B, 110 units and five workers. Which check separates the two calculations?</legend>
<div><label><input type="radio" name="quiz-weights"> Print more decimals.</label><p><b>Look again.</b> Both results are exact whole numbers here. The difference appears before formatting.</p></div>
<div><label><input type="radio" name="quiz-weights"> Inspect the weight on plant B.</label><p class="ok"><b>Yes.</b> B gets three fifths of the weight in the reported ratio and one half in the coauthor’s average.</p></div>
<div><label><input type="radio" name="quiz-weights"> Include C to increase the sample.</label><p><b>Look again.</b> Adding the pilot changes the target population. It cannot resolve the mismatch on A and B.</p></div>
</fieldset>

A useful test needs unequal plant sizes **and** different output per worker. With equal sizes, both methods give the same answer. With identical productivity, even very different sizes cannot reveal the mistake.

## Run and check independently

For the optional run, save [plants.csv](../practice/output-study/plants.csv) and [reproduce.py](../practice/output-study/reproduce.py) together. Open a terminal in that folder. Use Python 3. The script only reads the nearby practice file.

~~~text
python reproduce.py
~~~

Expected output follows. If your first line differs, check the sample before looking at the weights.

~~~text
Core IDs: ['A', 'B']
Units and workers: 110 5
Table 1, output per worker: 22.0
~~~

For an independent calculation from the table, give plant A two votes at 10 and B three votes at 30. Average those five numbers. This checks the aggregation rule using a different calculation. Both routes still rely on the same reported inputs. Neither checks the plants’ original records.

## Change one decision at a time

| Calculation | Plants | Result | What it measures |
|---|---|---:|---|
| Original run | A, B | 22 | Total output per worker in the core sample |
| Equal plant weights | A, B | 20 | Average productivity of a core plant |
| Include the pilot, keep worker weights | A, B, C | 17 | Combined output per worker under two protocols |

The last row uses 170 units and ten workers. Keep it in a separate output and flag the protocol difference. Including C lowers the combined ratio. These records cannot establish that joining the pilot lowered productivity.

## Ask an assistant to audit the disagreement

~~~text
Table 1 uses total output divided by total workers at core plants.
Rows are plant, status, workers, output:
A core 2 20
B core 3 90
C pilot 5 60
A colleague averaged the core plant ratios instead.
Show the IDs, weights and intermediate values in both calculations.
Name the first disagreement and invent an input where it disappears.
Do not overwrite either result. Label anything you did not run.
~~~

Keep the first differing step in a [run record](../practice/run-record.md). A useful review comment is “Both programs select the same plants. One averages two plant ratios. The table gives each worker equal weight. Keep the plant average under a separate heading.”

[Inspect a package with missing files](inspect-a-package.md) · [Hand the result to a coauthor](../handbook/handoff.md) · [Check whether a merge duplicated people](/python/topics/duplicate-keys.html)

Ready for a published result? [Compare two samples in Card and Krueger’s Table 3](rebuild-a-published-result.md).
