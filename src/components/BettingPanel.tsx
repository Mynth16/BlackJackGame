import { useState } from "react";
import { useGameStore } from "../store/useGameStore";

export default function BettingPanel() {
  const { placeBet, dealInitialCards, bankroll } = useGameStore();
  const [amount, setAmount] = useState(50);

  const handleBet = () => {
    if (amount > 0 && amount <= bankroll) {
      placeBet(amount);
      dealInitialCards();
    }
  };

  return (
    <div className="flex gap-3 items-center">
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
        min={1}
        max={bankroll}
        className="border rounded px-2 py-1 text-white"
      />
      <button
        onClick={handleBet}
        className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded text-white font-semibold"
      >
        Place Bet
      </button>
    </div>
  );
}
