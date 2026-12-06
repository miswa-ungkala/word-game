// RANTAI KATA — the game itself: one state machine, three screens
// (start / play / end). Input is mouse clicks on the tiles or the keyboard.
// ?seed=N fixes the random draws; ?shot=start|play|end (with &seed=N)
// stages that scene instead of running the game, paints it, and sets
// window.__shotReady for a screenshot — the same pattern as the kit starter.

import {
  BEST_KEY,
  BONUS_SECONDS,
  HINT_COST_SECONDS,
  MAX_SECONDS,
  SKIP_PENALTY_SECONDS,
  START_SECONDS,
  WRONG_PENALTY_SECONDS,
  scoreForWord,
} from './config.js';
import { createRandom, pick } from './random.js';
import { checkWord, levelFor, nextLetter, pickTargetWord, warpLetter, REJECT_TEXT } from './chain.js';
import { buildRack, canSpell, tilesFor } from './rack.js';
import { announce, renderEnd, renderPlay, renderStart, shakeCurrent } from './render.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);
// Test hook only: ?time=N starts the clock at N seconds (a real game uses START_SECONDS).
const timeParam = Number.parseInt(params.get('time') ?? '', 10);
const startSeconds = Number.isInteger(timeParam) && timeParam > 0 ? timeParam : START_SECONDS;
const rand = createRandom(seed);

const state = {
  screen: 'start',
  score: 0,
  combo: 0,
  bestCombo: 0,
  chain: [],
  used: new Set(),
  requiredLetter: 'K',
  target: null,
  rack: [],
  current: [],
  hintShown: false,
  timeLeft: START_SECONDS,
  level: 1,
  feedback: '',
  feedbackKind: '',
};

let best = readBest();
let timerId = null;

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage off: the best score then lasts this visit only.
  }
}

/** Deal a fresh turn for `letter`: a target word, a solvable rack, no hint yet. */
function newTurn(letter) {
  state.requiredLetter = letter;
  state.level = levelFor(state.chain.length);
  state.target = pickTargetWord(rand, letter, state.level, state.used);
  if (!state.target) {
    // Safety net only (the shipped word list covers every letter):
    // jump to a letter that has an unused word.
    state.requiredLetter = warpLetter(rand, state.used);
    state.target = pickTargetWord(rand, state.requiredLetter, state.level, state.used);
  }
  state.rack = buildRack(rand, state.target.w);
  state.current = [];
  state.hintShown = false;
}

function startGame() {
  state.screen = 'play';
  state.score = 0;
  state.combo = 0;
  state.bestCombo = 0;
  state.chain = [];
  state.used = new Set();
  state.timeLeft = startSeconds;
  state.feedback = 'Eja kata pertamamu dari ubin — diawali huruf di atas!';
  state.feedbackKind = '';
  // Opening letter: any letter with words, drawn from the seed.
  const opener = pick(rand, 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''));
  newTurn(opener);
  renderPlay(state);
  announce(`Mulai. Huruf pertama ${state.requiredLetter}. ${START_SECONDS} detik.`);
  stopTimer();
  timerId = window.setInterval(tick, 100);
}

function stopTimer() {
  if (timerId !== null) {
    window.clearInterval(timerId);
    timerId = null;
  }
}

function tick() {
  if (state.screen !== 'play' || document.hidden) return;
  state.timeLeft = Math.max(0, state.timeLeft - 0.1);
  document.getElementById('hud-time').textContent = `${Math.ceil(state.timeLeft)} dtk`;
  const pct = Math.max(0, Math.min(100, (state.timeLeft / 90) * 100));
  document.getElementById('timerfill').style.width = `${pct}%`;
  document.getElementById('timerbar').classList.toggle('low', state.timeLeft <= 10);
  if (state.timeLeft <= 0) endGame();
}

function currentWord() {
  return state.current.map((t) => t.letter).join('');
}

function addTile(tile) {
  if (tile.used || state.current.length >= 8) return;
  tile.used = true;
  state.current.push(tile);
  renderPlay(state);
}

function removeTile(tile) {
  const i = state.current.findIndex((t) => t.id === tile.id);
  if (i === -1) return;
  state.current.splice(i, 1);
  tile.used = false;
  renderPlay(state);
}

function clearCurrent() {
  state.current.forEach((t) => { t.used = false; });
  state.current = [];
  renderPlay(state);
}

function submitWord() {
  const word = currentWord();
  if (word.length === 0) {
    state.feedback = 'Eja dulu satu kata dari ubin.';
    state.feedbackKind = 'bad';
    renderPlay(state);
    return;
  }
  const check = checkWord(word, state.requiredLetter, state.used);
  // The word was built by clicking tiles, so its own tiles are marked used:
  // check spellability against the rack with the current word's tiles freed.
  const rackForCheck = state.rack.map((t) =>
    state.current.some((c) => c.id === t.id) ? { ...t, used: false } : t,
  );
  if (!check.ok || !canSpell(word, rackForCheck)) {
    const reason = check.ok ? 'not-from-rack' : check.reason;
    state.combo = 0;
    state.timeLeft = Math.max(0, state.timeLeft - WRONG_PENALTY_SECONDS);
    state.feedback = `${REJECT_TEXT[reason]} (−${WRONG_PENALTY_SECONDS} dtk, kombo putus)`;
    state.feedbackKind = 'bad';
    clearCurrent();
    shakeCurrent();
    announce(state.feedback);
    if (state.timeLeft <= 0) endGame();
    return;
  }
  // Correct: score, combo, bonus time, chain grows, next letter.
  state.combo += 1;
  state.bestCombo = Math.max(state.bestCombo, state.combo);
  const points = scoreForWord(word.length, state.combo);
  state.score += points;
  state.timeLeft = Math.min(MAX_SECONDS, state.timeLeft + BONUS_SECONDS);
  state.chain.push(word);
  state.used.add(word);
  state.feedback = `Benar! ${word} = ${check.entry.m} • +${points} poin (+${BONUS_SECONDS} dtk, kombo ×${state.combo})`;
  state.feedbackKind = 'good';
  announce(state.feedback);
  newTurn(nextLetter(word));
  renderPlay(state);
}

