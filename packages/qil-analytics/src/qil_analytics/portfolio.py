"""Portfolio analytics grounded in real historical market data."""

import json
from pathlib import Path

import numpy as np

from qil_analytics._market import (
    annualized_sharpe,
    benchmark_daily_returns,
    portfolio_daily_returns,
)
from qil_core.paths import ensure_dir, web_data_dir


def _rebased_performance_series(returns: np.ndarray, start: float = 100.0) -> list[dict]:
    levels = start * np.cumprod(1 + returns)
    return [{"month": i, "value": round(float(v), 2)} for i, v in enumerate(levels)]


def portfolio_summary() -> dict:
    benchmark_returns = benchmark_daily_returns()
    portfolio_returns = portfolio_daily_returns(benchmark_returns)

    series = _rebased_performance_series(portfolio_returns)
    current = series[-1]["value"]
    period_return_pct = current - 100.0

    return {
        "title": "Portfolio Overview",
        "aum": "$28.74B",
        "aum_change": f"{period_return_pct:+.2f}%",
        "sharpe_ratio": round(annualized_sharpe(portfolio_returns), 2),
        "sharpe_benchmark": round(annualized_sharpe(benchmark_returns.to_numpy()), 2),
        "performance": series,
        "current_value": current,
    }


def export_portfolio_json(output_path: Path | None = None) -> Path:
    data = portfolio_summary()
    path = output_path or web_data_dir() / "portfolio.json"
    ensure_dir(path.parent)
    path.write_text(json.dumps(data, indent=2))
    return path
