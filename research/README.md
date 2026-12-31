# Research with AI

[Read the handbook](handbook/index.md) · [Pick a recipe](recipes/index.md) · [Practice files](practice/)

For interactive questions, [download the offline edition](https://raw.githubusercontent.com/ningzhanglab/econ101.net/main/research/Research-with-AI.html) and open the saved HTML file in a browser. GitHub's Markdown preview may show all feedback at once. The HTML is a snapshot of the first edition. Edit the Markdown for the [handbook](https://econ101.net/research/handbook/) and [recipes](https://econ101.net/research/recipes/).

All examples use fictional data. Try the [four cases](practice/cases.md) before reading the [answer key](practice/expected.md). The evaluation sheet starts untested. The sample Skill is a teaching exercise, separate from [Econ Agent Skills](https://github.com/ningzhanglab/Econ-Agent-Skills).

From this directory with Python 3.8 or later, run:

```sh
python practice/eligibility.py
python practice/market.py
```

The [replication exercise](recipes/inspect-a-package.md) intentionally lacks its original input. To test the pipeline, copy the wait-study folder elsewhere and put a copy of [the invented data](practice/invented/visits.csv) at `data/visits.csv` inside that copy. Run `python clean.py` followed by `python table.py` there. This overwrites the copied table. Matching the reported mean with invented data cannot verify the original result.
