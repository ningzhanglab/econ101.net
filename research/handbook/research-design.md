---
id: "research.handbook.research-design"
title: "Which research decisions should I make before looking at results?"
description: "Plan a comparison, specify a robustness check and record how a decision changes the claim a reader can defend."
section: "handbook"
order: 80
level: "intermediate"
topics: ["handbook", "research"]
aliases: ["research design", "analysis plan", "robustness check", "pre analysis plan"]
literals: []
requires: []
related: ["research.handbook.start", "research.recipe.compare-designs", "research.recipe.changed-regression"]
downloads: ["practice/analysis-plan.md"]
---

# Which research decisions should I make before looking at results?

A tutoring program launches in four schools. The principal asks whether the program helped. You can obtain attendance registers and a test at the end of the term. Before fitting a model, finish this sentence. “I want to compare these pupils with these other pupils because …”

## Define a claim before choosing a tool

A description of attendees needs a roster. A comparison of attendees and nonattendees needs both groups. A claim about the effect of offering tutoring needs a credible account of what would have happened without the offer. Choosing a method by the strength of its result makes this distinction hard to recover later.

| Decision | Example to write down |
|---|---|
| Target population | Everyone eligible on the day invitations went out |
| Outcome | End-of-term score on the common assessment |
| Comparison | Invited versus uninvited, if invitations were randomly assigned |
| Missingness | Tabulate unavailable scores separately in both groups |
| Stop condition | Invitation records cannot be linked to the original roster |

If invitations followed teacher recommendations, the random-assignment argument fails. Preserve the descriptive comparison and revise the claim. A new control variable cannot establish how invitations were allocated.

## Plan one way to be wrong

Suppose 10 of 50 invited pupils and 2 of 50 others lack scores. An assistant proposes dropping incomplete records. Write the response rates by group before agreeing.

<details><summary>Compare your first diagnostic</summary><p>The rates are 80% and 96%. A comparison of observed scores excludes a larger share of invited pupils. Even a genuine invitation lottery cannot guarantee that the pupils with observed scores remain comparable.</p></details>

For scores between 0 and 100, ask how the comparison changes under extreme values for the missing results. If observed means are 75 for the 40 invited pupils and 70 for the 48 others, the invited mean for all 50 could range from 60 to 80. The other mean could range from 67.2 to 71.2. The difference could run from −11.2 to 12.8 points. The sign is unresolved without further assumptions.

## Ask AI for a challenge

~~~text
We invited 50 pupils and did not invite 50 others.
Observed scores: 40 invited pupils average 75, 48 others average 70.
Scores range from 0 to 100. Give lower and upper group means.
Show the assignments of missing scores that minimize and maximize
the difference. List assumptions needed for a causal interpretation.
Leave the primary comparison unchanged.
~~~

## Freeze the plan and keep amendments

Save the [analysis plan](../practice/analysis-plan.md) before inspecting the estimates. Record a date and version. For a later change keep the previous choice, the evidence you had already seen and the output affected. Distinguish a planned check from a new exploratory analysis. A dated file alone cannot establish formal preregistration.

[Compare two designs](../recipes/compare-designs.md) · [Diagnose a changed coefficient](../recipes/changed-regression.md) · [Respond to a referee](../recipes/respond-to-review.md)
