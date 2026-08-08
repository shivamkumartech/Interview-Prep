# 🌐 React Context API & State Management

A practical React project demonstrating how to eliminate **prop drilling** in deeply nested component hierarchies using the **React Context API** (`createContext`, `Provider`, and `useContext`). Built with **React** and **Vite** as part of frontend interview preparation.

---

## 🚀 Overview & Component Hierarchy

In traditional React component trees, passing state from a root component down to a deeply nested child requires passing props through every intermediate component. This project illustrates how **Context API** bypasses intermediate components (`Central` → `State` → `District` → `Block` → `Village`) to provide state directly to the consumer component (`People`).

```text
               <MoneyState> (Context Provider)
                    │
                  <App>
                    │
                <Central>
                    │
                 <State>
                    │
                <District>
                    │
                 <Block>
                    │
                <Village>
                    │
                 <People>  <── Consumes { money, name, count, setCount } directly!
```

---

## ✨ Features

- **Prop Drilling Solved**: Eliminates passing props down 5 levels of nested components.
- **Centralized State Provider (`MoneyState`)**: Wraps the application to share global values (`money`, `name`, `count`, `setCount`).
- **Dynamic State Updates**: Consumer components can consume and trigger state changes via `useContext(myContext)`.
- **Clean Component Abstraction**: Intermediate components remain pure and uncluttered by context parameters.

---

## 🛠️ Getting Started

```bash
# Navigate into the project folder
cd React/Context-API

# Install dependencies
npm install

# Run Vite dev server
npm run dev

# Build for production
npm run build
```

---

## 📚 Interview Questions & Answers (Q&A)

### 1. Core Context API Concepts

#### Q1: What is "Prop Drilling", why is it an anti-pattern in large apps, and how does Context API fix it?
> **Answer:**  
> **Prop Drilling** occurs when data is passed from a parent component down through multiple layers of intermediate components that do not actually need the data themselves—just to deliver it to a deeply nested child component.  
> 
> **Why it's problematic:**
> - Makes code verbose, repetitive, and harder to maintain.
> - Renaming or refactoring a prop requires modifying every intermediate component.
> - Forces intermediate components to re-render unnecessarily when props change.  
> 
> **How Context API fixes it:**  
> Context creates a global data pipeline. The provider `<MyContext.Provider value={...}>` supplies data at the top, and any child component at any depth can consume it directly using `useContext(MyContext)` without passing props through intermediate components.

---

#### Q2: What are the three essential building blocks of React Context API?
> **Answer:**  
> 1. **`createContext()`**: Creates a Context object.
>    ```js
>    import { createContext } from "react";
>    const MyContext = createContext(defaultValue);
>    ```
> 2. **`<Context.Provider value={...}>`**: A React component that wraps child components and supplies data via the `value` prop.
>    ```jsx
>    <MyContext.Provider value={{ money, count, setCount }}>
>      {children}
>    </MyContext.Provider>
>    ```
> 3. **`useContext(Context)`**: A React hook used by consumer components to read the current context value.
>    ```js
>    const { money, count, setCount } = useContext(MyContext);
>    ```

---

#### Q3: What is the purpose of custom Provider components (like `MoneyState.jsx` in this repo)?
> **Answer:**  
> Wrapping `<Context.Provider>` inside a dedicated component (e.g., `MoneyState`) encapsulates state logic, initial state initialization, state handlers, and API calls within a single module. This keeps `main.jsx` / `App.jsx` clean and separates UI components from state management logic.

---

### 2. Performance & Best Practices

#### Q4: What is a major performance pitfall of React Context API and how do you prevent it?
> **Answer:**  
> **Pitfall:** Every time the Provider component re-renders, if the `value` prop is an inline object (e.g., `value={{ money, count }}`), a new object reference is created. This forces **all components subscribing to that context to re-render**, even if their specific slice of data hasn't changed.  
> 
> **Solutions:**
> 1. **Memoize Context Value**: Wrap the provider `value` object with `useMemo`:
>    ```jsx
>    const value = useMemo(() => ({ money, count, setCount }), [money, count]);
>    return <MyContext.Provider value={value}>{children}</MyContext.Provider>;
>    ```
> 2. **Split Contexts**: Separate state that changes frequently (e.g., `count`) from static state (e.g., `name`) into different Context Providers (`CountContext` and `UserContext`).

---

#### Q5: When should you use Context API vs. External State Libraries (Redux Toolkit, Zustand)?
> **Answer:**  
> - **Use Context API when:**
>   - Managing low-frequency updates (themes, user auth state, language/locale settings).
>   - Solving prop drilling in small to medium app sub-trees.
>   - Minimal external setup is desired without extra package size.
> - **Use Redux / Zustand when:**
>   - Handling high-frequency state updates (complex forms, real-time data feeds, canvas tools).
>   - Requiring granular selector-based re-rendering to optimize performance.
>   - Needing advanced devtools, middleware (logging, persistence), or complex async side-effect handling.

---

### 3. Practical Code Analysis

#### Q6: What happens if `useContext(myContext)` is called inside a component that is NOT wrapped inside `<MoneyState>`? How can you safeguard against this?
> **Answer:**  
> `useContext` will return `undefined` (or whatever `defaultValue` was passed into `createContext(defaultValue)`). If code attempts to destructure properties like `const { count } = useContext(myContext)`, JavaScript will throw a `TypeError: Cannot destructure property 'count' of 'undefined'`.  
> 
> **Safeguard with a Custom Hook:**
> ```js
> export const useMoney = () => {
>   const context = useContext(myContext);
>   if (!context) {
>     throw new Error("useMoney must be used within a MoneyState Provider");
>   }
>   return context;
> };
> ```

---

#### Q7: In this project structure, why don't `District.jsx` or `Village.jsx` re-render when `count` changes in `People.jsx`?
> **Answer:**  
> Because `District` and `Village` do not subscribe to `myContext` (they do not call `useContext(myContext)`), and they are passed as `children` or standard non-prop components inside the provider tree. Only components calling `useContext(myContext)` (like `People`) re-render when context value state updates.
