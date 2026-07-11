from qil_analytics import portfolio_summary, risk_summary


def test_portfolio_summary():
    data = portfolio_summary()
    assert "aum" in data
    assert len(data["performance"]) > 0


def test_risk_summary():
    data = risk_summary()
    assert "var_95_1d" in data
