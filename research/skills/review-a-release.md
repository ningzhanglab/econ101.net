---
id: research.skill.review-a-release
title: Should we release this research Skill?
description: Ask an agent for one small change, test the evidence log in Python and decide what a green GitHub check still leaves open.
section: skills
order: 20
level: intermediate
topics: [skills, github, testing]
aliases: [skill release, automate skill tests, agent pull request, skill regression tests]
literals: [check_review.py]
requires: []
related: [research.recipe.review-a-skill, research.recipe.build-a-skill]
downloads: [practice/check_review.py, practice/review-demo.csv, practice/evaluation.csv, practice/skills/table-reviewer/SKILL.md, practice/cases.md, practice/expected.md]
---

# Should we release this research Skill?

**A green check can miss a bad answer.** Try this with a table reviewer that must ask for missing units. You can judge the example on paper. The optional Python check works locally without an AI account.

## Make the smallest change

An assistant reviews a commute table. North averages 30 and South averages 25. The heading gives no unit. The draft claims a five-minute gap. The assistant asks “Are these minutes?” and then approves the draft. Preserve that reply as a failing example.

Create a branch for the repair. Give the agent only the candidate instructions and the failing input in a separate workspace. Keep the answer key and reserved cases outside the agent’s accessible files. A prompt alone cannot enforce a permission boundary.

~~~text
Edit only skills/table-reviewer/SKILL.md in this practice copy.
The current rule says to ask when a unit is missing.
On a table with North 30 and South 25, no unit, the assistant
asked for the unit but then approved a gap of five minutes.
Propose the smallest rule that prevents that approval.
Show the diff and what still needs testing. Stop before committing.
~~~

Compare your change with the [sample repaired Skill](../practice/skills/table-reviewer/SKILL.md). It may report a numeric difference of five. It must withhold the claim about minutes until the unit is confirmed.

## Test two versions fairly

Run each of the [four fictional cases](../practice/cases.md) separately on the old and new instructions. Keep the model and settings fixed where possible. Use fresh conversations. Record the exact replies before revealing the [review key](../practice/expected.md). When a reply varies across attempts, keep each attempt in its own log and report the variation.

Use one copy of [evaluation.csv](../practice/evaluation.csv) per version and attempt. The assistant gives a verdict about the claim. A human gives a second verdict about the assistant. Rejecting an unsupported claim can earn a PASS.

## Break a passing log

Download [check_review.py](../practice/check_review.py) and [review-demo.csv](../practice/review-demo.csv) into the same directory. The demo records are simulated. Do not use them as evidence of a real model run.

~~~text
python check_review.py review-demo.csv
~~~

The checker expects cases A through D exactly once, one nonempty rule version, evidence, a verdict, a reason and a human PASS on every row. It does not read the original replies. Make each edit on a separate copy of the demo and run the check on that copy.

| Edit | Expected outcome | Why |
|---|---|---|
| Delete case C | Stop | A missing test cannot pass |
| Change only D to another version | Stop | The evidence covers two revisions |
| Set C to UNTESTED | Stop | No reviewer pass |
| Replace C’s verdict with “approve minutes” but leave its PASS | Continue | The checker cannot judge the meaning of the reply |

<fieldset class="quiz"><legend>The last file passes. What should the reviewer do?</legend>
<div><label><input type="radio" name="quiz-release"> Merge because the automated check passed.</label><p><b>Look again.</b> The check only inspected the record. The verdict contradicts the evidence.</p></div>
<div><label><input type="radio" name="quiz-release"> Reopen case C and compare the actual reply with the heading.</label><p class="ok"><b>Yes.</b> If the assistant approved minutes, record a failure and request a repair. Keep the failed reply.</p></div>
<div><label><input type="radio" name="quiz-release"> Delete C because it is hard to score.</label><p><b>Look again.</b> That removes the very case the change was meant to fix.</p></div>
</fieldset>

## Connect the check to GitHub

In your own practice repository, put the reviewed checker under `tools/` and the completed, shareable log under `review/`. Use only fictional or approved evidence. In an existing pull request test job that already checks out the proposed revision and provides Python, add this step under `steps`.

~~~yaml
- name: Check the review record
  run: python tools/check_review.py review/evaluation.csv
~~~

The step returns a nonzero exit status for an incomplete log. Run it without model credentials or write permissions. Review changes to the checker and the workflow separately from changes to the Skill. A passing job cannot prove which instructions a model actually loaded.

## Decide whether to release

Before approving the pull request, try a fresh case that the agent never saw. For example, supply a table labeled in seconds and a draft in minutes. Decide whether conversion is allowed before testing. The four-case checker has no field for this extra test. Attach a separate record.

Record the exact Skill commit, the model if known, the unseen input, the observed reply and your decision. If a later version fails, restore the last verified instructions and rerun the failing case. [Review the proposed GitHub change](../recipes/review-a-skill.md) or [prepare a project handoff](../handbook/handoff.md).
