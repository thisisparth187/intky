from typing import Literal

ApplicationStatus = Literal[
    "draft",
    "submitted",
    "under_review",
    "endorsed",
    "shortlisted",
    "accepted",
    "rejected",
    "withdrawn",
]

ALLOWED_TRANSITIONS: dict[ApplicationStatus, frozenset[ApplicationStatus]] = {
    "draft": frozenset({"submitted", "withdrawn"}),
    "submitted": frozenset({"under_review", "endorsed", "rejected", "withdrawn"}),
    "under_review": frozenset({"endorsed", "shortlisted", "rejected", "withdrawn"}),
    "endorsed": frozenset({"shortlisted", "accepted", "rejected", "withdrawn"}),
    "shortlisted": frozenset({"accepted", "rejected", "withdrawn"}),
    "accepted": frozenset(),
    "rejected": frozenset(),
    "withdrawn": frozenset(),
}


def can_transition(current: ApplicationStatus, target: ApplicationStatus) -> bool:
    """Return True if an application can move from current to target status."""
    return target in ALLOWED_TRANSITIONS[current]


def transition_application(
    current: ApplicationStatus, target: ApplicationStatus
) -> ApplicationStatus:
    """Validate and return the next application status or raise ValueError."""
    if not can_transition(current, target):
        raise ValueError(f"Invalid application transition: {current!r} -> {target!r}")
    return target
