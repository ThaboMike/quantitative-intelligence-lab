"""Health check endpoints."""

from fastapi import APIRouter

router = APIRouter(tags=["health"])


@router.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok", "service": "qil-api"}


@router.get("/")
async def root() -> dict[str, str]:
    return {"message": "Quantitative Intelligence Lab API", "docs": "/docs"}
