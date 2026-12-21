from functools import lru_cache

from fastapi import APIRouter, Depends, HTTPException, status

from app.modules.company.schemas import (
    CompanyProfile,
    CompanyProfileUpdate,
    ProblemCreate,
    ProblemStatementItem,
)
from app.modules.company.service import CompanyService

router = APIRouter(prefix="/company", tags=["company"])


@lru_cache
def get_company_service() -> CompanyService:
    """Provide a shared CompanyService instance."""
    return CompanyService()


@router.get("/health")
def company_health() -> dict[str, str]:
    """Return health status for the company module."""
    return {"status": "ok", "module": "company"}


@router.get("/profile", response_model=CompanyProfile)
def read_company_profile(
    service: CompanyService = Depends(get_company_service),
) -> CompanyProfile:
    """Fetch the active company profile."""
    return service.get_profile()


@router.put("/profile", response_model=CompanyProfile)
def update_company_profile(
    payload: CompanyProfileUpdate,
    service: CompanyService = Depends(get_company_service),
) -> CompanyProfile:
    """Update company profile fields."""
    return service.update_profile(payload)


@router.get("/problems", response_model=list[ProblemStatementItem])
def list_company_problems(
    service: CompanyService = Depends(get_company_service),
) -> list[ProblemStatementItem]:
    """List problem statements owned by the company."""
    return service.list_problems()


@router.post(
    "/problems",
    response_model=ProblemStatementItem,
    status_code=status.HTTP_201_CREATED,
)
def create_company_problem(
    payload: ProblemCreate,
    service: CompanyService = Depends(get_company_service),
) -> ProblemStatementItem:
    """Create a new company problem statement."""
    return service.create_problem(payload)


@router.get("/problems/{problem_id}", response_model=ProblemStatementItem)
def get_company_problem(
    problem_id: str,
    service: CompanyService = Depends(get_company_service),
) -> ProblemStatementItem:
    """Fetch a single problem statement by ID."""
    problem = service.get_problem(problem_id)
    if problem is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Problem statement not found.",
        )
    return problem
