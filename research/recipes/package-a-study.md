---
id: "research.recipe.package-a-study"
title: "Could someone rerun my journal submission?"
description: "Prepare a shareable copy, separate restricted inputs from examples and test one result without relying on your own folders."
section: "recipes"
order: 180
level: "intermediate"
topics: ["recipes", "research"]
aliases: ["journal replication package", "clean directory", "data availability statement", "submission checklist"]
literals: []
requires: []
related: ["research.handbook.handoff", "research.recipe.inspect-a-package"]
downloads: ["practice/research-project.zip", "practice/run-record.md"]
---

# Could someone rerun my journal submission?

Start with one published target, such as Table 1, the percentage of listed people with a completed visit. Give a colleague only the archive and its README. Can they tell what evidence the archive can actually reproduce?

## Choose the contents

Imagine a working directory with a confidential register, a fictional demonstration CSV, code, a password file, a draft report and old outputs. Write an explicit list of files to include. Do not compress the entire working directory.

<fieldset class="quiz"><legend>Only the fictional file is cleared for sharing. Which handoff is accurate?</legend>
<div><label><input type="radio" name="quiz-package"> Rename it to look like the original file and claim full reproduction.</label><p><b>Look again.</b> It can test execution but cannot establish the published estimate.</p></div>
<div><label><input type="radio" name="quiz-package"> Include the example, code and approved access instructions. State which result remains unverified.</label><p class="ok"><b>Yes.</b> The reader can test the pipeline and distinguish that test from a run on the original sample.</p></div>
<div><label><input type="radio" name="quiz-package"> Publish the whole folder and delete private files afterward.</label><p><b>Look again.</b> Copies and earlier versions can retain the files. Inspect the release before sharing.</p></div>
</fieldset>

## Test the exact archive

Extract the [practice archive](../practice/research-project.zip) in an empty folder. Open its README and inspect the scripts. From the extracted project root run the tests and analysis. Confirm the result from the six invented rows. Then inspect the output table for the counts as well as the percentage.

~~~text
python -m unittest discover -s tests -v
python src/analysis.py
~~~

The expected result is two of four people. Move the entire folder and repeat. Absolute paths to a personal computer often fail this test. A teammate with no access to your previous outputs provides a stronger check.

## Write the scope statement

A suitable note for the exercise is “The example records are fictional. They allow readers to run the workflow. The original study estimate has not been checked on these records.” Record software versions, commands, expected runtime, seeds where relevant and output locations in the [run record](../practice/run-record.md).

Ask an assistant to compare your manifest against those requirements using filenames you are allowed to share. Verify permissions, the actual archive and the target journal’s current instructions yourself. [Hand a result to a coauthor](../handbook/handoff.md).
