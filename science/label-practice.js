/* Labelling practice: pick a label, tap a number on the diagram.
   Taps only, so it works the same on a Chromebook, a tablet and a projector. */
(() => {
  'use strict';

  const DIAGRAMS = window.LabelPractice || [];
  const stage = document.getElementById('lp-stage');
  if (!stage || !DIAGRAMS.length) return;

  const esc = value => String(value == null ? '' : value)
    .replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const shuffle = list => {
    const out = list.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  };

  const picker = document.getElementById('lp-picker');
  const scoreLine = document.getElementById('lp-score');

  let diagram = DIAGRAMS[0];
  let placed = [];        // placed[i] = the label text dropped on marker i, or null
  let bank = [];          // shuffled label texts
  let heldLabel = null;   // label chosen from the bank
  let heldTarget = null;  // marker chosen on the diagram
  let checked = false;

  function build() {
    placed = diagram.targets.map(() => null);
    bank = shuffle(diagram.targets.map(t => t.label));
    heldLabel = null;
    heldTarget = null;
    checked = false;

    stage.innerHTML =
      '<div class="lp-figure">' +
        '<svg viewBox="' + diagram.viewBox + '" role="img" aria-label="' + esc(diagram.name) + ' diagram with numbered markers">' +
          diagram.svg + '<g id="lp-markers"></g>' +
        '</svg>' +
      '</div>' +
      '<div class="lp-side">' +
        '<p class="lp-hint">' + esc(diagram.hint) + '</p>' +
        '<ol class="lp-slots" id="lp-slots"></ol>' +
      '</div>' +
      '<div class="lp-bank-wrap">' +
        '<h2>Labels</h2>' +
        '<div class="lp-bank" id="lp-bank" role="group" aria-label="Labels to place"></div>' +
      '</div>';

    drawMarkers();
    drawSlots();
    drawBank();
    score();
  }

  function drawMarkers() {
    const holder = stage.querySelector('#lp-markers');
    holder.innerHTML = diagram.targets.map((t, i) => {
      const state = checked ? (placed[i] === t.label ? 'right' : 'wrong') : (placed[i] ? 'filled' : 'empty');
      return '<g class="lp-marker" data-i="' + i + '" data-state="' + state + '" role="button" tabindex="0" ' +
        'aria-label="Marker ' + (i + 1) + (placed[i] ? ', ' + esc(placed[i]) : ', empty') + '">' +
        '<circle cx="' + t.x + '" cy="' + t.y + '" r="17"/>' +
        '<text x="' + t.x + '" y="' + (t.y + 6) + '" text-anchor="middle">' + (i + 1) + '</text></g>';
    }).join('');
  }

  function drawSlots() {
    const slots = stage.querySelector('#lp-slots');
    slots.innerHTML = diagram.targets.map((t, i) => {
      const state = checked ? (placed[i] === t.label ? 'right' : 'wrong') : (heldTarget === i ? 'armed' : '');
      const text = placed[i] ? esc(placed[i]) : 'empty';
      const fix = checked && placed[i] !== t.label ? '<span class="lp-fix">' + esc(t.label) + '</span>' : '';
      return '<li><button type="button" class="lp-slot" data-i="' + i + '" data-state="' + state + '">' +
        '<span class="lp-num">' + (i + 1) + '</span><span class="lp-text">' + text + '</span></button>' + fix + '</li>';
    }).join('');
  }

  function drawBank() {
    const holder = stage.querySelector('#lp-bank');
    holder.innerHTML = bank.map(label => {
      const used = placed.indexOf(label) !== -1;
      return '<button type="button" class="lp-chip" data-label="' + esc(label) + '"' +
        (used ? ' data-used="true"' : '') +
        (heldLabel === label ? ' aria-pressed="true"' : ' aria-pressed="false"') +
        '>' + esc(label) + '</button>';
    }).join('');
  }

  function score() {
    const filled = placed.filter(Boolean).length;
    if (!checked) {
      scoreLine.textContent = filled + ' of ' + placed.length + ' placed';
      return;
    }
    const right = placed.filter((label, i) => label === diagram.targets[i].label).length;
    scoreLine.textContent = right + ' of ' + placed.length + ' correct' +
      (right === placed.length ? ' — every label in the right place.' : '. The right label is shown beside the ones you missed.');
  }

  function place(i, label) {
    const already = placed.indexOf(label);
    if (already !== -1) placed[already] = null;
    placed[i] = label;
    heldLabel = null;
    heldTarget = null;
    checked = false;
    drawMarkers();
    drawSlots();
    drawBank();
    score();
  }

  function chooseLabel(label) {
    if (heldTarget !== null) { place(heldTarget, label); return; }
    heldLabel = heldLabel === label ? null : label;
    drawBank();
    drawSlots();
  }

  function chooseTarget(i) {
    if (heldLabel !== null) { place(i, heldLabel); return; }
    if (placed[i]) { placed[i] = null; checked = false; drawMarkers(); drawSlots(); drawBank(); score(); return; }
    heldTarget = heldTarget === i ? null : i;
    drawSlots();
    drawMarkers();
  }

  stage.addEventListener('click', event => {
    const chip = event.target.closest('.lp-chip');
    if (chip) { chooseLabel(chip.dataset.label); return; }
    const slot = event.target.closest('.lp-slot');
    if (slot) { chooseTarget(Number(slot.dataset.i)); return; }
    const marker = event.target.closest('.lp-marker');
    if (marker) chooseTarget(Number(marker.dataset.i));
  });

  stage.addEventListener('keydown', event => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const marker = event.target.closest('.lp-marker');
    if (!marker) return;
    event.preventDefault();
    chooseTarget(Number(marker.dataset.i));
  });

  picker.addEventListener('click', event => {
    const button = event.target.closest('[data-diagram]');
    if (!button) return;
    picker.querySelectorAll('[data-diagram]').forEach(b => b.setAttribute('aria-pressed', 'false'));
    button.setAttribute('aria-pressed', 'true');
    diagram = DIAGRAMS.find(d => d.id === button.dataset.diagram) || DIAGRAMS[0];
    build();
  });

  document.getElementById('lp-check').addEventListener('click', () => {
    if (placed.filter(Boolean).length < placed.length &&
        !window.confirm('Some markers are still empty. Check anyway?')) return;
    checked = true;
    heldLabel = null;
    heldTarget = null;
    drawMarkers();
    drawSlots();
    drawBank();
    score();
    scoreLine.focus();
  });

  document.getElementById('lp-again').addEventListener('click', build);

  build();
})();
