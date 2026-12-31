from pathlib import Path
values = [float(x) for x in Path("minutes.txt").read_text().splitlines()]
mean = sum(values) / len(values)
Path("table1.csv").write_text(f"mean_minutes\n{mean:.1f}\n")
