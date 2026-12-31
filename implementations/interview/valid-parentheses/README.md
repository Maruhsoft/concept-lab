# Valid Parentheses

**Common interview pattern:** stack (matching brackets)

Maintained by [maruhsoft](https://github.com/Maruhsoft).

## The problem

You are given a string that contains only the characters `(`, `)`, `{`, `}`, `[` and `]`. Decide whether the string is valid.

A string is valid when:

- Every opening bracket is closed by the matching closing bracket of the same type.
- Brackets are closed in the correct order (no interleaving of different pairs).
- Every closing bracket has a corresponding earlier opening bracket.

Examples:

- `"()"` → true
- `"()[]{}"` → true
- `"(]"` → false
- `"([)]"` → false
- `"{[]}"` → true

This is a classic coding-interview exercise used to test understanding of stacks and careful handling of edge cases.

## Approach

The natural tool is a stack.

1. Walk through the string one character at a time.
2. When you meet an opening bracket, push it onto the stack.
3. When you meet a closing bracket, the top of the stack must be the matching opener. If the stack is empty or the top does not match, the string is invalid.
4. After the whole string has been processed the stack must be empty.

A small lookup table maps each closer to its opener so the check is simple.

A brute-force alternative (repeatedly removing valid pairs with string replacement) works but is less efficient and less elegant; the stack solution is preferred.

## Solution

See `solution.py`. The function returns a boolean. A short demonstration at the bottom of the file prints the results of the usual test cases.

## Complexity

- Time: O(n) where n is the length of the string. Each character is examined once.
- Space: O(n) in the worst case (all opening brackets).

## Common mistakes

- Forgetting to check that the stack is empty at the end (unmatched openers).
- Checking the wrong direction (looking ahead instead of remembering what was seen).
- Treating all brackets the same instead of matching types.
- Off-by-one errors when the string is empty or contains a single bracket.

## Typical follow-ups

- Support additional bracket types.
- Return the index of the first mismatch instead of a boolean.
- Generate the minimum number of insertions needed to make the string valid.
- Handle a stream of characters (online version) rather than a complete string.

## How to run

```bash
python implementations/interview/valid-parentheses/solution.py
```

Python 3.8 or later is sufficient. No external dependencies are required.

This walkthrough is for learning. It is not intended as a script to paste into an interview.
