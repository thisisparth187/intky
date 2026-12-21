from pydantic import BaseModel, ConfigDict, Field

from app.modules.company.models import ProblemStage


class CompanyProfile(BaseModel):
    """Public/authenticated company profile schema."""

    model_config = ConfigDict(from_attributes=True)

    id: str
    company_name: str
    contact_email: str
    address: str = ""
    industry: str = ""
    website: str = ""
    contact_person: str = ""
    phone: str = ""
    about: str = ""


class CompanyProfileUpdate(BaseModel):
    """Fields allowed when updating a company profile."""

    company_name: str | None = Field(default=None, min_length=2, max_length=120)
    contact_email: str | None = None
    address: str | None = None
    industry: str | None = None
    website: str | None = None
    contact_person: str | None = None
    phone: str | None = None
    about: str | None = None


class ProblemCreate(BaseModel):
    """Request payload for submitting a new problem statement."""

    title: str = Field(..., min_length=3, max_length=200)
    description: str = Field(..., min_length=10)
    company_name: str = Field(default="Aether Robotics Pvt. Ltd.", max_length=120)
    pdf_name: str | None = None
    required_skills: list[str] = Field(default_factory=list)


class ProblemStatementItem(BaseModel):
    """Problem statement representation returned by company endpoints."""

    model_config = ConfigDict(from_attributes=True)

    id: str
    title: str
    description: str
    company_name: str
    completed_stage: ProblemStage
    pdf_name: str | None = None
    assigned_professor: str | None = None
    assigned_team: str | None = None
    required_skills: list[str] = Field(default_factory=list)
    created_at: str
