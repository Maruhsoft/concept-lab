"""End-to-end demonstration of Python async/await and the event loop.

Simulates concurrent I/O-bound work (network fetches) using asyncio.
Run with: python async_demo.py
"""

import asyncio
import random
from typing import List


async def fetch(url: str, delay: float) -> str:
    """Simulate an asynchronous network fetch."""
    print(f"Starting fetch: {url} (will take {delay:.1f}s)")
    await asyncio.sleep(delay)  # yield control to the event loop
    result = f"Content of {url}"
    print(f"Finished fetch: {url}")
    return result


async def main() -> None:
    urls = [
        ("https://example.com/a", 1.5),
        ("https://example.com/b", 0.8),
        ("https://example.com/c", 2.2),
        ("https://example.com/d", 1.0),
    ]

    # Create concurrent tasks
    tasks = [fetch(url, delay) for url, delay in urls]

    print("Running all fetches concurrently...")
    results: List[str] = await asyncio.gather(*tasks)

    print("\nAll results:")
    for result in results:
        print(f"  - {result}")


if __name__ == "__main__":
    asyncio.run(main())
