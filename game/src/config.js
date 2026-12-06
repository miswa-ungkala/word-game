// RANTAI KATA — Chain Word Rush: every tuning number and colour in one place.
// One round is a race against the clock: chain words together, each new word
// starting with the last letter of the word before it.

/** Seconds on the clock when a game starts. */
export const START_SECONDS = 75;
/** Hard cap: bonus time never pushes the clock past this. */
export const MAX_SECONDS = 90;
/** Seconds added for a correct word. */
export const BONUS_SECONDS = 4;
/** Seconds lost for a wrong word. */
export const WRONG_PENALTY_SECONDS = 3;
/** Seconds lost for skipping a letter. */
export const SKIP_PENALTY_SECONDS = 5;
/** Seconds a hint costs. */
export const HINT_COST_SECONDS = 2;
/** Shortest word the game accepts. */
export const MIN_WORD_LENGTH = 3;
/** How many letter tiles sit in the rack. */
export const RACK_SIZE = 9;
/** Words chained before the level (and the target length) goes up. */
export const WORDS_PER_LEVEL = 5;

/** Points: 10 per letter, plus 5 per combo step. */
export function scoreForWord(length, combo) {
  return length * 10 + combo * 5;
}

export const PALETTE = {
  bg: '#14101f',
  panel: '#221b36',
  panel2: '#2c2347',
  tile: '#ffd166',
  tileText: '#231a05',
  tileUsed: '#3a2f5c',
  accent: '#7ef0c1',
  accent2: '#ff8fa3',
  gold: '#ffd166',
  text: '#f4f1ff',
  muted: '#b3a9d6',
  good: '#7ef0c1',
  bad: '#ff8fa3',
};

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'rantai-kata.best';
