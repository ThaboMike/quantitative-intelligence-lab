"""Risk analytics."""

import json
from pathlib import Path

import numpy as np

from qil_core.paths import web_data_dir, ensure_dir


def risk_summary() -> dict:
    rng = np.random.default_rng(7)
    returns = rng.normal(0.0003, 0.015, 252)
    var_95 = float(np.percentile(returns, 5) * 100)
    var_99 = float(np.percentile(returns, 1) * 100)
    return {
        "title": "Risk Analytics",
        "var_95_1d": round(var_95, 2),
        "var_99_1d": round(var_99, 2),
        "var_benchmark": -2.31,
        "cvar_95": round(var_95 * 1.3, 2),
        "max_drawdown": -12.4,
        "beta": 0.87,
        "tracking_error": 2.1,
    }


def export_risk_json(output_path: Path | None = None) -> Path:
    data = risk_summary()
    path = output_path or web_data_dir() / "risk.json"
    ensure_dir(path.parent)
    path.write_text(json.dumps(data, indent=2))
    return path
