# AI Debug Log

Each snippet in `bug_snippets/` was analyzed using the prompt:
> "This code throws an error / doesn't behave as expected. Can you identify and explain the issue and how to fix it?"

## Bug 1 – bug1.py
**Prompt Context**: `SyntaxError: expected ':'` on the `if final_price < 0` line.
**AI Diagnosis**: The `if final_price < 0` statement is missing its trailing colon (`:`), which Python requires to start an indented conditional block. Because of this syntax error, the script fails before running.
**Suggested Fix**: Add a colon at the end of line 8: change `if final_price < 0` to `if final_price < 0:`.
**Alternative Fixes Tested**: Replaced the `if` block with `final_price = max(0, final_price)`. Both approaches work cleanly and produce identical output (`80.0`, `200.0`, `39.99`, `12.0`), though adding the missing colon is the minimal fix.
**Result**: Works as expected. No syntax error is raised and all discounted prices are printed accurately.

## Bug 2 – bug2.js
**Prompt Context**: Function returns `64` instead of `95` for `[72, 95, 88, 64, 91]`.
**AI Diagnosis**: The comparison operator inside the loop is reversed (`scores[i] < max`). Instead of keeping the largest score seen so far, it replaces `max` whenever it encounters a smaller number, so the function returns the minimum value rather than the maximum.
**Suggested Fix**: Change `<` to `>` on line 8: change `if (scores[i] < max)` to `if (scores[i] > max)`.
**Alternative Fixes Tested**: Tested `return Math.max(...scores);`. It also returns `95` for small arrays, but spread syntax can hit a call stack limit on very large arrays, so the loop fix is safer and matches the original structure.
**Result**: Works as expected and outputs `Highest score: 95`.

## Bug 3 – bug3.c
**Prompt Context**: Array sum produces undefined behavior / stack-buffer-overflow when compiled with AddressSanitizer.
**AI Diagnosis**: Off-by-one error in the `for` loop. In C, an array of length `size` has valid indices from `0` to `size - 1`. The condition `i <= size` reads `arr[size]`, accessing memory past the end of the array and causing undefined behavior.
**Suggested Fix**: Change the loop condition on line 7 from `i <= size` to `i < size` (`for (i = 0; i < size; i++)`).
**Alternative Fixes Tested**: None. Changing the loop boundary directly resolves the out-of-bounds read.
**Result**: Works as expected. Compiling with `-Wall -Wextra -fsanitize=address` reports no errors and prints `Sum: 150`.

## Bug 4 – bug4.py
**Prompt Context**: `TypeError: unsupported operand type(s) for +=: 'int' and 'NoneType'` on the second student (`Aylin`).
**AI Diagnosis**: One student dictionary has `"grade": None`, and Python cannot add `None` to an integer `total`. Additionally, if `students` is empty or every grade is `None`, `total / count` will raise a `ZeroDivisionError`.
**Suggested Fix**: Wrap `total += grade` and `count += 1` inside `if grade is not None:`, and return `total / count if count > 0 else 0`.
**Alternative Fixes Tested**: Tested `grade = student.get("grade") or 0` to treat missing grades as zero. That prevented the crash and returned `58.33...`, which unfairly lowers the class average for an ungraded student. Skipping `None` values returns `87.5`, which accurately reflects `(85 + 90) / 2`.
**Result**: Works as expected. Skipping `None` grades with a `count > 0` check outputs `Class average: 87.5`.

## Bug 5 – bug5.js
**Prompt Context**: Outputs `Order total: $505.00` instead of `$55.00`.
**AI Diagnosis**: `Number.prototype.toFixed(2)` returns a string (`"5.00"`), not a number. When JavaScript evaluates `subtotal + tax` (`50 + "5.00"`), the `+` operator performs string concatenation instead of numeric addition, resulting in `"505.00"`.
**Suggested Fix**: Keep `tax` numeric (`const tax = subtotal * taxRate;`), calculate `const total = subtotal + tax;`, and format only at the end with `return "$" + total.toFixed(2);`.
**Alternative Fixes Tested**: Tested `const tax = Number((subtotal * taxRate).toFixed(2)); const total = subtotal + tax; return "$" + total.toFixed(2);`. Both produce `$55.00`, but keeping values numeric until the final formatting step avoids premature rounding errors.
**Result**: Works as expected and outputs `Order total: $55.00`.
