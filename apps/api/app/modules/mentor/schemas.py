from pydantic import BaseModel, ConfigDict, Field


class MentorProfile(BaseModel):
    """Public/authenticated faculty mentor profile."""

    model_config = ConfigDict(from_attributes=True)

    id: str
    name: str
    email: str
    department: str


class MentorProfileUpdate(BaseModel):
    """Fields allowed when updating a mentor profile."""

    name: str | None = Field(default=None, min_length=2, max_length=120)
    email: str | None = None
    department: str | None = Field(default=None, min_length=2, max_length=120)


class EndorsementCreate(BaseModel):
    """Request payload for endorsing a student on a problem statement."""

    student_email: str = Field(..., min_length=3)
    problem_id: str = Field(..., min_length=1)
    note: str = Field(default="", max_length=500)


class EndorsementItem(BaseModel):
    """Endorsement record returned by mentor endpoints."""

    model_config = ConfigDict(from_attributes=True)

    id: str
    mentor_id: str
    student_email: str
    problem_id: str
    note: str
    created_at: str


class MentorAssignmentSummary(BaseModel):
    """Problem statement assignment overseen by the mentor."""

    problem_id: str
    title: str
    company_name: str
    stage: int
