"""Minimum coins for change — CS50 Cash style.

Prompts for a non-negative dollar amount and prints the fewest
US coins (quarters, dimes, nickels, pennies) that make it up.
"""

from typing import Final

DENOMINATIONS: Final[list[int]] = [25, 10, 5, 1]


def get_change() -> float:
    """Prompt until a non-negative number is entered."""
    while True:
        try:
            amount = float(input("Change owed: "))
            if amount >= 0:
                return amount
            print("Please enter a non-negative amount.")
        except ValueError:
            print("Please enter a number.")


def calculate_coins(cents: int) -> int:
    """Return the minimum number of coins for the given number of cents."""
    if cents < 0:
        raise ValueError("cents must be non-negative")
    coins = 0
    remaining = cents
    for denom in DENOMINATIONS:
        coins += remaining // denom
        remaining %= denom
    return coins


def main() -> None:
    dollars = get_change()
    # round avoids floating-point artefacts such as 0.41 * 100 == 40.999...
    cents = round(dollars * 100)
    print(calculate_coins(cents))


if __name__ == "__main__":
    main()
