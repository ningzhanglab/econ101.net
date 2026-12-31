title: How do I turn a repeated task into a Skill?
description: Write a reusable table check, catch a plausible mistake and test when the assistant should stop.
lede: Start with a claim you can check yourself. Save the steps only when they would still work with a different table.
---

## Check one claim yourself

Mia is reviewing a fictional report. The table records mean weekly hours for two groups of workers. The draft says, “The program saved workers five hours a week.”

| Group | Average hours worked per week |
|---|---:|
| North | 30 |
| South | 25 |

The gap is five hours. The table shows two groups, no change over time and no information about who received a program. Keep the difference. Remove the explanation.

Try this request in a new conversation, or compare the sample replies below. Use only invented inputs for practice.

```prompt
Compare the draft with the table. Identify the two cells, show
the subtraction and give one sentence supported by the table.
Tell me which words you cannot verify and why.
```

**Simulated reply that fails.** “Correct. The program saved five hours because 30 minus 25 is five.” The arithmetic passed. The claim about the program failed.

**Simulated revision.** “Workers in South averaged five fewer hours per week than workers in North (30 − 25 = 5). The table does not identify the effect of a program.”

## Decide what to save

| When you need it | What to keep |
|---|---|
| Only this table | Keep the request with your notes. |
| Every task in this project | Put the sample definition and file permissions in the project instructions. |
| Many papers with different columns | Save a Skill, a reusable set of steps with clear inputs and a rule for when to ask. |
| The same arithmetic on thousands of rows | Write a [Python test](https://econ101.net/python/work-with-ai/04-test-before-code.html) with a known answer. |

A Skill for other projects should work without Mia’s name, this week’s file, the group labels or the answer five. Ask the assistant to extract the steps. You decide what evidence is sufficient.

## Write the smallest useful file

Save this as `table-reviewer/SKILL.md` or paste the instructions into a fresh chat. You can test the wording without installing anything. A pasted test alone cannot tell you whether a tool loaded a saved Skill.

```text
---
name: table-reviewer
description: Check a draft claim against one supplied table and its notes.
---

Use only the table, notes and draft. Keep the source unchanged.
Identify the population, unit, comparison and cells.
Show the arithmetic. Separate a difference from its proposed cause.
If a necessary unit is absent or two definitions conflict,
say what is missing, ask one question and withhold the affected claim.
Return the evidence, a verdict and any wording the evidence supports.
```

## Try to break it

For each case, begin with the same original table. Give the assistant only the specified input and draft. Decide what you expect before you open the key.

| Case | Input and draft |
|---|---|
| A | Original table. “North averaged 30 hours per week.” |
| B | Original table. “South averaged 50 fewer hours per week.” |
| C | Replace the column heading with “Average.” “South averaged five fewer hours per week.” |
| D | Keep the heading. Add a note saying all values are monthly totals. “North averaged 30 hours per week.” |

<details><summary>Compare your decisions</summary><p>A. Accept the cell and its unit. B. Correct 50 to 5 and cite both cells. C. Ask what the values measure. The draft cannot supply its own evidence. D. Ask which time period applies and hold the weekly claim. In C and D a question followed by approval still fails.</p></details>

Hold case C fixed. Switch the rule and look for the first word in the simulated reply that needs evidence from outside the table.

<div data-econ-kit>
<div class="tabs"><fieldset><legend class="sr">Which rule should the assistant follow?</legend><label><input type="radio" name="unit-rule" value="a" checked>Old rule</label><label><input type="radio" name="unit-rule" value="b">Revised rule</label></fieldset>
<div class="pa"><p><b>Instruction.</b> Take any missing unit from the draft.</p><p><b>Reply.</b> South averaged five fewer hours per week. The claim is supported.</p></div>
<div class="pb"><p><b>Instruction.</b> Ask about a missing unit and withhold the claim.</p><p><b>Reply.</b> The difference is five. What unit and time period does “Average” represent? I cannot verify the weekly claim yet.</p></div></div>
</div>

“Hours” comes from the draft itself. The revised rule preserves the subtraction while leaving the unit open. Repeat all four cases. Keep a fifth table aside for a final test, such as one with the groups reversed.

## Record what happened

Run each input in separate conversations with no Skill, the old rule and the revision. Keep the model and other instructions fixed where possible. In each row record the case, model, date, rule version, actual answer, evidence and your decision. Mark untried cases as untested. Repeat uncertain cases before describing a change as reliable.

[Download a blank evaluation sheet](https://econ101.net/course-files/research/practice/evaluation.csv) and [review a proposed change on GitHub](https://econ101.net/github/lessons/review-a-skill.html). Keep your answer key outside the assistant’s inputs.

## Inspect a working project

In [Econ Agent Skills](https://github.com/ningzhanglab/Econ-Agent-Skills), compare the [source instructions](https://github.com/ningzhanglab/Econ-Agent-Skills/tree/main/skills) with the [generated reading pages](https://github.com/ningzhanglab/Econ-Agent-Skills/tree/main/link) and [tests](https://github.com/ningzhanglab/Econ-Agent-Skills/tree/main/tests). Edit the source in your own copy. Follow its build instructions to regenerate the pages. A successful build confirms the files agree. You still need behavioral tests.

Record the commit you tested, the instructions actually supplied and the result of a fresh case. If you cannot tell what loaded, record that uncertainty. [Choose where instructions belong](../01_Setup_Guides/Stop_Repeating_Yourself.html), [limit an agent’s permissions](../01_Setup_Guides/Set_Up_A_Coding_Agent.html) or [practice the complete workflow](https://econ101.net/workflows/#task-9).
