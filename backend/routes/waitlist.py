from datetime import datetime, timezone

from fastapi import APIRouter, HTTPException, status
from pymongo.errors import DuplicateKeyError

from database import get_waitlist_collection
from models import CountResponse, WaitlistRequest, WaitlistResponse

router = APIRouter(prefix="/api/waitlist", tags=["waitlist"])


@router.post(
    "",
    response_model=WaitlistResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Add email to waitlist",
)
async def add_to_waitlist(body: WaitlistRequest) -> WaitlistResponse:
    """
    Add an email address to the waitlist.

    - Returns 409 if the email is already registered.
    - Returns 201 with the assigned position on success.
    """
    collection = get_waitlist_collection()

    # Check for duplicate before inserting (also caught by unique index below)
    existing = await collection.find_one({"email": body.email})
    if existing:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="This email is already on the waitlist.",
        )

    # Determine next position atomically: count of existing docs + 1
    count: int = await collection.count_documents({})
    position: int = count + 1

    document = {
        "email": body.email,
        "created_at": datetime.now(tz=timezone.utc),
        "position": position,
    }

    try:
        await collection.insert_one(document)
    except DuplicateKeyError:
        # Race condition: another request inserted the same email concurrently
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="This email is already on the waitlist.",
        )
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Database error: {exc}",
        )

    return WaitlistResponse(success=True, position=position)


@router.get(
    "/count",
    response_model=CountResponse,
    status_code=status.HTTP_200_OK,
    summary="Get total waitlist count",
)
async def get_waitlist_count() -> CountResponse:
    """Return the total number of emails on the waitlist."""
    collection = get_waitlist_collection()

    try:
        count: int = await collection.count_documents({})
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Database error: {exc}",
        )

    return CountResponse(count=count)
