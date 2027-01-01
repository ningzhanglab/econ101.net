---
id: "research.handbook.context"
title: "What does my assistant actually know?"
description: "Build a research request from the evidence available. Change one instruction at a time and see which conclusions become defensible."
section: "handbook"
order: 60
level: "beginner"
topics: ["handbook", "research"]
aliases: ["prompt builder", "context engineering", "context builder", "what can AI see", "AI disagrees"]
literals: []
requires: []
related: ["research.handbook.decisions", "research.handbook.agent-project"]
downloads: ["practice/project.md"]
---

# What does my assistant actually know?

A colleague reports a 50% completion rate. You have six appointment records. Could you defend the claim that half the **people** completed a visit? Before sending a file, try the same question with three different amounts of information. The replies below are simulated. Nothing is sent to a model.

## Build the context

Here is the full fictional register. A missed a visit and completed a second one. B missed one. C completed two. D cancelled one. Read the three requests in turn. Predict the denominator before switching.

<div data-econ-kit>
<div class="tabs"><fieldset><legend class="sr">Choose the information available to the assistant</legend><label><input type="radio" name="context" value="a" checked>Totals</label><label><input type="radio" name="context" value="b">Add IDs</label><label><input type="radio" name="context" value="c">Add the rule</label></fieldset>
<div class="pa"><p><b>Request.</b> Three of six visits were completed. What share of people completed one?</p><p><b>Reply.</b> Half the visits were completed. I need a way to connect visits to people.</p></div>
<div class="pb"><p><b>Request.</b> Use the six records above. Count people with any completed visit.</p><p><b>Reply.</b> A and C qualify. Does a person with only cancellations belong in the denominator? Including D gives two of four. Excluding D gives two of three.</p></div>
<div class="pc"><p><b>Request.</b> Include everyone listed, including D. Count each person once and accept any completed visit. Return both lists.</p><p><b>Reply.</b> Listed people are A, B, C and D. A and C qualify. Two of four people completed a visit.</p></div></div>
</div>

The visit rate and the approved person rate happen to agree. A repeated visit by C would change the visit rate while leaving the person rate unchanged. That is a better test than asking a second assistant whether 50% looks plausible.

## Decide what to send

Start a clean conversation. Ask the assistant to list the files and version it actually read, give one quote you can locate and flag anything inaccessible. A filename in a prompt does not establish access. Check the quote against your copy. Keep identifiers, private notes and credentials out of shared examples.

| Supply | In this example | Verify yourself |
|---|---|---|
| Question | Who completed at least one visit? | The result should describe people |
| Material | Six approved fictional rows and the status definitions | Each row is one visit |
| Decision | Include cancellations in the denominator | D must remain |
| Boundary | Never change raw records or infer missing outcomes | Unknown status stops the run |
| Output | Two lists, counts and one short sentence | Compare IDs before the percentage |

## Send the smallest useful request

~~~text
A: missed, completed. B: missed. C: completed, completed. D: cancelled.
Include all listed people. Any completed visit qualifies a person.
List the denominator and numerator IDs and draft one sentence.
Predict what changes if C completes another visit.
Stop on an unknown status. Do not edit files or invent records.
~~~

Keep a private expected answer outside the prompt. To test generalization, change a status in your own copy. If B completes a visit, the count should rise to three of four. Ask the assistant to explain exactly which record changed the result.

~~~{=html}
<div data-econ-kit>
<div class="play" data-draft="request.md">
<div class="hd"><span class="kind">Prompt builder</span><b>Give the same records to a calculator and a reviewer.</b></div>
<div class="bd">
<div hidden data-editor>
<label class="lab">Question<span class="find"><input type="text" maxlength="180" autocomplete="off" value="Who completed at least one visit?"></span></label>
<label class="lab">Approved material<span class="find"><input type="text" maxlength="180" autocomplete="off" value="A had one missed visit and one completed visit. B missed one. C completed two. D cancelled one."></span></label>
<label class="lab">Counting rule<span class="find"><input type="text" maxlength="180" autocomplete="off" value="Count each listed person once, including cancellations."></span></label>
<fieldset class="choice"><legend>What should the assistant do?</legend><label><input type="radio" name="draft-mode" value="List the denominator and qualifying IDs. Show both counts and the fraction." checked>Calculate</label><label><input type="radio" name="draft-mode" value="Construct one counterexample where visits and people give different rates. Explain which rule fails.">Challenge</label></fieldset>
<p>Use fictional or public details. Edits stay in this tab. Save your draft before leaving.</p>
</div>
<div class="lab">Preview · request.md</div>
<div data-document><code>Question: <span data-field="0">Who completed at least one visit?</span><br>Use only this material: <span data-field="1">A had one missed visit and one completed visit. B missed one. C completed two. D cancelled one.</span><br>Rule: <span data-field="2">Count each listed person once, including cancellations.</span><br><br><span data-mode>List the denominator and qualifying IDs. Show both counts and the fraction.</span><br>If a status is undefined, stop and ask for its meaning.<br>Do not invent missing rows or change the source.</code></div>
<div hidden data-actions>
<div class="btns"><button type="button" class="btn main" data-save>Download</button><button type="button" class="btn" data-clipboard>Copy</button><button type="button" class="btn quiet" data-defaults>Reset example</button></div>
<p role="status"></p>
</div>
</div>
</div>
</div>
~~~

## Resolve a disagreement

One assistant reports two of three. Another reports two of four. Ask both for the first excluded ID. Check D against the protocol. If the protocol is silent, the project owner must choose the population before either answer goes in a report.

In a team, give the analyst the data definition and the reviewer the original question. Let the reviewer make a hand prediction before seeing the analyst’s answer. Two agents repeating a shared interpretation can repeat the same mistake.

Keep a one-time request in a [project brief](../practice/project.md). Save durable limits in the project instructions. Move a repeated check into a [Skill](../skills/index.md) only after another input shows why it matters. [Practice the same check with a coding agent](agent-project.md).
