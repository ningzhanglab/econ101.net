# Did each person complete a visit?

Work in this extracted folder. All records are invented. Use Python 3.10 or later. No installations beyond Python, account, network connection or model are needed.

1. Read data/raw/visits.csv. Each row is a visit. One person can have several. Include every listed person, even those with only cancelled visits. Any completed visit qualifies.
2. Predict the qualifying IDs. Then run these commands from the folder containing this README.

~~~text
python -m unittest discover -s tests -v
python src/analysis.py
~~~

A and C qualify. Two of four people completed at least one visit (50.0%). Three of six visits also happen to be completed. Agreement on the percentage alone can hide a wrong denominator. Look at both counts in outputs/table.csv.

The script rebuilds outputs/table.csv, outputs/table.tex and outputs/result.md together. From this same folder, optionally run pdflatex paper/main.tex after installing a TeX distribution. A failed run leaves earlier files in place. Check exit status before using them. To verify a release, start with an empty output folder.

If the script stops, check the reported line against the original export. Each record needs three fields in header order. A broken quote can consume several lines. Inspect the first record after the last valid line. Never fill in a missing status by guessing.

## Try an independent check

Work in a separate copy. Reverse the data rows without moving the header. The result should stay the same. Then give D a new completed visit with a unique visit ID. The new result should be 3 of 4 (75.0%). Restore the original before comparing with the baseline.

## Collaborate

Use AGENTS.md to set the scope. A project instruction is not a permission boundary. Share only approved material. Keep real records outside this example. Do not publish raw identifiers. Use the Skill with a fictional case, and keep its expected answer outside the assistant's input.

Use the optional workflow example only after reviewing it in your own repository. Read the instructions inside it before enabling. Save a commit, the interpreter version, the input version and an independent result in run-record.md.
