"""Three fictional regressions with intercepts. Requires NumPy."""
import numpy as np

hours = np.arange(5.0)
score = np.array([10, 12, 17, 19, 30])
prior = np.array([0, 0, 1, 1, np.nan])
ids = np.array(list("ABCDE"))


def fit(mask, control=False):
    columns = [np.ones(len(hours)), hours]
    if control:
        columns.append(prior)
    design = np.column_stack(columns)[mask]
    coef, _, rank, _ = np.linalg.lstsq(design, score[mask], rcond=None)
    if rank != len(columns):
        raise ValueError("No unique coefficient vector")
    print("".join(ids[mask]), round(coef[1], 2))
    return coef[1]


common = np.isfinite(prior)
slopes = [fit(np.isfinite(hours)), fit(common), fit(common, True)]
np.testing.assert_allclose(slopes, [4.7, 3.2, 2.0])
