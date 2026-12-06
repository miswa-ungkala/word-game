// The chain rules, kept free of the DOM so they can be tested in Node:
// a word is valid when it is in the dictionary, starts with the required
// letter, is long enough, and has not been used already in this game.

import { MIN_WORD_LENGTH, WORDS_PER_LEVEL } from './config.js';
import { WORD_BY_TEXT, wordsStartingWith } from './words.js';
import { pick } from './random.js';

/** Level from how many words are chained already: 1, then up every 5. */
export function levelFor(chainCount) {
  return Math.floor(chainCount / WORDS_PER_LEVEL) + 1;
}

/** Target-word length window for a level: longer words as the chain grows. */
export function lengthWindow(level) {
  if (level <= 1) return [3, 5];
  if (level === 2) return [4, 6];
  return [5, 7];
}

/**
 * Pick the word the hint will describe: a word starting with `letter`,
 * in the level's length window (widened when nothing fits), never a word
 * already used. Returns null only when the letter has no word at all.
 */
export function pickTargetWord(rand, letter, level, used) {
  const [lo, hi] = lengthWindow(level);
  let pool = wordsStartingWith(letter).filter(
    (e) => e.w.length >= lo && e.w.length <= hi && !used.has(e.w),
  );
  if (pool.length === 0) {
    pool = wordsStartingWith(letter).filter((e) => !used.has(e.w));
  }
  if (pool.length === 0) return null;
  return pick(rand, pool);
}

/** The next required letter: the last letter of `word`. */
export function nextLetter(word) {
  return word[word.length - 1];
}

/**
 * Check a built word. Returns { ok: true, entry } or { ok: false, reason }
 * where reason is one of: too-short | wrong-letter | not-a-word | used |
 * not-from-rack (the rack check itself lives in rack.js; this checks the rest).
 */
export function checkWord(word, requiredLetter, used) {
  if (word.length < MIN_WORD_LENGTH) return { ok: false, reason: 'too-short' };
  if (word[0] !== requiredLetter) return { ok: false, reason: 'wrong-letter' };
  if (used.has(word)) return { ok: false, reason: 'used' };
  const entry = WORD_BY_TEXT.get(word);
  if (!entry) return { ok: false, reason: 'not-a-word' };
  return { ok: true, entry };
}

/** Indonesian feedback lines for each rejection reason. */
export const REJECT_TEXT = {
  'too-short': 'Terlalu pendek — minimal 3 huruf.',
  'wrong-letter': 'Harus diawali huruf rantai berikutnya.',
  'not-a-word': 'Bukan kata dalam kamus. Coba kata lain!',
  used: 'Kata itu sudah dipakai di rantai ini.',
  'not-from-rack': 'Huruf itu tidak ada di ubin.',
};

/**
 * A letter with no dictionary word at all: warp to a fresh letter that has
 * one (the game shows this as "Huruf melompat"). With the shipped word list
 * this never fires — it is a safety net, not a normal path.
 */
export function warpLetter(rand, used) {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const usable = letters.filter((l) =>
    wordsStartingWith(l).some((e) => !used.has(e.w)),
  );
  return usable.length > 0 ? pick(rand, usable) : 'A';
}
