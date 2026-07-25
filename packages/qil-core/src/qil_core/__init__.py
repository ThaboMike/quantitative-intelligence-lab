"""Quantitative Intelligence Lab — core utilities."""

__version__ = "0.1.0"

from qil_core.config import settings
from qil_core.logging import setup_logging
from qil_core.market_data import daily_returns, fetch_fred_series
from qil_core.paths import ensure_dir, repo_root, web_data_dir

__all__ = [
    "__version__",
    "settings",
    "setup_logging",
    "ensure_dir",
    "repo_root",
    "web_data_dir",
    "fetch_fred_series",
    "daily_returns",
]
