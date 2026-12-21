# Intky

**Real problems. Right teams.**

Intky is an industry–student project matching platform. It matches four sides around one real problem — a **company problem**, a **student team**, a **faculty mentor** and an **industry mentor** — using skills as the common matching layer.

Built by team **KataChamach** for PICT TechFiesta 2027, problem statement **EE-05 (Education): Industry–Student Project Matching Platform**.

## The problem

Engineering students frequently work on projects with limited connection to real industry problems, while companies have problems suitable for student projects, internships and hackathons. Today there is no structured way to match a real problem to the right student team and the right mentors.

## How it works

```text
Landing (/)
  ├─ Login → /login → role from account → /student|mentor|company/dashboard
  └─ Get Started → /onboarding (one dynamic progress form)
        Step 1  Who are you?   Student / Mentor / Company     ← branch point
        Step 2  Account        name, email, password         (common)
        Step 3  Role details   only the selected branch shows
        Step 4  Skills         branch-specific questions
        Step 5  Review         summary → create account → role dashboard
```

1. A company posts a real problem. Skills are extracted from the problem text and confirmed by a human.
2. Students build skill profiles where every skill carries proof — GitHub, projects, certificates — not just typed claims.
3. The matching engine recommends teams whose **combined** skills cover the problem, with a transparent score breakup and the missing skills shown as a skill gap.
4. Faculty and industry mentors are matched by expertise, not availability.
5. After a match is accepted, milestones track project progress.

## Core capabilities

- Industry-problem ingestion
- Skill extraction from problem text
- Student skill profiling with evidence-weighted confidence (declared 0.4 · proof-linked 0.7 · faculty-endorsed 1.0)
- Faculty expertise profiling
- Project recommendation with explainable score breakup — no black box
- Team formation by skill coverage
- Skill-gap identification
- Project difficulty estimation
- Industry mentor matching
- Project progress tracking

Matching score: `0.45 skill coverage + 0.20 semantic fit + 0.15 mentor fit + 0.10 feasibility + 0.10 interest fit`.

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | Next.js (App Router) + TypeScript + Tailwind CSS |
| Backend | Python + FastAPI |
| Database | PostgreSQL + pgvector |
| AI | LangChain with an external model, predefined parameters, taxonomy fallback |

## Repository structure

```text
intky/
├── apps/
│   ├── web/            # Next.js frontend
│   │   └── src/
│   │       ├── app/    # (public) landing/login/onboarding,
│   │       │           # (student) (mentor) (company) dashboards
│   │       ├── features/   # onboarding shell + one folder per module
│   │       ├── components/ui/  lib/  middleware.ts
│   └── api/            # FastAPI backend
│       └── app/
│           ├── modules/    # auth (lead) + student / mentor / company
│           ├── shared/     # skills, matching, ai, applications (lead)
│           ├── core/  main.py   # routers auto-discovered
├── packages/contracts/ # shared API types
├── database/           # docker-compose (Postgres + pgvector), seeds
├── docs/               # api.md contract, ownership.md
└── .github/CODEOWNERS
```

## Team workflow — one module per person

Three developers, three modules. Each person owns one module end to end (Next.js screens + FastAPI module + onboarding branch + tests) and never edits another person's folder. Shared code is small and lead-owned. See [docs/ownership.md](docs/ownership.md).

| Person | Frontend | Backend |
|---|---|---|
| Student dev | `(student)/`, `features/student/` | `modules/student/` |
| Mentor dev | `(mentor)/`, `features/mentor/` | `modules/mentor/` |
| Company dev | `(company)/`, `features/company/` | `modules/company/` |
| Lead | `(public)/`, onboarding shell, `components/ui/`, `lib/`, middleware | `modules/auth/`, `shared/`, `core/`, migrations |

Rules that keep merges conflict-free:

1. **Your module, your folder.** CODEOWNERS flags PRs touching someone else's area.
2. **Contract first.** Endpoints are frozen in [docs/api.md](docs/api.md); frontend builds against `mocks.ts` in its own feature folder until the API lands.
3. **No shared registry edits.** `main.py` auto-discovers `modules/*/router.py`.
4. **Dependencies and migrations through the lead.**
5. **Small branches, merged daily** — `feat/student-profile`, `feat/mentor-endorsement`, `feat/company-problem-form`. Rebase on `main` before PR.

## Getting started

Prerequisites: Node.js 20+, Python 3.11+, Docker.

```bash
# 1. Database (PostgreSQL + pgvector)
docker compose -f database/docker-compose.yml up -d

# 2. Backend
cd apps/api
python -m venv .venv && source .venv/bin/activate
pip install -e .
uvicorn app.main:app --reload --port 8000
# API docs: http://localhost:8000/docs

# 3. Frontend (new terminal)
cd apps/web
npm install
npm run dev
# App: http://localhost:3000
```

Copy `.env.example` to `.env` and fill in values before running. Never commit `.env`.

## Status

Hackathon MVP in development for the TechFiesta 2027 finale. Landing, login and the student/mentor/company portals have their first UI; profile data currently lives in browser localStorage and the FastAPI endpoints return scaffold data until the database is wired. Demo data is synthetic and labelled as such.

## Open-source credits

Next.js, React, TypeScript, FastAPI, PostgreSQL, pgvector, LangChain, SQLAlchemy, Alembic, Pydantic.
