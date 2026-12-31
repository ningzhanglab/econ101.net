---
id: research.handbook.handoff
title: Can a coauthor rebuild my result?
description: Leave a colleague a tested command, a decision record and a precise account of what AI changed. Practice reviewing a clean run.
section: handbook
order: 50
level: intermediate
topics: [workflow, replication, github]
aliases: [research handoff, clean run, hand over a project, reproducibility checklist]
literals: []
requires: []
related: [research.handbook.verify, research.recipe.reconcile-results, research.recipe.review-a-skill]
downloads: [practice/run-record.md]
---

# Can a coauthor rebuild my result?

Imagine your colleague opens the project tomorrow without your chat history. Can they find the input, rebuild one table and explain why it differs from yesterday’s draft? Choose one number that matters to the paper. Start with that number even if the rest of the project is unfinished.

## Try the handoff on paper

A fictional study reports the share of applicants who received an offer. Its protocol counts one person once. Any offer counts, even when the person applied twice.

| Person | Application | Offer |
|---|---|---|
| Kai | East | No |
| Kai | West | Yes |
| Jo | East | No |
| Lin | West | Yes |

The old program reports two offers across four applications. An assistant proposes keeping each person’s first row. Predict the numerator and denominator before reading on.

<details><summary>Trace the three people</summary><p>Keeping the first row erases Kai’s offer. That gives one recipient out of three people. The protocol counts Kai and Lin, so the answer is two out of three. The original two out of four answers a different question about applications.</p></details>

## Give the agent a narrow job

Start in a separate working copy. A branch records code changes, but it cannot protect a shared data folder from an overwrite. Use only the fictional rows here or material you have permission to share.

~~~text
Review this proposed rule without editing files.
Count each person once. Any offer qualifies the person.
Rows are person, application, offer:
Kai East no
Kai West yes
Jo East no
Lin West yes
The proposed change keeps the first application per person.
Show how this affects each person and propose the smallest repair.
Suggest a test that changes row order. Stop if an offer is unknown.
Label predictions separately from results you actually ran.
~~~

The repair groups applications by person and checks for any offer in the group. Ask for a comparison showing who changed status. Save the initial failure along with the repair.

## Try to break the repair

Swap Kai’s two rows. The first-row shortcut now happens to give the right total.

<fieldset class="quiz"><legend>Which evidence would you request before accepting the change?</legend>
<div><label><input type="radio" name="quiz-handoff"> A screenshot of the corrected percentage.</label><p><b>Look again.</b> The shortcut passes in one ordering. The screenshot leaves that possibility open.</p></div>
<div><label><input type="radio" name="quiz-handoff"> A check that both runs counted three people.</label><p><b>Look again.</b> The denominator was already correct when Kai disappeared from the numerator.</p></div>
<div><label><input type="radio" name="quiz-handoff"> A person-by-person comparison for both row orders.</label><p class="ok"><b>Yes.</b> Kai and Lin should qualify in both. Jo should never qualify on these inputs.</p></div>
</fieldset>

Try a harder case. Replace Jo’s “No” with an unknown. Keep the two confirmed recipients. The share could range from two thirds to all three people. Ask the study owner for the missing-outcome rule before publishing a single percentage.

## Rebuild from a clean copy

1. Record the code commit, input release and table cell. Keep restricted data in approved storage. Share retrieval instructions with authorized colleagues.
2. Record the software versions and exact command. Ask a colleague to run it from a fresh copy with an empty output directory. A notebook needs a new kernel and all cells run in order.
3. Compare the input version, included IDs, denominator, numerator and displayed value in that order. Check counts exactly. For numerical estimates, agree on the tolerance and units before comparing.
4. If a difference appears, save both outputs. Name the first point of disagreement. Make one small change and repeat the same test. Mark a blocked run as blocked.

For a complete runnable example, download the two files in [Reconcile a result](../recipes/reconcile-results.md). Hand the files to a colleague with the command and the target cell. Ask them to calculate the answer independently before opening your output.

## Leave a review note

An honest handoff can report unfinished work. Here is a note for the fictional offer study.

~~~text
Target: Table 2, share of people receiving any offer.
Evidence: hand trace of four invented rows, checked in two orders.
Expected: Kai and Lin qualify. Jo does not. Two of three people.
Rejected AI suggestion: keeping the first row loses a later offer.
Open: no program run yet. The missing-offer rule needs approval.
Next: the analyst runs both row orders on a fresh copy.
~~~

Use the [blank run record](../practice/run-record.md) for your own result. In a pull request, link the approved evidence and identify the last version that passed. Review the [changed lines](/github/lessons/07-work-with-ai.html) before accepting a patch. If the same audit recurs across projects, [turn it into a tested Skill](../recipes/build-a-skill.md).

A colleague who reproduces the count has checked the implementation on those records. They still need evidence that the application file covers the intended applicant population.
