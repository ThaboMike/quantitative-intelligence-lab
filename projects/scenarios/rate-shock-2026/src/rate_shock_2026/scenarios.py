"""Rate shock stress test — exemplar scenario project."""

from qil_scenarios import run_stress_test, run_monte_carlo


def run_scenario() -> dict:
    stress = run_stress_test(
        scenarios={"parallel_shift_100bp": -0.08, "credit_widening": -0.12},
        base_portfolio={"government_bonds": 0.35, "corporate_credit": 0.25, "equities": 0.40},
    )
    mc = run_monte_carlo(horizon=252, n_paths=500)
    return {"stress_test": stress, "monte_carlo": mc}
