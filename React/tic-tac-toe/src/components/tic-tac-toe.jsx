import useTicTacToe from "../hooks/useTicTacToe";

function TicTacToe() {
  const { board, getStatusMessage, handleClick, handleReset } = useTicTacToe();

  return (
    <div className="game">
      <div className="status">
        <span>{getStatusMessage()}</span>
        <button className="resetbtn" onClick={handleReset}>
          Reset
        </button>
      </div>

      <div className="board">
        {board.map((cell, index) => (
          <button
            className={`cell ${cell ? cell.toLowerCase() : ""}`}
            key={index}
            onClick={() => handleClick(index)}
            disabled={cell !== null}
          >
            {cell}
          </button>
        ))}
      </div>
    </div>
  );
}

export default TicTacToe;
