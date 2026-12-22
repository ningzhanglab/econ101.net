"""python3 -m unittest discover -s tests"""

import json, sys, tempfile, unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from lesson.catalog import CatalogError, load
from lesson.search_index import records
from lesson.build import css

ITEM = {
    "id": "python.missing-values", "path": "a.html#gap", "title": "Missing values", "kind": "topic",
    "level": "beginner", "summary": "Count missing wages.", "topics": [], "aliases": ["blank cells"],
    "literals": ["-99"], "requires": [], "related": [], "legacy": [],
}


class Catalog(unittest.TestCase):
    def load(self, items=None, page='<h2 id="gap">Gap</h2>', **extra):
        with tempfile.TemporaryDirectory() as folder:
            Path(folder, "a.html").write_text(page)
            if items is not None:
                data = {"schema": 1, "tool": "python", "items": items,
                        "paths": {"quick": [], "beginner": [], "intermediate": [], "advanced": []}, **extra}
                Path(folder, "econ101.catalog.json").write_text(json.dumps(data))
            return load("python", folder, folder)

    def test_course_without_catalog_keeps_old_behaviour(self):
        self.assertIsNone(self.load())

    def test_partial_catalog_is_accepted(self):
        self.assertEqual(len(self.load([ITEM])["items"]), 1)

    def test_broken_catalogs_stop_the_build(self):
        for items, page in [
            ([ITEM, ITEM], '<h2 id="gap">'),
            ([{**ITEM, "path": "a.html#nowhere"}], '<h2 id="gap">'),
            ([ITEM], '<p id="gap"></p><p id="gap"></p>'),
            ([{**ITEM, "path": "../a.html"}], ""),
            ([{**ITEM, "requires": ["python.missing-values"]}], '<h2 id="gap">'),
        ]:
            with self.subTest(items=items, page=page), self.assertRaises(CatalogError):
                self.load(items, page)
        with self.assertRaises(CatalogError):
            self.load([ITEM], schema=2)


class SearchRecords(unittest.TestCase):
    def test_symbols_anchors_and_hidden_notes(self):
        page = """<title>T | Econ101</title><main><h1>T</h1><p>intro</p>
        <section id="step-2"><h2><span>Slice</span> .loc</h2><pre>df.loc[x] != -99</pre>
        <div data-noindex>teacher answer</div></section></main>"""
        out = records("python", "a.html", page, "/python/a.html")
        self.assertEqual([r["u"] for r in out], ["/python/a.html", "/python/a.html#step-2"])
        self.assertIn(".loc[x] != -99", out[1]["x"])
        self.assertNotIn("teacher answer", json.dumps(out))


class Stylesheet(unittest.TestCase):
    def test_element_selector_replaced_without_touching_body_classes(self):
        self.assertIn(".m-branch .body {", css)
        self.assertNotIn(".:host", css)


if __name__ == "__main__":
    unittest.main()
