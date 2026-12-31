"""Valid Parentheses — stack solution.

Common interview pattern: matching brackets with a stack.
Curated by maruhsoft.
"""

from typing import Dict


def is_valid(s: str) -> bool:
    """Return True if the bracket string is valid."""
    if not s:
        return True

    # Map each closer to the opener it must match.
    match: Dict[str, str] = {")": "(", "}": "{", "]": "["}
    stack: list[str] = []

    for char in s:
        if char in match.values():
            # Opening bracket — remember it.
            stack.append(char)
        elif char in match:
            # Closing bracket — top of stack must be the matching opener.
            if not stack or stack.pop() != match[char]:
                return False
        else:
            # Unexpected character (should not occur under the problem constraints).
            return False

    # All openers must have been matched.
    return len(stack) == 0


if __name__ == "__main__":
    cases = [
        ("()", True),
        ("()[]{}", True),
        ("(]", False),
        ("([)]", False),
        ("{[]}", True),
        ("", True),
        ("(", False),
        (")", False),
        ("((()))", True),
        ("((())", False),
    ]

    for text, expected in cases:
        result = is_valid(text)
        status = "ok" if result == expected else "FAIL"
        print(f"{status}: {text!r} -> {result} (expected {expected})")
