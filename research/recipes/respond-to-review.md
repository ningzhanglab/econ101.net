---
id: "research.recipe.respond-to-review"
title: "How do I answer a referee with AI?"
description: "Split a report into checkable requests and draft a response that distinguishes a completed revision from work still pending."
section: "recipes"
order: 190
level: "intermediate"
topics: ["recipes", "research"]
aliases: ["referee response", "reviewer comments", "revise and resubmit", "response letter"]
literals: []
requires: []
related: ["research.recipe.changed-regression", "research.recipe.verify-a-citation"]
downloads: ["practice/response.md"]
---

# How do I answer a referee with AI?

A fictional referee writes, “The coefficient drops when you add controls. Is this a different sample? Please report uncertainty.” Before drafting a polite response, count the requests. The referee wants both a sample comparison and an uncertainty estimate.

## Build a response record

Imagine the following revision log for a teaching example. The original model has five rows and a slope of 4.7. After restricting it to four complete records, the slope is 3.2. Adding the control on those four records gives 2.0. Appendix Table A1 contains all three fits. No uncertainty check has been completed.

| Request | Evidence | Status |
|---|---|---|
| Separate the sample and control changes | Table A1, columns 1 to 3 | Addressed in the example |
| Explain the excluded observation | Baseline index missing for E | Reason for missingness unresolved |
| Report uncertainty | No output supplied | Open |

## Catch a fluent overstatement

A simulated reply says “The findings remain statistically significant across all specifications. We have addressed all concerns.” Underline each assertion that the revision log cannot support.

<details><summary>Compare a defensible draft</summary><p>“Appendix Table A1 now separates two changes. Restricting the baseline regression to complete records reduces the slope from 4.7 to 3.2. Adding the control on those records reduces it to 2.0. We have not yet completed the requested uncertainty analysis.” Keep this as a working draft until the open request is resolved.</p></details>

## Ask for editorial help

~~~text
Use only the comment and revision record below. Split the requests.
For each one return the evidence, manuscript location and status.
Draft a reply only for completed changes. List unresolved items.
Do not invent estimates, page numbers or claims of significance.
~~~

Use the [response template](../practice/response.md) for each comment. If you decline a request, explain the methodological reason and any alternative check. Reopen the final manuscript and verify the location after pagination changes. Follow the review process’s confidentiality rules before sharing any report with a tool.

[Rebuild the three slopes](changed-regression.md) · [Check the final paper outputs](refresh-tables.md)
