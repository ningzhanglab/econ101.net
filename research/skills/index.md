---
id: research.skill.index
title: Research Skills
description: Build, test and review reusable instructions for an AI assistant with a small table-checking exercise.
section: skills
order: 10
level: all
topics: [skills, github, evaluation]
aliases: [agent skills, how to test a skill]
literals: [SKILL.md]
requires: []
related: [research.recipe.build-a-skill, research.recipe.review-a-skill, research.template.index]
downloads: [practice/skills/table-reviewer/SKILL.md, practice/cases.md, practice/expected.md, practice/evaluation.csv, practice/change.diff, practice/review.md, practice/version.txt]
---

# Research Skills

A Skill is a set of instructions an assistant can reuse. Start with one check you can judge yourself. For example, can the assistant spot a claim about minutes when the table gives no unit?

## Write one rule

[Build a table reviewer](../recipes/build-a-skill.md) or open the [sample SKILL.md](../practice/skills/table-reviewer/SKILL.md). In a fresh conversation, paste the instructions and one fictional example from the [test cases](../practice/cases.md). Keep the answer key out of the conversation.

## Test what happens when evidence is missing

Save the reply in your [evaluation sheet](../practice/evaluation.csv) before opening the [answer key](../practice/expected.md). In the missing-unit case, an assistant might ask for the unit and still approve a sentence that says “minutes.” That response fails. The question did not prevent an unsupported claim.

## Review a change with a coauthor

Read the [proposed change](../practice/change.diff). Which case would catch a mistake if you accepted it? Write your own review before looking at the [sample comment](../practice/review.md). Then [walk through the GitHub review](../recipes/review-a-skill.md) and save the [version you tested](../practice/version.txt).

For a larger collection, explore [Econ Agent Skills](https://github.com/ningzhanglab/Econ-Agent-Skills). Pick one task and write down what a good answer should do before you try it.

[Should we release this research Skill?](review-a-release.md) Test an evidence log locally, connect it to a pull request and catch a false approval.
