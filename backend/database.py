import os
from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorCollection, AsyncIOMotorDatabase
from dotenv import load_dotenv

load_dotenv()

MONGODB_URL: str = os.getenv("MONGODB_URL", "")
DB_NAME: str = os.getenv("DB_NAME", "kiyim")

if not MONGODB_URL:
    raise RuntimeError("MONGODB_URL is not set in environment variables")

_client: AsyncIOMotorClient | None = None


def get_client() -> AsyncIOMotorClient:
    global _client
    if _client is None:
        _client = AsyncIOMotorClient(MONGODB_URL)
    return _client


def get_database() -> AsyncIOMotorDatabase:
    return get_client()[DB_NAME]


def get_waitlist_collection() -> AsyncIOMotorCollection:
    return get_database()["waitlist"]
