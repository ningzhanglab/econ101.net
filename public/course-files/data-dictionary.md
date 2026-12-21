# Data dictionary: education-wages.csv

Simulated teaching data. No row describes a real person.

| Column | Meaning | Values |
| --- | --- | --- |
| person_id | Row identifier | 1 to 600 |
| age | Age in years | 18 to 67 |
| education | Highest level completed | secondary, college, university, postgraduate. Some entries have extra spaces or capitals |
| employed | In paid work | 1 yes, 0 no |
| hours_per_week | Usual weekly hours | 0 if not employed |
| hourly_wage | Dollars per hour | `-99` means **not reported**. Blank means not employed |

## Rules for the average wage

- Age 25 to 55, including both ends.
- Works at least 35 hours a week.
- `-99` is not a wage. Leave it out of the calculation and report how many there are.
- Never edit this file. Work on a copy.