function useHint() {
  if (state.hintShown || !state.target) return;
  state.hintShown = true;
  state.timeLeft = Math.max(0, state.timeLeft - HINT_COST_SECONDS);
  state.feedback = `Petunjuk dipakai (−${HINT_COST_SECONDS} dtk).`;
  state.feedbackKind = '';
  renderPlay(state);
  if (state.timeLeft <= 0) endGame();
}

function skipTurn() {
  state.combo = 0;
  state.timeLeft = Math.max(0, state.timeLeft - SKIP_PENALTY_SECONDS);
  state.feedback = `Dilewati — ubin baru untuk huruf ${state.requiredLetter} (−${SKIP_PENALTY_SECONDS} dtk).`;
  state.feedbackKind = '';
  // Fresh rack for the same letter (new target word, new decoys).
  state.target = pickTargetWord(rand, state.requiredLetter, state.level, state.used);
  if (state.target) {
    state.rack = buildRack(rand, state.target.w);
    state.current = [];
    state.hintShown = false;
  }
  renderPlay(state);
  announce(state.feedback);
  if (state.timeLeft <= 0) endGame();
}

function endGame() {
  stopTimer();
  state.screen = 'end';
  const isNewBest = state.score > best;
  if (isNewBest) {
    best = state.score;
    saveBest(best);
  }
  renderEnd(state, best, isNewBest);
  announce(`Waktu habis. Skor ${state.score}. ${state.chain.length} kata dirantai.`);
}

// ---- screenshot staging: real render functions, staged state ----
function stageShot(name) {
  if (name === 'start') {
    renderStart(320);
  } else if (name === 'play') {
    // A real mid-game state, built with the real turn dealer on seed 1:
    // chain KUCING → GELAS → SUNGAI, score 210, combo ×3, 58 detik,
    // the player halfway through spelling IKA… for the letter I.
    startGame();
    stopTimer();
    state.score = 210;
    state.combo = 3;
    state.bestCombo = 3;
    state.chain = ['KUCING', 'GELAS', 'SUNGAI'];
    state.used = new Set(state.chain);
    state.timeLeft = 58;
    state.feedback = 'Benar! SUNGAI = river • +60 poin (+4 dtk, kombo ×3)';
    state.feedbackKind = 'good';
    newTurn('I');
    const ids = tilesFor('IKA', state.rack);
    if (ids) {
      ids.forEach((id) => {
        const tile = state.rack.find((t) => t.id === id);
        tile.used = true;
        state.current.push(tile);
      });
    }
    renderPlay(state);
  } else if (name === 'end') {
    state.screen = 'end';
    state.score = 480;
    state.combo = 0;
    state.bestCombo = 4;
    state.chain = ['KUCING', 'GELAS', 'SUNGAI', 'IKAN', 'NAGA', 'ANGIN'];
    state.used = new Set(state.chain);
    renderEnd(state, 480, true);
  } else {
    renderStart(best);
  }
  let painted = 0;
  (function paint() {
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  })();
}

// ---- wiring ----
document.getElementById('btn-start').addEventListener('click', startGame);
document.getElementById('btn-again').addEventListener('click', startGame);
document.getElementById('btn-submit').addEventListener('click', submitWord);
document.getElementById('btn-clear').addEventListener('click', clearCurrent);
document.getElementById('btn-hint').addEventListener('click', useHint);
document.getElementById('btn-skip').addEventListener('click', skipTurn);
document.getElementById('rack').addEventListener('click', (event) => {
  const btn = event.target.closest('.tile');
  if (!btn) return;
  const tile = state.rack.find((t) => t.id === Number(btn.dataset.id));
  if (!tile) return;
  if (tile.used) removeTile(tile);
  else addTile(tile);
});

document.addEventListener('keydown', (event) => {
  if (state.screen !== 'play') {
    if ((event.key === 'Enter' || event.key === ' ') && state.screen !== 'play') {
      if (document.activeElement && document.activeElement.tagName === 'BUTTON') return;
    }
    return;
  }
  const key = event.key.toUpperCase();
  if (key === 'ENTER') {
    event.preventDefault();
    submitWord();
  } else if (key === 'BACKSPACE') {
    event.preventDefault();
    const last = state.current[state.current.length - 1];
    if (last) removeTile(last);
  } else if (key === 'H') {
    useHint();
  } else if (key === 'S') {
    skipTurn();
  } else if (/^[A-Z]$/.test(key)) {
    const tile = state.rack.find((t) => t.letter === key && !t.used);
    if (tile) addTile(tile);
  }
});

if (shot) stageShot(shot);
else renderStart(best);
