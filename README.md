# 🚀 Frontend Interview Prep & Machine Coding Workspace

Welcome to the **Frontend Interview Prep** repository! This repository contains a curated collection of real-world machine coding round solutions, interactive UI components, and JavaScript/React interview practice projects.

Each project is self-contained with working source code, styled components, and a dedicated `README.md` featuring common interview questions, explanations, and core concepts.

---

## 📁 Repository Structure

```text
Interview-Prep/
├── 🟨 JavaScript/
│   ├── ⏱️ Countdown-Timer/          # Timer with start, pause, reset & time formatting
│   ├── 👥 Employee-DB-Management/   # Full Employee CRUD app with modals & event delegation
│   └── 📊 Progress-Bar/             # Dynamic smooth animated progress bar component
└── ⚛️ React/
    ├── 🌐 Context-API/              # State management & prop-drilling solutions
    ├── 🔐 Context-API-2/            # User authentication & profile state with Context API
    ├── 🌙 DarkMode-LightMode/       # Global theme switcher using Context & CSS variables
    ├── 📄 Pagination/               # Client-side API pagination with page controls
    ├── 🌡️ Temperature-Convertor/    # Bidirectional Celsius-Fahrenheit state synchronization
    ├── ❌ Tic-Tac-Toe/               # Interactive game with winning algorithm & turn state
    └── ⚡ useMemo-And-useRef-Hook/  # React performance optimizations & DOM access
```

---

## 📚 Topics & Projects Overview

### 🟨 Vanilla JavaScript Projects

| Project | Description | Core Interview Concepts Covered |
| :--- | :--- | :--- |
| [**Countdown Timer**](./JavaScript/Countdown-Timer) | Interactive timer supporting custom input, start/pause/reset controls. | `setInterval`, `clearInterval`, state validation, time parsing. |
| [**Employee DB Management**](./JavaScript/Employee-DB-Management) | Interactive employee list with details viewer, dynamic modal form creation, and deletion. | DOM Manipulation, Event Delegation, Data Filtering, Form Handling. |
| [**Progress Bar**](./JavaScript/Progress-Bar) | Customizable progress bar with smooth transitions and percentage indicators. | CSS Animations/Transitions, DOM property updates, State boundaries. |

### ⚛️ React Projects

| Project | Description | Core Interview Concepts Covered |
| :--- | :--- | :--- |
| [**Context API**](./React/Context-API) | Prop-drilling demonstration solved using React Context API. | `createContext`, `useContext`, Provider pattern, State hoisting. |
| [**Context API 2**](./React/Context-API-2) | User authentication & profile state management using Context API. | `createContext`, `useContext`, Provider pattern, conditional rendering, form state management. |
| [**Dark / Light Mode**](./React/DarkMode-LightMode) | Theme toggler for multi-component layout using Context API. | Context API, dynamic CSS variables, theme switching logic. |
| [**Pagination**](./React/Pagination) | Paginated data display fetching live API data with navigation controls. | `useEffect`, API data fetching, dynamic array slicing, state pagination logic. |
| [**Temperature Converter**](./React/Temperature-Convertor) | Syncs inputs bidirectionally between Celsius and Fahrenheit. | Controlled components, lifted state, mathematical conversion sync. |
| [**Tic-Tac-Toe**](./React/tic-tac-toe) | Two-player interactive grid game with winner detection and game reset. | State immutability, 2D grid logic, win combinations algorithm. |
| [**useMemo & useRef**](./React/useMemo-And-useRef-Hook) | Performance profiling example showing expensive calculation memoization and ref usage. | `useMemo` for expensive computations, `useRef` for DOM targeting & mutable refs without re-rendering. |

---

## 🛠️ Getting Started & How to Run

### Running Vanilla JavaScript Projects
For Vanilla JS projects located in `./JavaScript/<project-name>`:
1. Navigate into the desired project folder:
   ```bash
   cd JavaScript/Countdown-Timer
   ```
2. Open `index.html` directly in your browser, or use VS Code **Live Server**.

### Running React (Vite) Projects
For React projects located in `./React/<project-name>`:
1. Navigate into the desired React project folder:
   ```bash
   cd React/Pagination
   ```
2. Install project dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open the displayed local URL (typically `http://localhost:5173`) in your browser.

---

## 💡 How Each Project is Structured

Each topic folder includes:
- **Source Code**: Fully functional, modular code implementation.
- **Dedicated README**: Detailed explanation of technical questions asked by interviewers, step-by-step logic break-down, and theoretical Q&As.

---

## 🎯 Purpose & Learning Goals

- ⚡ **Machine Coding Practice**: Build UI components from scratch in under 30-45 minutes.
- 🧠 **Concept Mastery**: Deepen understanding of core concepts (DOM, Hooks, State Management, Event Loop).
- 📝 **Revision Ready**: Quick refactoring guide and Q&A reference before interviews.