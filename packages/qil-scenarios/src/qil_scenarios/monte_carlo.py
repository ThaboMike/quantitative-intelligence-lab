"""Monte Carlo simulation engine, calibrated from real historical data by default."""

import numpy as np

from qil_core.market_data import daily_returns, fetch_fred_series

TRADING_DAYS_PER_YEAR = 252
DEFAULT_BENCHMARK_SERIES_ID = "SP500"


def calibrate_from_history(series_id: str = DEFAULT_BENCHMARK_SERIES_ID) -> tuple[float, float]:
    """Return (annualized mu, annualized sigma) estimated from real historical returns."""
    prices = fetch_fred_series(series_id)
    returns = daily_returns(prices)
    mu = float(returns.mean() * TRADING_DAYS_PER_YEAR)
    sigma = float(returns.std(ddof=1) * np.sqrt(TRADING_DAYS_PER_YEAR))
    return mu, sigma


def run_monte_carlo(
    initial_value: float = 100.0,
    mu: float | None = None,
    sigma: float | None = None,
    horizon: int = 252,
    n_paths: int = 1000,
    seed: int = 42,
) -> dict:
    """Geometric Brownian motion simulation. `mu`/`sigma` default to values
    calibrated from real historical returns rather than fixed constants;
    pass explicit values to override the calibration.
    """
    if mu is None or sigma is None:
        calibrated_mu, calibrated_sigma = calibrate_from_history()
        mu = calibrated_mu if mu is None else mu
        sigma = calibrated_sigma if sigma is None else sigma

    rng = np.random.default_rng(seed)
    dt = 1 / TRADING_DAYS_PER_YEAR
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
        "calibrated_mu": round(mu, 4),
        "calibrated_sigma": round(sigma, 4),
    }
