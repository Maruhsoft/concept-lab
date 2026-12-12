"""
Educational example of Python context managers.

Demonstrates:
- Built-in file context manager
- Custom class-based context manager
- Function-based context manager using contextlib
- Exception safety
"""

from contextlib import contextmanager
import time
from typing import Generator, Optional


class Timer:
    """A simple class-based context manager that measures elapsed time."""

    def __init__(self, label: str = "Operation") -> None:
        self.label = label
        self.start: Optional[float] = None

    def __enter__(self) -> "Timer":
        self.start = time.perf_counter()
        print(f"[{self.label}] Starting...")
        return self

    def __exit__(self, exc_type, exc_val, exc_tb) -> None:
        elapsed = time.perf_counter() - (self.start or 0)
        status = "completed" if exc_type is None else f"failed with {exc_type.__name__}"
        print(f"[{self.label}] {status} in {elapsed:.4f}s")
        # Returning None (or False) lets any exception propagate
        return None


@contextmanager
def temporary_change(value: list, new_value: int) -> Generator[None, None, None]:
    """
    Function-based context manager that temporarily replaces the first element
    of a list and restores it afterwards.
    """
    original = value[0]
    value[0] = new_value
    print(f"Temporarily changed list to {value}")
    try:
        yield
    finally:
        value[0] = original
        print(f"Restored list to {value}")


def main() -> None:
    print("=== Built-in file context manager ===")
    with open("/tmp/context_example.txt", "w") as f:
        f.write("This file is automatically closed.\n")
    # File is closed here

    print("\n=== Class-based Timer context manager ===")
    with Timer("Sleep demo"):
        time.sleep(0.1)

    print("\n=== Function-based context manager ===")
    data = [10]
    print(f"Before: {data}")
    with temporary_change(data, 99):
        print(f"Inside: {data}")
    print(f"After: {data}")

    print("\n=== Exception safety ===")
    try:
        with Timer("Failing operation"):
            raise ValueError("Something went wrong")
    except ValueError as e:
        print(f"Caught expected exception: {e}")


if __name__ == "__main__":
    main()
