export type CardValue = string;
export type Card = {
    value: CardValue;
}

const CARD_VALUES: CardValue[] = [
    '2', '3', '4', '5', '6', '7', '8', '9', '10',
    'J', 'Q', 'K', 'A'
];

export function generateDeck(): Card[] {
    const deck: Card[] = [];

    for (let i = 0; i < 4; i++) {
        for (const value of CARD_VALUES) {
            deck.push({ value });
        }
    }
    return shuffle(deck);    
}

export function shuffle<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function calculateHandValue(hand: Card[]): number {
    let total = 0;
    let aces = 0;

    for (const card of hand) {
        if (card.value === 'A') {
            aces += 1;
            total += 11;
        } else if (['K', 'Q', 'J'].includes(card.value)) {
            total += 10;
        } else {
            total += parseInt(card.value);
        }
    }    

    while (total > 21 && aces > 0) {
        total -= 10;
        aces -= 1;
    }

    return total;   
}

export function drawCard(deck: Card[]): [Card, Card[]] {
    const [card, ...rest] = deck;
    return [card, rest];
}
