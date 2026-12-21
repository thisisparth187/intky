from collections.abc import Sequence

from pydantic import BaseModel, Field

from app.shared.skills.taxonomy import normalize_skill


class MatchBreakdown(BaseModel):
    """Structured overlap score between candidate and required skills."""

    score: float = Field(..., ge=0.0, le=1.0)
    matched_skills: list[str] = Field(default_factory=list)
    missing_skills: list[str] = Field(default_factory=list)


def compute_skill_match(
    candidate_skills: Sequence[str],
    required_skills: Sequence[str],
) -> MatchBreakdown:
    """Compute normalized skill overlap score in [0.0, 1.0]."""
    candidate_norm = {normalize_skill(skill) for skill in candidate_skills if skill.strip()}
    matched: list[str] = []
    missing: list[str] = []
    seen_required: set[str] = set()

    for raw in required_skills:
        norm = normalize_skill(raw)
        if not norm or norm in seen_required:
            continue
        seen_required.add(norm)
        if norm in candidate_norm:
            matched.append(raw)
        else:
            missing.append(raw)

    total = len(seen_required)
    score = round(len(matched) / total, 4) if total > 0 else 1.0
    return MatchBreakdown(score=score, matched_skills=matched, missing_skills=missing)
