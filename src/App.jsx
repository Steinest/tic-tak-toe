import { useState } from "react";

function Square({ value, onSquareClick, isWinning }) {
  const colorClass =
    value === "X"
      ? "text-red-500"
      : value === "O"
      ? "text-green-500"
      : "text-gray-300";

  return (
    <button
      onClick={onSquareClick}
      className={`
        w-24 h-24
        border-2 border-gray-500
        text-5xl font-bold
        transition-all duration-200
        ${colorClass}
        ${isWinning ? "bg-yellow-300 scale-105" : "bg-white"}
        hover:bg-gray-100
      `}
    >
      {value}
    </button>
  );
}

function Board({ xIsNext, squares, onPlay }) {
  const winnerInfo = calculateWinner(squares);
  const winner = winnerInfo?.winner;
  const winningLine = winnerInfo?.line || [];

  function handleClick(i) {
    if (winner || squares[i]) return;

    const nextSquares = squares.slice();

    if (xIsNext) {
      nextSquares[i] = "X";
    } else {
      nextSquares[i] = "O";
    }

    onPlay(nextSquares);
  }

  let status;

  if (winner) {
    status = `Победитель: ${winner}`;
  } else {
    status = `Следующий ход: ${xIsNext ? "X" : "O"}`;
  }

  return (
    <div>
      <div className="mb-6 text-2xl font-semibold text-center text-white">
        {status}
      </div>

      <div className="grid grid-cols-3 gap-2">
        {squares.map((square, i) => (
          <Square
            key={i}
            value={square}
            onSquareClick={() => handleClick(i)}
            isWinning={winningLine.includes(i)}
          />
        ))}
      </div>
    </div>
  );
}

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);

  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];

    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  const moves = history.map((squares, move) => {
    let description;

    if (move > 0) {
      description = `Перейти к ходу #${move}`;
    } else {
      description = "К началу игры";
    }

    return (
      <li key={move}>
        <button
          onClick={() => jumpTo(move)}
          className="
            w-full
            rounded-lg
            bg-gray-700
            px-4
            py-2
            text-left
            text-white
            hover:bg-gray-600
            transition
          "
        >
          {description}
        </button>
      </li>
    );
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-700 p-10">
      <h1 className="mb-12 text-center text-6xl font-extrabold text-white drop-shadow-lg">
        Крестики-Нолики
      </h1>

      <div className="mx-auto flex max-w-6xl gap-12 items-start">
        <div className="rounded-2xl bg-slate-800 p-8 shadow-2xl">
          <Board
            xIsNext={xIsNext}
            squares={currentSquares}
            onPlay={handlePlay}
          />
        </div>

        <div className="min-w-[280px] rounded-2xl bg-slate-800 p-6 shadow-2xl">
          <h2 className="mb-4 text-2xl font-bold text-white">
            История ходов
          </h2>

          <ol className="space-y-3">{moves}</ol>
        </div>
      </div>
    </div>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];

    if (
      squares[a] &&
      squares[a] === squares[b] &&
      squares[a] === squares[c]
    ) {
      return {
        winner: squares[a],
        line: [a, b, c],
      };
    }
  }

  return null;
}