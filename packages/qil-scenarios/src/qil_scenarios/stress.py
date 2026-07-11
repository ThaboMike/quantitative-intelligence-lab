"""Stress test runner interface."""

from typing import Any


def run_stress_test(scenarios: dict[str, float], base_portfolio: dict[str, float]) -> dict[str, Any]:
    """Apply shock scenarios to portfolio weights."""
    results = {}
    for name, shock in scenarios.items():
        stressed = {k: v * (1 + shock) for k, v in base_portfolio.items()}
        total = sum(stressed.values())
        results[name] = {
            "shock": shock,
            "stressed_value": total,
            "pct_change": (total / sum(base_portfolio.values()) - 1) if base_portfolio else 0,
        }
    return results
