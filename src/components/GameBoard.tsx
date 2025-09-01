import { useEffect } from "react";
import { useGameStore } from "../store/useGameStore";
import Hand from "./Hand";
import Controls from "./Controls";
import BettingPanel from "./BettingPanel";
import StatusMessage from "./StatusMessage";
import BankrollDisplay from "./BankrollDisplay";

export default function GameBoard() {
  const { playerHand, dealerHand, gameStatus, initDeck } = useGameStore();

  useEffect(() => {
    initDeck();
  }, [initDeck]);

  return (
    <div className="p-6 flex flex-col items-center gap-6">
      <BankrollDisplay />

      {gameStatus === "betting" && <BettingPanel />}

      {gameStatus !== "betting" && (
        <div className="flex gap-12">
          <Hand
            title="Dealer"
            cards={dealerHand}
            hideDealerCard={
              gameStatus === "playing" || gameStatus === "dealerTurn"
            }
          />
          <Hand title="Player" cards={playerHand} />
        </div>
      )}

      {gameStatus === "playing" && <Controls />}

      <StatusMessage />
    </div>
  );
}
