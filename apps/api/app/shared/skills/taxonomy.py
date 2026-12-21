from typing import Literal

SkillCategory = Literal[
    "programming_languages",
    "frontend",
    "backend",
    "ai_ml_and_llm",
    "data_and_infra",
]

SKILL_ALIASES: dict[str, str] = {
    "py": "python",
    "ts": "typescript",
    "js": "javascript",
    "reactjs": "react",
    "nextjs": "next.js",
    "postgres": "postgresql",
    "tf": "tensorflow",
    "torch": "pytorch",
}

SKILL_CATEGORIES: dict[str, SkillCategory] = {
    "python": "programming_languages",
    "typescript": "programming_languages",
    "javascript": "programming_languages",
    "go": "programming_languages",
    "rust": "programming_languages",
    "react": "frontend",
    "next.js": "frontend",
    "tailwindcss": "frontend",
    "fastapi": "backend",
    "django": "backend",
    "node.js": "backend",
    "pytorch": "ai_ml_and_llm",
    "tensorflow": "ai_ml_and_llm",
    "langchain": "ai_ml_and_llm",
    "gemini": "ai_ml_and_llm",
    "postgresql": "data_and_infra",
    "docker": "data_and_infra",
}


def normalize_skill(name: str) -> str:
    """Normalize a raw skill name to its canonical lowercase identifier."""
    cleaned = " ".join(name.strip().lower().split())
    return SKILL_ALIASES.get(cleaned, cleaned)


def categorize_skill(name: str) -> SkillCategory:
    """Map a skill name to a canonical technical category."""
    return SKILL_CATEGORIES.get(normalize_skill(name), "backend")
