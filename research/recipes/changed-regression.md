---
id: "research.recipe.changed-regression"
title: "Why did my regression coefficient change?"
description: "Separate a sample change from a model change with three regressions. Reconstruct the comparison in Python and test an AI explanation."
section: "recipes"
order: 150
level: "intermediate"
topics: ["recipes", "research"]
aliases: ["coefficient changed", "regression result changed", "same sample regression"]
literals: []
requires: []
related: ["research.recipe.compare-designs", "research.handbook.research-design"]
downloads: ["practice/regression-check.py"]
---

# Why did my regression coefficient change?

A colleague adds a control and the slope falls. An assistant says the control explained the association. First ask whether the two regressions used the same people.

## Predict which rows disappear

All records are fictional. Hours are weekly study hours, score is a test result and prior is a baseline index.

| ID | Hours | Score | Prior |
|---|---:|---:|---:|
| A | 0 | 10 | 0 |
| B | 1 | 12 | 0 |
| C | 2 | 17 | 1 |
| D | 3 | 19 | 1 |
| E | 4 | 30 | Missing |

If the control is required, E disappears. It also has the highest hours and score. How could you separate dropping E from adjusting for prior performance?

## Fit the bridge model

Estimate the simple regression again on **exactly the rows that enter the controlled regression**. Include an intercept in all three fits. [Run the Python check](../practice/regression-check.py) with NumPy or inspect the numbers here.

| Regression | IDs | Slope on hours |
|---|---|---:|
| Simple, original | A through E | 4.7 |
| Simple, common sample | A through D | 3.2 |
| With prior, common sample | A through D | 2.0 |

The first drop of 1.5 points per hour comes from changing the rows in the simple regression. The next drop of 1.2 comes from including prior on those four observations. This decomposition follows one specified order. It cannot tell us what E’s unobserved baseline was or why it is missing.

## Challenge the explanation

~~~text
Three slopes are 4.7 on A–E, 3.2 on A–D, and 2.0 on A–D with
a baseline control. Identify the single change in each comparison.
What evidence would you need to call the final slope causal?
~~~

The four complete rows fit the controlled model exactly by construction. They are useful for debugging and far too artificial to support a claim about educational policy. In a real project, also compare weights, transformations, fixed effects and the exact IDs. Keep standard errors separate from coefficient changes.

[Check fixed effects](/python/lessons/02-research/06-fixed-effects.html#check-the-remaining-variation) · [Plan the comparison](../handbook/research-design.md)
