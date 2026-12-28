
# AI Debug Log

Each snippet in `bug_snippets/` was analyzed using the prompt:
> "This code throws an error / doesn't behave as expected. Can you identify and explain the issue and how to fix it?"

---

## Bug 1 – bug1.py
**Prompt Context**: `SyntaxError: expected ':'` on the `if final_price < 0` line.  
**AI Diagnosis**: The `if final_price < 0` statement is missing its trailing colon (`:`), which Python requires to start an indented conditional block. Because of this syntax error, the script fails before running.  
**Suggested Fix**: Add a colon at the end of line 8:
```python
if final_price < 0:
    final_price = 0
