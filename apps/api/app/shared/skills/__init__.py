"""Shared skill taxonomy and normalization helpers."""

from app.shared.skills.taxonomy import (
    SKILL_ALIASES,
    SKILL_CATEGORIES,
    SkillCategory,
    categorize_skill,
    normalize_skill,
)

__all__ = [
    "SKILL_ALIASES",
    "SKILL_CATEGORIES",
    "SkillCategory",
    "categorize_skill",
    "normalize_skill",
]
