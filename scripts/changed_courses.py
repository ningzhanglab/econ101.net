"""Which courses must a pull request check? Prints a JSON list for the workflow.

  python scripts/changed_courses.py BASE    courses that differ from BASE, or all of them
                                            when anything they share has changed
"""

import json, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
COURSES = list(json.loads((ROOT / "courses.json").read_text(encoding="utf-8")))
# Files that no course build or check reads.
APART = ("docs/", "research/", "src/", "public/", "case/", ".github/ISSUE_TEMPLATE/")


def affected(files):
    found = set()
    for name in files:
        parts = name.split("/")
        if parts[0] == "courses" and len(parts) > 2 and parts[1] in COURSES:
            found.add(parts[1])
        elif not (name.startswith(APART) and name != "public/exercises.js") and not ("/" not in name and name.endswith(".md")):
            return COURSES
    return [c for c in COURSES if c in found]


if __name__ == "__main__":
    changed = subprocess.check_output(["git", "diff", "--name-only", "--no-renames", sys.argv[1], "HEAD"], text=True, cwd=ROOT)
    print(json.dumps(affected(changed.splitlines())))
