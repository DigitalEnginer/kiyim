from contextlib import asynccontextmanager
from typing import AsyncGenerator

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pymongo import ASCENDING

from database import get_waitlist_collection
from routes.waitlist import router as waitlist_router


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncGenerator[None, None]:
    """
    Application lifespan handler.
    On startup: ensure a unique index on the 'email' field of the waitlist collection.
    """
    collection = get_waitlist_collection()
    await collection.create_index(
        [("email", ASCENDING)],
        unique=True,
        name="email_unique",
    )
    yield
    # Shutdown logic (if needed) goes here


app = FastAPI(
    title="Kiyim API",
    version="1.0.0",
    description="Backend API for the Kiyim waitlist",
    lifespan=lifespan,
)

# ---------------------------------------------------------------------------
# CORS
# ---------------------------------------------------------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "https://kiyim.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------------------------------------------------------------------
# Routers
# ---------------------------------------------------------------------------
app.include_router(waitlist_router)


# ---------------------------------------------------------------------------
# Health check
# ---------------------------------------------------------------------------
@app.get("/", tags=["health"])
async def root() -> dict[str, str]:
    return {"status": "ok", "service": "kiyim-backend"}
