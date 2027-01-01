---
id: "research.handbook.numerical-checks"
title: "How accurate does this calculation need to be?"
description: "Move the starting price and the simulation budget. Decide whether a fast answer is accurate enough for the research question."
section: "handbook"
order: 90
level: "intermediate"
topics: ["handbook", "research"]
aliases: ["numerical lab", "solver trace", "speed vs accuracy", "newton method", "monte carlo standard error", "numerical accuracy"]
literals: []
requires: []
related: ["research.handbook.verify", "research.recipe.test-a-function"]
downloads: []
---

# How accurate does this calculation need to be?

You can buy more computation. Which problem will that solve? Try two calculations. The first can take a step outside the economically meaningful range. The second can give a precise answer to the wrong question.

## Change the starting price

A fictional market has demand $100\exp(-0.1p)$ and supply $20+2p$ at price $p$. At zero, demand exceeds supply by 80. At 40 there is excess supply. We seek the crossing inside this interval.

Newton’s method uses the slope at the starting price to predict where the gap will reach zero. The large number below shows the **first proposed price**. Find the lowest displayed start that sends the proposal below zero.

~~~{=html}
<div data-econ-kit>
<div class="work" data-follow data-solver><label class="lab" for="newton-start">Starting price <output data-show="count">0</output></label>
<input type="range" id="newton-start" min="0" max="8" value="0"><div class="ends"><span>0</span><span>40</span></div>
<span class="figure" data-show="answer">6.6667</span><span data-show="note">First proposal is inside the bracket. Check the remaining gap.</span><script type="application/json">{"show": {"count": [0, 5, 10, 15, 20, 25, 30, 35, 40], "answer": ["6.6667", "8.8006", "9.4344", "8.4566", "6.1433", "3.0947", "-0.0341", "-2.7851", "-4.9663"], "note": ["First proposal is inside the bracket. Check the remaining gap.", "First proposal is inside the bracket. Check the remaining gap.", "First proposal is inside the bracket. Check the remaining gap.", "First proposal is inside the bracket. Check the remaining gap.", "First proposal is inside the bracket. Check the remaining gap.", "First proposal is inside the bracket. Check the remaining gap.", "Outside the bracket. Switch to a bracketed step.", "Outside the bracket. Switch to a bracketed step.", "Outside the bracket. Switch to a bracketed step."]}}</script>
<div hidden data-trace>
<p>Accepted steps. If the proposal leaves the current bracket, take its midpoint instead. Stop when the absolute gap falls below 0.001 goods.</p>
<table><thead><tr><th>Step</th><th>Price</th><th>Gap</th></tr></thead><tbody></tbody></table>
<p aria-live="polite"></p>
</div></div>
</div>
~~~

At a start of 25 the proposal is about 3.09. At 30 it is about −0.0341. The market still has a positive equilibrium near 9.44456. The tangent made a poor prediction. A negative proposal is a reason to change the step, not evidence that the market has no solution.

## Compare the cost of a safe step

Start with the same bracket from 0 to 40. Halving it 12 times gives a width below 0.01. Reaching a width below 0.000001 takes 26 cuts. Before choosing, decide whether you need a price accurate to a cent or a quantity imbalance below one unit. Report the final gap in goods even if the price seems stable.

[Run Newton and bisection in Python](/python/lessons/03-models/02-equilibrium.html#compare-newton-steps-with-bisection) · [Check a stopping rule](/python/topics/residual-vs-step.html)

## Set a simulation budget

Suppose the difference between two estimates has standard deviation one across independent simulated surveys. Each survey contains 200 people. The standard error of the average difference across $R$ surveys equals one divided by the square root of $R$. How much extra work does it take to halve that error?

~~~{=html}
<div data-econ-kit>
<div class="work" data-follow><label class="lab" for="monte-carlo">Independent runs <output data-show="count">25</output></label>
<input type="range" id="monte-carlo" min="0" max="4" value="0"><div class="ends"><span>25</span><span>6400</span></div>
<span class="figure" data-show="answer">0.2000</span><span data-show="note">Standard error of the mean. At 200 people per run, simulate 5,000 observations.</span><script type="application/json">{"show": {"count": [25, 100, 400, 1600, 6400], "answer": ["0.2000", "0.1000", "0.0500", "0.0250", "0.0125"], "note": ["Standard error of the mean. At 200 people per run, simulate 5,000 observations.", "Standard error of the mean. At 200 people per run, simulate 20,000 observations.", "Standard error of the mean. At 200 people per run, simulate 80,000 observations.", "Standard error of the mean. At 200 people per run, simulate 320,000 observations.", "Standard error of the mean. At 200 people per run, simulate 1,280,000 observations."]}}</script></div>
</div>
~~~

Going from 100 to 400 runs reduces the standard error from 0.10 to 0.05. This illustration holds the spread fixed. An actual simulation estimates the spread from its draws. More draws cannot repair a missing confounder in the model.

## Write a comparison a colleague can repeat

Give an assistant two implementations and a frozen, shareable input. Ask for one accuracy target in economic units, a failing input, the number of evaluations and repeated timings on the same machine. Compare answers before timing. When an algorithm fails, keep that failure in the comparison.

[Simulate omitted-variable bias](/python/lessons/02-research/04-simulate.html#how-many-repetitions-are-enough) · [Check grid spacing in a savings problem](/python/lessons/04-dynamic/02-saving.html#did-the-computer-solve-the-right-grid) · [Look for a missed optimum](/python/lessons/03-models/03-two-periods.html#when-a-local-search-misses-a-better-choice)
