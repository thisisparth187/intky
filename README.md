# Project Bridge

**Industry–Student Project Matching Platform** — PICT TechFiesta 2027, problem statement EE-05 (Education), team KataChamach.

Project Bridge matches four sides around one real problem: a **company problem**, a **student team**, a **faculty mentor** and an **industry mentor**, using skills as the common matching layer. Every recommendation is explainable — score breakup, matched skills, missing skills, and why a mentor was matched. No black-box scores.

## Demo prototype (online evaluation round)

Working frontend prototype with **synthetic, labelled demo data** (4 companies, 9 students, 6 projects, 4 faculty, 4 industry mentors). Data lives in browser localStorage; login/register simulates role profiles for demo. Backend (FastAPI + PostgreSQL, JWT auth, AI skill extraction, pgvector semantic matching) is planned finale scope.

Demo flow: company posts a problem → skill extraction suggests required skills → student sees match % with skill-gap report → team formation assembles a coverage-based team → faculty + industry mentor matched → company shortlists applicants → milestones track progress.

## Capabilities

Industry-problem ingestion · skill extraction · student skill profiling · faculty expertise profiling · project recommendation · team formation · skill-gap identification · project difficulty estimation · industry mentor matching · project progress tracking.

Matching today: weighted skill satisfaction (Direct Match / Proficiency Gap / Partially Available via related skills / Missing), greedy set-cover team formation, 4-factor difficulty (scarcity, complexity, dependencies, team feasibility), mentor expertise overlap.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173 — use the role switcher / quick demo login to view student, company and faculty workspaces. "Reset Data" in the sidebar restores seed data.

## Stack

Vite + React 19 + TypeScript + react-router + Tailwind CSS 4 + GSAP. Planned backend: Python FastAPI + PostgreSQL (+ pgvector), LangChain with an external model for skill extraction.

## Structure

- `src/pages/` — public, student, company, faculty pages
- `src/components/` — common, landing, layout, projects, teams, progress
- `src/context/DemoContext.tsx` — demo state + actions (API swap point for backend)
- `src/data/` — synthetic seed data + canonical skills taxonomy
- `src/utils/` — matching, team formation, mentor matching, difficulty, skill extraction
- `src/types/domain.ts` — domain model

## Assumptions and limitations

Prototype data is synthetic and labelled as such. Skills are self-reported with proficiency levels; evidence weighting is planned. Matching is content-based (no historical choice data yet for collaborative filtering). Auth, database and AI extraction arrive with the backend phase.
