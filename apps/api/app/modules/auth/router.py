from typing import Literal

from fastapi import APIRouter
from pydantic import BaseModel, Field

Role = Literal["company", "professor", "student"]

router = APIRouter(prefix="/auth", tags=["auth"])


class LoginRequest(BaseModel):
    """Role-based sign-in payload."""

    email: str = Field(..., min_length=3)
    role: Role
    password: str | None = None


class TokenResponse(BaseModel):
    """Issued session token response."""

    access_token: str
    token_type: str = "bearer"
    role: Role
    email: str


@router.get("/health")
def auth_health() -> dict[str, str]:
    """Return health status for the auth module."""
    return {"status": "ok", "module": "auth"}


@router.post("/login", response_model=TokenResponse)
def login(payload: LoginRequest) -> TokenResponse:
    """Authenticate a user by role and return a development bearer token."""
    normalized_email = payload.email.strip().lower()
    return TokenResponse(
        access_token=f"dev-{payload.role}-{normalized_email}",
        role=payload.role,
        email=normalized_email,
    )
