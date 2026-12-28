# Structured Bug Reports

Formal debugging summary for all five code snippets analyzed, fixed, and validated in `prompting_debug_assistant/`.

## Bug Report – bug1.py
- **File Name**: `bug_snippets/bug1.py` (fixed in `bug_fixes/bug1_fixed.py`)
- **Summary**: Syntax error prevented the discount calculator script from executing.
- **Root Cause**: Line 8 (`if final_price < 0`) was missing its trailing colon (`:`), which Python requires to open an indented conditional block, triggering a `SyntaxError`.
- **Before / After**: Changed `if final_price < 0` to `if final_price < 0:`.
- **Resolution**:
  - **AI-Generated Fix**: Added the missing colon at the end of the `if` statement (preferred over replacing the block with `max(0, final_price)` as the minimal fix).
  - **Manual Edits**: Wrapped the demo loop inside `if __name__ == "__main__":` and added `assert` statements for standard prices (`100`, `250`, `49.99`, `15` at 20%) and the clamping edge case (`discount_percent = 150` returning `0`).
- **Lesson Learned**: Always check block syntax carefully and keep bug fixes minimal; wrap script execution in a main guard and verify boundary inputs with assertions.

## Bug Report – bug2.js
- **File Name**: `bug_snippets/bug2.js` (fixed in `bug_fixes/bug2_fixed.js`)
- **Summary**: Logical error caused `findMaxScore()` to return the lowest exam score (`64`) instead of the highest (`95`).
- **Root Cause**: The comparison operator on line 8 was reversed (`scores[i] < max`), updating `max` whenever a smaller number was found.
- **Before / After**: Changed `if (scores[i] < max)` to `if (scores[i] > max)`.
- **Resolution**:
  - **AI-Generated Fix**: Reversed the comparison operator from `<` to `>` (kept the loop instead of `Math.max(...scores)` to avoid call stack limits on very large arrays).
  - **Manual Edits**: Imported Node.js `assert` and added `assert.strictEqual` checks for the standard score list (`95`), an empty array (`null`), and an all-negative array (`[-10, -3, -25]` returning `-3`).
- **Lesson Learned**: Logical bugs do not throw runtime errors; always compare actual output against expected values and test edge cases such as empty or negative arrays.

## Bug Report – bug3.c
- **File Name**: `bug_snippets/bug3.c` (fixed in `bug_fixes/bug3_fixed.c`)
- **Summary**: Off-by-one loop error caused an out-of-bounds memory read (stack-buffer-overflow under AddressSanitizer) in `sum_array()`.
- **Root Cause**: Line 7 used `i <= size` as the loop condition. Because C arrays are zero-indexed, valid indices end at `size - 1`, so the final iteration read `arr[size]` past the end of the array.
- **Before / After**: Changed `for (i = 0; i <= size; i++)` to `for (i = 0; i < size; i++)`.
- **Resolution**:
  - **AI-Generated Fix**: Updated the loop boundary from `<=` to `<` to eliminate undefined behavior.
  - **Manual Edits**: Added `<assert.h>` assertions for the five-element array (`150`), a single-element array (`42`), and a zero-length call (`0`), then compiled and verified with `gcc -Wall -Wextra -fsanitize=address`.
- **Lesson Learned**: Always verify loop bounds against zero-based indexing, and compile C code with warnings and AddressSanitizer enabled to catch silent memory errors.

## Bug Report – bug4.py
- **File Name**: `bug_snippets/bug4.py` (fixed in `bug_fixes/bug4_fixed.py`)
- **Summary**: Runtime `TypeError` crashed `get_average_grade()` when encountering a missing (`None`) student grade, with an unguarded `ZeroDivisionError` risk.
- **Root Cause**: One roster entry had `"grade": None`, and `total += grade` attempted to add `None` to an integer. If all grades were missing or the list were empty, `total / count` would also divide by zero.
- **Before / After**: Changed unconditional `total += grade; count += 1` and `return total / count` to guard with `if grade is not None:` and `return total / count if count > 0 else 0`.
- **Resolution**:
  - **AI-Generated Fix**: Skipped `None` grades using `is not None` and added a `count > 0` division guard (rejected the `or 0` alternative because treating missing data as `0` inaccurately lowered the average from `87.5` to `58.33...`).
  - **Manual Edits**: Wrapped execution in `if __name__ == "__main__":` and added `assert` checks for the sample roster (`87.5`), empty list (`0`), all-`None` roster (`0`), and a legitimate `0` score (`[0, 100]` returning `50.0`).
- **Lesson Learned**: Distinguish missing data (`None`) from valid zero values using explicit `is not None` checks instead of fallback truthiness expressions like `or 0`.

## Bug Report – bug5.js
- **File Name**: `bug_snippets/bug5.js` (fixed in `bug_fixes/bug5_fixed.js`)
- **Summary**: Data type misuse caused `formatOrderTotal()` to output `$505.00` instead of `$55.00`.
- **Root Cause**: Calling `.toFixed(2)` on the tax value returned the string `"5.00"`, so `subtotal + tax` (`50 + "5.00"`) triggered string concatenation in JavaScript instead of numeric addition.
- **Before / After**: Changed `const tax = (subtotal * taxRate).toFixed(2); const total = subtotal + tax; return "$" + total;` to `const tax = subtotal * taxRate; const total = subtotal + tax; return "$" + total.toFixed(2);`.
- **Resolution**:
  - **AI-Generated Fix**: Kept tax and total numeric during calculation and moved `.toFixed(2)` to the final return statement (preferred over coercing with `Number()` to avoid premature rounding).
  - **Manual Edits**: Imported Node.js `assert` and added `assert.strictEqual` checks for the sample cart (`"$55.00"`), an empty cart (`"$0.00"`), and a zero tax rate (`"$20.00"`).
- **Lesson Learned**: Keep values numeric throughout all arithmetic operations and format numbers as strings only at the final output stage.
