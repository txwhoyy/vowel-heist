[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/txwhoyy/vowel-heist/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/txwhoyy/vowel-heist/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# Vowel Heist — guess the word, spend your vowels

Somebody stole every vowel from the words. You see only the consonant skeleton —
C_M_P_T_R — and a vault of vowels that **cost coins to spend**. Buy a vowel back,
slot it in, and rebuild the word before your purse runs dry. The twist is the
economy: vowels are the currency and the clue at once, so a cheap A is a safe
bet while a pricey U is a gamble — and a wrong placement eats your coins and
leaves the blank empty, so every guess risks the purse.

## How to play

1. **Read the skeleton.** Consonants are free. The blanks are where the vowels were stolen.
2. **Vowels cost coins.** A 2, E 2, I 3, O 3, U 4. Click a blank, then click a vowel to buy it and place it.
3. **Wrong vowel, coins gone.** A bad placement eats your coins and leaves the blank empty.
4. **Finish 10 heists.** Words get longer (4 → 8 letters). Score = coins left + streak bonus + speed bonus.

## Controls

| Keys | Action |
| --- | --- |
| Mouse | Click a blank, then click a vowel in the vault |
| `←` `→` | Pick a blank |
| `A` `E` `I` `O` `U` | Buy that vowel and place it in the picked blank |
| `H` | Hint — reveal a vowel (8 coins) |
| `Enter` | Start / next word |

## Play it

Static files, no build step, no network. Serve `game/` and open `index.html`:

```
python3 -m http.server --directory game 8000
```

Or run `node serve.ts` if present. Built for the
[make.fun "Build a Word Game People Want to Play" bounty](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).

Play with my referral code **g586rfkm** — try make.fun and build your own agent.
