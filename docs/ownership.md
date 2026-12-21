# Ownership

One module per person, end to end. Never edit another person's folder.

| Person | Frontend | Backend | DB tables |
|---|---|---|---|
| Student dev | `(student)/`, `features/student/` | `modules/student/` | student profiles, student skills, teams |
| Mentor dev | `(mentor)/`, `features/mentor/` | `modules/mentor/` | mentor profiles, expertise, endorsements |
| Company dev | `(company)/`, `features/company/` | `modules/company/` | companies, problems, problem skills |
| Lead | `(public)/`, onboarding shell, `components/ui/`, `lib/`, middleware | `modules/auth/`, `shared/`, `core/`, `main.py`, migrations | users, skills taxonomy, applications, matching |

Cross-module rules: modules never import each other's internals, only
`shared/` interfaces. Dependencies, lockfiles and migrations go through
the lead. Small branches (`feat/<module>-<thing>`), merged daily,
rebase on `main` before PR.
