from dataclasses import replace

from app.modules.mentor.repository import MentorRepository
from app.modules.mentor.schemas import (
    EndorsementCreate,
    EndorsementItem,
    MentorAssignmentSummary,
    MentorProfile,
    MentorProfileUpdate,
)


class MentorService:
    """Business logic for faculty mentor oversight and endorsements."""

    def __init__(self, repository: MentorRepository | None = None) -> None:
        self._repo = repository or MentorRepository()

    def get_profile(self) -> MentorProfile:
        return MentorProfile.model_validate(self._repo.get_profile())

    def update_profile(self, payload: MentorProfileUpdate) -> MentorProfile:
        current = self._repo.get_profile()
        updates = payload.model_dump(exclude_none=True)
        updated = self._repo.save_profile(replace(current, **updates))
        return MentorProfile.model_validate(updated)

    def list_assignments(self) -> list[MentorAssignmentSummary]:
        return [
            MentorAssignmentSummary(
                problem_id="ps-1",
                title="Autonomous Warehouse Fleet Telemetry",
                company_name="Aether Robotics Pvt. Ltd.",
                stage=2,
            )
        ]

    def list_endorsements(self) -> list[EndorsementItem]:
        return [
            EndorsementItem.model_validate(item)
            for item in self._repo.list_endorsements()
        ]

    def create_endorsement(self, payload: EndorsementCreate) -> EndorsementItem:
        record = self._repo.create_endorsement(
            student_email=payload.student_email.strip().lower(),
            problem_id=payload.problem_id.strip(),
            note=payload.note.strip(),
        )
        return EndorsementItem.model_validate(record)
