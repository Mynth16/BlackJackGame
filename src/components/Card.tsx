import { type Card } from "../utils/deckUtils";

type CardProps = Card & { hidden?: boolean };

export default function Card({ value, hidden }: CardProps) {
  return (
    <div className="w-12 h-16 border rounded bg-black flex items-center justify-center shadow text-lg font-bold">
      {hidden ? "🂠" : value}
    </div>
  );
}
