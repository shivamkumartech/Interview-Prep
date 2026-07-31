# ⚡ React `useMemo` & `useRef` Hooks - Demo & Interview Q&A

A practical React + Vite application demonstrating real-world usage of the `useMemo` and `useRef` hooks, including memoization of expensive calculations, non-rendering mutable references, and timer handling without stale closure issues.

---

## 🚀 Features

- **Expensive Calculation Memoization (`useMemo`)**: Caches calculated squared values so updating independent state (`counter2`) does not re-trigger expensive recalculations.
- **Persistent Mutable References (`useRef`)**: Stores timer/interval handles across component renders without triggering unnecessary re-renders when modified.
- **Timer Start / Stop Controls**: Safely starts and clears interval timers using guard conditions (`timerRef.current !== null`) to prevent memory leaks and duplicate timer creation.
- **Stale Closure Prevention**: Uses functional state updates (`setCounter3(prev => prev + 1)`) inside asynchronous callbacks.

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

### 1. `useMemo` Hook

#### Q1: What is `useMemo` and what problem does it solve in React?
> **Answer:**  
> `useMemo` is a React hook that caches (memoizes) the **result of a calculation** between component re-renders.  
> It prevents expensive, CPU-intensive computations from being re-executed on every render when unrelated state or props change.

---

#### Q2: In this demo, what happens when you click "increase" on `counter2`? Why does `useMemo` help?
> **Answer:**  
> - Clicking `counter2` updates state and causes the `App` component to re-render.
> - **Without `useMemo`**: The function `squaredValue()` would run on every single re-render, logging `"expensive calculation"` even though `counter` did not change.
> - **With `useMemo`**: `useMemo(squaredValue, [counter])` observes its dependency array `[counter]`. Since `counter` hasn't changed during a `counter2` update, React returns the cached squared value directly without executing `squaredValue()`.

---

#### Q3: What is the difference between `useMemo` and `useCallback`?
> **Answer:**  
> | Feature | `useMemo` | `useCallback` |
> | :--- | :--- | :--- |
> | **What it caches** | The **returned value/result** of a calculation | The **function reference** itself |
> | **Syntax** | `useMemo(() => computeValue(a, b), [a, b])` | `useCallback(() => handleClick(), [a, b])` |
> | **Primary Use Case** | Avoiding expensive recalculations | Preventing unnecessary re-renders of child components that depend on stable function props (`React.memo`) |

---

#### Q4: Should you wrap every calculation in `useMemo`? Why or why not?
> **Answer:**  
> **No.** `useMemo` carries overhead (allocating memory for hook state, comparing dependency array values on every render).  
> Wrapping cheap or simple operations (like basic math or array filters on tiny lists) actually degrades performance. Use `useMemo` only when:
> 1. Computation is computationally expensive (e.g. processing large data arrays).
> 2. Preserving referential equality of an object/array passed as a dependency to another hook (`useEffect`, `useCallback`) or memoized child component (`React.memo`).

---

### 2. `useRef` Hook

#### Q5: What is `useRef` and how does it differ from `useState`?
> **Answer:**  
> `useRef` returns a mutable ref object whose `.current` property persists across component re-renders.
> 
> | Feature | `useState` | `useRef` |
> | :--- | :--- | :--- |
> | **Triggers Re-render?** | **Yes** — calling setter schedules a re-render | **No** — mutating `.current` does not cause a re-render |
> | **Usage** | UI data that should update the screen on change | Non-visual mutable state (timers, DOM nodes, previous state, flags) |
> | **Access/Mutation** | Read via `state`, mutate via `setState(newValue)` | Read/Write directly via `ref.current = newValue` |

---

#### Q6: Why do we store the interval ID in `timerRef = useRef(null)` instead of a local variable or `useState`?
> **Answer:**  
> - **Why not a local variable (`let timerId = null`)?**  
>   Local variables inside a functional component are re-declared and reset to `null` on every single render. You would lose the interval reference, making `stop()` unable to clear `setInterval`.
> - **Why not `useState`?**  
>   Updating state via `setTimerId(...)` would trigger an extra component re-render just to store a background handle, which is unnecessary since the timer ID is not rendered in the DOM UI.
> - **`useRef` is ideal** because it preserves the timer ID across re-renders without causing additional re-renders when set or cleared.

---

#### Q7: What is the purpose of `if (timerRef.current !== null) return;` inside the `start` handler?
> **Answer:**  
> It acts as a **guard condition** to prevent multiple concurrent intervals.  
> Without this check, clicking "start" multiple times would create multiple running `setInterval` timers, causing `setCounter3` to tick faster and faster while losing references to previous timer IDs (causing a memory leak).

---

### 3. React Concepts & Stale Closures

#### Q8: Why does `setInterval` use `setCounter3((prev) => prev + 1)` instead of `setCounter3(counter3 + 1)`?
> **Answer:**  
> This avoids the **Stale Closure** problem in JavaScript.  
> When `setInterval` is initialized inside `start()`, it creates a closure over the scope at that moment. If you wrote `setCounter3(counter3 + 1)`, the closure would capture the initial value of `counter3` (e.g. `0`) and continuously set the state to `0 + 1 = 1` on every tick.  
> Using the **functional update form** `setCounter3(prev => prev + 1)` ensures React always passes the latest state value (`prev`) to the updater function regardless of closure snapshotting.

---

#### Q9: What potential bug exists in this component if it is unmounted while the timer is running, and how would you fix it?
> **Answer:**  
> **Bug:** If the component unmounts while `setInterval` is running, the interval will continue executing in the background, trying to update state on an unmounted component, leading to memory leaks.  
> **Fix:** Add a `useEffect` hook with a cleanup function:
> ```jsx
> useEffect(() => {
>   return () => {
>     if (timerRef.current !== null) {
>       clearInterval(timerRef.current);
>     }
>   };
> }, []);
> ```

---

### 4. Summary & Comparison Table

#### Q10: When should you use `useState` vs `useRef` vs `useMemo`?
> **Answer:**  
> - **`useState`**: For values that should reflect in the rendered UI when changed.
> - **`useRef`**: For values that need to persist across renders *without* re-rendering the component (DOM references, timer IDs, instance flags).
> - **`useMemo`**: For caching calculated values derived from state/props to avoid expensive recalculations during renders.
