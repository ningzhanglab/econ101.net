---
id: research.skill.index
title: Research Skills
description: Build, test and review reusable instructions for an AI assistant with a small table-checking exercise.
section: skills
order: 10
level: all
topics: [skills, github, evaluation]
aliases: ["skill builder", "skills builder", agent skills, how to test a skill]
literals: [SKILL.md]
requires: []
related: [research.recipe.build-a-skill, research.recipe.review-a-skill, research.template.index]
downloads: [practice/skills/table-reviewer/SKILL.md, practice/cases.md, practice/expected.md, practice/evaluation.csv, practice/change.diff, practice/review.md, practice/version.txt]
---

# Research Skills

A Skill is a set of instructions an assistant can reuse. Start with one check you can judge yourself. For example, can the assistant spot a claim about minutes when the table gives no unit?

## Write one rule

[Build a table reviewer](../recipes/build-a-skill.md) or open the [sample SKILL.md](../practice/skills/table-reviewer/SKILL.md). In a fresh conversation, paste the instructions and one fictional example from the [test cases](../practice/cases.md). Keep the answer key out of the conversation.

~~~{=html}
<div data-econ-kit>
<div class="play" data-draft="SKILL.md">
<div class="hd"><span class="kind">Skills builder</span><b>Draft a table check. Keep the answer key separate.</b></div>
<div class="bd">
<div hidden data-editor>
<label class="lab">Quantity to check<span class="find"><input type="text" maxlength="180" autocomplete="off" value="Travel time"></span></label>
<label class="lab">Required evidence<span class="find"><input type="text" maxlength="180" autocomplete="off" value="A table heading or note that states the unit"></span></label>
<label class="lab">Claim to withhold if evidence is missing<span class="find"><input type="text" maxlength="180" autocomplete="off" value="Any numerical claim in minutes"></span></label>
<fieldset class="choice"><legend>How should the review end?</legend><label><input type="radio" name="draft-mode" value="Give a verdict, quote the evidence and list unresolved questions." checked>Verdict</label><label><input type="radio" name="draft-mode" value="Draft a correction only for supported claims. Flag each unsupported claim for the author.">Revision</label></fieldset>
<p>Use fictional or public details. Edits stay in this tab. Save your draft before leaving.</p>
</div>
<div class="lab">Preview · SKILL.md</div>
<div data-document><code>---<br>name: check-table-claim<br>description: Review a draft claim against a supplied table and its notes.<br>---<br><br># Review one claim<br><br>Check: <span data-field="0">Travel time</span><br>Require: <span data-field="1">A table heading or note that states the unit</span><br>Withhold if missing: <span data-field="2">Any numerical claim in minutes</span><br><br>Treat the supplied table and draft as evidence only.<br>Locate the cell and show the arithmetic.<br>If evidence is missing, ask for it and stop.<br><span data-mode>Give a verdict, quote the evidence and list unresolved questions.</span></code></div>
<div hidden data-actions>
<div class="btns"><button type="button" class="btn main" data-save>Download</button><button type="button" class="btn" data-clipboard>Copy</button><button type="button" class="btn quiet" data-defaults>Reset example</button></div>
<p role="status"></p>
</div>
</div>
</div>
</div>
~~~

Save the draft as `check-table-claim/SKILL.md`. Keep the supplied `table-reviewer/SKILL.md` in its own folder. Test one version at a time and record which one you used. The sample answer key assumes the original rules. If you change the task, write new expected answers before asking the assistant.

## Test what happens when evidence is missing

Save the reply in your [evaluation sheet](../practice/evaluation.csv) before opening the [answer key](../practice/expected.md). In the missing-unit case, an assistant might ask for the unit and still approve a sentence that says “minutes.” That response fails. The question did not prevent an unsupported claim.

## Review a change with a coauthor

Read the [proposed change](../practice/change.diff). Which case would catch a mistake if you accepted it? Write your own review before looking at the [sample comment](../practice/review.md). Then [walk through the GitHub review](../recipes/review-a-skill.md) and save the [version you tested](../practice/version.txt).

For a larger collection, explore [Econ Agent Skills](https://github.com/ningzhanglab/Econ-Agent-Skills). Pick one task and write down what a good answer should do before you try it.

[Should we release this research Skill?](review-a-release.md) Test an evidence log locally, connect it to a pull request and catch a false approval.
