from dataclasses import replace

from app.modules.company.repository import CompanyRepository
from app.modules.company.schemas import (
    CompanyProfile,
    CompanyProfileUpdate,
    ProblemCreate,
    ProblemStatementItem,
)


class CompanyService:
    """Business logic for company profiles and problem statement management."""

    def __init__(self, repository: CompanyRepository | None = None) -> None:
        self._repo = repository or CompanyRepository()

    def get_profile(self) -> CompanyProfile:
        return CompanyProfile.model_validate(self._repo.get_profile())

    def update_profile(self, payload: CompanyProfileUpdate) -> CompanyProfile:
        current = self._repo.get_profile()
        updates = payload.model_dump(exclude_none=True)
        updated = self._repo.save_profile(replace(current, **updates))
        return CompanyProfile.model_validate(updated)

    def list_problems(self) -> list[ProblemStatementItem]:
        return [
            ProblemStatementItem.model_validate(item)
            for item in self._repo.list_problems()
        ]

    def get_problem(self, problem_id: str) -> ProblemStatementItem | None:
        record = self._repo.get_problem(problem_id)
        if record is None:
            return None
        return ProblemStatementItem.model_validate(record)

    def create_problem(self, payload: ProblemCreate) -> ProblemStatementItem:
        record = self._repo.create_problem(
            title=payload.title.strip(),
            description=payload.description.strip(),
            company_name=payload.company_name.strip(),
            pdf_name=payload.pdf_name,
            required_skills=payload.required_skills,
        )
        return ProblemStatementItem.model_validate(record)
