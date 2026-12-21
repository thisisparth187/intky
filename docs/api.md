# Intky API contract

Frozen before parallel work starts. Change by PR + lead review.
Frontend builds against `mocks.ts` / local stores until an endpoint is wired to the database.

Base URL (local): `http://localhost:8000` · Interactive docs: `/docs`

| Method | Path | Owner | Purpose |
|---|---|---|---|
| GET | `/health` | lead | service health |
| POST | `/auth/login` | lead | login, returns token + role |
| GET/PUT | `/student/profile` | student dev | student profile |
| GET | `/student/recommendations` | student dev | recommended problems with score breakup |
| GET/POST | `/student/applications` | student dev | list / apply |
| PATCH | `/student/applications/{id}/status` | student dev | update application status |
| GET/PUT | `/mentor/profile` | mentor dev | mentor profile |
| GET | `/mentor/assignments` | mentor dev | assigned teams |
| GET/POST | `/mentor/endorsements` | mentor dev | skill endorsements |
| GET/PUT | `/company/profile` | company dev | company profile |
| GET/POST | `/company/problems` | company dev | list / post a problem, extract skills |
| GET | `/company/problems/{id}` | company dev | problem detail |

Rules: modules never import each other's internals, only `shared/` interfaces.
Every recommendation returns its score breakup, matched skills and missing
skills — no black-box scores. Student contact details are exposed to a
company only after shortlisting.
