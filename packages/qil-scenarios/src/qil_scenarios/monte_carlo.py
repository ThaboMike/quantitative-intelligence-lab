"""Monte Carlo simulation engine."""

import numpy as np


def run_monte_carlo(
    initial_value: float = 100.0,
    mu: float = 0.08,
    sigma: float = 0.15,
    horizon: int = 252,
    n_paths: int = 1000,
    seed: int = 42,
) -> dict:
    rng = np.random.default_rng(seed)
    dt = 1 / 252
    paths = np.zeros((n_paths, horizon + 1))
    paths[:, 0] = initial_value
    for t in range(1, horizon + 1):
        z = rng.standard_normal(n_paths)
        paths[:, t] = paths[:, t - 1] * np.exp((mu - 0.5 * sigma**2) * dt + sigma * np.sqrt(dt) * z)
    terminal = paths[:, -1]
    return {
        "mean_terminal": float(np.mean(terminal)),
        "p5": float(np.percentile(terminal, 5)),
        "p95": float(np.percentile(terminal, 95)),
        "n_paths": n_paths,
        "horizon_days": horizon,
    }
