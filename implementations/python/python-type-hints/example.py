"""End-to-end demonstration of type hints in Python.

Run with: python example.py
"""

from __future__ import annotations

from typing import List, Optional, TypedDict, TypeAlias


# Type alias for a simple identifier
UserId: TypeAlias = str


class UserRecord(TypedDict):
    """Shape of a user record loaded from a data source."""
    id: UserId
    name: str
    active: bool
    score: Optional[int]


def load_users() -> List[UserRecord]:
    """Return a fixed list of user records."""
    return [
        {"id": "u1", "name": "Ada", "active": True, "score": 95},
        {"id": "u2", "name": "Alan", "active": False, "score": None},
        {"id": "u3", "name": "Grace", "active": True, "score": 88},
    ]


def active_users(users: List[UserRecord]) -> List[UserRecord]:
    """Filter to users who are currently active."""
    return [u for u in users if u["active"]]


def average_score(users: List[UserRecord]) -> Optional[float]:
    """Calculate the average score of users who have one.

    Returns None if no scored users are present.
    """
    scores = [u["score"] for u in users if u["score"] is not None]
    if not scores:
        return None
    return sum(scores) / len(scores)


def format_summary(users: List[UserRecord]) -> str:
    """Produce a short human-readable summary."""
    active = active_users(users)
    avg = average_score(active)
    avg_text = f"{avg:.1f}" if avg is not None else "n/a"
    return f"{len(active)} active users; average score {avg_text}"


def main() -> None:
    users = load_users()
    print(format_summary(users))


if __name__ == "__main__":
    main()
