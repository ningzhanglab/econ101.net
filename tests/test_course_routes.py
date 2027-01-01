"""Keep the quick-lookup routes independent of the course generator."""
import json
from pathlib import Path
import unittest

from lesson.catalog import load, route

ROOT = Path(__file__).resolve().parents[1]


class CourseRoutes(unittest.TestCase):
    def test_single_chapter_per_page(self):
        for tool in ("ai", "github", "markdown", "python", "latex"):
            data = load(tool, ROOT / "courses" / tool)
            self.assertEqual(list(data["paths"])[:4], ["quick", "beginner", "intermediate", "advanced"])
            pages = {item["id"]: route(item["path"])[0] for item in data["items"]}
            chapters = {}
            for chapter, ids in data["paths"].items():
                for key in ids:
                    path = pages[key]
                    self.assertEqual(chapters.setdefault(path, chapter), chapter, (tool, path))

    def test_method_bookmarks(self):
        inventory = json.loads((ROOT / "docs/migration/route-inventory.json").read_text())
        for slug in (
            "define-the-question", "restore-the-rules", "find-the-change", "who-disappeared",
            "fix-the-claim", "plan-before-results", "write-the-dictionary", "peer-review",
            "check-the-analysis", "report-with-limits", "scope-your-question", "record-decisions",
            "keep-versions", "rebuild-the-result", "submit-and-defend",
        ):
            self.assertIn(f"course/units/{slug}/index.html", inventory["pages"])
