import { useGameStore } from "../store/useGameStore";

export default function BankrollDisplay() {
  const { bankroll, currentBet } = useGameStore();

  return (
    <div className="flex gap-8 text-lg font-semibold">
      <p>💰 Bankroll: ${bankroll}</p>
      <p>🎲 Current Bet: ${currentBet}</p>
    </div>
  );
}
