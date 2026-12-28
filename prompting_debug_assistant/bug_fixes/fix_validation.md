# Fix Validation Report

Each AI-suggested fix was saved in `bug_fixes/` and verified using console output and assertions.

## Bug 1 – bug1_fixed.py
- **Input**: `prices = [100, 250, 49.99, 15]`, `discount_percent = 20` (plus edge case `price = 100, discount_percent = 150`)
- **Expected Output**: `80.0`, `200.0`, `39.99`, `12.0` (and `0` for 150% discount)
- **Actual Output**: `80.0`, `200.0`, `39.99`, `12.0` (and `0` for 150% discount); `All bug1 tests passed!` ✅
- **Manual Tweaks**: Wrapped the demo call in `if __name__ == "__main__":` and added `assert` statements to verify standard and boundary inputs.

## Bug 2 – bug2_fixed.js
- **Input**: `[72, 95, 88, 64, 91]` (plus edge cases `[]` and `[-10, -3, -25]`)
- **Expected Output**: `95` (and `null`, `-3` for edge cases)
- **Actual Output**: `Highest score: 95`; `All bug2 tests passed!` ✅
- **Manual Tweaks**: Added Node.js `assert.strictEqual` checks for empty and all-negative arrays beyond the AI's `<` to `>` fix.

## Bug 3 – bug3_fixed.c
- **Input**: `numbers = {10, 20, 30, 40, 50}`, `size = 5` (plus `size = 1` with `{42}` and `size = 0`)
- **Expected Output**: `Sum: 150` with no memory errors under `-fsanitize=address` (and `42`, `0` for edge cases)
- **Actual Output**: `Sum: 150`; `All bug3 tests passed!` with zero AddressSanitizer or compiler warnings ✅
- **Manual Tweaks**: Added `<assert.h>` checks for single-element and zero-length cases.

## Bug 4 – bug4_fixed.py
- **Input**: `[Ali: 85, Aylin: None, Murad: 90]` (plus `[]`, all-`None`, and `[0, 100]`)
- **Expected Output**: `Class average: 87.5` (and `0`, `0`, `50.0` for edge cases)
- **Actual Output**: `Class average: 87.5`; `All bug4 tests passed!` ✅
- **Manual Tweaks**: Added `assert` checks including a `0` grade to confirm `if grade is not None:` does not accidentally skip valid zero scores.

## Bug 5 – bug5_fixed.js
- **Input**: `cart = [{Notebook: 12.5}, {Pen: 2.5}, {Backpack: 35.0}]`, `taxRate = 0.1` (plus `[]` and `taxRate = 0`)
- **Expected Output**: `Order total: $55.00` (and `$0.00`, `$20.00` for edge cases)
- **Actual Output**: `Order total: $55.00`; `All bug5 tests passed!` ✅
- **Manual Tweaks**: Added Node.js `assert.strictEqual` checks to verify formatting for empty carts and zero tax rate.
