// game.js — the Vowel Heist state machine: how-to screen, rounds, end screen.
// One job: own the game state, render it, and answer clicks and keys.

import { VOWELS, VOWEL_COST, HINT_COST, ROUND_LENGTHS, pickWord, skeletonOf } from './words.js';
import { START_COINS, ROUND_PAYDAY, buyAndPlace, buyHint, isWordComplete, speedBonus, streakBonus } from './vault.js';

export const TOTAL_ROUNDS = 10;

const $ = (id) => document.getElementById(id);

export function createGame() {
  const state = {
    screen: 'howto', // howto | round | end
    round: 0,
    word: '',
    clue: '',
    skeleton: [],
    placed: [],
    selected: -1,
    coins: START_COINS,
    spent: 0,
    mistakes: 0,
    streak: 0,
    bestStreak: 0,
    score: 0,
    roundStart: 0,
    roundSeconds: 0,
    timer: null,
    solvedWords: [],
    givenUp: [],
  };

  // ---------- screens ----------
  function show(name) {
    state.screen = name;
    $('screen-howto').hidden = name !== 'howto';
    $('screen-round').hidden = name !== 'round';
    $('screen-end').hidden = name !== 'end';
  }

  // ---------- round setup ----------
  function startRound() {
    const used = new Set([...state.solvedWords, ...state.givenUp]);
    const length = ROUND_LENGTHS[state.round - 1];
    const pick = pickWord(length, used);
    state.word = pick.word;
    state.clue = pick.clue;
    state.skeleton = skeletonOf(state.word);
    state.placed = new Array(state.word.length).fill(null);
    state.selected = state.skeleton.findIndex((ch) => ch === null);
    state.roundStart = Date.now();
    state.roundSeconds = 0;
    $('round-result').hidden = true;
    $('feedback').textContent = '';
    $('feedback').className = 'feedback';
    $('clue').textContent = `“${state.clue}”`;
    clearInterval(state.timer);
    state.timer = setInterval(() => {
      state.roundSeconds = Math.floor((Date.now() - state.roundStart) / 1000);
      $('hud-time').textContent = formatTime(state.roundSeconds);
    }, 250);
    render();
  }

  function startGame() {
    state.round = 1;
    state.coins = START_COINS;
    state.spent = 0;
    state.mistakes = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.score = 0;
    state.solvedWords = [];
    state.givenUp = [];
    show('round');
    startRound();
  }

  // ---------- rendering ----------
  function render() {
    $('hud-round').textContent = `${state.round} / ${TOTAL_ROUNDS}`;
    $('hud-coins').textContent = `🪙 ${state.coins}`;
    $('hud-streak').textContent = `🔥 ${state.streak}`;
    $('hud-score').textContent = state.score;
    $('hud-time').textContent = formatTime(state.roundSeconds);

    const skel = $('skeleton');
    skel.innerHTML = '';
    state.skeleton.forEach((ch, i) => {
      const tile = document.createElement('div');
      if (ch !== null) {
        tile.className = 'tile';
        tile.textContent = ch;
      } else if (state.placed[i]) {
        tile.className = 'tile filled';
        tile.textContent = state.placed[i];
      } else {
        tile.className = 'tile blank' + (i === state.selected ? ' selected' : '');
        tile.textContent = '·';
        tile.addEventListener('click', () => {
          state.selected = i;
          render();
        });
      }
      skel.appendChild(tile);
    });

    const vault = $('vault');
    vault.innerHTML = '';
    for (const v of VOWELS) {
      const btn = document.createElement('button');
      btn.className = 'vowel-btn';
      btn.disabled = state.coins < VOWEL_COST[v];
      btn.innerHTML = `<span class="vowel-letter">${v}</span><span class="vowel-cost">🪙 ${VOWEL_COST[v]}</span>`;
      btn.addEventListener('click', () => placeVowel(v));
      vault.appendChild(btn);
    }
    $('btn-hint').disabled = state.coins < HINT_COST;
  }

  function say(message, kind) {
    const el = $('feedback');
    el.textContent = message;
    el.className = 'feedback ' + (kind || 'info');
  }

  // ---------- moves ----------
  function placeVowel(vowel) {
    if (state.screen !== 'round' || $('round-result').hidden === false) return;
    if (state.selected < 0 || state.skeleton[state.selected] !== null || state.placed[state.selected]) {
      say('Pick an empty blank first — click one of the dotted tiles.', 'info');
      return;
    }
    const result = buyAndPlace(state, state.selected, vowel);
    const tile = $('skeleton').children[state.selected];
    if (result.ok) {
      say(result.message, 'good');
      state.selected = state.skeleton.findIndex((ch, i) => ch === null && !state.placed[i]);
    } else {
      say(result.message, 'bad');
      if (tile) {
        tile.classList.add('wrong');
        setTimeout(() => tile.classList.remove('wrong'), 350);
      }
    }
    render();
    if (isWordComplete(state)) finishRound(true);
  }

  function useHint() {
    if (state.screen !== 'round' || !$('round-result').hidden) return;
    const slot = buyHint(state);
    if (slot < 0) {
      say('No hint available — not enough coins, or nothing left to reveal.', 'info');
      return;
    }
    say(`💡 Hint revealed ${state.word[slot]} (−${HINT_COST} coins).`, 'good');
    state.selected = state.skeleton.findIndex((ch, i) => ch === null && !state.placed[i]);
    render();
    if (isWordComplete(state)) finishRound(true);
  }

  function finishRound(solved) {
    clearInterval(state.timer);
    const seconds = Math.floor((Date.now() - state.roundStart) / 1000);
    const box = $('round-result');
    if (solved) {
      const speed = speedBonus(seconds);
      state.streak += 1;
      state.bestStreak = Math.max(state.bestStreak, state.streak);
      const bonus = speed + streakBonus(state.streak);
      state.score += bonus;
      state.solvedWords.push(state.word);
      box.innerHTML =
        `🎉 <b>${state.word}</b> — cracked in ${formatTime(seconds)}!<br>` +
        `Speed bonus <b>+${speed}</b> · Streak ×${state.streak} bonus <b>+${streakBonus(state.streak)}</b>` +
        `<br>Score <b>${state.score}</b> · Coins left <b>🪙 ${state.coins}</b>` +
        `<br><button class="big-btn" id="btn-next" style="margin-top:12px">NEXT WORD ▶</button>`;
    } else {
      state.streak = 0;
      state.givenUp.push(state.word);
      box.innerHTML =
        `The word was <b>${state.word}</b>. The vault keeps its vowels… this time.<br>` +
        `Score <b>${state.score}</b> · Coins left <b>🪙 ${state.coins}</b>` +
        `<br><button class="big-btn" id="btn-next" style="margin-top:12px">NEXT WORD ▶</button>`;
    }
    box.hidden = false;
    $('btn-next').addEventListener('click', nextRound);
    $('btn-next').focus();
  }

  function nextRound() {
    if (state.round >= TOTAL_ROUNDS) return endGame();
    state.round += 1;
    state.coins += ROUND_PAYDAY;
    say(`Payday! +${ROUND_PAYDAY} coins for the next job.`, 'info');
    startRound();
  }

  // ---------- end screen ----------
  function endGame() {
    clearInterval(state.timer);
    show('end');
    const solved = state.solvedWords.length;
    const coinScore = state.coins;
    const streakScore = state.bestStreak * 10;
    const total = state.score + coinScore + streakScore;
    $('end-title').textContent = solved >= 8 ? '🏆 MASTER THIEF!' : solved >= 5 ? 'HEIST COMPLETE!' : 'THE VAULT WINS… THIS TIME';
    $('end-subtitle').textContent =
      solved === TOTAL_ROUNDS
        ? 'Every word cracked. The vowels are yours again.'
        : `You cracked ${solved} of ${TOTAL_ROUNDS} words and kept ${state.coins} coins.`;
    $('breakdown').innerHTML =
      row('Words cracked', `${solved} / ${TOTAL_ROUNDS}`) +
      row('Round bonuses (speed + streak)', `+${state.score}`) +
      row('Coins left in the purse', `+${coinScore}`) +
      row(`Best streak bonus (×${state.bestStreak})`, `+${streakScore}`) +
      `<div class="row total"><span>FINAL SCORE</span><span>${total}</span></div>`;
    $('words-recap').innerHTML =
      'Your words: ' + state.solvedWords.map((w) => `<b>${w}</b>`).join(' · ') +
      (state.givenUp.length ? '<br>Escaped you: ' + state.givenUp.map((w) => `<b>${w}</b>`).join(' · ') : '');
  }

  function row(label, value) {
    return `<div class="row"><span>${label}</span><span>${value}</span></div>`;
  }

  function formatTime(seconds) {
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  }

  // ---------- input ----------
  $('btn-start').addEventListener('click', startGame);
  $('btn-again').addEventListener('click', startGame);
  $('btn-hint').addEventListener('click', useHint);
  $('btn-giveup').addEventListener('click', () => {
    if (state.screen === 'round' && $('round-result').hidden) finishRound(false);
  });

  document.addEventListener('keydown', (e) => {
    if (state.screen === 'howto' && e.key === 'Enter') return startGame();
    if (state.screen === 'end' && e.key === 'Enter') return startGame();
    if (state.screen !== 'round') return;
    if (!$('round-result').hidden) {
      if (e.key === 'Enter') nextRound();
      return;
    }
    const blanks = state.skeleton.map((ch, i) => (ch === null && !state.placed[i] ? i : -1)).filter((i) => i >= 0);
    if (blanks.length === 0) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      const at = blanks.indexOf(state.selected);
      const next = e.key === 'ArrowRight' ? (at + 1) % blanks.length : (at - 1 + blanks.length) % blanks.length;
      state.selected = blanks[next];
      render();
    } else if (e.key.toUpperCase() === 'H') {
      useHint();
    } else if (VOWELS.includes(e.key.toUpperCase())) {
      placeVowel(e.key.toUpperCase());
    }
  });

  return { state, startGame, show, startRound, placeVowel, useHint, finishRound, nextRound, endGame, render };
}
