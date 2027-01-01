"""Check that the files distributed together can reproduce the teaching target."""
import csv
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest


class Reproduction(unittest.TestCase):
    def test_clean_run_and_alternative_weights(self):
        source = Path(__file__).resolve().parents[1] / "research/practice/output-study"
        with tempfile.TemporaryDirectory() as folder:
            work = Path(folder)
            for name in ("plants.csv", "reproduce.py"):
                shutil.copyfile(source / name, work / name)
            result = subprocess.check_output([sys.executable, "reproduce.py"], cwd=work, text=True)
            self.assertEqual(result.splitlines(), [
                "Core IDs: ['A', 'B']", "Units and workers: 110 5", "Table 1, output per worker: 22.0",
            ])
            with (work / "plants.csv").open(encoding="utf-8") as f:
                plants = list(csv.DictReader(f))
            ratios = [int(p["units"]) / int(p["workers"]) for p in plants]
            votes = [value for p, value in zip(plants, ratios) for _ in range(int(p["workers"]))]
            self.assertEqual(sum(votes[:5]) / 5, 22)
            self.assertEqual(sum(ratios[:2]) / 2, 20)
            self.assertEqual(sum(votes) / len(votes), 17)
