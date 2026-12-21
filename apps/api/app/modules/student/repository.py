import uuid

from app.modules.student.models import ApplicationRecord, StudentRecord
from app.shared.applications.state_machine import ApplicationStatus


class StudentRepository:
    """In-memory repository for student profiles and applications."""

    def __init__(self) -> None:
        self._profile = StudentRecord(
            id="stu-1",
            name="Alex Kumar",
            email="alex.kumar@student.edu",
            skills=["Python", "PyTorch", "React", "TypeScript"],
        )
        self._applications: dict[str, ApplicationRecord] = {}

    def get_profile(self) -> StudentRecord:
        return self._profile

    def save_profile(self, profile: StudentRecord) -> StudentRecord:
        self._profile = profile
        return self._profile

    def list_applications(self) -> list[ApplicationRecord]:
        return list(self._applications.values())

    def get_application(self, application_id: str) -> ApplicationRecord | None:
        return self._applications.get(application_id)

    def create_application(self, *, problem_id: str, pitch: str) -> ApplicationRecord:
        app_id = f"app-{uuid.uuid4().hex[:8]}"
        record = ApplicationRecord(
            id=app_id,
            student_id=self._profile.id,
            problem_id=problem_id,
            pitch=pitch,
        )
        self._applications[app_id] = record
        return record

    def update_application_status(
        self, application_id: str, next_status: ApplicationStatus
    ) -> ApplicationRecord | None:
        record = self._applications.get(application_id)
        if record is None:
            return None
        record.status = next_status
        return record
