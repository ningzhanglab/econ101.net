"""Run with Python 3.8+ in normal mode. No files, network or third-party packages."""
from collections import Counter
from copy import deepcopy

ROWS = [("A", 17), ("B", 18), ("C", 19), ("D", None)]
EXPECTED = {"eligible": ["B", "C"], "underage": ["A"], "review": ["D"]}

def classify(rows):
    seen = set()
    groups = {"eligible": [], "underage": [], "review": []}
    for person, age in rows:
        if person in seen:
            raise ValueError("Repeated ID: " + person)
        seen.add(person)
        if age is None:
            key = "review"
        elif type(age) is not int or age < 0:
            raise ValueError("Expected whole years or None")
        else:
            key = "eligible" if age >= 18 else "underage"
        groups[key].append(person)
    return groups

def matches(actual, expected):
    return Counter(actual) == Counter(expected)

def run():
    original = deepcopy(ROWS)
    groups = classify(ROWS)
    if ROWS != original or set(groups) != set(EXPECTED):
        raise AssertionError("Input or categories changed")
    for name, ids in EXPECTED.items():
        if not matches(groups[name], ids):
            raise AssertionError((name, groups[name], ids))
    print(groups)
    for wrong in [["C"], ["A", "C"], ["B", "B", "C"]]:
        if matches(wrong, EXPECTED["eligible"]):
            raise AssertionError("A bad result passed")
        print("Detected incorrect output:", wrong)
    for row in [("A", 18), ("E", -1), ("F", 17.5)]:
        try:
            classify(ROWS + [row])
        except ValueError as err:
            print("Rejected input:", err)
        else:
            raise AssertionError(row)
    print("All checks passed on the supplied examples.")

if __name__ == "__main__":
    run()
