"""Shared application lifecycle state machine."""

from app.shared.applications.state_machine import (
    ALLOWED_TRANSITIONS,
    ApplicationStatus,
    can_transition,
    transition_application,
)

__all__ = [
    "ALLOWED_TRANSITIONS",
    "ApplicationStatus",
    "can_transition",
    "transition_application",
]
