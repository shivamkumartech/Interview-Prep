# 🌓 Dark Mode / Light Mode Toggle (React)

A dynamic theme switcher application built with **React**, **React Router**, and **Vite**, utilizing the **React Context API** and **CSS Variables (`data-theme`)** for global theme management. Designed as a practical frontend interview preparation project.

---

## 🚀 Features

- **Global Theme Context**: Uses `createContext` and `useContext` to share theme state globally across all components without prop drilling.
- **CSS Custom Properties**: Controls background, text, and heading colors dynamically using `[data-theme="light"]` and `[data-theme="dark"]` CSS selectors on `document.documentElement`.
- **Smooth Toggle Switch**: Custom toggle UI in `Navbar` synchronized with current theme state.
- **Multi-Page Routing**: Seamless client-side page transitions across Home, About, and Blog pages via `react-router`.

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

### 1. React Context API & State Management

#### Q1: Why use React Context API for theme switching instead of passing props?
> **Answer:**  
> Theme state (light vs. dark) is a **global app configuration** needed by almost every UI component (Navbar, Page layout, buttons, cards, etc.). Passing `theme` and `toggleTheme` down through props (**prop drilling**) creates high coupling and boilerplate across intermediate components. Context API allows components at any depth to directly subscribe to theme changes using a custom `useTheme()` hook.

---

#### Q2: Why create a custom hook `useTheme` instead of calling `useContext(ThemeContext)` in every component?
> **Answer:**  
> Wrapping `useContext(ThemeContext)` in a custom `useTheme` hook provides several key advantages:
> 1. **Abstraction & Cleanliness**: Hides internal implementation details and reduces redundant imports (`createContext`, `useContext`) across components.
> 2. **Encapsulation & Validation**: Allows adding guards or custom errors (e.g., throwing an error if `useTheme` is called outside a `<ThemeProvider>`).
> 3. **Maintainability**: If context structure changes in the future, only the custom hook file needs modification.

---

#### Q3: Why is functional state update `setIsDarkMode((prev) => !prev)` preferred over `setIsDarkMode(!isDarkMode)`?
> **Answer:**  
> React state updates may be asynchronous or batched. Using the functional form `(prev) => !prev` guarantees that the toggle operation reads the **most recent pending state** rather than a potentially stale closure snapshot of `isDarkMode`.

---

### 2. DOM & CSS Integration

#### Q4: How does `document.documentElement.setAttribute("data-theme", theme)` work with CSS variables?
> **Answer:**  
> When `useEffect` updates `document.documentElement` (the `<html>` element) with `data-theme="dark"` or `data-theme="light"`, CSS selectors target it directly:
> ```css
> [data-theme="light"] {
>   --bg-color: #ffffff;
>   --text-color: #333333;
> }
> [data-theme="dark"] {
>   --bg-color: #333333;
>   --text-color: #ffffff;
> }
> ```
> Elements consuming `var(--bg-color)` automatically re-render with updated colors without needing JavaScript style object mutations.

---

#### Q5: Why perform the DOM attribute side effect inside `useEffect` in `ThemeProvider`?
> **Answer:**  
> Mutating `document.documentElement` is a **side effect** (modifying external DOM outside React's render tree). Executing side effects directly in the component body breaks React's render purity rules. `useEffect` ensures DOM updates execute safely *after* React has completed rendering.

---

### 3. Production Enhancements & Edge Cases

#### Q6: How would you extend this theme system to persist theme preferences on page reload?
> **Answer:**  
> 1. **LocalStorage Persistence**:
>    ```js
>    const [isDarkMode, setIsDarkMode] = useState(() => {
>      return localStorage.getItem("theme") === "dark";
>    });
>    ```
> 2. **System Preference Fallback**: Detect system OS settings using `window.matchMedia("(prefers-color-scheme: dark)").matches`.
> 3. **Syncing LocalStorage**: Save theme changes inside `useEffect`:
>    ```js
>    useEffect(() => {
>      localStorage.setItem("theme", theme);
>      document.documentElement.setAttribute("data-theme", theme);
>    }, [isDarkMode]);
>    ```
