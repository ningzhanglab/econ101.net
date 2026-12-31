"""Only the files named here may enter the downloadable research project."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

FILES = {
    "README.md": "README.md",
    "AGENTS.md": "agent-instructions.txt",
    ".gitignore": "ignore.txt",
    ".github/workflows/checks.yml.example": "checks.yml.example",
    "data/raw/visits.csv": "data/raw/visits.csv",
    "src/analysis.py": "src/analysis.py",
    "tests/test_analysis.py": "tests/test_analysis.py",
    "notebooks/README.md": "notebook-notes.md",
    "paper/main.tex": "paper/main.tex",
    "skills/check-sample/SKILL.md": "skills/check-sample/SKILL.md",
}


def package(target):
    root = Path(__file__).resolve().parents[1] / "research"
    with ZipFile(target, "w", ZIP_DEFLATED) as archive:
        for name, path in FILES.items():
            archive.write(root / "starter" / path, "research-project/" + name)
        archive.write(root / "practice/run-record.md", "research-project/run-record.md")
