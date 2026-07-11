"""Data loaders for research projects."""

from pathlib import Path

import pandas as pd


def load_csv(path: Path | str, **kwargs) -> pd.DataFrame:
    return pd.read_csv(path, **kwargs)
