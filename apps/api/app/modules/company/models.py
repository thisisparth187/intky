from dataclasses import dataclass, field
from datetime import datetime, timezone
from typing import Literal

ProblemStage = Literal[1, 2, 3, 4, 5]


@dataclass(slots=True)
class CompanyRecord:
    """Domain record for an industry partner company."""

    id: str
    company_name: str
    contact_email: str
    address: str = ""
    industry: str = "Engineering & AI"
    website: str = ""
    contact_person: str = ""
    phone: str = ""
    about: str = ""


@dataclass(slots=True)
class ProblemRecord:
    """Domain record for a company-submitted problem statement."""

    id: str
    title: str
    description: str
    company_name: str
    completed_stage: ProblemStage = 1
    pdf_name: str | None = None
    assigned_professor: str | None = None
    assigned_team: str | None = None
    required_skills: list[str] = field(default_factory=list)
    created_at: str = field(
        default_factory=lambda: datetime.now(timezone.utc).isoformat()
    )
