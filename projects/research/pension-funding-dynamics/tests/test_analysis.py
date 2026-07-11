from pension_funding_dynamics import run_analysis


def test_run_analysis():
    result = run_analysis()
    assert result["project"] == "pension-funding-dynamics"
