# 🌡️ Temperature Converter (React + Vite)

A bidirectional Temperature Converter built with **React** and **Vite**, designed as a practical frontend interview preparation project.

---

## 🚀 Features

- **Bidirectional Conversion**: Type in Celsius to get Fahrenheit, or type in Fahrenheit to get Celsius in real time.
- **Controlled Components**: Synchronized state with edge-case handling for empty strings and invalid numbers.
- **Clean Formatting**: Integer values remain clean, while floating-point numbers are rounded to 2 decimal places.

---

## 🛠️ Getting Started

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build
```

---

## 📚 Interview Questions & Answers (Q&A)

### 1. React & State Management

#### Q1: Why do both `celsius` and `fahrenheit` state live in the same `App` component?
> **Answer:** 
> This is an example of **Lifting State Up** and managing a controlled, synchronized UI. Because updating one input immediately affects the other, both inputs need access to shared state or derive state from a single source of truth.

---

#### Q2: Doesn't changing `celsius` update `fahrenheit`, which could potentially trigger an infinite re-render loop?
> **Answer:**
> No, because state updates in React are **event-driven**. 
> - When the user types in the Celsius input, `onChange` triggers `handleCelToFah`.
> - `handleCelToFah` calls `setCelsius(value)` and `setFahrenheit(calculatedValue)`.
> - The `fahrenheit` input receives its new `value` via props, but its `onChange` handler (`handleFahToCel`) is **not** invoked. React event handlers only run on user interaction, avoiding circular re-render loops.

---

#### Q3: Why is initial state set to empty strings (`useState("")`) instead of `0`?
> **Answer:**
> Setting initial state to `0` would pre-fill inputs with `0`, forcing the user to delete `0` before typing. Using `""` (empty string) allows clean placeholders (`placeholder="0"` and `placeholder="32"`) and provides a better user experience when backspacing.

---

### 2. JavaScript Edge Cases & Math

#### Q4: Why do we check `if (!isNaN(numValue))` before running conversion functions?
> **Answer:**
> Passing empty strings, symbols, or invalid input to `parseFloat()` returns `NaN`. Performing math operations like `(NaN * 9) / 5 + 32` results in `NaN`. Checking `!isNaN(numValue)` prevents setting `fahrenheit` or `celsius` state to `NaN`.

---

#### Q5: What issue does `formatValue` solve, and how does it work?
> **Answer:**
> `formatValue` solves floating-point precision issues inherent in JavaScript (e.g., `(37 * 9) / 5 + 32` equals `98.60000000000001`).
> - **Integer check (`Number.isInteger`)**: Preserves whole numbers (e.g., `0` remains `"0"`, `100` remains `"100"`).
> - **Decimals (`toFixed(2)`)**: Caps floating numbers to 2 decimal places (e.g., `98.6` or `37.777...` becomes `"37.78"`).

---

#### Q6: What happens if a user types a negative sign (`-`) in the input?
> **Answer:**
> When `-` is entered:
> - `e.target.value` is `"-"`.
> - `parseFloat("-")` yields `NaN`.
> - The input state retains `"-"` so the user can continue typing (e.g., `-15`), while the opposite unit field remains blank until a valid number is completed.

---

### 3. Architecture & Scalability

#### Q7: How would you refactor this component to support multiple units (e.g., Kelvin, Rankine)?
> **Answer:**
> If supporting $N$ temperature units:
> 1. Instead of separate `celsius` and `fahrenheit` states, store a single state object: `{ value: string, unit: 'celsius' | 'fahrenheit' | 'kelvin' }`.
> 2. Convert the active input's value into a base unit (e.g., Kelvin or Celsius).
> 3. Derive all other unit values on-the-fly during rendering using pure converter helper functions. This avoids maintaining $N$ separate state variables.

---

#### Q8: Are the helper functions (`celToFah` and `fahToCel`) re-created on every render? Is this a performance concern?
> **Answer:**
> In this simple component, defining small helper functions inside the component body has negligible performance impact. However, to adhere to best practices:
> - They can be moved **outside the component file/scope** since they are pure functions and do not depend on props or state.
> - Moving them outside guarantees they are allocated only once in memory when the module loads.
