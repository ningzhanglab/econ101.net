"""Small updates and large residuals. Run with Python 3.8+."""
from math import isclose

def solve(rate, step_tol=1e-4, residual_tol=1e-4, cap=100):
    p = 0.0
    for iteration in range(1, cap + 1):
        new = p + rate * (10.0 - p)
        step = abs(new - p)
        residual = abs(10.0 - new)
        p = new
        if iteration == 1:
            print(f"rate={rate:g} first step={step:g} dollars, residual={residual:g} units")
        if step <= step_tol and residual <= residual_tol:
            return iteration, p, step, residual, "both checks passed"
    return iteration, p, step, residual, "iteration limit reached"

if __name__ == "__main__":
    for rate in (1e-6, 0.5):
        n, price, step, residual, reason = solve(rate)
        print(f"n={n}, price={price:.8f}, step={step:.8f}, residual={residual:.8f}: {reason}")
        if rate == 0.5 and not isclose(price, 10.0, rel_tol=0, abs_tol=1e-4):
            raise AssertionError("Known solution missed")
        if rate == 1e-6 and residual < 9:
            raise AssertionError("Small-update illustration changed")
