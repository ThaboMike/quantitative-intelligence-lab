"""Real market data fetching with local caching and an offline-safe fallback.

Precompute jobs run in Docker/CI where outbound network access can be
flaky or unavailable. `fetch_fred_series` tries a live fetch first, then
falls back to a runtime cache, then to a fallback snapshot committed to
the repo, and only synthesizes data as an absolute last resort — always
returning something usable while preferring real data whenever possible.
"""

from __future__ import annotations

import io
import logging
import urllib.error
import urllib.request
import zlib
from pathlib import Path

import numpy as np
import pandas as pd

from qil_core.paths import repo_root

logger = logging.getLogger("qil_core.market_data")

FRED_SERIES_URL = "https://fred.stlouisfed.org/graph/fredgraph.csv?id={series_id}"
FETCH_TIMEOUT_SECONDS = 8


def cache_dir() -> Path:
    """Runtime cache, refreshed on every successful live fetch. Gitignored."""
    return repo_root() / "data" / "cache"


def fallback_dir() -> Path:
    """Snapshot committed to the repo so precompute works fully offline."""
    return repo_root() / "data" / "fallback"


def fetch_fred_series(series_id: str, *, use_cache: bool = True) -> pd.Series:
    """Fetch a daily FRED series as a pandas Series indexed by date.

    Falls back, in order: live fetch -> runtime cache -> committed
    fallback snapshot -> synthetic series (clearly logged).
    """
    series = _fetch_live(series_id)
    if series is not None:
        if use_cache:
            _write_cache(cache_dir() / f"{series_id}.csv", series)
        return series

    for path, label in (
        (cache_dir() / f"{series_id}.csv", "runtime cache"),
        (fallback_dir() / f"{series_id}.csv", "committed fallback snapshot"),
    ):
        series = _read_cache(path)
        if series is not None:
            logger.warning(
                "Live fetch failed for FRED series %s; using %s at %s", series_id, label, path
            )
            return series

    logger.warning(
        "Live fetch failed for FRED series %s and no cache is available; using synthetic data",
        series_id,
    )
    return _synthetic_series(series_id)


def daily_returns(series: pd.Series) -> pd.Series:
    """Simple daily percentage returns, with the leading NaN dropped."""
    return series.pct_change().dropna()


def _fetch_live(series_id: str) -> pd.Series | None:
    url = FRED_SERIES_URL.format(series_id=series_id)
    try:
        request = urllib.request.Request(url, headers={"User-Agent": "qil-precompute/0.1"})
        with urllib.request.urlopen(request, timeout=FETCH_TIMEOUT_SECONDS) as response:
            raw = response.read()
    except (urllib.error.URLError, TimeoutError, OSError) as exc:
        logger.info("Live fetch failed for FRED series %s: %s", series_id, exc)
        return None
    return _parse_fred_csv(raw)


def _parse_fred_csv(raw: bytes) -> pd.Series | None:
    try:
        df = pd.read_csv(io.BytesIO(raw))
    except Exception:
        return None
    if df.shape[1] < 2:
        return None
    date_col, value_col = df.columns[0], df.columns[1]
    df[value_col] = pd.to_numeric(df[value_col], errors="coerce")
    df = df.dropna(subset=[value_col])
    if df.empty:
        return None
    series = pd.Series(
        df[value_col].to_numpy(),
        index=pd.to_datetime(df[date_col]),
        name="value",
    )
    return series.sort_index()


def _write_cache(path: Path, series: pd.Series) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    series.rename("value").to_csv(path, header=True, index_label="date")


def _read_cache(path: Path) -> pd.Series | None:
    if not path.exists():
        return None
    try:
        df = pd.read_csv(path, index_col=0, parse_dates=True)
    except Exception:
        return None
    if df.empty:
        return None
    return df.iloc[:, 0].rename("value")


def _synthetic_series(series_id: str, n: int = 756) -> pd.Series:
    """Deterministic, clearly-labeled synthetic series used only if no real data is reachable."""
    seed = zlib.crc32(series_id.encode())
    rng = np.random.default_rng(seed)
    dates = pd.bdate_range(end=pd.Timestamp.today().normalize(), periods=n)
    returns = rng.normal(0.0004, 0.011, n)
    levels = 100.0 * (1 + pd.Series(returns, index=dates)).cumprod()
    return levels.rename("value")
