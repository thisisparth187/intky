from dataclasses import replace

from app.modules.student.repository import StudentRepository
from app.modules.student.schemas import (
    ApplicationCreate,
    ApplicationItem,
    ApplicationStatusUpdate,
    RecommendationItem,
    StudentProfile,
    StudentProfileUpdate,
)
from app.shared.applications.state_machine import transition_application
from app.shared.matching.scoring import compute_skill_match


class StudentService:
    """Business logic for student profiles, recommendations, and applications."""

    def __init__(self, repository: StudentRepository | None = None) -> None:
        self._repo = repository or StudentRepository()

    def get_profile(self) -> StudentProfile:
        return StudentProfile.model_validate(self._repo.get_profile())

    def update_profile(self, payload: StudentProfileUpdate) -> StudentProfile:
        current = self._repo.get_profile()
        updates = payload.model_dump(exclude_none=True)
        updated = self._repo.save_profile(replace(current, **updates))
        return StudentProfile.model_validate(updated)

    def list_recommendations(self) -> list[RecommendationItem]:
        student = self._repo.get_profile()
        sample_problems = [
            (
                "ps-1",
                "Autonomous Warehouse Fleet Telemetry",
                "Aether Robotics Pvt. Ltd.",
                ["Python", "FastAPI", "PyTorch", "React"],
            )
        ]
        return [
            RecommendationItem(
                problem_id=problem_id,
                title=title,
                company_name=company_name,
                match=compute_skill_match(student.skills, required_skills),
            )
            for problem_id, title, company_name, required_skills in sample_problems
        ]

    def list_applications(self) -> list[ApplicationItem]:
        return [
            ApplicationItem.model_validate(item)
            for item in self._repo.list_applications()
        ]

    def create_application(self, payload: ApplicationCreate) -> ApplicationItem:
        record = self._repo.create_application(
            problem_id=payload.problem_id.strip(),
            pitch=payload.pitch.strip(),
        )
        return ApplicationItem.model_validate(record)

    def transition_application_status(
        self, application_id: str, payload: ApplicationStatusUpdate
    ) -> ApplicationItem | None:
        current = self._repo.get_application(application_id)
        if current is None:
            return None
        next_status = transition_application(current.status, payload.target_status)
        updated = self._repo.update_application_status(application_id, next_status)
        return ApplicationItem.model_validate(updated)
