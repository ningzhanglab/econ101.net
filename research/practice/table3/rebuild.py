"""Independent check of Card and Krueger (1994), Table 3, rows 3 and 4.
Run python rebuild.py public.dat with the fixed-width public file.
Nothing is downloaded, modified or written. Requires Python 3.9 or later.
"""
import sys
from decimal import Decimal
from pathlib import Path
from statistics import mean


def employment(row, start):
    """One-based start column of EMPFT. Each field has width five."""
    fields = [row[i - 1:i + 4].strip() for i in (start, start + 6, start + 12)]
    if any(x in ("", ".") for x in fields):
        return None
    full, part, managers = map(Decimal, fields)
    return full + part / 2 + managers


def calculate(rows, balanced):
    changes = {}
    for state, label in [("0", "PA"), ("1", "NJ")]:
        sample = [pair for code, pair in rows if code == state]
        if balanced:
            sample = [pair for pair in sample if None not in pair]
        before, after = [[p[i] for p in sample if p[i] is not None] for i in (0, 1)]
        changes[label] = mean(after) - mean(before)
        print(f"{label}: {len(before)} -> {len(after)} stores, "
              f"{mean(before):.6f} -> {mean(after):.6f} FTE")
    return changes["NJ"] - changes["PA"]


def main(path):
    lines = path.read_text(encoding="ascii").splitlines()
    if len(lines) != 410 or any(len(s) < 138 or s[8] not in "01" for s in lines):
        raise ValueError("Expected 410 fixed-width store records. Check the file and codebook.")
    rows = [(s[8], (employment(s, 26), employment(s, 122))) for s in lines]
    for label, balanced in [("All available", False), ("Balanced", True)]:
        print(label)
        result = calculate(rows, balanced)
        print(f"NJ change minus PA change: {result:.6f} FTE per store")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit("Usage: python rebuild.py public.dat")
    main(Path(sys.argv[1]))
