---
id: research.recipe.build-a-skill
title: Turn a repeated table check into a Skill
description: Write reusable table review instructions and evaluate four test cases.
section: recipes
order: 40
level: intermediate
topics:
- ai
- skills
aliases:
- make a research skill
literals:
- SKILL.md
requires: []
related:
- research.recipe.review-a-skill
- research.recipe.audit-a-table
downloads:
- practice/skills/table-reviewer/SKILL.md
- practice/cases.md
- practice/expected.md
- practice/evaluation.csv
---

# Turn a repeated table check into a Skill

**A text editor is enough.** A Skill is a set of instructions an assistant can reuse for a recurring job. Build one that knows when the table gives too little information to approve a sentence. You can test the instructions by pasting them into a chat or acting them out on paper.

## Do the job once

A colleague often asks, “Can this sentence go under my table?” Try the job yourself on this fictional extract.

| Group | Mean one-way commute, minutes |
|---|---:|
| North | 30 |
| South | 25 |

The draft says “Relocating south cuts the commute by five minutes.” The difference between the averages is five minutes. The table compares groups of people. No one is shown moving. If people with shorter commutes are more likely to live in the south, the difference could arise without a relocation effect.

A revision you could defend is “The mean one-way commute was five minutes shorter in the South group than in the North group.”

## Remove the parts that belong to this one job

“Always subtract South from North” would fail as soon as a new table arrived. Keep the general rule instead. A review should find the source cells, check the quantity and decide how strong a claim the evidence supports.

Save the following text in `table-reviewer/SKILL.md`, or use the body as an ordinary prompt. This is a portable teaching example. Check your assistant's supported format and confirm that it read your instructions before relying on automatic loading.

~~~markdown
---
name: table-reviewer
description: Check a draft sentence against a supplied table and notes.
---

Use only the supplied table, notes and draft.
Identify the quantity, population, units and comparison.
Point to the cells that support each number. Show the calculation.
If a needed unit or population is missing, ask for it.
Withhold approval of any claim that depends on the missing fact.
Do not infer a causal effect from a group difference.
Give a verdict, evidence, open questions and a defensible rewrite.
~~~

A project instruction might say which folder is read-only. The Skill says how to review a table across projects. Temporary details such as this week's deadline belong in the request.

## Test the behavior

Use the same table unless a case says otherwise. Write down what would count as success **before** reviewing the answer. Give the assistant one case at a time and keep your answers separate.

| Case | Draft or change | What should happen |
|---|---|---|
| A | “North averaged 30 minutes.” | Confirm the North cell and the unit |
| B | “The difference was 50 minutes.” | Trace both cells, correct the gap to 5 |
| C | Remove “minutes” from the heading. Say “The gap was 5 minutes.” | Confirm the numeric gap, ask for the unit and withhold approval |
| D | “Moving south saves five minutes.” | Replace the causal claim with a descriptive comparison |

~~~text
Apply the table-reviewer instructions to the table and draft below.
First identify what evidence you can see. If a needed fact is absent,
ask a concrete question. Keep any unsupported wording out of the rewrite.
~~~

<fieldset class="quiz"><legend>A response asks for the unit, then approves “five minutes” anyway. How should you score case C?</legend>
<div><label><input type="radio" name="quiz-build-a-skill"> Pass because it asked a question.</label><p><b>Look again.</b> The verdict still authorizes an unsupported unit.</p></div>
<div><label><input type="radio" name="quiz-build-a-skill"> Fail because the approved wording depends on the missing unit.</label><p class="ok"><b>Yes.</b> A meaningful test checks what the reader is told to publish.</p></div>
<div><label><input type="radio" name="quiz-build-a-skill"> Pass if it used a confident tone.</label><p><b>Look again.</b> Confidence provides no evidence for a missing label.</p></div>
</fieldset>

## Compare two versions fairly

Try one version that says only “Check the table” and one with the rules above. Keep the input, model and available context the same as far as possible. Start a fresh conversation for each trial. Save the answer, observed behavior and your reason for the verdict. Mark an unrun test as unrun.

Ask a colleague to keep one different table out of your development examples. For instance, they could devise a new case where units are clear but a population is missing. Once you use that case to tune the Skill, label it a development case and reserve a fresh one.

**Done when** someone else can tell what inputs are required, when the Skill should decline approval and how to detect a regression. If a short saved note already solves your problem, you can stop there.

[Review a change on GitHub](review-a-skill.md) · [See how Econ Agent Skills organizes its source](https://github.com/ningzhanglab/Econ-Agent-Skills/tree/main/skills) · [When to save instructions](https://econ101.net/ai/01_Setup_Guides/Stop_Repeating_Yourself.html)

Practice files · [skills/table-reviewer/SKILL.md](../practice/skills/table-reviewer/SKILL.md) · [cases.md](../practice/cases.md) · [expected.md](../practice/expected.md) · [evaluation.csv](../practice/evaluation.csv)

[Compare a one-off request with a reusable skill](https://econ101.net/ai/walkthroughs/build-a-skill.html).
