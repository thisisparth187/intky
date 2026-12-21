from functools import lru_cache

from fastapi import APIRouter, Depends, status

from app.modules.mentor.schemas import (
    EndorsementCreate,
    EndorsementItem,
    MentorAssignmentSummary,
    MentorProfile,
    MentorProfileUpdate,
)
from app.modules.mentor.service import MentorService

router = APIRouter(prefix="/mentor", tags=["mentor"])


@lru_cache
def get_mentor_service() -> MentorService:
    """Provide a shared MentorService instance."""
    return MentorService()


@router.get("/health")
def mentor_health() -> dict[str, str]:
    """Return health status for the mentor module."""
    return {"status": "ok", "module": "mentor"}


@router.get("/profile", response_model=MentorProfile)
def read_mentor_profile(
    service: MentorService = Depends(get_mentor_service),
) -> MentorProfile:
    """Fetch the active faculty mentor profile."""
    return service.get_profile()


@router.put("/profile", response_model=MentorProfile)
def update_mentor_profile(
    payload: MentorProfileUpdate,
    service: MentorService = Depends(get_mentor_service),
) -> MentorProfile:
    """Update faculty mentor profile fields."""
    return service.update_profile(payload)


@router.get("/assignments", response_model=list[MentorAssignmentSummary])
def list_mentor_assignments(
    service: MentorService = Depends(get_mentor_service),
) -> list[MentorAssignmentSummary]:
    """List problem statements assigned to the mentor."""
    return service.list_assignments()


@router.get("/endorsements", response_model=list[EndorsementItem])
def list_mentor_endorsements(
    service: MentorService = Depends(get_mentor_service),
) -> list[EndorsementItem]:
    """List endorsements issued by the mentor."""
    return service.list_endorsements()


@router.post(
    "/endorsements",
    response_model=EndorsementItem,
    status_code=status.HTTP_201_CREATED,
)
def create_mentor_endorsement(
    payload: EndorsementCreate,
    service: MentorService = Depends(get_mentor_service),
) -> EndorsementItem:
    """Create a faculty endorsement for a student application."""
    return service.create_endorsement(payload)
