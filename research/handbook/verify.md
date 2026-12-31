---
id: research.handbook.verify
title: What have I actually verified?
description: Test a repeated result against a counterexample and check convergence.
section: handbook
order: 40
level: intermediate
topics:
- replication
- python
aliases:
- small steps large residual
literals: []
requires: []
related:
- research.recipe.test-before-code
- research.recipe.audit-a-table
downloads:
- practice/market.py
---

# What have I actually verified?

A colleague runs your code on another computer and gets the same number. That is evidence that the calculation can be repeated. To check whether it answers the question, find one case where a plausible mistake would change the answer.

## One passenger changes buses

A transit agency wants to count completed journeys. For this fictional exercise, every row is one boarding. A journey ID stays the same across transfers, is unique to that journey and is never reused in the file. Every listed journey is complete.

| Boarding | Journey ID | Route |
|---|---|---|
| 1 | J7 | Blue |
| 2 | J7 | Green |
| 3 | J8 | Green |

An old script counts rows. It returns 3 on your laptop and 3 in a clean copy of the project. A simulated assistant writes, “Three passenger journeys, independently verified.”

Follow the tickets. The passenger on J7 boarded twice to complete one journey. J8 accounts for another. Two journeys generated three boardings. We cannot even tell whether the same person made both journeys. The file has no passenger identifier.

## Design a check that could fail

Write down the answers before asking for code. A useful **benchmark** is a result you can establish another way. Here you can trace the trips by hand.

| Test case | Expected journeys | What a row counter returns |
|---|---:|---:|
| Two trips, no transfer, IDs J1 and J2 | 2 | 2 |
| One trip, two buses, IDs J1 and J1 | 1 | 2 |
| No records in a valid daily file | 0 | 0 |

The first test feels reassuring and misses the mistake. The second separates the two rules. A program that passes the first and third can still overstate demand for journeys on a network with many transfers.

Try one more input. A row has a missing journey ID. A count of distinct known IDs cannot tell you whether this row extends a known trip or adds another. Flag it and report the unresolved count. Do not silently discard the row.

## Keep separate lines of evidence

| Check | Record | What remains open |
|---|---|---|
| Execution | Script finished and wrote 3 | Did it count the intended unit? |
| Reproduction | Fresh copy also wrote 3 | A shared coding error would repeat |
| Independent benchmark | Hand trace gives 2 | Is the ID convention valid in the full data? |
| Corrected implementation | Counting distinct IDs gives 2 here | What happens at midnight or across agencies? |
| External comparison | No comparable agency figure supplied | Agreement with official totals is untested |

If a check fails, save that result. Record which implementation failed, explain the change and repeat the original check. If the team changes a definition, preserve the previous definition and report which figures are affected.

## Ask for an audit someone can read

~~~text
I want completed journeys. Each row is a boarding.
J7 appears on Blue and Green. J8 appears on Green.
The old script counts rows and returns 3.

Trace each journey, state what the script counts, and propose
a test that would catch an accidental return to row counting.
Separate what you derived by reading from what you ran.
Do not claim access to any files or totals I have not supplied.
~~~

A useful audit might end with this sentence. “On the three-row example I traced two journeys. The old result of three counts boardings. I have not checked the ID rules in the full file.” An assistant that only saw the excerpt cannot certify that a clean run took place.

## Go deeper: the solver stopped

The same mistake appears in computational research. A program can meet its stopping rule while missing the economic target. Take a market where excess demand, in units of goods, is $f(p)=10-p$ at price $p$ in dollars. Demand equals supply when $f(p)=0$, so the known clearing price is $10$ dollars.

Suppose the program starts at zero and nudges the price up by one millionth of the excess demand each round. With adjustment coefficient $\lambda=0.000001$ in dollars per unit, it uses

$$p_{t+1}=p_t+\lambda f(p_t).$$

The first move is only $0.00001$ dollars. A step threshold of $0.0001$ dollars would stop the program immediately. Yet $f(p_1)=9.99999$ units of demand remain unfilled. This value is the **residual**, the amount by which the equation still fails.

<fieldset class="quiz"><legend>What does the small first step establish?</legend>
<div><label><input type="radio" name="quiz-verify"> The price changed little under this update rule.</label><p class="ok"><b>Yes.</b> A tiny adjustment can cause that even far from equilibrium.</p></div>
<div><label><input type="radio" name="quiz-verify"> The market is close to clearing.</label><p><b>Look again.</b> Check the amount of unsatisfied demand directly.</p></div>
<div><label><input type="radio" name="quiz-verify"> The price must be close to 10 dollars.</label><p><b>Look again.</b> The new price is only 0.00001 dollars.</p></div>
</fieldset>

Report the residual in its own units, the price change, the number of iterations and the reason the procedure stopped. Choose tolerances suited to the decision. If the equation is rescaled by 100, its root stays put while its residual at a given price becomes 100 times larger. A residual threshold needs a scale.

The optional Python file `practice/market.py` reproduces this example. The [Python convergence guide](https://econ101.net/python/topics/not-converging.html) has additional diagnoses.

[Design a test before coding](../recipes/test-before-code.md) · [Trace a claim back to a table](../recipes/audit-a-table.md)

Practice files · [market.py](../practice/market.py)

[Check the remaining shortage after a solver stops](https://econ101.net/python/topics/residual-vs-step.html).

Next, [let a coauthor rebuild one result](handoff.md). If the program runs but the figure differs, [trace the first disagreement](../recipes/reconcile-results.md).
