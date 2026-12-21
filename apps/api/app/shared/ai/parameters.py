from pydantic import BaseModel, Field


class AIExtractionConfig(BaseModel):
    """Default generation parameters for problem-statement skill extraction."""

    model: str = "gemini-2.5-flash-lite"
    temperature: float = Field(default=0.1, ge=0.0, le=2.0)
    max_output_tokens: int = Field(default=1200, ge=1)
    max_input_chars: int = Field(default=20000, ge=1)


DEFAULT_SKILL_EXTRACTION_CONFIG = AIExtractionConfig()

SKILL_EXTRACTION_SYSTEM_INSTRUCTION = (
    "Extract the technical stack into 4 sections: programming_languages, frontend, "
    "backend, and ai_ml_and_llm. Tag explicitly named items source='explicit' and "
    "required inferred items source='inferred'."
)
