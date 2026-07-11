"""FastAPI application for Quantitative Intelligence Lab."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from qil_core.config import settings

from app.routers import health, analytics

app = FastAPI(
    title="Quantitative Intelligence Lab API",
    version="0.1.0",
    description="Institutional quantitative analytics API",
)

origins = [o.strip() for o in settings.cors_origins.split(",") if o.strip()]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins or ["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router)
app.include_router(analytics.router, prefix="/v1")
