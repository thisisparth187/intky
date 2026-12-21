# ProjectBridge Monorepo

Full-stack platform connecting **Companies**, **Professors (Mentors)**, and **Students** around real-world engineering problem statements.

## Structure

- `apps/web/` — Next.js (App Router + TypeScript) frontend with Anthropic/Claude theme
- `apps/api/` — Modular FastAPI backend (`auth`, `company`, `mentor`, `student`, `shared`)
- `packages/contracts/` — Shared TypeScript contract types
- `database/` — Docker Compose & seed scripts
- `docs/` — API and module ownership documentation
