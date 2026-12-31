---
id: research.recipe.inspect-a-package
title: Inspect a replication package before running it
description: Trace a reported wait time to a missing input before running code.
section: recipes
order: 30
level: beginner
topics:
- replication
- python
aliases:
- missing replication data
literals: []
requires: []
related:
- research.handbook.verify
downloads:
- practice/wait-study/README.md
- practice/wait-study/clean.py
- practice/wait-study/table.py
- practice/wait-study/table1.csv
- practice/invented/visits.csv
---

# Inspect a replication package before running it

**Reading only.** A replication package is the set of files behind a study. Make a short map from an input to one reported number and identify what would prevent someone from rebuilding it.

## Start with the number

The fictional paper says, “Average waiting time was 12 minutes.” Your coauthor sends four files. These are all the relevant contents. The repository includes the same incomplete practice folder under `practice/wait-study/`.

**README.md**

~~~text
Use Python 3. Read data/visits.csv from the study folder.
Run clean.py, then table.py. The final file is table1.csv.
Each wait is recorded in seconds. Each row is one visit.
~~~

**clean.py** reads one column and changes the unit.

~~~python
import csv
from pathlib import Path
with open("data/visits.csv", newline="") as f:
    seconds = [int(row["wait_s"]) for row in csv.DictReader(f)]
Path("minutes.txt").write_text("".join(f"{s/60}\n" for s in seconds))
~~~

**table.py** reads the intermediate file and writes a result.

~~~python
from pathlib import Path
values = [float(x) for x in Path("minutes.txt").read_text().splitlines()]
mean = sum(values) / len(values)
Path("table1.csv").write_text(f"mean_minutes\n{mean:.1f}\n")
~~~

**table1.csv**

~~~text
mean_minutes
12.0
~~~

## Work backwards

Start with the saved output. Find which line writes it. Then find each input to that line, continuing until you reach source data. A filename tells you where to look. The read and write operations show how the pieces connect.

| Artifact | What the text establishes | Present in the four files? |
|---|---|---|
| table1.csv | table.py writes a mean rounded to one decimal | Yes |
| minutes.txt | clean.py can create it from seconds | No |
| data/visits.csv | clean.py needs a column named wait_s | No |

<fieldset class="quiz"><legend>What prevents a fresh run?</legend>
<div><label><input type="radio" name="quiz-inspect-a-package"> The original visits file is missing.</label><p class="ok"><b>Yes.</b> The very first read would fail. Request the correct data version or access instructions.</p></div>
<div><label><input type="radio" name="quiz-inspect-a-package"> The temporary minutes file is missing.</label><p><b>Look again.</b> The first script is meant to create it.</p></div>
<div><label><input type="radio" name="quiz-inspect-a-package"> There is no way to identify the units.</label><p><b>Look again.</b> The README states seconds and the script divides by 60.</p></div>
</fieldset>

## Send a precise request

~~~text
I found table1.csv with 12.0 minutes. I traced it through
table.py and clean.py, but data/visits.csv is absent.
Which version generated this table, and where can an authorized
reader obtain it? How were repeat visits and missing times handled?
~~~

An assistant can help with longer projects. Ask it to cite the line that reads or writes each file, list any missing input and distinguish a step it inferred from one it actually ran. Start with read-only access. Inspect scripts before deciding to run them in a separate copy.

## Check a smaller claim

The repository also has a separate **invented** input with 600 and 840 seconds. Do the conversion by hand. The visits took 10 and 14 minutes. Their mean is 12 minutes.

<details><summary>If the practice run also returns 12, have you reproduced the paper?</summary><p>No. Another pair, 9 and 15 minutes, also averages 12. A match on invented inputs checks a calculation. It cannot identify which visits the paper used. A rounded value hides still more variation.</p></details>

**What to record.** “I inspected the pipeline. A fresh run on the original sample is blocked by the missing visits file. The unit conversion works on a two-row illustration.” If you later receive the original, compare your result with the saved table in a separate folder and keep both versions.

[Check the evidence behind a run](../handbook/verify.md) · [Read a published replication package with AI](https://econ101.net/ai/walkthroughs/replication.html)

Practice files · [wait-study/README.md](../practice/wait-study/README.md) · [wait-study/clean.py](../practice/wait-study/clean.py) · [wait-study/table.py](../practice/wait-study/table.py) · [wait-study/table1.csv](../practice/wait-study/table1.csv) · [invented/visits.csv](../practice/invented/visits.csv)

Have the original inputs but get a different number? [Check selection and weights separately](reconcile-results.md).
