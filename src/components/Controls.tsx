import { useGameStore } from "../store/useGameStore";

export default function Controls() {
  const { hit, stand, double, gameStatus } = useGameStore();

  if (gameStatus !== "playing") return null;

  return (
    <div className="flex gap-3">
      <button
        onClick={hit}
        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded text-white font-semibold"
      >
        Hit
      </button>

      <button
        onClick={stand}
        className="px-4 py-2 bg-yellow-600 hover:bg-yellow-700 rounded text-white font-semibold"
      >
        Stand
      </button>

      <button
        onClick={double}
        className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded text-white font-semibold"
      >
        Double
      </button>
    </div>
  );
}
