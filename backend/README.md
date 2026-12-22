# Project Bridge Backend

Phase 1: real login + skill extraction. FastAPI + SQLAlchemy (SQLite by default, **Supabase PostgreSQL** via `DATABASE_URL`).

## Use Supabase

1. Create a free project at supabase.com.
2. Project Settings → Database → Connection string → URI → copy the **Session pooler** string.
3. Copy `backend/.env.example` to `backend/.env` (same pattern as the frontend `.env`) and paste the connection string into `DATABASE_URL`. The backend loads `.env` automatically; it is gitignored, never commit it.

```powershell
cd backend
copy .env.example .env   # then edit .env
uvicorn app.main:app --reload --port 8000
```

Tables are created automatically on first start — check Supabase Table Editor, `users` table appears after first run. Registered users then show up there live, which is a good judge demo. pgvector is available in Supabase (Database → Extensions → vector) for the vector-matching phase.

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
