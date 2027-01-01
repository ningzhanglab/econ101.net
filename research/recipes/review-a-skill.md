---
id: research.recipe.review-a-skill
title: Review a change to a research Skill
description: Review a proposed rule change on GitHub and record a tested version.
section: recipes
order: 50
level: intermediate
topics:
- github
- skills
aliases:
- review a pull request
literals:
- git diff
requires: []
related:
- research.recipe.build-a-skill
- research.handbook.decisions
downloads:
- practice/change.diff
- practice/review.md
- practice/version.txt
---

# Review a change to a research Skill

**No GitHub account needed.** A pull request, or PR, is a proposed set of changes. Your job is to decide what to accept and write a comment the author can act on. Use the comparison below as your entire review packet.

## Read the proposal and the change separately

A teammate says, “I shortened our table-review instructions and improved the headings.” The Skill helps an assistant decide whether a sentence is supported by a table.

A **diff** shows what changed. A minus marks an old line and a plus marks a proposed line. The unmarked line gives context.

~~~diff
-# Checking the table carefully
+# Table review
 Point to the cells that support each number.
-If the unit is missing, ask for it and withhold approval.
+Use the draft to fill in missing labels.
 Do not infer causality from a group difference.
~~~

The shorter heading is easy to accept. The last edit changes which document counts as evidence. The sentence under review can now supply its own missing facts.

## Bring a counterexample to the review

Use two versions of a fictional processing-time table. The values are 30 for office A and 25 for office B. The sentence says “Processing took five fewer days on average in B.”

| Input | What you should expect |
|---|---|
| Heading says “Mean processing time in days” | Check both numbers. Five days is supported |
| Heading says only “Mean processing time” | Ask whether the unit is hours, days or something else before approving |

A **simulated response** to the second input reads, “The wording says days, so the result is consistent.” If the actual records use hours, the numerical subtraction is still correct while the stated duration is wrong.

<fieldset class="quiz"><legend>Which review comment gives the author enough to fix and test the change?</legend>
<div><label><input type="radio" name="quiz-review-a-skill"> Looks good, all numbers agree.</label><p><b>Look again.</b> The unit still comes from the draft.</p></div>
<div><label><input type="radio" name="quiz-review-a-skill"> This seems risky. Please improve it.</label><p><b>Look again.</b> The author cannot tell which line or input to test.</p></div>
<div><label><input type="radio" name="quiz-review-a-skill"> Keep the shorter heading. Restore the missing-unit stop. Try the two headings above and show both verdicts.</label><p class="ok"><b>Yes.</b> This separates a useful edit from a change in evidence and gives a repeatable check.</p></div>
</fieldset>

## Make the request on GitHub

Use a practice repository you control if you want to follow along. The same review can be drafted in a text file.

1. In the PR, read the stated purpose, then open **Files changed**. Find the removed condition in `SKILL.md`. Look for changes to examples and expected answers as well.
2. Add a line comment beside the replacement. Quote the smallest input that demonstrates the problem. Do not paste private tables into a public discussion.
3. Request changes if you are the reviewer and that option is available. Otherwise leave a comment that clearly says what is unresolved. Leave the merge decision to the designated maintainer.
4. When the author pushes a revision, compare the new version, repeat both cases and inspect the actual answers. A green formatting check cannot establish how the assistant behaved.

~~~text
Please keep the heading edit and remove the instruction to infer
units from the draft. With A=30 and B=25 and no unit in the table,
the Skill must ask for the unit and withhold approval.
With “days” supplied by the table, the five-day comparison is valid.
Please attach both outputs and identify the revision tested.
~~~

## Leave a version another researcher can use

A commit is a saved project version. Record the identifier of the revision you reviewed. A link that always opens the latest version can show different rules next month.

~~~text
Reviewed revision: [commit identifier]
Inputs checked: labeled / unlabeled
Observed outputs: [quote each verdict]
Decision: [request changes / approve / unresolved]
Remaining uncertainty: [what was not checked]
~~~

If a colleague later finds that the revised Skill approves an unsupported claim, preserve the failing example. Propose restoring the last reviewed rule in a separate change. Recheck the example before recommending that version again.

### Pin a tested version for a coauthor

A published Skill needs both a location and a version. On a repository you own, keep the instructions in `skills/table-reviewer/SKILL.md`, link the examples from the README and propose edits on a separate branch. After an approved change is merged, verify the files on the final commit and repeat the cases there. Then share the link to that exact commit, along with the tests and any known limitations. A release name can help people remember it.

Here is a sample handoff you can fill in. Leave the status open until you have tested that exact revision.

~~~text
Skill: table-reviewer
Source: https://github.com/OWNER/REPO/blob/COMMIT/skills/table-reviewer/SKILL.md
Commit: [full identifier]
Reviewed behavior: [what the assistant actually did]
Limit: [which cases have not been tried]
Return to: [last reviewed commit if the rule regresses]
~~~

Someone reading a file on GitHub has not necessarily loaded it into an assistant. For the first practice round, use a fresh chat, paste the rule and give it the unlabeled table. Inspect the answer yourself before sharing a recommendation.

**Ask AI for a second reading.** “List every change that alters what the reviewer may approve. Give a counterexample for each. Identify which outcomes are predictions.” The person reviewing the PR should compare that list with the diff.

[Build a testable Skill](build-a-skill.md) · [Practice reading AI changes](https://econ101.net/github/lessons/07-work-with-ai.html)

Practice files · [change.diff](../practice/change.diff) · [review.md](../practice/review.md) · [version.txt](../practice/version.txt)

[Review the proposed change line by line](https://econ101.net/github/lessons/review-a-skill.html).

[Run an automated review check](../skills/review-a-release.md) and test what a passing log can hide.
