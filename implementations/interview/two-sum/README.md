# Two Sum

## Problem statement

You are given an array of integers `nums` and an integer `target`. Return the indices of the two numbers that add up to `target`.

You may assume that each input has exactly one solution, and you may not use the same element twice. You can return the answer in any order.

This is a classic coding-interview pattern that teaches the value of trading a little extra memory for a dramatic reduction in time.

**Example**

```
Input: nums = [2, 7, 11, 15], target = 9
Output: [0, 1]
Explanation: nums[0] + nums[1] == 9
```

## Approach

### Brute force

Check every pair of numbers. For each index `i`, look at every later index `j` and test whether `nums[i] + nums[j] == target`.

- Time: O(n²)
- Space: O(1)

Simple, but too slow for large inputs.

### Optimal: one-pass hash map

While we scan the array we store each value we have already seen together with its index. For the current value `num` we compute the complement `target - num` and ask the map whether we have already met that complement.

If we have, we immediately return the stored index and the current index. Otherwise we record the current number and continue.

Because we never look ahead, and because we never reuse the same index, the solution is both correct and efficient.

- Time: O(n)
- Space: O(n)

This is the standard interview answer for the unsorted-array version of the problem.

## Step-by-step solution

1. Create an empty dictionary that will map each seen number to its index.
2. Iterate through the list with both index and value.
3. Compute `complement = target - num`.
4. If the complement is already in the dictionary, return `[seen[complement], index]`.
5. Otherwise store `seen[num] = index`.
6. If the loop finishes without a match (which the problem guarantees will not happen), raise an error or return an empty list.

## Complexity

| Approach       | Time   | Space |
|----------------|--------|-------|
| Brute force    | O(n²) | O(1)  |
| Hash map       | O(n)   | O(n)  |

In an interview the expected answer is the linear-time hash-map version.

## Common mistakes

- Using the same element twice (forgetting that the complement must come from an earlier index).
- Returning values instead of indices.
- Sorting the array and then using two pointers (that works for the “find any pair that sums to target” variant, but destroys the original indices unless you keep them).
- Forgetting to handle the case where the two numbers are equal (the hash-map approach still works correctly).

## Typical follow-up questions

- What if the array is sorted? (Two pointers from both ends, O(n) time, O(1) extra space.)
- What if there may be no solution, or several solutions?
- What if you must return the values rather than the indices?
- Can you do it with O(1) extra space? (Only if the array is sorted, or if you are allowed to modify the array.)
- How would you handle very large integers or overflow in a language that has fixed-width ints?

## How to run

```bash
python implementations/interview/two-sum/two_sum.py
```

The script contains a few example calls and prints the results.

## Educational note

This walkthrough is intended to help you understand the hash-map complement pattern so you can recognise and adapt it under interview pressure. It is not a script to memorise and paste.
