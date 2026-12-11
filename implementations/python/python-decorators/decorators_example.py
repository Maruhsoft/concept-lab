"""Educational example of Python decorators.

Demonstrates:
- Simple function decorator
- Timing decorator
- Decorator with arguments (factory)
- functools.wraps for metadata preservation
"""

import functools
import time
from typing import Callable, TypeVar, ParamSpec

P = ParamSpec("P")
R = TypeVar("R")


def log_calls(func: Callable[P, R]) -> Callable[P, R]:
    """Decorator that logs every call and its result."""

    @functools.wraps(func)
    def wrapper(*args: P.args, **kwargs: P.kwargs) -> R:
        print(f"Calling {func.__name__} with args={args}, kwargs={kwargs}")
        result = func(*args, **kwargs)
        print(f"{func.__name__} returned {result!r}")
        return result

    return wrapper


def timing(func: Callable[P, R]) -> Callable[P, R]:
    """Decorator that measures and prints execution time."""

    @functools.wraps(func)
    def wrapper(*args: P.args, **kwargs: P.kwargs) -> R:
        start = time.perf_counter()
        result = func(*args, **kwargs)
        elapsed = time.perf_counter() - start
        print(f"{func.__name__} took {elapsed:.4f}s")
        return result

    return wrapper


def retry(times: int = 3, exceptions: tuple = (Exception,)):
    """Decorator factory that retries the wrapped function on failure."""

    def decorator(func: Callable[P, R]) -> Callable[P, R]:
        @functools.wraps(func)
        def wrapper(*args: P.args, **kwargs: P.kwargs) -> R:
            last_exc = None
            for attempt in range(1, times + 1):
                try:
                    return func(*args, **kwargs)
                except exceptions as exc:
                    last_exc = exc
                    print(f"Attempt {attempt} failed: {exc}")
            raise last_exc  # type: ignore[misc]

        return wrapper

    return decorator


# ---------------------------------------------------------------------------
# Usage examples
# ---------------------------------------------------------------------------

@log_calls
@timing
def add(a: int, b: int) -> int:
    """Add two numbers."""
    return a + b


@retry(times=3, exceptions=(ValueError,))
def flaky_divide(a: int, b: int) -> float:
    """Sometimes fails with ValueError to demonstrate retry."""
    import random
    if random.random() < 0.7:
        raise ValueError("transient failure")
    return a / b


if __name__ == "__main__":
    print("=== add(2, 3) ===")
    print(add(2, 3))
    print()

    print("=== flaky_divide(10, 2) ===")
    try:
        print(flaky_divide(10, 2))
    except ValueError as e:
        print(f"Ultimately failed: {e}")

    # Metadata is preserved thanks to functools.wraps
    print(f"\nFunction name: {add.__name__}")
    print(f"Docstring: {add.__doc__}")
