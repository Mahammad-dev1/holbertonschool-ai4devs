## Bug 1 – bug1.py
**Intended Behavior**: Calculate the discounted price of items while ensuring the final price never drops below zero.
**Issue Type**: Syntax error.
**Notes**: Missing colon (`:`) at the end of the `if final_price < 0` statement causes a `SyntaxError`.

## Bug 2 – bug2.js
**Intended Behavior**: Return the highest exam score from an array of numeric scores.
**Issue Type**: Logical error.
**Notes**: The comparison uses `<` instead of `>`, so the function returns the lowest score instead of the highest.

## Bug 3 – bug3.c
**Intended Behavior**: Compute and print the sum of all elements in an integer array.
**Issue Type**: Off-by-one / loop logic error.
**Notes**: The loop condition `i <= size` reads one element past the end of the array, causing undefined behavior.

## Bug 4 – bug4.py
**Intended Behavior**: Calculate the average grade from a list of student dictionaries.
**Issue Type**: Runtime exception.
**Notes**: Adding a `None` grade raises a `TypeError` (and an empty roster would raise a `ZeroDivisionError`).

## Bug 5 – bug5.js
**Intended Behavior**: Calculate and format an order total by adding numeric tax to the subtotal.
**Issue Type**: Misuse of data types or libraries.
**Notes**: `toFixed(2)` returns a string, so `subtotal + tax` performs string concatenation instead of numeric addition.
