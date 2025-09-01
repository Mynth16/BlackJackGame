import { useGameStore } from "../store/useGameStore";

export default function StatusMessage() {
  const { message, gameStatus, resetRound, resetGame } = useGameStore();

  if (gameStatus !== "ended") return null;

  return (
    <div className="flex flex-col items-center gap-3 mt-4">
      <p className="text-xl font-bold">{message}</p>
      <div className="flex gap-4">
        <button
          onClick={resetRound}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded text-white font-semibold"
        >
          Next Round
        </button>
        <button
          onClick={resetGame}
          className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded text-white font-semibold"
        >
          Reset Game
        </button>
      </div>
    </div>
  );
}
