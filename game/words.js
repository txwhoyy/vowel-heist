// words.js — the word list for Vowel Heist. Every word is a common English word
// with at least two vowels, grouped by length so rounds get longer as the heist
// goes on. Clues are short riddles, never the word itself.

export const VOWELS = ['A', 'E', 'I', 'O', 'U'];

/** Vowel prices in the vault: common vowels are cheap, rare ones cost more. */
export const VOWEL_COST = { A: 2, E: 2, I: 3, O: 3, U: 4 };

export const HINT_COST = 8;

/** Round plan: 10 rounds, word length climbs from 4 to 8 letters. */
export const ROUND_LENGTHS = [4, 4, 5, 5, 6, 6, 7, 7, 8, 8];

const WORDS = [
  // 4 letters
  { word: 'GAME', clue: 'You are playing one right now' },
  { word: 'BANK', clue: 'Where the vault keeps its coins' },
  { word: 'GOLD', clue: 'Shiny, heavy, and worth stealing' },
  { word: 'MASK', clue: 'What every good thief wears' },
  { word: 'MOON', clue: 'Thieves prefer to work under it' },
  { word: 'KEYS', clue: 'They jingle in the guard’s pocket' },
  { word: 'SAFE', clue: 'Crack it open to find the loot' },
  { word: 'CODE', clue: 'Four digits that open the vault door' },
  // 5 letters
  { word: 'HEIST', clue: 'A big, planned robbery — like this game' },
  { word: 'VAULT', clue: 'A locked room full of treasure' },
  { word: 'THIEF', clue: 'Steals quietly and runs quickly' },
  { word: 'PRIZE', clue: 'What the winner takes home' },
  { word: 'GUARD', clue: 'Walks the halls with a flashlight' },
  { word: 'SNEAK', clue: 'Move so quietly nobody hears you' },
  { word: 'JEWEL', clue: 'Sparkles in the crown and in the safe' },
  { word: 'ALARM', clue: 'It screams when you trip the laser' },
  // 6 letters
  { word: 'ROBBER', clue: 'Takes what is not theirs, politely or not' },
  { word: 'ESCAPE', clue: 'Run for the getaway car!' },
  { word: 'SECRET', clue: 'Something you must never tell the guards' },
  { word: 'CLEVER', clue: 'A thief who plans three moves ahead' },
  { word: 'SILENT', clue: 'The only sound a good heist makes' },
  { word: 'LETTER', clue: 'It carries words — and sometimes a ransom note' },
  { word: 'PUZZLE', clue: 'A game of wits, like this one' },
  { word: 'BRIDGE', clue: 'Cross it fast before the alarm sounds' },
  // 7 letters
  { word: 'CAPTAIN', clue: 'Leads the crew on every big job' },
  { word: 'MYSTERY', clue: 'Nobody knows who stole the vowels' },
  { word: 'JOURNEY', clue: 'A long trip with danger at every stop' },
  { word: 'TREASURE', clue: 'Buried, guarded, and worth every coin' },
  { word: 'WHISPER', clue: 'Talk like this when guards are near' },
  { word: 'LANTERN', clue: 'A thief’s light in a dark museum' },
  { word: 'BALANCE', clue: 'What a tightrope thief never loses' },
  { word: 'HARBOUR', clue: 'Where the getaway boat waits at midnight' },
  // 8 letters
  { word: 'MIDNIGHT', clue: 'The hour when every good heist begins' },
  { word: 'CRIMINAL', clue: 'Wanted by the law in twelve towns' },
  { word: 'DISGUISE', clue: 'A fake moustache and a borrowed uniform' },
  { word: 'PASSWORD', clue: 'The secret word that opens the door' },
  { word: 'SKELETON', clue: 'The bones of a word — consonants with the vowels stolen' },
  { word: 'KEYBOARD', clue: 'You are typing on one right now' },
];

/**
 * Pick a word of the given length that has not been used yet this game.
 * Falls back to any word of that length when the pool runs dry.
 */
export function pickWord(length, used) {
  const pool = WORDS.filter((w) => w.word.length === length && !used.has(w.word));
  const any = pool.length > 0 ? pool : WORDS.filter((w) => w.word.length === length);
  return any[Math.floor(Math.random() * any.length)];
}

/** The consonant skeleton: consonants shown, vowels hidden as blanks. */
export function skeletonOf(word) {
  return [...word].map((ch) => (VOWELS.includes(ch) ? null : ch));
}
