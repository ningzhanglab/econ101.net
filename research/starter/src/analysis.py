"""Run from any directory with Python 3.10+. Only the standard library is needed."""
import csv
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def sample(rows):
    """Return all listed people and those with at least one completed visit."""
    people, completed, visits = set(), set(), set()
    for row in rows:
        person, visit, status = (row[key].strip() for key in ("person", "visit", "status"))
        if not person or not visit or visit in visits:
            raise ValueError("Check missing IDs and repeated visit IDs")
        if status not in {"completed", "missed", "cancelled"}:
            raise ValueError("Ask the study owner about the visit status")
        visits.add(visit)
        people.add(person)
        if status == "completed":
            completed.add(person)
    if not people:
        raise ValueError("No people in this file")
    return people, completed


def run(root=ROOT):
    with (root / "data/raw/visits.csv").open(encoding="utf-8-sig", newline="") as source:
        reader = csv.DictReader(source)
        if reader.fieldnames != ["person", "visit", "status"]:
            raise ValueError("Check the input columns")
        people, completed = sample(reader)
    n, k = len(people), len(completed)
    pct = f"{100 * k / n:.1f}"
    out = root / "outputs"
    out.mkdir(exist_ok=True)
    (out / "table.csv").write_text(f"people,completed,percent\n{n},{k},{pct}\n", encoding="utf-8")
    (out / "table.tex").write_text(
        "\\begin{tabular}{lrrr}\nGroup & Listed & Completed & Percent " + r"\\" + "\n"
        + f"People & {n} & {k} & {pct} " + r"\\" + "\n\\end{tabular}\n", encoding="utf-8")
    (out / "result.md").write_text(
        f"{k} of {n} listed people completed at least one visit ({pct}%).\n", encoding="utf-8")
    print((out / "result.md").read_text(encoding="utf-8").strip())


if __name__ == "__main__":
    run()
