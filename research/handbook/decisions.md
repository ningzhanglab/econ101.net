---
id: research.handbook.decisions
title: When should an AI agent stop and ask?
description: Set limits for an agent when two interview rules disagree.
section: handbook
order: 30
level: beginner
topics:
- ai
- decisions
aliases:
- when to stop and ask
- stop point
- agent stop point
- when should AI ask me
literals: []
requires: []
related:
- research.handbook.verify
- research.recipe.review-a-skill
downloads:
- practice/decision.md
---

# When should an AI agent stop and ask?

Give the assistant permission to investigate a disagreement. Keep the decision with the person responsible for the study whenever the choice changes who gets counted, what a measure means or which files may be changed.

## Two people read the same interview

Imagine you are studying attendance at evening classes. A **codebook** tells the team how to assign labels to statements. Two versions in your folder use the same label, “transport barrier,” with different meanings.

| File | Rule for assigning the label |
|---|---|
| Guide A | Count only an explicit lack of transport |
| Guide B | Count lack of transport or an unaffordable fare |

Two fictional interview excerpts are waiting to be coded.

- **K.** “There was no bus after my shift.”
- **M.** “There was a bus, but the ticket cost more than I could spare.”

An **agent** is an assistant that can take actions, such as reading files or editing a table. You tell one to finish the coding. It sees a newer modification date on Guide B. Is that enough to use it?

The date tells you when a file changed. It tells you nothing about whether the study adopted the change. Ask for a comparison first. A chat assistant can do the same comparison if you give it these excerpts.

## Write a stopping rule before starting

~~~text
Use only the two guides and excerpts supplied here.
Compare each excerpt under both guides in a separate table.
Quote the words that support each label.
Do not overwrite any existing labels.
If the guides disagree, show the effect on the count.
Stop before choosing which definition governs the study.
~~~

Here is a worked comparison. A blank in your own file should have a defined meaning. In this example “No” means the words do not meet that particular rule.

| Excerpt | Under A | Under B | Decisive words |
|---|---|---|---|
| K | Yes | Yes | “no bus” |
| M | No | Yes | “ticket cost more than I could spare” |
| Qualifying excerpts | 1 of 2 | 2 of 2 | M changes the count |

The difference is real even if neither assistant nor coder made a transcription error. Guide A measures service availability. Guide B also includes affordability. The study question determines which definition fits.

## Give a decision that someone can resume

Suppose your team wants to compare this year's results with last year's survey, which used A. You review the prior protocol. You choose A for the comparison and keep B as a separate exploration. Save the decision beside the project files.

~~~text
Decision D01 / approved by the study lead
Question: Has the availability of transport changed?
Evidence: Last year's approved instructions used Guide A.
Primary rule: Apply A. Preserve the original excerpts.
Secondary check: Report B separately, clearly labeled.
Effect here: K qualifies under A. K and M qualify under B.
Reopen if: We change the question to include affordability.
Next action: Create a comparison copy and show the changed rows.
~~~

A researcher studying the full financial burden of participation might choose B. They would also have to explain why a comparison with an earlier A count could be misleading. A rise in reported barriers might come entirely from using a wider definition.

## Decide how much freedom to give

| Situation | Reasonable next action | Pause before |
|---|---|---|
| A heading is inconsistent | Preview a formatting change on a copy | Rewording a category |
| Two definitions disagree | Show affected rows and both counts | Choosing or combining rules |
| A necessary file is absent | Name the missing input and what depends on it | Substituting a different survey |
| A test fails | Preserve the failure and isolate the first discrepancy | Weakening the test or dropping the case |
| A collaborator requests raw transcripts | Identify which review they need | Sending records without confirmed permission |

A prompt alone cannot enforce access restrictions. Use an approved workspace and limit the files available to the task. For practice, the two invented quotations above are all you need.

## What happens in the next session?

A new assistant has the original excerpts and Guide B. You remember approving something yesterday. The decision record is missing from its workspace.

<fieldset class="quiz"><legend>Which request keeps the study moving without silently changing it?</legend>
<div><label><input type="radio" name="quiz-decisions"> Apply B to all the interviews because it is the available guide.</label><p><b>Look again.</b> Availability says nothing about approval.</p></div>
<div><label><input type="radio" name="quiz-decisions"> Ask the assistant to infer yesterday’s decision from the counts.</label><p><b>Look again.</b> Several rules can generate the same count.</p></div>
<div><label><input type="radio" name="quiz-decisions"> Prepare a list of the available files and request the approved rule before applying labels.</label><p class="ok"><b>Yes.</b> The inventory is useful work. The decision stays open until the evidence arrives.</p></div>
</fieldset>

Once you supply D01, ask the assistant to restate the primary rule, show the two example labels and identify the file it intends to change. Only then decide whether to allow a larger run.

**For a team.** Keep the old decision when a rule changes. Add a dated replacement with a reason and list the tables that need to be rebuilt. Otherwise a colleague may compare two percentages that measure different things.

[Review a proposed change](../recipes/review-a-skill.md) · [Check what a result establishes](verify.md)

Practice files · [decision.md](../practice/decision.md)
