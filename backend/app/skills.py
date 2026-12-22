"""Canonical skills taxonomy + extraction rules.

Mirrors src/data/demoSkills.ts so frontend and backend agree.
Extraction: AI model when AI_API_KEY is set, keyword rules as fallback.
"""
import os
import re

CANONICAL_SKILLS = [
    "Python", "Java", "JavaScript", "TypeScript", "Machine Learning",
    "Deep Learning", "Neural Networks", "Computer Vision", "OpenCV",
    "Image Processing", "NLP", "Speech Processing", "SQL", "Data Analysis",
    "Statistics", "Data Engineering", "BI & Dashboards",
    "Time Series Forecasting", "React", "FastAPI", "REST APIs",
    "Accessibility UX", "IoT Telemetry", "Embedded C", "Edge Inference",
    "Industrial Robotics",
]

# (skill, keywords, default proficiency, default weight, criticality)
EXTRACTION_RULES = [
    ("Python", ["python", "scikit", "pandas", "numpy", "scripting"], 80, 20, "Must-have"),
    ("Machine Learning", ["machine learning", "ml", "classification", "regression", "clustering", "predictive"], 80, 25, "Must-have"),
    ("Deep Learning", ["deep learning", "cnn", "transformer", "neural network", "pytorch", "tensorflow"], 85, 25, "Must-have"),
    ("Computer Vision", ["computer vision", "image", "visual inspection", "camera", "object detection", "defect"], 80, 15, "Must-have"),
    ("OpenCV", ["opencv", "frame processing", "image segmentation", "contour"], 70, 10, "Nice-to-have"),
    ("SQL", ["sql", "postgres", "database", "relational", "warehouse", "query"], 75, 15, "Must-have"),
    ("Data Analysis", ["analytics", "data analysis", "eda", "cohort", "metrics", "kpi", "telemetry"], 75, 20, "Must-have"),
    ("Time Series Forecasting", ["forecast", "time series", "energy", "demand", "load prediction", "arima"], 80, 20, "Must-have"),
    ("IoT Telemetry", ["iot", "sensor", "mqtt", "smart meter", "telemetry", "hardware"], 75, 15, "Must-have"),
    ("React", ["react", "dashboard", "frontend", "web app", "portal", "ui"], 75, 15, "Must-have"),
    ("FastAPI", ["fastapi", "api", "backend", "endpoint", "microservice"], 70, 10, "Nice-to-have"),
    ("NLP", ["nlp", "text", "sentiment", "document", "language", "chatbot"], 75, 15, "Must-have"),
    ("Speech Processing", ["voice", "speech", "audio", "asr", "transcription"], 75, 15, "Must-have"),
    ("Accessibility UX", ["accessibility", "wcag", "screen reader", "assistive", "inclusive"], 70, 15, "Must-have"),
    ("Java", ["java", "spring", "spring boot", "jvm"], 75, 15, "Must-have"),
    ("JavaScript", ["javascript", "node", "express"], 75, 15, "Must-have"),
    ("TypeScript", ["typescript", "ts"], 75, 10, "Nice-to-have"),
    ("REST APIs", ["rest", "rest api", "restful"], 70, 10, "Nice-to-have"),
    ("Statistics", ["statistics", "statistical", "probability", "hypothesis"], 70, 10, "Nice-to-have"),
    ("Embedded C", ["embedded", "microcontroller", "arduino", "esp32", "firmware"], 75, 15, "Must-have"),
]


def _keyword_extract(text: str) -> list[dict]:
    low = text.lower()
    matched = []
    for skill, keywords, prof, weight, crit in EXTRACTION_RULES:
        hits = [kw for kw in keywords if re.search(rf"\b{re.escape(kw)}\b", low)]
        if hits:
            matched.append({
                "skillName": skill,
                "requiredProficiency": prof,
                "weight": weight,
                "criticality": crit,
                "matchedKeywords": hits,
                "source": "keyword",
            })
    return matched


def _normalise_weights(skills: list[dict]) -> list[dict]:
    if not skills:
        return skills
    total = sum(s["weight"] for s in skills) or 1
    for s in skills:
        s["weight"] = max(5, round(s["weight"] * 100 / total))
    diff = 100 - sum(s["weight"] for s in skills)
    skills[0]["weight"] += diff
    return skills


async def _ai_extract(text: str, kind: str) -> list[dict] | None:
    """Call an OpenAI-compatible model when AI_API_KEY is configured.

    Predefined parameters: temperature 0, JSON-only answer, skills must come
    from the canonical taxonomy. Returns None on any failure so the caller
    falls back to keyword extraction.
    """
    api_key = os.getenv("AI_API_KEY")
    if not api_key:
        return None
    base = os.getenv("AI_BASE_URL", "https://api.openai.com/v1")
    model = os.getenv("AI_MODEL", "gpt-4o-mini")
    prompt = (
        f"Extract required skills from this {kind}. "
        f"Use ONLY these skill names: {', '.join(CANONICAL_SKILLS)}. "
        'Reply with JSON only: {"skills":[{"skillName":"Python",'
        '"requiredProficiency":80,"weight":20,"criticality":"Must-have"}]}. '
        "Weights must sum to 100. Proficiency 40-95.\n\n" + text[:6000]
    )
    try:
        import httpx
        async with httpx.AsyncClient(timeout=20) as client:
            r = await client.post(
                f"{base}/chat/completions",
                headers={"Authorization": f"Bearer {api_key}"},
                json={
                    "model": model,
                    "temperature": 0,
                    "response_format": {"type": "json_object"},
                    "messages": [{"role": "user", "content": prompt}],
                },
            )
            r.raise_for_status()
            import json
            data = json.loads(r.json()["choices"][0]["message"]["content"])
        skills = []
        for s in data.get("skills", []):
            if s.get("skillName") in CANONICAL_SKILLS:
                skills.append({
                    "skillName": s["skillName"],
                    "requiredProficiency": max(40, min(95, int(s.get("requiredProficiency", 75)))),
                    "weight": max(5, int(s.get("weight", 10))),
                    "criticality": s.get("criticality") if s.get("criticality") in ("Must-have", "Nice-to-have") else "Must-have",
                    "matchedKeywords": [],
                    "source": "ai",
                })
        return skills or None
    except Exception:
        return None


async def extract_skills(text: str, kind: str = "project description") -> dict:
    ai = await _ai_extract(text, kind)
    if ai:
        return {"skills": _normalise_weights(ai), "method": "ai"}
    return {"skills": _normalise_weights(_keyword_extract(text)), "method": "keyword"}
