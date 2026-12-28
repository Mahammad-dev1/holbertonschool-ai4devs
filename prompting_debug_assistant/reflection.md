
# Reflection on AI-Assisted Debugging

Working through five bugs across Python, JavaScript, and C showed me that AI is a powerful debugging partner when used with clear context, careful verification, and strong human judgment. Across the whole project, each snippet revealed distinct strengths and limitations.

## Easiest and Hardest Bugs for the AI

The easiest bug to resolve was `bug1.py`, a missing colon after `if final_price < 0`. Because syntax errors have unmistakable rules and clear tracebacks, the AI pinpointed the exact line and minimal fix immediately. The data type bug in `bug5.js`, where `.toFixed(2)` returned a string and produced `$505.00` through concatenation, and the off-by-one loop (`i <= size`) in `bug3.c` were also straightforward once I supplied the expected outputs and AddressSanitizer context.

The hardest bugs were those tied to business intent rather than syntax. In `bug2.js`, the reversed comparison (`<` instead of `>`) produced a valid number (`64`) without crashing, so the AI relied on the function name and my description to confirm it should return the maximum. The trickiest case was `bug4.py`, where a student had `"grade": None`. Although the AI quickly caught the `TypeError` and the potential `ZeroDivisionError`, it also offered an alternative using `or 0`, which required domain judgment to reject.

## Trust Level in AI Suggestions

My trust level moved from blind reliance to conditional verification. AI explanations are fast and usually accurate for local code defects, yet its suggestions still carry hidden trade-offs. For `bug2.js`, replacing the loop with `Math.max(...scores)` works on small inputs but risks call stack errors on large arrays. For `bug5.js`, wrapping `.toFixed(2)` in `Number()` fixes the concatenation yet introduces premature rounding compared to formatting only at the end. Treating every suggestion as a hypothesis to test rather than guaranteed truth kept the fixes clean and minimal.

## Where Human Intuition Was Required

Human judgment mattered most in deciding what "correct" actually meant. In `bug4.py`, treating a missing `None` grade as `0` silenced the crash but distorted the class average from `87.5` to `58.33`. Deciding to skip `None` values while still preserving legitimate `0` scores required thinking about real classroom data, not just eliminating exceptions. Human discipline was also essential for writing edge-case assertions (empty arrays, negative scores, single-element arrays, zero tax rates) and running AddressSanitizer on `bug3.c` to verify memory safety rather than trusting visual inspection alone.

## Key Insights for Real-World Debugging

In real-world development, AI works best as an accelerator, not a replacement for engineering rigor. Providing stack traces, expected outputs, and compiler warnings dramatically improves diagnosis quality. Ultimately, the developer remains responsible for architectural trade-offs, domain correctness, minimal diffs, and automated tests. Combining AI speed with disciplined validation produces faster fixes and far more reliable code. For future projects, I will continue pairing structured prompts with repeatable tests before accepting any automated fix.
