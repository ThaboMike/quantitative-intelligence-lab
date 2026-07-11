"""Econometric estimation helpers."""

import numpy as np
import pandas as pd


def ols_summary(y: pd.Series, x: pd.DataFrame) -> dict:
    """Simple OLS coefficient summary (demonstration helper)."""
    x_mat = np.column_stack([np.ones(len(x)), x.values])
    beta, _, _, _ = np.linalg.lstsq(x_mat, y.values, rcond=None)
    return {
        "coefficients": dict(zip(["intercept", *x.columns], beta.tolist())),
        "n_obs": len(y),
    }
