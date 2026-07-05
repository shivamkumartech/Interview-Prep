# Employee DB Management — Q&A Notes 👥

A vanilla JavaScript project: a small employee database with a list view, detail view, add-employee modal, and delete functionality — no framework, just DOM APIs.

**Topic:** Vanilla JS / DOM Manipulation / Event Delegation
**Difficulty:** Medium
**Source:** Practice project (own analysis)

---

### Q1: Why is the whole script wrapped in `;(async () => { ... })()`?
**A:** This is an IIFE (Immediately Invoked Function Expression), made `async` so it can use `await` at the top level to fetch `data.json` before running the rest of the code. The leading `;` is a defensive habit — it prevents issues if this file gets concatenated after another script that doesn't end with a semicolon.

### Q2: Why fetch `data.json` instead of hardcoding the employee array?
**A:** Simulates loading data from a real API/backend. It also means the JSON can be edited without touching the JS logic.

### Q3: Why use `querySelector` instead of `getElementById`?
**A:** `querySelector` finds the first element matching a CSS selector — more flexible since it works with classes, attributes, or complex selectors, not just IDs. `getElementById` would need an `id` attribute added to the HTML instead.

### Q4: How is the "create employee" modal shown and hidden?
**A:** Clicking `.createEmployee` sets the modal's `display` to `"flex"`. The modal listens for clicks anywhere inside it, but only closes if the click landed on the overlay background itself (not the form) — a common "click outside to close" pattern.

> ⚠️ **Bug:** the close check uses `e.target.className === "addEmployee"` — a strict string match. If the element ever gets a second class (e.g. `"addEmployee active"`), this silently breaks. `e.target.classList.contains("addEmployee")` is safer.

### Q5: What does `new FormData(addEmployeeForm)` do, and why `[...formData.entries()]`?
**A:** `FormData` reads all named form inputs into a special object, keyed by `name`. `entries()` gives an iterator of `[key, value]` pairs; spreading it into an array lets you use `.forEach()` to build a plain object (`empData`).

### Q6: How is a new employee's `id` generated, and what's the risk?
**A:** `employees[employees.length - 1].id + 1` — grabs the last employee's id and adds 1.

> ⚠️ **Bug:** assumes ids are always ascending and the array is never empty. If the last item doesn't have the highest id, or the list is empty after deletions, this breaks. Safer: `Math.max(...employees.map(e => e.id)) + 1`.

### Q7: How is age calculated, and what's the flaw?
**A:** `new Date().getFullYear() - parseInt(empData.dob.slice(0, 4), 10)` — subtracts birth year from current year.

> ⚠️ **Bug:** only compares years, not full dates — so it's off by one for anyone whose birthday hasn't occurred yet this year.

### Q8: What does `empData.imageUrl = empData.imageUrl || "https://..."` do?
**A:** If the optional image URL field was left blank, it's an empty string (falsy) — so `||` falls back to a default placeholder image.

### Q9: Explain the event delegation pattern on `employeeList.addEventListener("click", ...)`.
**A:** One listener is attached to the parent list instead of each item individually. Inside it, `e.target.tagName` distinguishes what was clicked (`SPAN` = select employee, `I` = delete icon) — this way, newly rendered items are automatically handled without re-attaching listeners.

### Q10: What happens when you delete the currently selected employee?
**A:** `employees.filter(...)` removes the match. If it was selected, the code falls back to `employees[0]?.id || -1` — selecting the new first employee, or `-1` if the list is now empty (optional chaining avoids crashing on an empty array).

### Q11: Why does `renderSingleEmployee()` check `selectedEmployeeId === -1` and return early?
**A:** Handles the "all employees deleted" edge case — clears the detail panel instead of trying to render `undefined` data.

### Q12: Why use `innerHTML` with template literals instead of `createElement`?
**A:** Simpler/faster to write for a full re-render of a card layout. Trade-off: slightly less performant, and would be an XSS risk if the data came from an untrusted source (fine here since it's local `data.json`).

### Q13: What does `dobInput.max = ...` accomplish?
**A:** Sets the max selectable date in the date picker to 18 years ago, enforcing an "at least 18" rule in the UI. Note: this is only a front-end convenience — not real validation, since it can be bypassed.

---
