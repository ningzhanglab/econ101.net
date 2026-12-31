"""Test the actual project handed to readers in a clean directory."""
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory
import unittest
from zipfile import ZipFile

from lesson.starter import package


class Starter(unittest.TestCase):
    def test_archive_and_update(self):
        with TemporaryDirectory() as folder:
            archive = Path(folder) / "research-project.zip"
            package(archive)
            with ZipFile(archive) as z:
                self.assertIn("research-project/AGENTS.md", z.namelist())
                self.assertIn("research-project/.github/workflows/checks.yml.example", z.namelist())
                self.assertFalse(any(name.endswith((".yml", ".env")) for name in z.namelist()))
                z.extractall(folder)
            root = Path(folder) / "research-project"

            def run(*args):
                return subprocess.check_output([sys.executable, *args], cwd=root, text=True)

            run("-m", "unittest", "discover", "-s", "tests")
            raw = root / "data/raw/visits.csv"
            original = raw.read_bytes()
            self.assertIn("2 of 4", run("src/analysis.py"))
            self.assertEqual(raw.read_bytes(), original)
            with raw.open("a", encoding="utf-8") as stream:
                stream.write("D,7,completed\n")
            self.assertIn("3 of 4", run("src/analysis.py"))
            for name in ("table.csv", "table.tex", "result.md"):
                self.assertIn("75.0", (root / "outputs" / name).read_text(encoding="utf-8"))
