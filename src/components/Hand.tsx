import Card from "./Card";
import { type Card as CardType } from "../utils/deckUtils";

type HandProps = {
  title: string;
  cards: CardType[];
  hideDealerCard?: boolean;
};

export default function Hand({ title, cards, hideDealerCard }: HandProps) {
  return (
    <div className="flex flex-col items-center">
      <h2 className="font-semibold mb-2">{title}</h2>
      <div className="flex gap-2">
        {cards.map((card, i) => {
          const shouldHide = hideDealerCard && i === 0;
          return <Card key={i} value={card.value} hidden={shouldHide} />;
        })}
      </div>
    </div>
  );
}
