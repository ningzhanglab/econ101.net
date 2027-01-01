---
id: "research.handbook.agent-project"
title: "How do I delegate one change to a coding agent?"
description: "Start from a working project, write one issue, review a proposed patch and distinguish permission to edit from permission to publish."
section: "handbook"
order: 70
level: "intermediate"
topics: ["handbook", "research"]
aliases: ["github agent workflow", "agent branch", "AGENTS.md", "coding agent project"]
literals: []
requires: []
related: ["research.handbook.context", "research.handbook.handoff", "research.skill.review-a-release"]
downloads: ["practice/research-project.zip", "practice/run-record.md"]
---

# How do I delegate one change to a coding agent?

**Your assignment is to add a test.** A team wants to prevent an assistant from changing a person-level statistic into a visit-level one. Download the [practice project](../practice/research-project.zip) and extract it. You can review the proposed patch below on paper before using GitHub or an agent.

## Establish a baseline

In the extracted folder containing README.md, run these commands with Python 3.10 or later. On Windows use the Python launcher in place of python if needed.

~~~text
python -m unittest discover -s tests -v
python src/analysis.py
~~~

The last command reports two of four people. Read the CSV. Three visits out of six also gives 50%. Add a **new** completed visit for C in a test fixture. Four of seven visits now qualify, while A and C remain the only qualifying people. Do not change the baseline CSV.

## Separate project rules from the issue

Read the project’s AGENTS.md. It records stable boundaries, including the files to preserve and the conditions that require a question. Confirm which instructions your tool actually loaded. If you cannot confirm that, explicitly supply the relevant text and label the exercise a pasted request. Limit access to an approved working copy.

Use [a branch](/github/lessons/open-a-pull-request.html) in your own practice repository. Commit the tested baseline first. Write a small issue that someone can close with evidence.

~~~text
Goal: catch visit counting even when the original percentages agree.
Scope: tests/test_analysis.py only. Do not touch data or production code.
Use a synthetic repeat visit with a new visit ID.
Compare both sets of people before and after the addition.
Return a diff, the command run and any missing evidence.
Do not commit, publish or change the inclusion rule.
~~~

## Review the patch

A simulated patch adds this assertion. Read it before checking the explanation.

~~~python
self.assertEqual(len(completed) / len(people), 0.5)
~~~

<fieldset class="quiz"><legend>What would you request before accepting the test?</legend>
<div><label><input type="radio" name="quiz-agent-project"> Run it twice on the same input.</label><p><b>Look again.</b> Both definitions still give one half.</p></div>
<div><label><input type="radio" name="quiz-agent-project"> Compare the actual ID sets on a case with a repeated completion.</label><p class="ok"><b>Yes.</b> A repeat must leave the person sets unchanged. The test can now detect a different counting rule.</p></div>
<div><label><input type="radio" name="quiz-agent-project"> Ask for more decimal places.</label><p><b>Look again.</b> The two fractions agree exactly on the original file.</p></div>
</fieldset>

Here is one possible method inside the Analysis test class. The repeat has a new visit ID. Copy the method at the same indentation as the other tests.

~~~python
    def test_repeat_visit(self):
        data = [dict(person=p, visit=str(i), status=s)
                for i, (p, s) in enumerate([
                    ("A", "missed"), ("A", "completed"), ("B", "missed"),
                    ("C", "completed"), ("C", "completed"), ("D", "cancelled")
                ])]
        expected = ({"A", "B", "C", "D"}, {"A", "C"})
        self.assertEqual(sample(data), expected)
        data.append(dict(person="C", visit="6", status="completed"))
        self.assertEqual(sample(data), expected)
~~~

## Verify before merging

Inspect the full list of changed files, including untracked files. The new method should give four passing tests in total. In a disposable copy, change the expected set to include B. The new test should fail. Restore the correct expectation, rerun and keep both results.

The template includes a disabled workflow example. After reviewing it, a maintainer can enable it in a practice repository by following the instructions in the file. It runs tests and the script with read-only repository access. No model token is needed. A green check does not authorize publication.

## Write the handoff

Record the tested commit, input version, expected IDs, the failed check and the repair in the [run record](../practice/run-record.md). The analyst proposes the patch. The reviewer checks it against an independent prediction. The project owner decides whether the population or the public claim may change.

[Review AI edits](/github/lessons/07-work-with-ai.html) · [Inspect a Skill release](../skills/review-a-release.md) · [Build a shareable package](../recipes/package-a-study.md)
