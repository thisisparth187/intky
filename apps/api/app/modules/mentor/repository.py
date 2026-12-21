import uuid

from app.modules.mentor.models import EndorsementRecord, MentorRecord


class MentorRepository:
    """In-memory repository for mentor profiles, assignments, and endorsements."""

    def __init__(self) -> None:
        self._profile = MentorRecord(
            id="mentor-1",
            name="Dr. Ananya Sharma",
            email="ananya.sharma@university.edu",
            department="Computer Science & AI",
        )
        self._endorsements: list[EndorsementRecord] = []

    def get_profile(self) -> MentorRecord:
        return self._profile

    def save_profile(self, profile: MentorRecord) -> MentorRecord:
        self._profile = profile
        return self._profile

    def list_endorsements(self) -> list[EndorsementRecord]:
        return list(self._endorsements)

    def create_endorsement(
        self, *, student_email: str, problem_id: str, note: str
    ) -> EndorsementRecord:
        record = EndorsementRecord(
            id=f"end-{uuid.uuid4().hex[:8]}",
            mentor_id=self._profile.id,
            student_email=student_email,
            problem_id=problem_id,
            note=note,
        )
        self._endorsements.append(record)
        return record
