import { type Card, calculateHandValue } from './deckUtils';

export function getHandValue(hand: Card[]): number {
    return calculateHandValue(hand);
}

export function isBlackjack(hand: Card[]): boolean {
    return hand.length === 2 && calculateHandValue(hand) === 21;
}

export function isBust(hand: Card[]): boolean {
    return getHandValue(hand) > 21;
}

export function compareHands(playerHand: Card[], dealerHand: Card[]): 'player' | 'dealer' | 'push' {
    const playerValue = getHandValue(playerHand);
    const dealerValue = getHandValue(dealerHand);

    if (playerValue > 21) return 'dealer';
    if (dealerValue > 21) return 'player';

    if (playerValue > dealerValue) return 'player';
    if (dealerValue > playerValue) return 'dealer';

    return 'push';
}