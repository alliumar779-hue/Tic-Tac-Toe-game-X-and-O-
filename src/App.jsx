import { useState } from "react";

function App() {
    const [board, setBoard] = useState(Array(9).fill(null));
    const [isXTurn, setIsXTurn] = useState(true);

    const winningCombinations = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],

        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],

        [0, 4, 8],
        [2, 4, 6]
    ];

    function getWinner(squares) {
        for (let combination of winningCombinations) {
            const [a, b, c] = combination;

            if (
                squares[a] &&
                squares[a] === squares[b] &&
                squares[a] === squares[c]
            ) {
                return squares[a];
            }
        }
        return null;
    }

    function handleSquareClick(index) {
        if (board[index] || getWinner(board)) return;

        const updatedBoard = [...board];
        updatedBoard[index] = isXTurn ? 'X' : 'O';

        setBoard(updatedBoard);
        setIsXTurn(!isXTurn);
    }

    function getGameStatus() {
        const winner = getWinner(board);

        if (winner) return `Winner: ${winner}`;

        if (board.every((square) => square !== null)) {
            return "None of you won";
        }

        return `Next Player: ${isXTurn ? 'X' : 'O'}`;
    }

    function resetGame() {
        setBoard(Array(9).fill(null));
        setIsXTurn(true);
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center">
            <div className="w-full max-w-[400px] mx-5"> 

                <h1 className="text-5xl font-semibold text-white mb-8 text-center drop-shadow-md">
                    X and O 😂
                </h1>

                <div className={`text-center mb-6 ${getWinner(board) ? "text-2xl font-bold text-cyan-400 animate-bounce" : "text-xl text-slate-200"}`}>
                    {getGameStatus()}
                </div>

                <div className="grid grid-cols-3 gap-2 bg-blue-900/20 p-2 rounded-2xl border border-blue-500/10 mb-6">
                    {board.map((square, index) => (
                        <button 
                            key={index} 
                            onClick={() => handleSquareClick(index)}
                            className={`h-28 w-full bg-slate-800/50 backdrop-blur-sm rounded-xl text-5xl font-light
                            transition-all duration-200 hover:bg-slate-700/60 hover:scale-[1.02] active:scale-[0.98] 
                            ${square === 'X' ? "text-cyan-400 font-normal" : "text-blue-400 font-normal"}`}
                        >
                            {square}
                        </button>
                    ))}
                </div>

                <button 
                    className="w-full py-3.5 text-lg font-medium text-white bg-blue-600/20 border border-blue-500/40 rounded-xl
                    hover:bg-blue-600/40 hover:border-blue-400 transition-all duration-200 shadow-lg active:scale-[0.99]"
                    onClick={resetGame}
                >
                    Let's try again jor
                </button>
            </div>
        </div>
    );
}

export default App;