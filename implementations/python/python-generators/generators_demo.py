"""
End-to-end demonstration of Python generators and the yield keyword.

Run with: python generators_demo.py
"""

import sys


def count_up_to(limit):
    """Yield integers from 1 to limit inclusive."""
    current = 1
    while current <= limit:
        yield current
        current += 1


def fibonacci():
    """Infinite Fibonacci sequence."""
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b


def read_lines_lazily(lines):
    """Simulate reading lines and yielding them after light processing."""
    for line in lines:
        stripped = line.strip()
        if stripped:
            yield stripped.upper()


def pipeline(numbers):
    """Example pipeline: filter even numbers, then square them, lazily."""
    for n in numbers:
        if n % 2 == 0:
            yield n * n


def running_average():
    """Coroutine-style generator that receives numbers and yields the running average."""
    total = 0.0
    count = 0
    average = None
    while True:
        value = yield average
        if value is None:
            break
        total += value
        count += 1
        average = total / count


def main():
    print("=== Basic generator: counting up to 5 ===")
    for n in count_up_to(5):
        print(n, end=" ")
    print()

    print("\n=== First 8 Fibonacci numbers ===")
    fib = fibonacci()
    for _ in range(8):
        print(next(fib), end=" ")
    print()

    print("\n=== Generator expression: squares of 0..4 ===")
    squares = (x * x for x in range(5))
    print(list(squares))

    print("\n=== Lazy line processing ===")
    sample_lines = ["hello", "  world  ", "", "python generators"]
    for processed in read_lines_lazily(sample_lines):
        print(processed)

    print("\n=== Pipeline: even numbers squared from 1..10 ===")
    evens_squared = pipeline(range(1, 11))
    print(list(evens_squared))

    print("\n=== Sending values into a generator (running average) ===")
    avg = running_average()
    next(avg)  # prime the generator
    for value in [10, 20, 30, 40]:
        result = avg.send(value)
        print(f"After {value}: average = {result}")
    avg.close()

    print("\n=== Note on exhaustion ===")
    g = count_up_to(3)
    print("First pass:", list(g))
    print("Second pass:", list(g))  # empty

    print("\nDemonstration complete.")


if __name__ == "__main__":
    main()
