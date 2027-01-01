"""Fictional plant study. Run with Python 3. No packages or network required."""
import csv
from pathlib import Path


def output_per_worker(rows):
    if not rows or any(workers <= 0 for _, workers, _ in rows):
        raise ValueError("Expected plants with positive employment")
    return sum(units for _, _, units in rows) / sum(workers for _, workers, _ in rows)


def main():
    with Path(__file__).with_name("plants.csv").open(encoding="utf-8", newline="") as source:
        rows = list(csv.DictReader(source))
    if [r["plant"] for r in rows] != ["A", "B", "C"]:
        raise ValueError("Check the IDs and order against the practice file")
    if any(r["sample"] not in {"core", "pilot"} for r in rows):
        raise ValueError("Unknown sample label")
    all_plants = [(r["plant"], int(r["workers"]), int(r["units"])) for r in rows]
    core = [p for p, r in zip(all_plants, rows) if r["sample"] == "core"]
    print("Core IDs:", [p[0] for p in core])
    print("Units and workers:", sum(p[2] for p in core), sum(p[1] for p in core))
    print("Table 1, output per worker:", output_per_worker(core))


if __name__ == "__main__":
    main()
