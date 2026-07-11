from qil_scenarios import run_monte_carlo, run_stress_test


def test_monte_carlo():
    result = run_monte_carlo(n_paths=100, horizon=50)
    assert result["n_paths"] == 100
    assert "mean_terminal" in result


def test_stress_test():
    result = run_stress_test(
        scenarios={"shock": -0.1},
        base_portfolio={"a": 0.5, "b": 0.5},
    )
    assert "shock" in result
