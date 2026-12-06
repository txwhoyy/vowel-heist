// vault.js — the vowel economy. Vowels are spendable currency, not free guesses:
// buying a vowel costs coins, and a wrong placement loses those coins for good.

import { VOWEL_COST, HINT_COST } from './words.js';

/** Coins the player starts each game with. */
export const START_COINS = 100;

/** Coins added to the purse after each completed round. */
export const ROUND_PAYDAY = 25;

/**
 * Buy a vowel and try to place it in a blank slot.
 * Returns { ok, message, spent } — a wrong vowel spends the coins anyway.
 */
export function buyAndPlace(state, slotIndex, vowel) {
  const cost = VOWEL_COST[vowel];
  if (state.coins < cost) {
    return { ok: false, spent: 0, message: `Not enough coins — ${vowel} costs ${cost}.` };
  }
  state.coins -= cost;
  const correct = state.word[slotIndex] === vowel;
  if (correct) {
    state.placed[slotIndex] = vowel;
    state.spent += cost;
    return { ok: true, spent: cost, message: `✓ ${vowel} fits! (−${cost} coins)` };
  }
  state.spent += cost;
  state.mistakes += 1;
  return { ok: false, spent: cost, message: `✗ ${vowel} does not belong there — ${cost} coins lost!` };
}

/**
 * Hint: reveal one correct vowel in a random empty blank, for a flat fee.
 * Returns the revealed slot index, or -1 when nothing could be revealed.
 */
export function buyHint(state) {
  if (state.coins < HINT_COST) return -1;
  const open = state.skeleton
    .map((ch, i) => (ch === null && !state.placed[i] ? i : -1))
    .filter((i) => i >= 0);
  if (open.length === 0) return -1;
  state.coins -= HINT_COST;
  state.spent += HINT_COST;
  const slot = open[Math.floor(Math.random() * open.length)];
  state.placed[slot] = state.word[slot];
  return slot;
}

/** Is every blank filled, i.e. is the word complete? */
export function isWordComplete(state) {
  return state.skeleton.every((ch, i) => ch !== null || state.placed[i]);
}

/** Speed bonus for a round: up to 30, shrinking as seconds pass. */
export function speedBonus(seconds) {
  return Math.max(0, 30 - Math.floor(seconds / 2));
}

/** Streak bonus: 5 coins per round in the current no-mistake streak. */
export function streakBonus(streak) {
  return streak * 5;
}
