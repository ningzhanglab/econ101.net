---
id: research.recipe.start-a-project
title: Turn meeting notes into a one-page project
description: Separate registrations from attendance and draft a project brief from notes.
section: recipes
order: 20
level: beginner
topics:
- planning
- ai
aliases:
- meeting notes
literals: []
requires: []
related:
- research.handbook.start
downloads:
- practice/project.md
- practice/brief-worked.md
---

# Turn meeting notes into a one-page project

**Any text editor.** Leave with a project brief that a colleague can use tomorrow. One unresolved question belongs in the brief if the meeting did not settle it.

## Read the note once

> The dean wants a Friday update on how many people attended the workshop. The registration export has 84 rows. We allowed group bookings and walk-ins. Kai will look for the sign-in sheet. Please send one sentence today.

Everything in this example is fictional. Before asking AI to summarize, underline the requested outcome and circle the evidence you actually have.

<fieldset class="quiz"><legend>Which sentence can go in today’s email?</legend>
<div><label><input type="radio" name="quiz-start-a-project"> At least 84 people attended.</label><p><b>Look again.</b> Some bookings may have been unused.</p></div>
<div><label><input type="radio" name="quiz-start-a-project"> The export contains 84 registration records. Attendance is still being checked.</label><p class="ok"><b>Yes.</b> This preserves the unit and the pending question.</p></div>
<div><label><input type="radio" name="quiz-start-a-project"> At most 84 people attended.</label><p><b>Look again.</b> Group bookings and walk-ins could push attendance above 84.</p></div>
</fieldset>

## Separate facts from decisions

Open a plain text file. Save it as `project.md`. A word processor or a paper notebook works too. Paste the original meeting note into your approved project folder and give it a date so the summary can be checked later.

~~~text
Question and deadline:
Evidence I have, with source:
What remains unknown:
What the assistant may do:
Result to deliver and how to check it:
Next person and action:
~~~

Fill in the first three lines yourself. If you use AI, give it the fictional note and the blank form, then add this request.

~~~text
Draft the brief from the note. For each number, use the noun
the source supports. Mark anything missing as unknown.
Do not assume one booking equals one person.
Finish with the question I should ask Kai.
~~~

## Compare your draft

~~~text
Question and deadline: How many distinct people attended?
Friday update. One interim sentence today.
Evidence: Meeting note reports 84 rows in the registration export.
Unknown: Headcount, no-shows, group size and walk-ins.
Allowed: Draft the message. Do not edit or send records.
Check: Every number in today's note describes registration rows.
Next: Kai to locate the sign-in sheet and confirm how it
handles repeat entries, group members and walk-ins.
~~~

Notice the source says *the meeting note reports*. You have not personally inspected the export. Upgrade that line only after opening the file and checking it.

## A new file arrives

Kai reports 76 signatures. Which line should change? Record this as a second piece of evidence. Before claiming 76 people, ask whether one person can sign twice and whether every attendee was required to sign.

<details><summary>What if everyone signed exactly once?</summary><p>With an explicit rule that every attendee signed once, that nobody else signed, and that the sheet covers the full event, 76 signatures count 76 attendees. Keep the 84 registration records separate. With group bookings and walk-ins, dividing 76 by 84 does not give the fraction of registered people who attended.</p></details>

**Done when** another reader can distinguish what was requested, what was observed and whose answer you need next. For a solo task, the single file is enough.

[How to start a project](../handbook/start.md) · [Check a claim against a table](audit-a-table.md)

Practice files · [project.md](../practice/project.md) · [brief-worked.md](../practice/brief-worked.md)
