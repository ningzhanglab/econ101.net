from pathlib import Path
import subprocess, sys, unittest

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
from lesson.strict import Kit


class Strict(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        subprocess.run([sys.executable, "design-system/build.py"], cwd=ROOT, check=True, stdout=subprocess.DEVNULL)
        cls.kit = Kit(ROOT / "design-system")

    def test_kit_pages_and_components_pass(self):
        for name in ("Starter", "Lesson", "Lesson-Numbered", "Library", "Home"):
            self.assertEqual(self.kit.problems((ROOT / f"design-system/Econ101-{name}.html").read_text()), [], name)

    def test_foreign_design_is_reported(self):
        for bad in ('<div class="hero-card">x</div>', "<iframe></iframe>", "<footer>x</footer>",
                    '<p style="color:red">x</p>', "<nav></nav>" * 4):
            self.assertTrue(self.kit.problems(bad), bad)


if __name__ == "__main__":
    unittest.main()
