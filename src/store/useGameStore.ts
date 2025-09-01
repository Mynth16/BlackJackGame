import { create } from 'zustand';
import { generateDeck, drawCard } from '../utils/deckUtils';
import { getHandValue, isBlackjack, isBust, compareHands } from '../utils/handEvaluator';
import { type Card } from '../utils/deckUtils';

type GameStatus = 'betting' | 'playing' | 'dealerTurn' | 'ended';

interface GameState {
  deck: Card[];
  playerHand: Card[];
  dealerHand: Card[];
  bankroll: number;
  currentBet: number;
  gameStatus: GameStatus;
  message: string;

  initDeck: () => void;
  placeBet: (amount: number) => void;
  dealInitialCards: () => void;
  hit: () => void;
  stand: () => void;
  double: () => void;
  dealerPlay: () => void;
  determineResult: () => void;
  resetRound: () => void;
  resetGame: () => void;
}

export const useGameStore = create<GameState>((set, get) => ({
  deck: [],
  playerHand: [],
  dealerHand: [],
  bankroll: 500,
  currentBet: 0,
  gameStatus: 'betting',
  message: '',

  // Initialize a new shuffled deck
  initDeck: () => set({ deck: generateDeck() }),

  // Place bet and start the round
  placeBet: (amount) => {
    const { bankroll } = get();
    if (amount <= 0 || amount > bankroll) return;

    set({
      currentBet: amount,
      bankroll: bankroll - amount,
      gameStatus: 'playing',
      message: ''
    });

    get().dealInitialCards();
  },

  // Deal 2 cards each
  dealInitialCards: () => {
    let { deck } = get();
    const playerHand: Card[] = [];
    const dealerHand: Card[] = [];

    for (let i = 0; i < 2; i++) {
      let card;
      [card, deck] = drawCard(deck);
      playerHand.push(card);

      [card, deck] = drawCard(deck);
      dealerHand.push(card);
    }

    set({ playerHand, dealerHand, deck });

    // Check immediate blackjack
    if (isBlackjack(playerHand)) {
      setTimeout(() => get().determineResult(), 300);
    }
  },

  // Player draws a card
  hit: () => {
    const { deck, playerHand } = get();
    const [card, newDeck] = drawCard(deck);
    const newHand = [...playerHand, card];
    set({ playerHand: newHand, deck: newDeck });

    if (getHandValue(newHand) > 21) {
      setTimeout(() => get().determineResult(), 300);
    }
  },

  // Player stands, dealer plays
  stand: () => {
    set({ gameStatus: 'dealerTurn' });
    setTimeout(() => get().dealerPlay(), 500);
  },

  // Double down: double bet, draw 1 card, then stand
  double: () => {
    const { bankroll, currentBet, playerHand, deck } = get();
    if (bankroll < currentBet) return;

    const [card, newDeck] = drawCard(deck);
    const newHand = [...playerHand, card];

    set({
      bankroll: bankroll - currentBet,
      currentBet: currentBet * 2,
      playerHand: newHand,
      deck: newDeck
    });

    setTimeout(() => {
      if (getHandValue(newHand) > 21) get().determineResult();
      else get().stand();
    }, 300);
  },

  // Dealer auto-plays until 17+
  dealerPlay: () => {
    // eslint-disable-next-line prefer-const
    let { deck, dealerHand } = get();
    const newDealerHand = [...dealerHand];

    while (getHandValue(newDealerHand) < 17) {
      const [card, updatedDeck] = drawCard(deck);
      newDealerHand.push(card);
      deck = updatedDeck;
    }

    // Update dealerHand first, keep gameStatus as dealerTurn
    set({ dealerHand: newDealerHand, deck, gameStatus: 'dealerTurn' });

    // Small delay so UI can render dealer cards before showing result
    setTimeout(() => get().determineResult(), 500);
  },

  // Determine result and payout
  determineResult: () => {
    const { playerHand, dealerHand, currentBet, bankroll } = get();
    let message = '';
    let payout = 0;

    if (isBust(playerHand)) message = 'You busted. Dealer wins.';
    else if (isBlackjack(playerHand) && playerHand.length === 2) {
      if (isBlackjack(dealerHand)) {
        message = 'Both have Blackjack. Push.';
        payout = currentBet;
      } else {
        message = 'Blackjack! You win 1.5x.';
        payout = currentBet * 2.5;
      }
    } else if (isBust(dealerHand)) {
      message = 'Dealer busted. You win!';
      payout = currentBet * 2;
    } else {
      const result = compareHands(playerHand, dealerHand);
      if (result === 'player') {
        message = 'You win!';
        payout = currentBet * 2;
      } else if (result === 'dealer') message = 'Dealer wins.';
      else {
        message = 'Push.';
        payout = currentBet;
      }
    }

    set({
      bankroll: bankroll + payout,
      message,
      gameStatus: 'ended' // keep ended until player clicks Next Round
    });
  },

  // Reset for next round (keep bankroll)
  resetRound: () => {
    set({
      playerHand: [],
      dealerHand: [],
      currentBet: 0,
      gameStatus: 'betting',
      message: ''
    });
    get().initDeck();
  },

  // Reset full game
  resetGame: () => {
    set({
      playerHand: [],
      dealerHand: [],
      currentBet: 0,
      bankroll: 500,
      gameStatus: 'betting',
      message: ''
    });
    get().initDeck();
  }
}));
