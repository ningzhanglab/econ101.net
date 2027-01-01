---
id: research.handbook.start
title: Start a research project with AI
description: Define what counts before asking an assistant to analyze a file.
section: handbook
order: 20
level: beginner
topics:
- ai
- measurement
aliases:
- workflow builder
- count distinct readers
literals: []
requires: []
related:
- research.handbook.decisions
- research.recipe.start-a-project
downloads:
- practice/project.md
---

# Start a research project with AI

Before asking for an analysis, finish this sentence: “The decision depends on how many ___.” That blank often tells you which file to request, what to ask the assistant and which claims to leave out.

## What would the library like to know?

A library has just started staying open an hour later on weekends. The director asks, “Who used the extra hour?” A colleague sends these fictional totals from a gate counter. It records one event each time someone enters, including someone returning from dinner.

| Extra hour | Gate entries |
|---|---:|
| Saturday, 8–9 pm | 18 |
| Sunday, 8–9 pm | 12 |

You have a meeting in ten minutes. Try writing the first sentence of your update before reading this **simulated AI reply**.

> Thirty different readers benefited from the longer hours, showing that the change increased access.

Point to the word **different**. Where did it come from? The counter has no reader identifier. One person could have visited both evenings or entered twice in the same hour.

**Thirty entries** is a useful answer for a supervisor planning work at the gate. A director asking how many people the library reached needs different evidence. Start with the decision.

## Make the unit visible

The **unit of observation** is what one row represents. Here a row is one evening's extra hour. The quantity inside it counts entrances. Neither is a distinct reader.

| Decision | Quantity you need | What you can do today |
|---|---|---|
| Plan staffing at the entrance | Entries in each hour | Report 18 and 12 separately |
| Estimate weekend reach | Different people across both hours | Ask for an approved count with repeat visitors counted once |
| Assess the effect on access | Visits that would have happened without the change | Explain why these two totals alone cannot establish an effect |

Even a perfect weekend count of distinct visitors would leave the last question open. Someone who entered at 8:05 might otherwise have come at 7:55. A change in timing can look like new use.

## Give the assistant a small job

You can do this exercise with a pencil. If you use AI, paste only these fictional totals. Before sharing material from a real project, check who may see it and what service the project permits.

~~~text
I need to advise the person staffing a library gate.
We recorded entries during the extra hour, 8–9 pm.
Saturday: 18. Sunday: 12. Re-entry counts again.

Write one sentence for the supervisor.
List each number and where it came from.
Name one question these totals cannot answer.
Use only the information above.
~~~

**A defensible reply.** “The gate recorded 18 entries on Saturday and 12 on Sunday during the additional hour, for 30 entries over the weekend.” The total comes from adding the two rows. The number of different visitors is unknown.

Now change only the first line to “I need to estimate how many different people we reached.” The useful response changes even though the arithmetic stays the same. Ask for the missing count and its definition.

## Keep enough context for tomorrow

A chat can be hard to reconstruct after a week. Save five lines in a plain-text file called `project.md`. The extension means the file can contain Markdown headings and lists. An ordinary text editor is enough.

~~~text
Decision: Estimate gate traffic during the extra hour.
Evidence: Weekend gate totals, Saturday 18, Sunday 12.
Allowed: Summarize these aggregates. Do not infer identity.
Deliverable: One sentence with both hours and the total.
Check: The sentence says entries. The two counts sum to 30.
~~~

For a one-off question, stop here. If you return next month, date the input and keep an unchanged copy. If a colleague joins, add a README explaining where to start, who approves changes and what to check. A README is a short guide to the project.

For work you expect to publish, keep a separate test plan and evidence of the run. A **commit** records a version of the files in Git. Save a version before changing a consequential rule so you can later find the change. A project instruction file is useful only if your assistant actually reads it. Ask it to point to the rule it used.

## Change the evidence

Suppose the library supplies two new counts, 16 distinct readers on Saturday and 11 on Sunday. You still have no way to match people across days.

<fieldset class="quiz"><legend>What can you now report about distinct weekend readers?</legend>
<div><label><input type="radio" name="quiz-start"> Exactly 27.</label><p><b>Look again.</b> That assumes nobody came on both days.</p></div>
<div><label><input type="radio" name="quiz-start"> Between 16 and 27.</label><p class="ok"><b>Yes.</b> All 11 Sunday readers might also have come on Saturday, or the groups could be disjoint.</p></div>
<div><label><input type="radio" name="quiz-start"> Exactly 16.</label><p><b>Look again.</b> That assumes every Sunday reader came on Saturday.</p></div>
</fieldset>

If staff later confirm that 4 people came on both days, subtract the overlap once. You can now report 23 distinct weekend readers. Whether the policy attracted additional readers is still a separate question.

With daily totals alone, choose **No**. To try **Yes**, change the evidence to a fictional register with one stable reader ID across both days. The option changes the proposed checks. You still need to verify the records yourself.

~~~{=html}
<div data-econ-kit>
<div class="play" data-draft="two-day-plan.md">
<div class="hd"><span class="kind">Workflow builder</span><b>Plan a two-day count. Change the evidence and compare the checks.</b></div>
<div class="bd">
<div hidden data-editor>
<label class="lab">Research question<span class="find"><input type="text" maxlength="180" autocomplete="off" value="How many distinct readers used the extra hour?"></span></label>
<label class="lab">Available evidence<span class="find"><input type="text" maxlength="180" autocomplete="off" value="Daily counts of distinct readers, 16 and 11"></span></label>
<label class="lab">Unit to count once<span class="find"><input type="text" maxlength="180" autocomplete="off" value="One reader across both days"></span></label>
<fieldset class="choice"><legend>Can you link records across days?</legend><label><input type="radio" name="draft-mode" value="Report bounds. For two days, use the larger daily count as the minimum and the sum as the maximum. State what overlap information is missing." checked>No</label><label><input type="radio" name="draft-mode" value="Verify coverage and stable keys in the approved workspace. Deduplicate across days and reconcile the union with both daily counts.">Yes</label></fieldset>
<p>Use fictional or public details. Edits stay in this tab. Save your draft before leaving.</p>
</div>
<div class="lab">Preview · two-day-plan.md</div>
<div data-document><code># Project brief<br><br>Question: <span data-field="0">How many distinct readers used the extra hour?</span><br>Evidence: <span data-field="1">Daily counts of distinct readers, 16 and 11</span><br>Unit: <span data-field="2">One reader across both days</span><br><br>## Before analysis<br>- [ ] Confirm each daily count uses the chosen unit.<br>- [ ] <span data-mode>Report bounds. For two days, use the larger daily count as the minimum and the sum as the maximum. State what overlap information is missing.</span><br><br>## AI task<br>Propose a check with fictional records.<br>Show how one repeat changes the count.<br>Do not edit source files or assume a causal effect.<br><br>## Human review<br>- [ ] Check the overlap rule against the source.<br>- [ ] Record the data version, decision and reviewer.<br>- [ ] Rebuild the result from a clean copy.</code></div>
<div hidden data-actions>
<div class="btns"><button type="button" class="btn main" data-save>Download</button><button type="button" class="btn" data-clipboard>Copy</button><button type="button" class="btn quiet" data-defaults>Reset example</button></div>
<p role="status"></p>
</div>
</div>
</div>
</div>
~~~

**Try it in your own work.** Circle the noun after the first number in your last report. Find the field or rule that makes that noun defensible. If you cannot find it, you have just identified a useful next task.

[Write a one-page brief](../recipes/start-a-project.md) · [See where an agent should pause](decisions.md)

Blank project brief · [project.md](../practice/project.md)
