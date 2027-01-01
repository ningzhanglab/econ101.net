---
id: research.recipe.rebuild-a-published-result
title: Can I reproduce a published employment estimate?
description: Rebuild two rows of Card and Krueger’s employment table. Find out why a close estimate and a matched estimate deserve different labels.
section: recipes
order: 90
level: intermediate
topics: [replication, employment, python]
aliases: [card krueger, difference in differences, reproduce a paper, published table]
literals: [public.dat]
requires: []
related: [research.recipe.reconcile-results, research.handbook.handoff]
downloads: [practice/table3/rebuild.py, practice/run-record.md]
---

# Can I reproduce a published employment estimate?

**Try it with four numbers.** Where did employment rise more after New Jersey raised its minimum wage? A before-and-after comparison for New Jersey alone leaves out what was happening nearby.

Open [Card and Krueger (1994), Table 3, page 780](https://davidcard.berkeley.edu/papers/njmin-aer.pdf#page=9). Use the state columns only. The unit is full-time equivalent employment per fast-food store. A part-time employee contributes half a unit. Full-time employees and managers each contribute one.

## Predict the sign

| State | Before | After |
|---|---:|---:|
| New Jersey | 20.44 | 21.03 |
| Pennsylvania | 23.33 | 21.17 |

Subtract before from after in each state. Subtract the Pennsylvania change from the New Jersey change. Write down the answer before checking row 3, column (iii).

<details><summary>Check both directions</summary><p>New Jersey rises by 0.59. Pennsylvania falls by 2.16. Subtracting a fall gives a positive difference of 2.75. You can also compare the state gaps. The gap moves from −2.89 to −0.14, again a change of 2.75. Both routes use the same rounded means.</p></details>

The paper reports **2.76**. Rounding the four means could introduce a difference this size. To see why, each mean could be off by up to 0.005 and all four errors could reinforce one another. That possibility alone does not explain a discrepancy in a calculation from individual records.

## Choose the sample before you run

Row 3 uses every store with usable employment in each wave. Row 4 restricts both waves to stores with usable employment at both dates. In this exercise a store occupies one line with two sets of columns.

<fieldset class="quiz"><legend>Pennsylvania has 77 usable stores at each date. Must the same stores appear twice?</legend>
<div><label><input type="radio" name="quiz-paper"> Yes, because the totals match.</label><p><b>Look again.</b> A newly usable observation can replace one that becomes missing.</p></div>
<div><label><input type="radio" name="quiz-paper"> Check both employment fields on each store record.</label><p class="ok"><b>Yes.</b> Only 75 Pennsylvania records have usable employment twice in the practice run.</p></div>
<div><label><input type="radio" name="quiz-paper"> Replace every missing value with zero.</label><p><b>Look again.</b> That treats an unknown headcount as evidence that nobody worked there.</p></div>
</fieldset>

## Run an independent calculation

1. Download [rebuild.py](../practice/table3/rebuild.py). It uses only the Python standard library. Read it before running it.
2. Get the 1994 data set from [David Card’s data page](https://davidcard.berkeley.edu/data_sets). Extract the fixed-width file and read the codebook. To use the exact input inspected here, open the [versioned public.dat mirror](https://github.com/brycewang-stanford/Auto-Empirical-Research-Skills/blob/75d432aea0d1bd8e65f5e0d018a5344dfecd1630/demo-notebooks/card-krueger-1994/data/public.dat) and download the raw file. Record which source you used. The course does not bundle the data.
3. Put the file beside the script. Keep its column spacing intact. In that directory run the following command with Python 3.9 or later. Match the filename’s capitalization.

~~~text
python rebuild.py public.dat
~~~

Check the release as well as the filename. The [author’s archive notes](https://davidcard.berkeley.edu/readme/njmin-readme.txt) associate the files with chapter 2 of *Myth and Measurement*. The data page links them to the article. Neither reference establishes that our mirror is the exact file used to produce the journal table.

The script reads 410 records. It uses column 9 for the state. Full-time, part-time and manager fields start at columns 26, 32 and 38 in the first wave and 122, 128 and 134 in the second. Each field spans five characters. A blank or a dot makes that wave’s employment missing. Recorded zeros remain zeros. Compare with the [codebook](https://github.com/brycewang-stanford/Auto-Empirical-Research-Skills/blob/75d432aea0d1bd8e65f5e0d018a5344dfecd1630/demo-notebooks/card-krueger-1994/data/codebook).

## Compare the results

Set the check first. Round the independently calculated difference to two decimals and compare with column (iii). Keep extra digits for diagnosis.

| Table 3 sample | NJ before and after | PA before and after | Mirror run | Paper | Check |
|---|---|---|---:|---:|---|
| Row 3, all available | 321 and 319 | 77 and 77 | 2.753606 | 2.76 | Differs at two decimals |
| Row 4, balanced | 309 and 309 | 75 and 75 | 2.750000 | 2.75 | Matches at two decimals |

The all-available result rounds to 2.75 even using the store records. The reason for the remaining gap is unresolved. Check the data release, the included records and the authors’ calculation before attributing the discrepancy to rounding or an error in the paper. Keep the original mismatch visible. Substituting row 4 changes the sample.

This is an independent implementation using a public mirror. We have not verified byte identity with the authors’ archive, rerun their statistical program or reproduced the standard errors.

## Review an AI explanation

~~~text
A paper reports 2.76 for all available observations and 2.75
for a balanced sample. My independent estimates are 2.753606
and 2.750000 respectively. Compare at two decimal places.
Keep the sample labels fixed. Separate observed discrepancies
from possible causes. List the evidence needed to test each cause.
Do not change the calculation to produce a match.
~~~

Reject an answer that calls the two estimates identical because they share a sign. Record each row separately in the [run record](../practice/run-record.md).

Employment per store rose in New Jersey relative to Pennsylvania in these comparisons. To interpret the difference as a policy effect, we would need reason to believe that the states would otherwise have followed parallel trends. Changes in which stores respond could also affect the comparison. Two dates alone cannot establish the missing counterfactual.

[Practice on a smaller table](reconcile-results.md) · [Check the variation left by fixed effects](/python/lessons/02-research/06-fixed-effects.html#check-the-remaining-variation)
