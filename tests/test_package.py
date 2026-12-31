"""The bundle that standalone course sites download must build without this checkout."""
from pathlib import Path
import json, subprocess, sys, tempfile, unittest, zipfile

ROOT = Path(__file__).resolve().parent.parent


class Package(unittest.TestCase):
    def test_bundle_builds_on_its_own(self):
        with tempfile.TemporaryDirectory() as folder:
            out = Path(folder, "release")
            subprocess.run([sys.executable, "lesson/package_design.py", out], cwd=ROOT, check=True, stdout=subprocess.DEVNULL)
            meta = json.loads((out / "release.json").read_text())
            known = json.loads((ROOT / "tests/design-release.json").read_text())
            if meta["version"] == known["version"]:
                self.assertEqual(meta["sha256"], known["sha256"], "The bundle changed. Give design-system/VERSION a new number "
                                 "and record the new release in tests/design-release.json. Sites refuse a reused version.")
            else:
                self.fail(f"Record the new release in tests/design-release.json: {json.dumps(meta)}")
            work = Path(folder, "course")
            with zipfile.ZipFile(out / (meta["sha256"] + ".zip")) as bundle:
                bundle.extractall(work)
            subprocess.run([sys.executable, "design-system/build.py"], cwd=work, check=True, stdout=subprocess.DEVNULL)
            self.assertTrue((work / "design-system/Econ101-Starter.html").is_file())


if __name__ == "__main__":
    unittest.main()
