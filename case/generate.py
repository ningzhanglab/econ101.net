"""Simulated Education and Wages survey used by the story and the course.

python3 case/generate.py           rewrite the public CSV and case/expected.json
python3 case/generate.py --check   fail if the committed files or numbers drifted
Every record is invented. Never present these numbers as real data.
"""

import csv, io, json, random, statistics as st, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CSV = ROOT / "public/course-files/education-wages.csv"
EXPECTED = ROOT / "case/expected.json"
SEED = 20261221
LEVELS = ["secondary", "college", "university", "postgraduate"]


def build(seed=SEED):
    rng = random.Random(seed)
    rows, hidden = [], {}
    for i in range(1, 601):
        a = rng.gauss(0, 1)
        score = 1.5 + 0.9 * a + rng.gauss(0, 0.8)
        index = min(3, max(0, round(score)))
        level = LEVELS[index]
        age = rng.randint(18, 67)
        employed = int(rng.random() >= 0.15)
        h = (
            (
                rng.choice([40, 40, 40, 38, 45, 35])
                if rng.random() < 0.8
                else rng.choice([10, 20, 25, 30])
            )
            if employed
            else 0
        )
        y = round(
            max(7.5, 6 + (12 + 2 * index) + 2.5 * a + 0.05 * (age - 40) + rng.gauss(0, 2)),
            2,
        )
        wage = "" if not employed else "-99" if rng.random() < 0.1 else f"{y:.2f}"
        rows.append([i, age, level if i % 11 else " " + level.upper() + " ", employed, h, wage])
        hidden[i] = y

    def level_of(row):
        return row[2].strip().lower()

    def summarize(hours):
        eligible = [x for x in rows if x[4] >= hours and 25 <= x[1] <= 55]
        valid = [x for x in eligible if x[-1] != "-99"]

        def avg(seq):
            return round(st.mean(float(x[-1]) for x in seq), 2)

        slope = st.linear_regression(
            [12 + 2 * LEVELS.index(level_of(x)) for x in valid],
            [float(x[-1]) for x in valid],
        ).slope
        return dict(
            eligible=len(eligible),
            missing=len(eligible) - len(valid),
            reported=len(valid),
            invalid_mean=avg(eligible),
            reported_mean=avg(valid),
            simulated_full_mean=round(st.mean(hidden[x[0]] for x in eligible), 2),
            by_education={l: avg([x for x in valid if level_of(x) == l]) for l in LEVELS},
            slope=round(slope, 2),
        )

    out = io.StringIO()
    w = csv.writer(out, lineterminator="\n")
    w.writerow(["person_id", "age", "education", "employed", "hours_per_week", "hourly_wage"])
    w.writerows(rows)
    facts = dict(seed=seed, simulated=True, hours35=summarize(35), hours30=summarize(30))
    eligible = [x for x in rows if x[4] >= 35 and 25 <= x[1] <= 55]
    codes = [i for i, x in enumerate(eligible) if x[-1] == "-99"]
    wages = [float(x[-1]) for x in eligible if x[-1] != "-99"]
    # The average after the first k codes slip in as wages, k = 0 ... all.
    facts["slips"] = [
        round((sum(wages) - 99 * k) / (len(wages) + k), 2) for k in range(len(codes) + 1)
    ]
    facts["codes_at"] = codes
    facts["flow"] = [
        ["People in the survey", len(rows)],
        ["Aged 25 to 55", sum(25 <= x[1] <= 55 for x in rows)],
        ["Working at least 35 hours", len(eligible)],
        ["Reported a wage", len(wages)],
    ]
    return out.getvalue(), json.dumps(facts, indent=2) + "\n"


def check_fixture(text):
    a, b = (json.loads(text)[k] for k in ("hours35", "hours30"))
    got = (
        a["eligible"], a["missing"], a["reported"], a["invalid_mean"], a["reported_mean"],
        a["simulated_full_mean"], a["slope"], list(a["by_education"].values()),
        b["eligible"], b["reported"], b["reported_mean"],
    )
    want = (267, 21, 246, 11.64, 21.09, 20.91, 1.87, [15.56, 18.87, 22.67, 26.70], 285, 262, 21.05)
    if got != want:
        raise SystemExit(f"Default fixture changed: {got}")
    slips = json.loads(text)["slips"]
    if (len(slips), slips[0], slips[-1]) != (22, 21.09, 11.64):
        raise SystemExit(f"Slider values disagree with the summary: {slips}")


if __name__ == "__main__":
    table, facts = build()
    check_fixture(facts)
    if "--check" in sys.argv:
        if CSV.read_text() != table or EXPECTED.read_text() != facts:
            raise SystemExit("Committed case files differ from the generator.")
        print("Case files match: 267 eligible, 21 unreported, 246 reported.")
    else:
        CSV.write_text(table, newline="")
        EXPECTED.write_text(facts)
