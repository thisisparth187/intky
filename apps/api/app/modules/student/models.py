from dataclasses import dataclass, field
from datetime import datetime, timezone

from app.shared.applications.state_machine import ApplicationStatus


@dataclass(slots=True)
class StudentRecord:
    """Domain record for a student user."""

    id: str
    name: str
    email: str
    skills: list[str] = field(default_factory=list)


@dataclass(slots=True)
class ApplicationRecord:
    """Domain record for a student application to a problem statement."""

    id: str
    student_id: str
    problem_id: str
    status: ApplicationStatus = "submitted"
    pitch: str = ""
    created_at: str = field(
        default_factory=lambda: datetime.now(timezone.utc).isoformat()
    )
