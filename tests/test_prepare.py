"""python3 -m unittest discover -s tests"""

import os, subprocess, sys, tempfile, unittest, unittest.mock
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
sys.path.insert(0, str(ROOT / "scripts"))
import prepare
from changed_courses import COURSES, affected


class LocalCourses(unittest.TestCase):
    def test_every_course_is_complete(self):
        self.assertEqual(sorted(prepare.COURSES), sorted(p.name for p in (ROOT / "courses").iterdir() if p.is_dir()))
        for key, course in prepare.COURSES.items():
            with self.subTest(course=key):
                home = ROOT / "courses" / key
                for name in ("AGENTS.md", "README.md", "LICENSE", "econ101.catalog.json"):
                    self.assertTrue((home / name).is_file(), name)
                self.assertTrue("requirements" not in course or (home / course["requirements"]).is_file())

    def test_an_edit_or_a_new_file_makes_the_last_result_stale(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            for name in ("prepare.py", "scripts/course_data/sitecustomize.py", "courses/ai/page.md", "courses/ai/.gitignore"):
                (root / name).parent.mkdir(parents=True, exist_ok=True)
                (root / name).write_text("out/\n")
            subprocess.run(["git", "init", "-q"], cwd=root, check=True)
            with unittest.mock.patch.multiple(prepare, ROOT=root, __file__=str(root / "prepare.py")):
                marks = [prepare.fingerprint("ai")]
                (root / "courses/ai/out").mkdir()
                (root / "courses/ai/out/built.html").write_text("ignored output")
                self.assertEqual(prepare.fingerprint("ai"), marks[0])
                (root / "courses/ai/page.md").write_text("edited")
                marks.append(prepare.fingerprint("ai"))
                (root / "courses/ai/new.md").write_text("new")
                marks.append(prepare.fingerprint("ai"))
                self.assertEqual(len(set(marks)), 3)

    def test_lessons_read_their_data_from_this_checkout(self):
        with tempfile.TemporaryDirectory() as folder:
            Path(folder, "data").mkdir()
            Path(folder, "data/a b.csv").write_text("local copy")
            env = {**os.environ, "PYTHONPATH": str(ROOT / "scripts/course_data"),
                   "ECON101_DATA_ADDRESS": "https://example.invalid/main/", "ECON101_DATA_FOLDER": folder}
            read = "import urllib.request as u; print(u.urlopen(u.Request('https://example.invalid/main/data/{}')).read().decode())"
            done = subprocess.run([sys.executable, "-c", read.format("a%20b.csv")], env=env, capture_output=True, text=True)
            self.assertEqual(done.stdout.strip(), "local copy", done.stderr)
            missing = subprocess.run([sys.executable, "-c", read.format("none.csv")], env=env, capture_output=True, text=True)
            self.assertNotEqual(missing.returncode, 0)


class Changes(unittest.TestCase):
    def test_a_course_edit_checks_that_course_and_shared_code_checks_all(self):
        self.assertEqual(affected(["courses/python/index.qmd", "docs/architecture.md", "README.md"]), ["python"])
        self.assertEqual(affected(["src/pages/start.astro"]), [])
        for shared in ("lesson/fill.mjs", "design-system/VERSION", "prepare.py", "public/exercises.js", ".github/workflows/site.yml", "courses/new.txt"):
            self.assertEqual(affected([shared]), COURSES, shared)
