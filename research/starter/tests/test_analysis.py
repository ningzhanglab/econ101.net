import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from src.analysis import sample, run


def rows(*statuses):
    return [dict(person="A", visit=str(i), status=status) for i, status in enumerate(statuses)]


class Analysis(unittest.TestCase):
    def test_order_and_repeats(self):
        data = rows("missed", "completed", "completed")
        data.append(dict(person="B", visit="4", status="cancelled"))
        for records in (data, data[::-1]):
            self.assertEqual(sample(records), ({"A", "B"}, {"A"}))

    def test_stop_for_ambiguous_inputs(self):
        for data in ([], rows("pending"), rows("completed") * 2):
            with self.assertRaises(ValueError):
                sample(data)

    def test_rebuild_all_outputs(self):
        with TemporaryDirectory() as folder:
            root = Path(folder)
            raw = root / "data/raw/visits.csv"
            raw.parent.mkdir(parents=True)
            for last, expected in [("completed", "100.0"), ("missed", "50.0")]:
                text = f"person,visit,status\nA,1,completed\nB,2,{last}\n"
                raw.write_text(text, encoding="utf-8")
                run(root)
                for name in ("table.csv", "table.tex", "result.md"):
                    self.assertIn(expected, (root / "outputs" / name).read_text(encoding="utf-8"))
                self.assertEqual(raw.read_text(encoding="utf-8"), text)
