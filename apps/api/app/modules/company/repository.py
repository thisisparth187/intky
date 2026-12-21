import uuid

from app.modules.company.models import CompanyRecord, ProblemRecord


class CompanyRepository:
    """In-memory repository for company profiles and problem statements."""

    def __init__(self) -> None:
        self._profile = CompanyRecord(
            id="comp-1",
            company_name="Aether Robotics Pvt. Ltd.",
            contact_email="engineering@aetherrobotics.io",
            address="Tower B, Tech Park, Bengaluru, India",
            industry="Robotics & Autonomous Systems",
        )
        self._problems: dict[str, ProblemRecord] = {
            "ps-1": ProblemRecord(
                id="ps-1",
                title="Autonomous Warehouse Fleet Telemetry",
                description=(
                    "Build a real-time telemetry ingestion and anomaly detection "
                    "dashboard for autonomous mobile robots using Python, FastAPI, "
                    "PyTorch, and React."
                ),
                company_name=self._profile.company_name,
                completed_stage=2,
                assigned_professor="Dr. Ananya Sharma",
                required_skills=["Python", "FastAPI", "PyTorch", "React"],
            )
        }

    def get_profile(self) -> CompanyRecord:
        return self._profile

    def save_profile(self, profile: CompanyRecord) -> CompanyRecord:
        self._profile = profile
        return self._profile

    def list_problems(self) -> list[ProblemRecord]:
        return list(self._problems.values())

    def get_problem(self, problem_id: str) -> ProblemRecord | None:
        return self._problems.get(problem_id)

    def create_problem(
        self,
        *,
        title: str,
        description: str,
        company_name: str,
        pdf_name: str | None = None,
        required_skills: list[str] | None = None,
    ) -> ProblemRecord:
        problem_id = f"ps-{uuid.uuid4().hex[:8]}"
        record = ProblemRecord(
            id=problem_id,
            title=title,
            description=description,
            company_name=company_name,
            pdf_name=pdf_name,
            required_skills=list(required_skills or []),
        )
        self._problems[problem_id] = record
        return record
