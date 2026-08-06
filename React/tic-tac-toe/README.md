# Tic Tac Toe (React + Custom Hook)

A classic 3x3 Tic Tac Toe game built with **React**, **Vite**, and custom React hooks (`useTicTacToe`), designed as a frontend interview preparation project.

---

## 🚀 Features

- **Custom Hook Architecture**: Clean separation of concerns with `useTicTacToe` handling logic and `TicTacToe.jsx` managing UI layout.
- **Real-Time Winner & Draw Detection**: Instantly evaluates 8 winning patterns (rows, columns, diagonals) or draw state.
- **State Immutability**: Uses array spreading (`[...board]`) to update cell state predictably.
- **Modern Responsive UI**: Clean centered card layout with hover micro-animations and distinct player color schemes (`X` in blue, `O` in orange).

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

### 1. Custom Hooks & State Management

#### Q1: Why separate the game logic into a custom hook `useTicTacToe` instead of keeping it inside `TicTacToe.jsx`?
> **Answer:** 
> This follows the **Separation of Concerns (SoC)** principle. 
> - **Custom Hook (`useTicTacToe`)**: Encapsulates state (`board`, `isXTurn`), algorithms (`calculateWinner`), and business logic (`handleClick`, `handleReset`).
> - **UI Component (`TicTacToe.jsx`)**: Remains pure and declarative, solely responsible for rendering JSX elements based on hook values.
> - **Reusability & Testability**: The custom hook can be tested in isolation (e.g., via React Hooks Testing Library) or reused across different UI layouts (e.g., web, mobile, or CLI).

---

#### Q2: Why initialize state with `Array(9).fill(null)` instead of an empty array `[]` or object?
> **Answer:**
> - **Fixed Dimensions**: A $3 \times 3$ grid always has exactly 9 cells. Initializing with `Array(9).fill(null)` explicitly allocates all 9 positions (`indices 0 to 8`).
> - **Avoids Index Out-of-Bounds**: Every cell starts as `null`, allowing direct index lookups (`board[4]`) without `undefined` checks.
> - **Simple Draw Detection**: Check if the board is full using `!board.includes(null)`.

---

#### Q3: Why do we copy the board state using `[...board]` in `handleClick` before mutating?
> **Answer:**
> In React, **state must be treated as immutable**.
> Direct mutation (e.g., `board[index] = "X"`) changes the underlying array reference in place. Because the reference memory address remains identical, React's shallow comparison skips re-rendering the component.
> Creating a fresh shallow copy (`const newBoard = [...board]`) provides a new reference, triggering React to re-render the UI correctly.

---

#### Q4: Why is turn toggled using `setIsXTurn(!isXTurn)` instead of storing `"X"` or `"O"` directly in state?
> **Answer:**
> Storing a boolean `isXTurn` reduces state space to a single truth value:
> - `true` = Player X's turn
> - `false` = Player O's turn
> 
> The current player symbol can be derived on the fly: `isXTurn ? "X" : "O"`. This avoids storing redundant text state and simplifies state flipping with `!isXTurn`.

---

### 2. Game Logic & Edge Cases

#### Q5: How does the `calculateWinner` algorithm work, and why check `WINNING_PATTERNS`?
> **Answer:**
> A standard 3x3 board has 8 winning lines: 3 rows, 3 columns, and 2 diagonals.
> `calculateWinner` loops through each pattern tuple `[a, b, c]`:
> 1. Check if `currentBoard[a]` is non-null.
> 2. Verify `currentBoard[a] === currentBoard[b] && currentBoard[a] === currentBoard[c]`.
> 3. If all three match, return the winner (`"X"` or `"O"`). If loop completes with no match, return `null`.

---

#### Q6: Why check `if (winner || board[index]) return;` at the top of `handleClick`?
> **Answer:**
> This is a guard clause that prevents invalid moves:
> - **`winner` check**: Stops players from making further moves after a game has ended.
> - **`board[index]` check**: Prevents overwriting cells that have already been played.

---

#### Q7: How is a Draw condition distinguished from an active game?
> **Answer:**
> A Draw occurs when two conditions are met simultaneously:
> 1. `calculateWinner(board)` returns `null` (no player won).
> 2. `!board.includes(null)` returns `true` (all 9 slots are filled).

---

### 3. Architecture & Scalability

#### Q8: Why disable filled cell buttons with `disabled={cell !== null}` in JSX?
> **Answer:**
> Disabling filled buttons provides clear visual accessibility (a11y) and user feedback. It prevents hover state animations on occupied cells and stops unnecessary click handler invocations.

---

#### Q9: How would you scale `calculateWinner` if the grid expanded to $N \times N$ (e.g. 5x5 or 10x10)?
> **Answer:**
> For an $N \times N$ grid, hardcoding `WINNING_PATTERNS` becomes unscalable ($O(N^2)$ patterns).
> Instead of checking static pattern arrays:
> 1. Keep track of row counts, column counts, and diagonal counts dynamically for each player.
> 2. When a player moves at cell `(row, col)`, increment `playerRows[row]`, `playerCols[col]`, and diagonal counters.
> 3. If any count reaches $N$, declare that player the winner in $O(1)$ constant time per move.
