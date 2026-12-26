# Async / Await & Event Loop

**Concept id:** `python-async-await`  
**Difficulty:** Advanced  
**Language:** Python

## What

Python’s `async`/`await` syntax, together with the `asyncio` event loop, provides cooperative multitasking for concurrent I/O-bound work. Coroutines yield control at `await` points so the loop can schedule other ready tasks without threads or processes.

## Why

Many programs spend most of their time waiting for network responses, file system calls, or timers. Threads carry scheduling and memory overhead; `asyncio` lets a single thread handle thousands of concurrent operations efficiently while keeping the code readable.

## How

1. Define a coroutine with `async def`.
2. Suspend it with `await` on another awaitable (coroutine, Task, Future, etc.).
3. Start the event loop with `asyncio.run()` (the usual entry point in modern Python).
4. Run several coroutines concurrently with `asyncio.gather` or `asyncio.TaskGroup`.

The accompanying `async_demo.py` shows a small simulated web-scraper style workload: several independent fetches that take different times, run concurrently, and report when each finishes.

## Running the example

```bash
python implementations/python/python-async-await/async_demo.py
```

You should see the tasks start together, then complete in order of their sleep durations, demonstrating that waiting is concurrent.

## Pitfalls

- **Blocking the event loop.** A long-running CPU computation or a synchronous library call (e.g. `time.sleep`, blocking file I/O, or a non-async database driver) freezes every other task. Use `asyncio.to_thread` or a dedicated thread pool for such work.
- **Forgetting to await.** Calling a coroutine without `await` produces a coroutine object that is never scheduled; the work is silently skipped.
- **Mixing loops.** Creating your own loop inside an already-running one, or calling `asyncio.run` from inside a coroutine, raises errors. Stick to a single top-level `asyncio.run`.
- **Exception handling.** An exception in one task of a `gather` cancels the others by default. Use `return_exceptions=True` or structured concurrency (`TaskGroup`) when you need different behaviour.

## When to use

Use `async`/`await` when the workload is I/O-bound and the libraries you depend on offer async interfaces (HTTP clients, database drivers, message queues). For CPU-bound work, multiprocessing or a thread pool is usually more appropriate. For simple sequential scripts, ordinary synchronous code is clearer.

## Related ideas

- Generators and the iterator protocol (the historical foundation of coroutines)
- Concurrency models comparison (threads, processes, async, actors)
