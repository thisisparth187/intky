from functools import lru_cache

from fastapi import APIRouter, Depends, HTTPException, status

from app.modules.student.schemas import (
    ApplicationCreate,
    ApplicationItem,
    ApplicationStatusUpdate,
    RecommendationItem,
    StudentProfile,
    StudentProfileUpdate,
)
from app.modules.student.service import StudentService

router = APIRouter(prefix="/student", tags=["student"])


@lru_cache
def get_student_service() -> StudentService:
    """Provide a shared StudentService instance."""
    return StudentService()


@router.get("/health")
def student_health() -> dict[str, str]:
    """Return health status for the student module."""
    return {"status": "ok", "module": "student"}


@router.get("/profile", response_model=StudentProfile)
def read_student_profile(
    service: StudentService = Depends(get_student_service),
) -> StudentProfile:
    """Fetch the active student profile."""
    return service.get_profile()


@router.put("/profile", response_model=StudentProfile)
def update_student_profile(
    payload: StudentProfileUpdate,
    service: StudentService = Depends(get_student_service),
) -> StudentProfile:
    """Update student profile fields."""
    return service.update_profile(payload)


@router.get("/recommendations", response_model=list[RecommendationItem])
def list_student_recommendations(
    service: StudentService = Depends(get_student_service),
) -> list[RecommendationItem]:
    """Return skill-matched problem statement recommendations."""
    return service.list_recommendations()


@router.get("/applications", response_model=list[ApplicationItem])
def list_student_applications(
    service: StudentService = Depends(get_student_service),
) -> list[ApplicationItem]:
    """List applications submitted by the student."""
    return service.list_applications()


@router.post(
    "/applications",
    response_model=ApplicationItem,
    status_code=status.HTTP_201_CREATED,
)
def create_student_application(
    payload: ApplicationCreate,
    service: StudentService = Depends(get_student_service),
) -> ApplicationItem:
    """Submit a new application to a problem statement."""
    return service.create_application(payload)


@router.patch("/applications/{application_id}/status", response_model=ApplicationItem)
def update_student_application_status(
    application_id: str,
    payload: ApplicationStatusUpdate,
    service: StudentService = Depends(get_student_service),
) -> ApplicationItem:
    """Transition a student application's status."""
    try:
        updated = service.transition_application_status(application_id, payload)
    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(exc),
        ) from exc
    if updated is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Application not found.",
        )
    return updated
