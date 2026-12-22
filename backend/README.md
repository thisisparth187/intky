# Project Bridge Backend

Phase 1: real login + skill extraction. FastAPI + SQLAlchemy (SQLite by default, PostgreSQL via `DATABASE_URL`).

## Run

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate        # Windows; source .venv/bin/activate on Linux/Mac
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

API docs: http://localhost:8000/docs

Connect the frontend: copy `.env.example` (repo root) to `.env` — it sets `VITE_API_URL=http://localhost:8000` — then `npm run dev`. Without it, the site runs in labelled demo mode.

## Endpoints

- `GET /health`
- `POST /auth/register` {name, email, password, role: student|company|faculty, organisation} → {token, user}
- `POST /auth/login` {email, password} → {token, user}
- `GET /auth/me` (Bearer token)
- `GET /skills` — canonical taxonomy
- `POST /extract/project-skills` {title, text} (Bearer) — company problem → required skills
- `POST /extract/student-skills` {text} (Bearer) — student resume/bio text → skills with proficiency

## AI extraction

Set `AI_API_KEY` (any OpenAI-compatible provider; optional `AI_BASE_URL`, `AI_MODEL`) and extraction uses the model with predefined parameters (temperature 0, JSON only, canonical skills only, weights sum to 100). Without a key, or if the model fails, it falls back to word-boundary keyword rules. Response `method` says which path ran: `ai` or `keyword`.

## Next phases

Projects/applications/teams tables + matching endpoints ported from `src/utils/`, then pgvector semantic matching.
