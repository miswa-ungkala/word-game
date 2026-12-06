// The letter rack: the tiles the player spells with. A rack always holds
// the letters of one real answer (the target word) plus decoys, shuffled,
// so every turn is solvable — the player may spell any valid word from it,
// not only the target.

import { RACK_SIZE } from './config.js';
import { shuffled } from './random.js';

/** Build a rack of RACK_SIZE tiles around `targetWord`. */
export function buildRack(rand, targetWord) {
  const letters = targetWord.split('');
  const decoys = 'AEIOUBCDFGHJKLMNPRST'.split('');
  while (letters.length < RACK_SIZE) {
    letters.push(decoys[Math.floor(rand() * decoys.length)]);
  }
  return shuffled(rand, letters).map((letter, i) => ({
    id: i,
    letter,
    used: false,
  }));
}

/**
 * Can `word` be spelled from the rack's unused tiles? Each tile is spent
 * once, so a doubled letter needs two tiles showing it.
 */
export function canSpell(word, rack) {
  const free = rack.filter((t) => !t.used).map((t) => t.letter);
  for (const ch of word) {
    const i = free.indexOf(ch);
    if (i === -1) return false;
    free.splice(i, 1);
  }
  return true;
}

/** The tile ids that spell `word`, in order, from the rack's unused tiles. */
export function tilesFor(word, rack) {
  const ids = [];
  const free = rack.filter((t) => !t.used);
  for (const ch of word) {
    const tile = free.find((t) => t.letter === ch && !ids.includes(t.id));
    if (!tile) return null;
    ids.push(tile.id);
  }
  return ids;
}
