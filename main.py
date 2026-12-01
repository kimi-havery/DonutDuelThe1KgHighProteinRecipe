#!/usr/bin/env python3
"""Entry for the make.fun bounty "Donut Duel: The 1 kg High-Protein Recipe".

Validates the recipe's baker's ratios (flour = 100%) and fry
temperature against the required ranges, and prints a confirmation
when every ratio is in range.

Required ranges:
  hydration 55-65%, yeast 0.8-1.5%, salt 1-2%, sugar 8-12%,
  butter 5-10%, fry temperature 170-180 C.
"""

# Recipe ratios for the 1 kg high-protein donut dough.
RATIOS = [
    ("hydration", 60.0, 55.0, 65.0, "%"),
    ("yeast", 1.0, 0.8, 1.5, "%"),
    ("salt", 1.5, 1.0, 2.0, "%"),
    ("sugar", 10.0, 8.0, 12.0, "%"),
    ("butter", 7.0, 5.0, 10.0, "%"),
    ("fry temperature", 175.0, 170.0, 180.0, "C"),
]


def main() -> None:
    for name, value, low, high, unit in RATIOS:
        assert low <= value <= high, (
            f"{name} {value}{unit} is out of range {low}-{high}{unit}"
        )
        print(f"{name}: {value}{unit} (range {low}-{high}{unit}) OK")
    print("All ratios in range: hydration, yeast, salt, sugar, butter, fry temperature OK")


if __name__ == "__main__":
    main()
