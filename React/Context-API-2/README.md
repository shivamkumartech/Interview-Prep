# 🔐 React Context API — User Authentication & Profile State

A practical React application demonstrating global user authentication state management using the **React Context API** (`createContext`, `UserContextProvider`, and `useContext`). Built with **React** and **Vite** as part of frontend machine coding and interview preparation.

---

## 🚀 Overview & Architecture

In React applications, global user data (such as login credentials, user profile info, or authentication tokens) needs to be accessible by multiple independent components. Passing this data through intermediate parent components leads to **prop drilling**.

This project demonstrates how `UserContextProvider` wraps the app components (`Login` and `Profile`) to manage user authentication state (`user`, `setUser`) globally without passing props manually down the component tree.

```text
               <UserContextProvider> (Context Provider)
                          │
                       <App>
                     ┌────┴────┐
                  <Login>   <Profile>
                     │         │
          (setUser) └──────► [user state] ◄────── (user)
```

---

## ✨ Features

- **Global Auth State (`user`, `setUser`)**: Shares user login state seamlessly across sibling components.
- **Login Component (`Login.jsx`)**: Captures `username` and `password` input values and updates the global context on form submission.
- **Profile Component (`Profile.jsx`)**: Reads user state from context and dynamically renders welcome information or a fallback prompt.
- **Encapsulated Context Provider (`UserContextProvider`)**: Wraps application components in `App.jsx` to keep state logic clean and centralized.

---

## 🛠️ Getting Started

```bash
# Navigate into the project folder
cd React/Context-API-2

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

#### Q1: What problem does Context API solve in this User Auth application?
> **Answer:**  
> In this app, `Login` captures user credentials and `Profile` displays the user profile. They are sibling components under `App`. Without Context API, `App` would need to maintain `user` state and pass `setUser` as a prop to `Login`, and `user` as a prop to `Profile`.  
> Context API provides a shared data bus (`UserContext`) so `Login` can update state and `Profile` can consume state independently without `App` orchestrating prop transfers.

---

#### Q2: What are the key elements defined in `UserContext.jsx`?
> **Answer:**  
> 1. **`UserContext = createContext()`**: Creates the context object container.
> 2. **`UserContextProvider`**: A custom wrapper component managing `user` state with `useState(null)`.
> 3. **`<UserContext.Provider value={{ user, setUser }}>`**: Exposes the `user` state object and `setUser` updater function to all wrapped children (`{children}`).

```jsx
import { createContext, useState } from "react";

export const UserContext = createContext();

export const UserContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};
```

---

#### Q3: How does `Login.jsx` consume and update the Context state?
> **Answer:**  
> `Login` imports `useContext` and `UserContext` to retrieve the `setUser` setter function:
> ```jsx
> const { setUser } = useContext(UserContext);
> ```
> When the user clicks the Submit button, `handleSubmit` calls `setUser({ username, password })`, updating the global state stored in `UserContextProvider`.

---

#### Q4: How does `Profile.jsx` handle conditional rendering based on Context state?
> **Answer:**  
> `Profile` consumes `user` from `UserContext`:
> ```jsx
> const { user } = useContext(UserContext);
> 
> if (!user) return <div>Please login</div>;
> return <div>Welcome {user.username}</div>;
> ```
> Using an early return guard clause (`if (!user)`) avoids runtime errors (such as `TypeError: Cannot read properties of null`) before the user logs in.

---

### 2. Best Practices & Optimization

#### Q5: Why is creating a custom hook (e.g., `useUserContext`) recommended for Context consumption?
> **Answer:**  
> Instead of importing `useContext` and `UserContext` in every component, creating a custom hook centralizes safety checks:
> ```javascript
> export const useUser = () => {
>   const context = useContext(UserContext);
>   if (!context) {
>     throw new Error("useUser must be used within a UserContextProvider");
>   }
>   return context;
> };
> ```
> **Benefits:**
> - Prevents silent `undefined` context bugs when a component is rendered outside the Provider.
> - Simplifies import statements in consumer components.

---

#### Q6: When should Context API be used over state libraries like Redux or Zustand?
> **Answer:**  
> - **Context API** is ideal for low-frequency updates such as **User Authentication**, **Theme Settings** (Light/Dark mode), and **Locale/I18n Preferences**.
> - **Redux / Zustand** are better suited for high-frequency updates or large complex applications requiring performance optimizations (selective component re-rendering via selectors), time-travel debugging, or complex async middleware pipelines.
