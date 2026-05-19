from datetime import datetime
from pydantic import BaseModel, EmailStr


class WaitlistEntry(BaseModel):
    email: EmailStr
    created_at: datetime
    position: int


class WaitlistRequest(BaseModel):
    email: EmailStr


class WaitlistResponse(BaseModel):
    success: bool
    position: int


class CountResponse(BaseModel):
    count: int
