import csv
from pathlib import Path
with open("data/visits.csv", newline="") as f:
    seconds = [int(row["wait_s"]) for row in csv.DictReader(f)]
Path("minutes.txt").write_text("".join(f"{s/60}\n" for s in seconds))
