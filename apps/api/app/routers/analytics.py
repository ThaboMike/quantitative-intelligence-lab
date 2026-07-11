"""Analytics API endpoints."""

from fastapi import APIRouter

from qil_analytics import portfolio_summary

router = APIRouter(prefix="/analytics", tags=["analytics"])


@router.get("/portfolio")
async def get_portfolio() -> dict:
    return portfolio_summary()


@router.get("/risk")
async def get_risk() -> dict:
    from qil_analytics import risk_summary

    return risk_summary()
