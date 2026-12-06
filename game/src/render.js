// Rendering: every screen is plain DOM in index.html; these functions only
// fill in the numbers, tiles and words for the state main.js hands them.
// Nothing here decides rules — that lives in chain.js / rack.js / main.js.

const $ = (id) => document.getElementById(id);

function showScreen(name) {
  $('screen-start').hidden = name !== 'start';
  $('screen-play').hidden = name !== 'play';
  $('screen-end').hidden = name !== 'end';
}

/** Start screen: best score only. */
export function renderStart(best) {
  showScreen('start');
  $('start-best').textContent = `Skor terbaik: ${best}`;
}

/** Play screen: HUD, chain trail, letter, clue, current word, rack, feedback. */
export function renderPlay(state) {
  showScreen('play');
  $('hud-score').textContent = state.score;
  $('hud-combo').textContent = `×${state.combo}`;
  $('hud-level').textContent = state.level;
  $('hud-time').textContent = `${Math.ceil(state.timeLeft)} dtk`;
  const pct = Math.max(0, Math.min(100, (state.timeLeft / 90) * 100));
  $('timerfill').style.width = `${pct}%`;
  $('timerbar').classList.toggle('low', state.timeLeft <= 10);
  $('need-letter').textContent = state.requiredLetter;

  // Chain trail: words joined by arrows, last letter of each word in gold.
  const trail = $('chain-trail');
  trail.innerHTML = '<span class="cap">RANTAI:</span>';
  if (state.chain.length === 0) {
    const span = document.createElement('span');
    span.className = 'cap';
    span.textContent = 'belum ada — kata pertama harus diawali huruf di atas!';
    trail.appendChild(span);
  } else {
    state.chain.forEach((word, i) => {
      if (i > 0) {
        const arrow = document.createElement('span');
        arrow.className = 'arrow';
        arrow.textContent = '→';
        trail.appendChild(arrow);
      }
      const chip = document.createElement('span');
      chip.className = 'chip';
      chip.innerHTML = `${word.slice(0, -1)}<b>${word.slice(-1)}</b>`;
      trail.appendChild(chip);
    });
  }

  // Clue: hidden until the hint is bought for this turn.
  $('clue').innerHTML = state.hintShown && state.target
    ? `💡 Bocoran: artinya “${state.target.m}”, ${state.target.w.length} huruf.`
    : '<span class="dim">Tekan PETUNJUK (H) untuk bocoran arti satu jawaban — biayanya 2 detik.</span>';
  $('btn-hint').disabled = state.hintShown;

  // Current word: gold first letter (the chain letter), the rest plain.
  const box = $('current-box');
  box.classList.remove('shake');
  if (state.current.length === 0) {
    box.innerHTML = '<span class="placeholder">KLIK UBIN / KETIK HURUF</span>';
  } else {
    const word = state.current.map((t) => t.letter).join('');
    box.innerHTML = `<span class="word"><span class="hl">${word[0]}</span>${word.slice(1)}</span>`;
  }

  // Rack tiles.
  const rack = $('rack');
  rack.innerHTML = '';
  state.rack.forEach((tile) => {
    const btn = document.createElement('button');
    btn.className = `tile${tile.used ? ' used' : ''}`;
    btn.textContent = tile.letter;
    btn.dataset.id = tile.id;
    rack.appendChild(btn);
  });

  // Feedback line.
  const fb = $('feedback');
  fb.textContent = state.feedback;
  fb.className = `feedback ${state.feedbackKind || ''}`;
}

/** End screen: final score, stats, the whole chain, best score. */
export function renderEnd(state, best, isNewBest) {
  showScreen('end');
  $('end-score').textContent = state.score;
  $('end-count').textContent = state.chain.length;
  $('end-longest').textContent =
    state.chain.length === 0
      ? '—'
      : state.chain.reduce((a, b) => (a.length >= b.length ? a : b));
  $('end-combo').textContent = `×${state.bestCombo}`;
  $('end-best').textContent = best;
  $('newbest-slot').innerHTML = isNewBest && state.score > 0
    ? '<span class="newbest">★ REKOR BARU! ★</span>'
    : '';
  $('end-chain').innerHTML =
    state.chain.length === 0
      ? 'Tidak ada kata yang berhasil dirantai.'
      : `Rantaimu: <b>${state.chain.join(' → ')}</b>`;
}

/** Announce a line to screen readers (and the status element). */
export function announce(message) {
  $('status').textContent = message;
}

/** Shake the current-word box (wrong answer feedback). */
export function shakeCurrent() {
  const box = $('current-box');
  box.classList.remove('shake');
  void box.offsetWidth; // restart the animation
  box.classList.add('shake');
}
