# CS50 Cash — minimum coins for change

## Problem statement

You are a cashier. A customer is owed some change (given in dollars, for example 0.41). Using only the usual American coins — quarters (25¢), dimes (10¢), nickels (5¢) and pennies (1¢) — work out the smallest number of coins that will make up that amount.

This is the classic “Cash” exercise from Harvard’s CS50 (and its later Python version). It introduces the idea of a greedy algorithm: always take the largest coin you can at each step.

**Example**

```
Change owed: 0.41
4
```

(1 quarter + 1 dime + 1 nickel + 1 penny = 4 coins)

## Approach

Convert the dollar amount to an integer number of cents (carefully, to avoid floating-point surprises). Then repeatedly take as many of the largest remaining coin as possible:

1. Quarters (25)
2. Dimes (10)
3. Nickels (5)
4. Pennies (1)

For US coins this greedy choice is optimal. (It is not optimal for every possible set of denominations — a classic counter-example is 1, 3, 4 for amount 6.)

## Step-by-step solution

1. Prompt the user until a non-negative number is entered.
2. Convert dollars to cents with `round(dollars * 100)` so that 0.41 becomes exactly 41.
3. Initialise a coin counter to 0.
4. For each denomination from largest to smallest:
   - Add how many of that coin fit into the remaining cents.
   - Subtract their total value from the remaining cents.
5. Print the total number of coins.

## Complexity

- Time: O(1) — a fixed number of coin types.
- Space: O(1).

## Common mistakes

- Using floating-point arithmetic for the whole calculation and accumulating rounding errors.
- Forgetting to re-prompt on negative or non-numeric input.
- Assuming the greedy method works for every currency (it does not).
- Off-by-one errors when converting dollars to cents.

## How to run

```bash
python implementations/educational/cs50-cash/cash.py
```

The program prompts for the change owed and prints the minimum number of coins.

## Educational note

This walkthrough is for learning the greedy pattern and careful unit conversion. It is not material to submit as assessed coursework.
