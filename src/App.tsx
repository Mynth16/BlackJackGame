// src/App.tsx
import GameBoard from "./components/GameBoard";

export default function App() {
  return (
    <div className="min-h-screen bg-green-800 flex items-center justify-center p-6">
      <div className="bg-green-900 rounded-2xl shadow-2xl p-8 w-full max-w-4xl">
        <h1 className="text-4xl font-extrabold text-center text-yellow-300 mb-6 drop-shadow">
          ♠️ Blackjack ♦️
        </h1>
        <GameBoard />
      </div>
    </div>
  );
}
