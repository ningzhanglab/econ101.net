---
id: "research.recipe.notebook-to-project"
title: "How do I turn a notebook into a reproducible project?"
description: "Find a hidden dependency in a notebook and move one result into a script that runs in a clean process."
section: "recipes"
order: 140
level: "intermediate"
topics: ["recipes", "research"]
aliases: ["notebook to script", "hidden state", "restart kernel", "reproducible project"]
literals: []
requires: []
related: ["research.recipe.read-a-codebase", "research.recipe.test-a-function"]
downloads: ["practice/research-project.zip", "practice/run-record.md"]
---

# How do I turn a notebook into a reproducible project?

The chart looks right on your computer. A colleague opens the notebook and gets a different number. Before comparing package versions, restart the kernel and run every cell from the top in a disposable copy.

## Find the hidden state

Imagine these cells in display order.

~~~python
# Cell 1
values = [10, 14, -99]
# Cell 2
print(sum(valid) / len(valid))
# Cell 3
valid = [x for x in values if x != -99]
~~~

An old session shows 12 below cell 2. Predict the first failure in a clean interpreter.

<details><summary>Check the order</summary><p>Cell 2 asks for valid before cell 3 defines it. The old session could have supplied a list from another file. Move the definition before the use, then check the codebook for the missing-value rule.</p></details>

## Move one calculation

In this fictional survey only, the codebook marks −99 as missing. Save the following as a new file named `mean_wait.py`.

~~~python
def mean_wait(values):
    valid = [x for x in values if x != -99]
    if not valid:
        raise ValueError("No observed times")
    return sum(valid) / len(valid)

if __name__ == "__main__":
    print(mean_wait([10, 14, -99]))
~~~

Run `python mean_wait.py` from its folder. Expect 12.0. Change the test input to two missing codes. A clear failure protects against reporting an average for an empty sample.

## Keep the notebook useful

Use a notebook to explore and explain. Put the shared calculation in one function, call it from the notebook and test it in a clean process. The [practice project](../practice/research-project.zip) separates inputs, code, tests and paper outputs.

~~~text
List every variable this notebook uses before assigning it.
Propose an execution order and one function boundary.
Preserve the original sample rule. Flag anything you had to guess.
~~~

Record the clean command and its result in a [run record](../practice/run-record.md). [Test the function on an unexpected input](test-a-function.md).
