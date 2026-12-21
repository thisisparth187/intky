from pydantic import BaseModel, ConfigDict, Field

from app.shared.applications.state_machine import ApplicationStatus
from app.shared.matching.scoring import MatchBreakdown


class StudentProfile(BaseModel):
    """Public/authenticated student profile."""

    model_config = ConfigDict(from_attributes=True)

    id: str
    name: str
    email: str
    skills: list[str] = Field(default_factory=list)


class StudentProfileUpdate(BaseModel):
    """Fields allowed when updating a student profile."""

    name: str | None = Field(default=None, min_length=2, max_length=120)
    email: str | None = None
    skills: list[str] | None = None


class RecommendationItem(BaseModel):
    """Recommended problem statement scored against the student's skills."""

    problem_id: str
    title: str
    company_name: str
    match: MatchBreakdown


class ApplicationCreate(BaseModel):
    """Request payload for submitting a problem statement application."""

    problem_id: str = Field(..., min_length=1)
    pitch: str = Field(default="", max_length=1000)


class ApplicationStatusUpdate(BaseModel):
    """Request payload for transitioning an application's status."""

    target_status: ApplicationStatus


class ApplicationItem(BaseModel):
    """Application record returned by student endpoints."""

    model_config = ConfigDict(from_attributes=True)

    id: str
    student_id: str
    problem_id: str
    status: ApplicationStatus
    pitch: str
    created_at: str
