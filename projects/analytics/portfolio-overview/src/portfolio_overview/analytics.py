"""Portfolio overview dashboard analytics."""

from qil_analytics import portfolio_summary


def compute() -> dict:
    return portfolio_summary()
