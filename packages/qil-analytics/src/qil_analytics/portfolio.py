"""Portfolio analytics."""

import json
from pathlib import Path

import numpy as np

from qil_core.paths import web_data_dir, ensure_dir


def _generate_performance_series(n: int = 120) -> list[dict]:
    rng = np.random.default_rng(42)
    value = 100.0
    series = []
    for i in range(n):
        value *= 1 + rng.normal(0.0008, 0.012)
        series.append({"month": i, "value": round(value, 2)})
    return series


def portfolio_summary() -> dict:
    series = _generate_performance_series()
    current = series[-1]["value"]
    return {
        "title": "Portfolio Overview",
        "aum": "$28.74B",
        "aum_change": "+3.62%",
        "sharpe_ratio": 1.24,
        "sharpe_benchmark": 0.82,
        "performance": series,
        "current_value": current,
    }


def export_portfolio_json(output_path: Path | None = None) -> Path:
    data = portfolio_summary()
    path = output_path or web_data_dir() / "portfolio.json"
    ensure_dir(path.parent)
    path.write_text(json.dumps(data, indent=2))
    return path
