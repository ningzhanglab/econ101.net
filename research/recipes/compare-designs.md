---
id: "research.recipe.compare-designs"
title: "Which research design fits the question?"
description: "Compare self-selection with a lottery and distinguish the effect of an offer from the effect of taking it up."
section: "recipes"
order: 120
level: "intermediate"
topics: ["recipes", "research"]
aliases: ["compare research designs", "selection bias", "instrumental variables", "intention to treat"]
literals: []
requires: []
related: ["research.handbook.research-design", "research.recipe.changed-regression"]
downloads: ["practice/analysis-plan.md"]
---

# Which research design fits the question?

A city offers a training course. People who attend earn more a year later. Should the city expand the offer? Write down who made the decision to attend and who decided which people received invitations.

## Compare two designs

**Design A.** Attendees earn 80 more per week than nonattendees. People with more flexible schedules may attend more often and also work more hours. The comparison mixes training with other differences.

**Design B.** In a fictional lottery, half the eligible people receive invitations. Invitees earn 30 more per week on average. Attendance is 60% among invitees and 20% among others.

<fieldset class="quiz"><legend>With genuine random invitations, complete follow-up and no spillovers, which comparison addresses expanding offers in this population?</legend>
<div><label><input type="radio" name="quiz-design"> The 80 gap among those choosing to attend.</label><p><b>Look again.</b> People choose attendance. The lottery did not assign attendance itself.</p></div>
<div><label><input type="radio" name="quiz-design"> The 30 gap by invitation status.</label><p class="ok"><b>Yes.</b> Keep everyone in the group originally assigned, including people who declined.</p></div>
<div><label><input type="radio" name="quiz-design"> Only invited people who attended.</label><p><b>Look again.</b> You have selected participants after assignment and lost the randomized comparison.</p></div>
</fieldset>

## What would the ratio mean?

The invitation changes attendance by 0.40. Dividing the earnings gap by this change gives 75 per week. For a binary invitation and binary attendance, a local causal interpretation needs additional assumptions. The invitation must affect earnings only through attendance, and nobody may be induced to stay away by being invited. Under those conditions and the lottery assumptions, the ratio targets people whose attendance the invitation changes.

If the invitation also provides job leads, that direct channel threatens the ratio’s interpretation. The effect of the invitation package may still answer the city’s question.

## Ask for a counterargument

~~~text
Compare an 80 weekly earnings gap by attendance with a 30 gap
by randomized invitation. Attendance is 60% versus 20%.
For each comparison state the population, assignment mechanism
and one way the interpretation could fail. Do not choose by size.
~~~

Save the chosen comparison, uncertainty you still need and the direct-channel concern in the [analysis plan](../practice/analysis-plan.md). [Check attrition before estimating](../handbook/research-design.md).
