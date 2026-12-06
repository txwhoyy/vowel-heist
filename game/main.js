// main.js — boots Vowel Heist and serves the deterministic screenshot states
// the maker uses (?shot=howto | round | end). No network, no storage, no sound.

import { createGame } from './game.js';
import { skeletonOf } from './words.js';

const game = createGame();
const params = new URLSearchParams(location.search);
const shot = params.get('shot');

// Deterministic states for screenshots: the same render every time.
if (shot === 'round') {
  // Mid-round: COMPUTER, O and U bought and placed, one wrong E already paid for.
  game.startGame();
  const st = game.state;
  st.word = 'COMPUTER';
  st.clue = 'It runs this game — and every program you love';
  st.skeleton = skeletonOf(st.word);
  st.placed = new Array(st.word.length).fill(null);
  st.placed[1] = 'O';
  st.placed[6] = 'U';
  st.coins = 84;
  st.spent = 16;
  st.mistakes = 1;
  st.streak = 2;
  st.score = 47;
  st.selected = 2;
  st.round = 6;
  st.roundSeconds = 23;
  st.roundStart = Date.now() - 23000; // keep the HUD timer showing 0:23
  document.getElementById('clue').textContent = `“${st.clue}”`;
  document.getElementById('feedback').textContent = '✗ E does not belong there — 2 coins lost!';
  document.getElementById('feedback').className = 'feedback bad';
  game.render();
} else if (shot === 'end') {
  // Finished game: 8 of 10 words cracked, full score breakdown on screen.
  game.startGame();
  const st = game.state;
  st.solvedWords = ['GAME', 'HEIST', 'VAULT', 'ROBBER', 'ESCAPE', 'CAPTAIN', 'MYSTERY', 'MIDNIGHT'];
  st.givenUp = ['PASSWORD', 'DISGUISE'];
  st.coins = 63;
  st.score = 212;
  st.bestStreak = 4;
  st.streak = 4;
  st.round = 10;
  game.endGame();
} else {
  // Default: the how-to-play screen (also ?shot=howto).
  game.show('howto');
}
