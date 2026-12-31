---
id: research.recipe.audit-a-table
title: Check a sentence against a results table
description: Check the units, population and interpretation of a reported difference.
section: recipes
order: 70
level: beginner
topics:
- tables
- writing
aliases:
- weighted group mean
literals: []
requires: []
related:
- research.recipe.build-a-skill
- research.handbook.verify
downloads: []
---

# Check a sentence against a results table

**No software.** Trace the number, the population and the claim separately. You can keep a correct difference while changing almost every other word in the sentence.

## Read the draft before doing any arithmetic

A fictional training program sends you this table. Each person answered once. The means shown are exact for this exercise.

| Group | Survey respondents | Mean study hours per week |
|---|---:|---:|
| A | 40 | 6 |
| B | 20 | 4 |

The note reads, “Respondents reported their own study time.” There is no information about assignment to groups, total enrollment or earlier study habits.

**Draft.** “The training caused all enrollees to study two extra hours a week.”

Try an edit. Keep the number two if you can justify it. Underline every word that would require another source.

## Trace three separate claims

| Check | Evidence | Editorial decision |
|---|---|---|
| How large is the gap? | Six minus four is two hours per week | Keep the size and direction |
| To whom does it apply? | 40 and 20 survey respondents | Restrict the sentence to respondents |
| Did training cause it? | Only two group averages are shown | Describe the comparison. Remove the causal verb |

**One defensible sentence.** “Among survey respondents, Group A reported an average of six hours of study a week, two hours more than Group B.”

The phrase “two extra hours” could also imply that the same people increased their study time. No earlier measure is supplied. Even a difference between two means tells you little about what happened to each individual.

## Ask AI to show its evidence

~~~text
Use only the supplied table, note and draft.
For each claim, identify the supporting cells or write “missing”.
Check units, people, direction, timing and causal language separately.
Give one sentence we can publish and two questions still open.
Do not infer how the groups were formed.
~~~

**Simulated answer.** “The training appears to have increased study time by two hours among respondents.” This version fixes the population and adds caution. It still implies an effect. One possible explanation is that people who already studied more were more likely to enter Group A. Ask how groups were formed and which enrollees responded.

## What is the average across both groups?

<fieldset class="quiz"><legend>You want every respondent to count once. Which average should you use?</legend>
<div><label><input type="radio" name="quiz-audit-a-table"> 5 hours.</label><p><b>Look again.</b> This gives the two groups equal weight although A has twice as many people.</p></div>
<div><label><input type="radio" name="quiz-audit-a-table"> About 5.33 hours.</label><p class="ok"><b>Yes.</b> The 40 people in A contribute twice the weight of the 20 people in B.</p></div>
<div><label><input type="radio" name="quiz-audit-a-table"> 6 hours.</label><p><b>Look again.</b> That describes Group A alone.</p></div>
</fieldset>

For each group, multiply its mean by the number of people it represents. The two groups contribute 240 and 80 hours, respectively. Divide their 320 hours by the 60 respondents.

$$\bar{h}=\frac{40\times6+20\times4}{40+20}=\frac{16}{3}\approx5.33.$$

Here $\bar{h}$ is the mean weekly study time across respondents. Five hours would be appropriate if the question explicitly gave each group equal weight. Neither number automatically describes all enrollees.

<details><summary>What changes if the table rounded each mean?</summary><p>The pooled result would also be approximate. More decimal places in the calculation cannot recover the original totals. Ask for unrounded means or group totals before quoting precise digits.</p></details>

**Leave a record.** Save the table version, your evidence for the difference, the revised sentence and the two open questions. If a later table changes the means, you now know which sentence to revisit.

[Make this check reusable](build-a-skill.md) · [What have I verified?](../handbook/verify.md)
