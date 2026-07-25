import pandas as pd

from qil_core.market_data import (
    _parse_fred_csv,
    _synthetic_series,
    daily_returns,
    fetch_fred_series,
)


def test_parse_fred_csv_drops_blank_observations():
    raw = b"observation_date,SP500\n2024-01-01,4700.1\n2024-01-02,\n2024-01-03,4720.5\n"
    series = _parse_fred_csv(raw)
    assert series is not None
    assert len(series) == 2
    assert series.iloc[0] == 4700.1


def test_parse_fred_csv_rejects_empty_input():
    assert _parse_fred_csv(b"") is None


def test_parse_fred_csv_rejects_all_blank_values():
    raw = b"observation_date,SP500\n2024-01-01,\n2024-01-02,\n"
    assert _parse_fred_csv(raw) is None


def test_synthetic_series_is_deterministic():
    a = _synthetic_series("SP500", n=50)
    b = _synthetic_series("SP500", n=50)
    pd.testing.assert_series_equal(a, b)
    assert len(a) == 50
    assert (a > 0).all()


def test_fetch_fred_series_falls_back_to_committed_snapshot(monkeypatch, tmp_path):
    # Simulate no network and no runtime cache; the committed data/fallback/SP500.csv
    # snapshot should still be used so precompute works fully offline.
    monkeypatch.setattr("qil_core.market_data._fetch_live", lambda series_id: None)
    monkeypatch.setattr("qil_core.market_data.cache_dir", lambda: tmp_path / "empty-cache")
    series = fetch_fred_series("SP500")
    assert len(series) > 0


def test_fetch_fred_series_synthesizes_when_no_data_available(monkeypatch, tmp_path):
    monkeypatch.setattr("qil_core.market_data._fetch_live", lambda series_id: None)
    monkeypatch.setattr("qil_core.market_data.cache_dir", lambda: tmp_path / "empty-cache")
    monkeypatch.setattr("qil_core.market_data.fallback_dir", lambda: tmp_path / "empty-fallback")
    series = fetch_fred_series("NONEXISTENT_SERIES")
    assert len(series) > 0


def test_daily_returns_drops_leading_nan():
    series = pd.Series([100.0, 101.0, 99.0], index=pd.bdate_range("2024-01-01", periods=3))
    returns = daily_returns(series)
    assert len(returns) == 2
    assert not returns.isna().any()
