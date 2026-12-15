# Python Generators & Yield

Generators provide a clean way to produce sequences lazily. Instead of building an entire list in memory, a generator yields values one at a time as they are requested. This makes them ideal for large data sets, streaming data, or infinite sequences.

## What you will learn

- How to write a generator function using the `yield` keyword
- The difference between ordinary functions and generators
- Generator expressions for compact lazy evaluation
- Sending values into a running generator and closing it cleanly
- Practical patterns for processing files or data pipelines without loading everything into memory
- Common pitfalls such as exhausting a generator or capturing the wrong state

## Why generators?

When you need to process a large file, generate a long sequence of numbers, or build a pipeline of transformations, creating intermediate lists wastes memory and time. Generators keep only the current state, producing the next value on demand. They integrate naturally with Python’s iteration protocol, so they work with `for` loops, `sum`, `list` (when you do need the full result), and other consumers.

## How it works

A function that contains `yield` is a generator function. Calling it does not run the body; it returns a generator object. Each time you request the next value (via `next()` or a `for` loop), execution resumes from the last `yield` and continues until the next `yield` or the end of the function.

### Basic example

```python
def count_up_to(n):
    i = 1
    while i <= n:
        yield i
        i += 1

for number in count_up_to(5):
    print(number)
```

The loop receives 1, then 2, and so on, without the function building a list of all numbers first.

### Generator expressions

Similar to list comprehensions, but lazy:

```python
squares = (x * x for x in range(10))
print(next(squares))  # 0
```

### Sending values and closing

Generators can receive values with `send()` and can be closed with `close()` to trigger any cleanup.

## Running the demonstration

The accompanying `generators_demo.py` contains a self-contained walkthrough. Run it with:

```bash
python implementations/python/python-generators/generators_demo.py
```

No external dependencies are required.

## Pitfalls

- A generator can be iterated only once. After it is exhausted, further iteration yields nothing.
- Capturing a generator in a variable and then converting it to a list consumes it; subsequent use sees an empty sequence.
- Holding references to large objects inside a generator can still consume memory if you are not careful.
- Mixing `return` and `yield` is possible but the returned value is available only via the `StopIteration` exception in Python 3.3+; prefer yielding all results or using a separate mechanism for final values.

## When to use generators

Use them when:

- The sequence is large or unbounded
- You want to start processing before the full data set is ready
- You are building a pipeline of transformations (filter, map, etc.) that should stay lazy
- You need to keep memory usage constant regardless of input size

Prefer ordinary lists or other collections when the data set is small and you need random access or multiple passes.

## Further reading

The examples in this directory show the ideas in runnable form. Experiment by modifying the generators and observing when values are produced.
