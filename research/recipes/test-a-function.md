---
id: "research.recipe.test-a-function"
title: "How do I test a function written by AI?"
description: "Write an independent expected answer, expose an error that survives the usual example and keep a test that fails if the bug returns."
section: "recipes"
order: 160
level: "beginner"
topics: ["recipes", "research"]
aliases: ["test a function", "AI unit test", "edge case", "test generated code"]
literals: []
requires: []
related: ["research.recipe.test-before-code", "research.handbook.agent-project"]
downloads: ["practice/test-fee.py"]
---

# How do I test a function written by AI?

A fictional archive charges two dollars per page after the first ten pages. The first ten are free. An assistant gives you this function.

~~~python
def charge(pages):
    return 0 if pages <= 10 else 2 * pages
~~~

## Pick a case that can fail

A check at ten pages passes. Before asking for a fix, write the expected bill for eleven pages. Then inspect the code. Which pages will it charge for?

<details><summary>Compare the bill</summary><p>The eleventh page is the only paid page. The answer should be two dollars. The proposal charges for all eleven and returns 22. Testing only free orders would hide the error.</p></details>

## Define the boundary

| Input | Expected outcome | Decision tested |
|---|---|---|
| 0 or 10 | 0 | Free allowance |
| 11 | 2 | First paid page |
| 20 | 20 | Pay only for the excess |
| −1, 1.5 or True | Reject | A count must be a nonnegative whole number |

The rule about invalid inputs comes from the exercise. Ask the owner of a real billing system how to handle them. In Python, True can act like the integer one, so a casual numeric comparison can accept it.

## Keep the failing example

Download [test-fee.py](../practice/test-fee.py). Run `python test-fee.py`. The first test records how the original failed. The others check the repair. Change the repaired function in a copy to charge for all pages beyond the threshold. The test at eleven must fail.

~~~text
The first ten pages are free. Each extra page costs two dollars.
Keep the function name and reject invalid counts.
Explain the first failing input and make the smallest repair.
Do not edit the tests. Separate code you ran from predictions.
~~~

A second check asks whether adding one page to any already-paid order adds exactly two dollars. That property also holds for the faulty formula. Keep the boundary example as well.

[Apply the same reasoning to a sample filter](/python/work-with-ai/04-test-before-code.html) · [Review the agent’s change](../handbook/agent-project.md)
