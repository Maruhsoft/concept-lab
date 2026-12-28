"""
Two Sum — classic interview problem

Given an array of integers and a target, return the indices of the two
numbers that add up to the target.

Assumptions (as commonly stated in interviews):
- Exactly one solution exists
- You may not use the same element twice
- The answer may be returned in any order
"""

from typing import List


def two_sum(nums: List[int], target: int) -> List[int]:
    """
    Return the indices of the two numbers that sum to target.

    Uses a single-pass hash map of value → index.
    Time: O(n), Space: O(n)
    """
    seen: dict[int, int] = {}

    for index, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], index]
        seen[num] = index

    # Problem guarantees a solution; this is only a safety net
    raise ValueError("No two numbers add up to the target")


def two_sum_brute(nums: List[int], target: int) -> List[int]:
    """Brute-force O(n²) version for comparison."""
    n = len(nums)
    for i in range(n):
        for j in range(i + 1, n):
            if nums[i] + nums[j] == target:
                return [i, j]
    raise ValueError("No two numbers add up to the target")


if __name__ == "__main__":
    examples = [
        ([2, 7, 11, 15], 9),          # → [0, 1]
        ([3, 2, 4], 6),               # → [1, 2]
        ([3, 3], 6),                  # → [0, 1]
        ([1, 5, 3, 7, 2], 9),         # → [2, 3] or [3, 2]
    ]

    for nums, target in examples:
        result = two_sum(nums, target)
        print(f"nums={nums}, target={target} → indices {result} "
              f"(values {nums[result[0]]} + {nums[result[1]]} = {target})")
