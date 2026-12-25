"""python3 -m unittest discover -s tests"""

import json, sys, tempfile, unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from lesson.catalog import CatalogError, load
from lesson.search_index import records
from lesson.build import catalogue, course_order, css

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


class Archive(unittest.TestCase):
    PATHS = {"quick": [], "beginner": [], "intermediate": [], "advanced": []}

    def test_older_pages_must_exist_and_stay_out_of_the_chapters(self):
        ident = ITEM["id"]
        Catalog.load(self, [ITEM], '<h2 id="gap">', archive=[ident])
        for archive, paths in ((["python.nowhere"], self.PATHS), ([ident], {**self.PATHS, "quick": [ident]})):
            with self.subTest(archive=archive), self.assertRaises(CatalogError):
                Catalog.load(self, [ITEM], '<h2 id="gap">', archive=archive, paths=paths)


class WorkWithAI(unittest.TestCase):
    PAGES = [[p, p] for p in ("index.html", "lessons/04-models/01-a.html", "ai/ask.html", "ai/check.html", "projects/index.html", "topics/index.html")]

    def groups(self, paths):
        items = [{**ITEM, "id": "python." + n, "path": p, "level": "all"} for n, p in (
            ("ask", "ai/ask.html"), ("check", "ai/check.html"), ("model", "lessons/04-models/01-a.html"), ("projects", "projects/"))]
        with tempfile.TemporaryDirectory() as folder:
            Path(folder, "econ101.catalog.json").write_text(json.dumps({"items": items, "paths": paths}))
            return [(p, g) for p, _, g in course_order("python", Path(folder), self.PAGES)]

    def test_listed_pages_form_a_chapter_between_advanced_and_examples(self):
        rows = self.groups({"advanced": ["python.model"], "work-with-ai": ["python.check", "python.ask"], "examples": ["python.projects"]})
        self.assertEqual(rows[1:5], [("lessons/04-models/01-a.html", "Advanced"), ("ai/check.html", "Work with AI"),
                                     ("ai/ask.html", "Work with AI"), ("projects/index.html", "Examples")])

    def test_course_without_the_list_has_no_such_chapter(self):
        self.assertNotIn("Work with AI", [g for _, g in self.groups({})])

    def test_a_course_can_add_its_own_chapter_after_the_five_fixed_ones(self):
        rows = self.groups({"templates": ["python.ask"], "work-with-ai": ["python.check"], "advanced": ["python.model"],
                            "examples": ["python.projects"]})
        self.assertEqual(list(dict.fromkeys(g for _, g in rows)),
                         ["Overview", "Advanced", "Templates", "Work with AI", "Examples", "Reference"])

    def test_pages_the_catalog_does_not_list_close_the_reference_chapter(self):
        rows = self.groups({"advanced": ["python.model"], "reference": ["python.check"]})
        self.assertEqual(rows, [("index.html", "Overview"), ("lessons/04-models/01-a.html", "Advanced"), ("ai/check.html", "Reference"),
                                ("ai/ask.html", "Reference"), ("projects/index.html", "Reference"), ("topics/index.html", "Reference")])

    def test_a_page_listed_twice_stays_in_the_first_chapter(self):
        rows = self.groups({"beginner": ["python.ask"], "reference": ["python.check", "python.ask"]})
        self.assertEqual([r for r in rows if r[0] == "ai/ask.html"], [("ai/ask.html", "Beginner")])

    def test_every_course_follows_the_same_rule(self):
        with tempfile.TemporaryDirectory() as folder:
            items = [{**ITEM, "id": "x.a", "path": "learn/"}, {**ITEM, "id": "x.b", "path": "deep/", "level": "advanced"}]
            Path(folder, "econ101.catalog.json").write_text(json.dumps({"items": items, "paths": {"quick": ["x.b"], "reference": ["x.a"]}}))
            pages = [[p, p] for p in ("index.html", "deep/index.html", "learn/index.html")]
            for course in ("ai", "github", "markdown", "python", "latex"):
                self.assertEqual([g for *_, g in course_order(course, Path(folder), pages)], ["Overview", "Quick Start", "Reference"])

    def test_unknown_page_in_the_list_stops_the_build(self):
        paths = {"quick": [], "beginner": [], "intermediate": [], "advanced": []}
        Catalog.load(self, [ITEM], '<h2 id="gap">', paths={**paths, "work-with-ai": ["python.missing-values"]})
        with self.assertRaises(CatalogError):
            Catalog.load(self, [ITEM], '<h2 id="gap">', paths={**paths, "work-with-ai": ["python.nowhere"]})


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


