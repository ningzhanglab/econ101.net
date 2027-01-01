"""Validate a human review log. This does not evaluate an AI reply or run a model."""
import csv
from pathlib import Path
import sys


def check(path):
    with path.open(encoding="utf-8-sig", newline="") as source:
        reader = csv.DictReader(source)
        fields = ["case", "rule_version", "model_if_known", "actual_verdict",
                  "evidence", "reviewer_decision", "reason"]
        if reader.fieldnames != fields:
            return ["Use the original evaluation.csv header."]
        rows = list(reader)
    problems, seen, versions = [], set(), set()
    for line, row in enumerate(rows, start=2):
        if None in row or None in row.values():
            problems.append(f"Line {line}: wrong column count.")
            continue
        row = {key: value.strip() for key, value in row.items()}
        case = row["case"]
        if case not in {"A", "B", "C", "D"} or case in seen:
            problems.append(f"Line {line}: unexpected or repeated case.")
            continue
        seen.add(case)
        if row["reviewer_decision"] != "PASS":
            problems.append(f"Case {case}: no reviewer pass.")
        for key in ("rule_version", "actual_verdict", "evidence", "reason"):
            if not row[key]:
                problems.append(f"Case {case}: missing {key}.")
        versions.add(row["rule_version"])
    for case in sorted(set("ABCD") - seen):
        problems.append(f"Missing case {case}.")
    if len(versions) > 1:
        problems.append("Keep each rule version in its own log.")
    return problems


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit("Usage: python check_review.py evaluation.csv")
    issues = check(Path(sys.argv[1]))
    if issues:
        print(*issues, sep="\n")
        raise SystemExit(1)
    print("Four recorded passes for one version. Inspect the replies before approval.")
