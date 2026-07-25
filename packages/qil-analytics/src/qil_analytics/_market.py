"""Shared real-market-data plumbing for portfolio and risk analytics.

The example portfolio below is not a real fund's holdings — it is
constructed from real S&P 500 factor returns (via FRED, see
`qil_core.market_data`) plus a small idiosyncratic component, so the
analytics operate on realistic return dynamics instead of pure random
noise while still being clearly illustrative.
"""

from __future__ import annotations

import numpy as np
import pandas as pd

from qil_core.market_data import daily_returns, fetch_fred_series

BENCHMARK_SERIES_ID = "SP500"
TRADING_DAYS_PER_YEAR = 252
PORTFOLIO_BETA = 0.85
IDIOSYNCRATIC_DAILY_VOL = 0.004
IDIOSYNCRATIC_SEED = 42
DEFAULT_WINDOW = 504  # ~2 trading years


def benchmark_daily_returns(window: int = DEFAULT_WINDOW) -> pd.Series:
    """Real S&P 500 daily returns for the trailing `window` trading days."""
    prices = fetch_fred_series(BENCHMARK_SERIES_ID)
    return daily_returns(prices).tail(window)


def portfolio_daily_returns(benchmark_returns: pd.Series) -> np.ndarray:
    """Illustrative example portfolio with real market-factor exposure."""
    rng = np.random.default_rng(IDIOSYNCRATIC_SEED)
    idiosyncratic = rng.normal(0.0, IDIOSYNCRATIC_DAILY_VOL, len(benchmark_returns))
    return PORTFOLIO_BETA * benchmark_returns.to_numpy() + idiosyncratic


def annualized_sharpe(returns: np.ndarray, risk_free: float = 0.0) -> float:
    returns = np.asarray(returns)
    vol = returns.std(ddof=1) * np.sqrt(TRADING_DAYS_PER_YEAR)
    if vol == 0:
        return 0.0
    mean_excess = returns.mean() * TRADING_DAYS_PER_YEAR - risk_free
    return float(mean_excess / vol)
