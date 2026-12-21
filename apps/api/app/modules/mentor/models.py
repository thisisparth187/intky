from dataclasses import dataclass, field
from datetime import datetime, timezone


@dataclass(slots=True)
class MentorRecord:
    """Domain record for a faculty mentor / professor."""

    id: str
    name: str
    email: str
    department: str


@dataclass(slots=True)
class EndorsementRecord:
    """Domain record for a faculty endorsement of a student or team."""

    id: str
    mentor_id: str
    student_email: str
    problem_id: str
    note: str = ""
    created_at: str = field(
        default_factory=lambda: datetime.now(timezone.utc).isoformat()
    )
