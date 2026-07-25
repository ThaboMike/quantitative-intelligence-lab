"""Risk analytics grounded in real historical market data."""

import json
from pathlib import Path

import numpy as np

from qil_analytics._market import (
    TRADING_DAYS_PER_YEAR,
    benchmark_daily_returns,
    portfolio_daily_returns,
)
from qil_core.paths import ensure_dir, web_data_dir


def risk_summary() -> dict:
    benchmark_returns = benchmark_daily_returns()
    portfolio_returns = portfolio_daily_returns(benchmark_returns)
    benchmark_array = benchmark_returns.to_numpy()

    var_95 = float(np.percentile(portfolio_returns, 5) * 100)
    var_99 = float(np.percentile(portfolio_returns, 1) * 100)
    tail_losses = portfolio_returns[portfolio_returns <= np.percentile(portfolio_returns, 5)]
    cvar_95 = float(tail_losses.mean() * 100) if len(tail_losses) else var_95
    var_benchmark = float(np.percentile(benchmark_array, 5) * 100)

    cumulative = np.cumprod(1 + portfolio_returns)
    running_max = np.maximum.accumulate(cumulative)
    max_drawdown = float(((cumulative - running_max) / running_max).min() * 100)

    beta = float(np.cov(portfolio_returns, benchmark_array)[0, 1] / np.var(benchmark_array))
    tracking_error = float(
        (portfolio_returns - benchmark_array).std(ddof=1) * np.sqrt(TRADING_DAYS_PER_YEAR) * 100
    )

    return {
        "title": "Risk Analytics",
        "var_95_1d": round(var_95, 2),
        "var_99_1d": round(var_99, 2),
        "var_benchmark": round(var_benchmark, 2),
        "cvar_95": round(cvar_95, 2),
        "max_drawdown": round(max_drawdown, 1),
        "beta": round(beta, 2),
        "tracking_error": round(tracking_error, 1),
    }


def export_risk_json(output_path: Path | None = None) -> Path:
    data = risk_summary()
    path = output_path or web_data_dir() / "risk.json"
    ensure_dir(path.parent)
    path.write_text(json.dumps(data, indent=2))
    return path
