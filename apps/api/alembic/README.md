# Database Migrations (Alembic)

This directory holds Alembic migration configuration and revision scripts for the `apps/api` backend.

## Planned Usage

- Target database URL is read from `DATABASE_URL` (see `app/core/config.py`).
- Initialize or generate revisions per module (`company`, `mentor`, `student`) once persistent ORM models are bound to SQLAlchemy metadata.
