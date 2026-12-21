# Type Hints & Static Typing in Python

## What

Type hints are optional annotations that describe the expected types of variables, function parameters, and return values. They do not change runtime behaviour but help tools, readers, and collaborators understand intent.

## Why

Clear type information reduces mistakes, improves IDE support (completion, refactoring), and enables static checkers such as mypy or pyright to catch errors before the code runs. In larger codebases they act as living documentation.

## How

Annotations use the built-in types and the `typing` module. A simple example:

```python
def greet(name: str) -> str:
    return f"Hello, {name}"
```

For collections and more complex shapes we import from `typing` (or use built-ins from Python 3.9+):

```python
from typing import List, Optional

def find_user(users: List[str], name: str) -> Optional[str]:
    return name if name in users else None
```

The accompanying `example.py` demonstrates a small data-processing pipeline with function annotations, a TypedDict, and a type alias. Run it with:

```bash
python example.py
```

No external dependencies are required. To see static checking in action, install mypy and run `mypy example.py`.

## Pitfalls

- Hints are ignored at runtime; a function annotated to return `int` can still return a string.
- Over-annotating simple code adds noise without benefit.
- Mutable defaults and `Any` can hide problems that the checker would otherwise catch.
- Forward references and circular imports need care (quoted annotations or `from __future__ import annotations`).

## When to use

Use type hints in public APIs, library code, and any module that will be maintained by more than one person. They are especially valuable when the shape of data is non-obvious. For tiny scripts the overhead may not be worthwhile.

---

Maintained by maruhsoft as part of the Concept Lab catalogue.
