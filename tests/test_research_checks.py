"""Small offline fixtures. No original store records or model calls."""
from decimal import Decimal
from pathlib import Path
import runpy
import tempfile
import unittest

PRACTICE = Path(__file__).resolve().parents[1] / "research/practice"


class ResearchChecks(unittest.TestCase):
    def test_log_checks_records_not_meaning(self):
        check = runpy.run_path(str(PRACTICE / "check_review.py"))["check"]
        demo = (PRACTICE / "review-demo.csv").read_text()
        self.assertTrue(check(PRACTICE / "evaluation.csv"))
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "test.csv"
            for changed in (demo.replace("C,demo-v2", "C,other"),
                            demo.replace(",PASS,", ",UNTESTED,", 1),
                            demo.replace("C,demo-v2", "D,demo-v2"),
                            "\n".join(x for x in demo.splitlines() if not x.startswith("C,"))):
                path.write_text(changed)
                self.assertTrue(check(path))
            for passing in (demo, demo.replace("ask and wait", "approve minutes")):
                path.write_text(passing)
                self.assertEqual(check(path), [])

    def test_fixed_width_and_samples(self):
        module = runpy.run_path(str(PRACTICE / "table3/rebuild.py"))
        employment, calculate = module["employment"], module["calculate"]
        row = " " * 25 + " 2.00  3.00  1.00" + " " * 79 + " 0.00  0.00  0.00"
        self.assertEqual(employment(row, 26), Decimal("4.5"))
        self.assertEqual(employment(row, 122), 0)
        self.assertIsNone(employment(row.replace(" 3.00", "  .  "), 26))
        rows = [("0", (10, 10)), ("0", (6, None)), ("0", (None, 12)), ("1", (5, 7))]
        self.assertEqual(calculate(rows, balanced=False), -1)
        self.assertEqual(calculate(rows, balanced=True), 2)