class GitHubOrder(unittest.TestCase):
    PAGES = ["course.html", "help.html", "index.html", "learn.html", "lessons/a.html", "lessons/b.html"]

    def site(self, folder, paths, forward=()):
        for page in self.PAGES:
            file = Path(folder, page)
            file.parent.mkdir(exist_ok=True)
            meta = '<meta http-equiv="refresh" content="0; url=index.html">' if page in forward else ""
            file.write_text(f"<title>{page}</title>{meta}")
        items = [dict(id="github." + p.split("/")[-1][:-5], path=p, kind="lesson", level="all") for p in self.PAGES]
        Path(folder, "econ101.catalog.json").write_text(json.dumps(dict(items=items, paths=paths)))
        return Path(folder)

    def test_full_catalog_decides_the_order_and_hides_forwarding_pages(self):
        paths = dict(quick=["github.a", "github.course"], beginner=["github.b"], intermediate=[], advanced=[], examples=[], reference=["github.help"])
        with tempfile.TemporaryDirectory() as folder:
            rows = catalogue("github", self.site(folder, paths, ["learn.html"]))
        self.assertEqual([(r[0], r[2]) for r in rows], [("index.html", "Overview"), ("lessons/a.html", "Quick Start"),
            ("course.html", "Quick Start"), ("lessons/b.html", "Beginner"), ("help.html", "Reference")])

    def test_every_course_hides_forwarding_pages(self):
        paths = dict(quick=["github.a"], beginner=["github.b"], intermediate=[], advanced=[])
        with tempfile.TemporaryDirectory() as folder:
            site = self.site(folder, paths, ["learn.html"])
            for course in ("ai", "github", "markdown", "python", "latex"):
                self.assertNotIn("learn.html", [r[0] for r in catalogue(course, site)])



class AiOrderTest(unittest.TestCase):
    """The AI course's catalog sets its order, and old addresses are not listed."""

    def rows(self):
        pages = {"index.html": "", "01_Setup_Guides/Privacy_And_Data.html": "",
                 "03_Templates/Cheat_Sheet.html": "", "00_Start_Here/Learn.html": '<meta http-equiv="refresh" content="0; url=../index.html">'}
        with tempfile.TemporaryDirectory() as name:
            folder = Path(name)
            for path, head in pages.items():
                (folder / path).parent.mkdir(parents=True, exist_ok=True)
                (folder / path).write_text(f"<head><title>{path}</title>{head}</head><h1>x</h1>")
            items = [dict(id=i, path=p, kind="lesson", level="all") for i, p in
                     (("ai.privacy", "01_Setup_Guides/Privacy_And_Data.html"), ("ai.cheat-sheet", "03_Templates/Cheat_Sheet.html"))]
            paths = dict(quick=[], beginner=["ai.privacy"], intermediate=[], advanced=[])
            paths["reference"] = ["ai.cheat-sheet"]
            (folder / "econ101.catalog.json").write_text(json.dumps(dict(items=items, paths=paths)))
            return {row[0]: row[2] for row in catalogue("ai", folder)}

    def test_catalog_sets_the_order(self):
        rows = self.rows()
        self.assertEqual(rows["01_Setup_Guides/Privacy_And_Data.html"], "Beginner")
        self.assertEqual(rows["03_Templates/Cheat_Sheet.html"], "Reference")
        self.assertNotIn("00_Start_Here/Learn.html", rows)


class LatexOrderTest(unittest.TestCase):
    """The LaTeX course adds a Templates chapter between Examples and Reference."""

    def test_templates_is_a_chapter_only_when_the_catalog_lists_it(self):
        pages = {"index.html": "", "read/index.html": "", "project/index.html": "", "templates/index.html": "",
                 "setup/index.html": "", "topics/index.html": '<meta http-equiv="refresh" content="0; url=../">'}
        items = [dict(id="latex." + p.split("/")[0], path=p.replace("index.html", ""), kind="lesson", level="all")
                 for p in pages if "/" in p and p != "topics/index.html"]
        paths = dict(quick=[], beginner=["latex.read"], intermediate=[], advanced=[], examples=["latex.project"],
                     templates=["latex.templates"], reference=["latex.setup"])
        with tempfile.TemporaryDirectory() as name:
            folder = Path(name)
            for path, head in pages.items():
                (folder / path).parent.mkdir(parents=True, exist_ok=True)
                (folder / path).write_text(f"<head><title>{path}</title>{head}</head>")
            def rows():
                (folder / "econ101.catalog.json").write_text(json.dumps(dict(items=items, paths=paths)))
                return [(row[0].split("/")[0], row[2]) for row in catalogue("latex", folder)]
            self.assertEqual(rows(), [("index.html", "Overview"), ("read", "Beginner"), ("project", "Examples"),
                                      ("templates", "Templates"), ("setup", "Reference")])
            del paths["templates"]
            self.assertNotIn("Templates", [group for _, group in rows()])


if __name__ == "__main__":
    unittest.main()
