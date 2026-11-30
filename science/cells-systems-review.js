/* Cells and Systems unit review: renders the mixed question bank, keeps a
   student's work on their own device, and collects what they marked to revisit. */
(() => {
  'use strict';

  const LESSONS = window.CellsReviewBank || [];
  const board = document.getElementById('sc-board');
  if (!board || !LESSONS.length) return;

  const esc = value => String(value == null ? '' : value)
    .replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const DIAGRAMS = {
    plant: {
      label: 'A plant cell with five labelled parts',
      svg: '<svg viewBox="0 0 460 300" role="img" aria-label="Plant cell diagram with parts labelled A to E">' +
        '<rect x="18" y="18" width="424" height="264" rx="14" fill="var(--paper)" stroke="var(--ink)" stroke-width="7"/>' +
        '<rect x="31" y="31" width="398" height="238" rx="10" fill="none" stroke="var(--ink)" stroke-width="2"/>' +
        '<rect x="214" y="68" width="186" height="168" rx="30" fill="var(--soft)" stroke="var(--ink)" stroke-width="2"/>' +
        '<circle cx="118" cy="112" r="41" fill="var(--soft)" stroke="var(--ink)" stroke-width="2"/>' +
        '<circle cx="118" cy="112" r="14" fill="var(--ink)" opacity=".35"/>' +
        '<ellipse cx="88" cy="214" rx="26" ry="14" fill="var(--accent)" opacity=".35" stroke="var(--ink)" stroke-width="1.5"/>' +
        '<ellipse cx="152" cy="236" rx="26" ry="14" fill="var(--accent)" opacity=".35" stroke="var(--ink)" stroke-width="1.5"/>' +
        '<ellipse cx="170" cy="178" rx="26" ry="14" fill="var(--accent)" opacity=".35" stroke="var(--ink)" stroke-width="1.5"/>' +
        '<ellipse cx="170" cy="62" rx="28" ry="14" fill="none" stroke="var(--ink)" stroke-width="2"/>' +
        '<path d="M148 62q14 -9 28 0t28 0" fill="none" stroke="var(--ink)" stroke-width="1.5" opacity=".6"/>' +
        badge(40, 18, 'A') + badge(66, 48, 'B') + badge(118, 86, 'C') + badge(307, 152, 'D') + badge(152, 236, 'E') +
        '</svg>',
      note: 'A is the outer layer, B is just inside it, C is the round structure on the left, D is the large space on the right and E is one of the oval structures at the bottom.'
    },
    animal: {
      label: 'An animal cell with five labelled parts',
      svg: '<svg viewBox="0 0 460 300" role="img" aria-label="Animal cell diagram with parts labelled A to E">' +
        '<ellipse cx="230" cy="150" rx="212" ry="134" fill="var(--paper)" stroke="var(--ink)" stroke-width="4"/>' +
        '<circle cx="196" cy="140" r="52" fill="var(--soft)" stroke="var(--ink)" stroke-width="2"/>' +
        '<circle cx="196" cy="140" r="17" fill="var(--ink)" opacity=".35"/>' +
        '<ellipse cx="348" cy="110" rx="34" ry="17" fill="var(--accent)" opacity=".3" stroke="var(--ink)" stroke-width="1.5"/>' +
        '<path d="M330 103q10 -7 18 0t18 0" fill="none" stroke="var(--ink)" stroke-width="1.5" opacity=".6"/>' +
        '<ellipse cx="108" cy="208" rx="30" ry="15" fill="var(--accent)" opacity=".3" stroke="var(--ink)" stroke-width="1.5"/>' +
        '<path d="M112 72q34 -12 62 2M104 90q36 -14 66 0M100 108q30 -12 56 -2" fill="none" stroke="var(--ink)" stroke-width="2.5" opacity=".75"/>' +
        '<path d="M268 206q44 -16 76 0M272 222q44 -16 76 0M276 238q44 -16 76 0" fill="none" stroke="var(--ink)" stroke-width="2.5" opacity=".75"/>' +
        badge(230, 24, 'A') + badge(196, 104, 'B') + badge(348, 110, 'C') + badge(126, 90, 'D') + badge(310, 222, 'E') +
        '</svg>',
      note: 'A is the boundary of the cell, B is the large round structure, C and the oval on the left are the same kind of organelle, D is the folded network beside the nucleus and E is the stack of sacs.'
    }
  };

  function badge(x, y, letter) {
    return '<g><circle cx="' + x + '" cy="' + y + '" r="14" fill="var(--ink)"/>' +
      '<text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="16" font-weight="700" fill="var(--paper)">' +
      letter + '</text></g>';
  }

  function figure(item) {
    if (item.svg && DIAGRAMS[item.svg]) {
      const d = DIAGRAMS[item.svg];
      return '<figure class="sc-fig sc-draw">' + d.svg + '<figcaption>' + esc(d.note) + '</figcaption></figure>';
    }
    if (item.img) {
      return '<figure class="sc-fig"><img src="' + esc(item.img.src) + '" alt="" loading="lazy">' +
        '<figcaption>' + esc(item.img.cap) + '</figcaption></figure>';
    }
    return '';
  }

  let total = 0;
  let mcTotal = 0;
  const items = [];

  LESSONS.forEach((lesson, index) => {
    const section = document.createElement('section');
    section.className = 'sc-lesson';
    section.dataset.lesson = lesson.id;
    const head = document.createElement('h2');
    head.textContent = 'Lesson ' + (index + 1) + ' · ' + lesson.title;
    const meta = document.createElement('p');
    meta.className = 'meta';
    meta.innerHTML = lesson.qs.length + ' questions · <a href="./#cells/' + esc(lesson.id) + '">open this lesson</a>';
    section.append(head, meta);

    lesson.qs.forEach(item => {
      total += 1;
      const n = total;
      const card = document.createElement('div');
      card.className = 'sc-q';
      card.id = 'q' + n;
      card.dataset.n = String(n);
      card.dataset.type = item.t;

      let body = '<p class="sc-ask"><b>' + n + '.</b> ' + item.q + '</p>' + figure(item);

      if (item.t === 'mc') {
        mcTotal += 1;
        body += '<div class="sc-options" role="group" aria-label="Choices for question ' + n + '">' +
          item.options.map((option, i) =>
            '<button class="sc-choice" type="button" data-pick="' + i + '" data-n="' + n + '">' +
            '<span class="sc-letter">' + 'ABCD'.charAt(i) + '</span><span>' + esc(option) + '</span></button>'
          ).join('') + '</div>' +
          '<p class="sc-verdict" id="v' + n + '" role="status" hidden></p>';
      } else {
        body += '<label class="sc-label" for="a' + n + '">Your answer</label>' +
          '<textarea id="a' + n + '" class="sc-write" rows="3" data-n="' + n + '" placeholder="Answer in full sentences."></textarea>' +
          '<p class="sc-paper" id="a' + n + '-paper"></p>' +
          '<button class="sc-show" type="button" aria-expanded="false" aria-controls="ans' + n + '">Compare with the answer</button>' +
          '<div class="sc-ans" id="ans' + n + '" hidden>' + item.a +
            '<div class="sc-mark" role="group" aria-label="How did you do on question ' + n + '?">' +
              '<button type="button" data-mark="got" data-n="' + n + '" aria-pressed="false">I had this</button>' +
              '<button type="button" data-mark="review" data-n="' + n + '" aria-pressed="false">Needs another look</button>' +
            '</div></div>';
      }

      card.innerHTML = body;
      section.appendChild(card);
      items.push({ n: n, t: item.t, c: item.c, why: item.why, lesson: lesson.title });
    });
    board.appendChild(section);
  });

  const totalLabel = document.getElementById('sc-total');
  if (totalLabel) totalLabel.textContent = String(total);
  const mixLabel = document.getElementById('sc-mix');
  if (mixLabel) mixLabel.textContent = mcTotal + ' multiple choice and ' + (total - mcTotal) + ' written';

  const KEY = 'sci-cells-systems-review-v3';
  let saved = { written: {}, marks: {}, picks: {} };
  try {
    const stored = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (stored && typeof stored === 'object') {
      ['written', 'marks', 'picks'].forEach(part => {
        if (stored[part] && typeof stored[part] === 'object') saved[part] = stored[part];
      });
    }
  } catch (err) { /* start fresh */ }

  let canSave = true;
  const store = () => {
    try { localStorage.setItem(KEY, JSON.stringify(saved)); }
    catch (err) { canSave = false; }
  };

  const status = document.getElementById('sc-status');
  const countLabel = document.getElementById('sc-count');
  const summary = document.getElementById('sc-summary');

  function paint() {
    const done = items.filter(it => it.t === 'mc'
      ? typeof saved.picks[it.n] === 'number'
      : String(saved.written[it.n] || '').trim()).length;
    const right = items.filter(it => it.t === 'mc' && saved.picks[it.n] === it.c).length;
    const again = items.filter(it => it.t === 'mc'
      ? (typeof saved.picks[it.n] === 'number' && saved.picks[it.n] !== it.c)
      : saved.marks[it.n] === 'review');
    countLabel.textContent = done + ' of ' + total + ' done · ' + right + ' of ' + mcTotal + ' multiple choice right';
    status.textContent = canSave
      ? 'Your work is saved on this computer.'
      : 'Saving is off in this browser, so download your answers before you leave the page.';
    if (finished) renderResult();
    if (!again.length) {
      summary.hidden = true;
      summary.innerHTML = '';
      return;
    }
    summary.hidden = false;
    summary.innerHTML = '<h2>Come back to these</h2><ol class="sc-again">' +
      again.map(it => '<li><a href="#q' + it.n + '">Question ' + it.n + ' · ' + esc(it.lesson) + '</a></li>').join('') +
      '</ol>';
  }

  const result = document.getElementById('sc-result');
  let finished = false;

  function tally() {
    const mcDone = items.filter(it => it.t === 'mc' && typeof saved.picks[it.n] === 'number');
    const mcRight = mcDone.filter(it => saved.picks[it.n] === it.c).length;
    const written = items.filter(it => it.t !== 'mc');
    const writtenDone = written.filter(it => String(saved.written[it.n] || '').trim()).length;
    const writtenGot = written.filter(it => saved.marks[it.n] === 'got').length;
    const writtenReview = written.filter(it => saved.marks[it.n] === 'review').length;
    const unmarked = writtenDone - writtenGot - writtenReview;
    return {
      mcDone: mcDone.length, mcRight: mcRight,
      written: written.length, writtenDone: writtenDone,
      writtenGot: writtenGot, writtenReview: writtenReview,
      unmarked: unmarked > 0 ? unmarked : 0,
      untouched: total - mcDone.length - writtenDone
    };
  }

  function renderResult() {
    const t = tally();
    const scored = t.mcRight + t.writtenGot;
    const note = [];
    if (t.untouched) note.push('You left ' + t.untouched + ' question' + (t.untouched === 1 ? '' : 's') + ' blank. They count as not done.');
    if (t.unmarked) note.push('You answered ' + t.unmarked + ' written question' + (t.unmarked === 1 ? '' : 's') + ' without marking yourself, so ' + (t.unmarked === 1 ? 'it is' : 'they are') + ' not in the total.');
    const again = t.writtenReview + (t.mcDone - t.mcRight);
    note.push(again
      ? 'There ' + (again === 1 ? 'is 1 question' : 'are ' + again + ' questions') + ' in the list below to go back to.'
      : 'Nothing is left on your review list. Strong work.');

    result.innerHTML = '<h2 tabindex="-1" id="sc-result-head">How you did</h2>' +
      '<div class="sc-score">' +
        '<div><b>' + t.mcRight + ' / ' + items.filter(i => i.t === "mc").length + '</b><span>Multiple choice right</span></div>' +
        '<div><b>' + t.writtenGot + ' / ' + t.written + '</b><span>Written questions you marked right</span></div>' +
        '<div><b>' + scored + ' / ' + total + '</b><span>Total for the unit</span></div>' +
      '</div>' +
      note.map(line => '<p>' + esc(line) + '</p>').join('');
  }

  function paintChoice(n) {
    const card = document.getElementById('q' + n);
    const item = items[n - 1];
    const pick = saved.picks[n];
    const verdict = document.getElementById('v' + n);
    const answered = typeof pick === 'number';
    card.querySelectorAll('.sc-choice').forEach(button => {
      const i = Number(button.dataset.pick);
      button.removeAttribute('data-verdict');
      button.setAttribute('aria-pressed', answered && i === pick ? 'true' : 'false');
      if (!answered) return;
      if (i === item.c) button.setAttribute('data-verdict', 'correct');
      else if (i === pick) button.setAttribute('data-verdict', 'picked');
    });
    card.classList.toggle('needs', answered && pick !== item.c);
    if (!answered) {
      verdict.hidden = true;
      verdict.textContent = '';
      return;
    }
    verdict.hidden = false;
    verdict.dataset.correct = pick === item.c ? 'true' : 'false';
    verdict.innerHTML = '<b>' + (pick === item.c ? 'That’s it.' : 'Not this time.') + '</b> ' + esc(item.why);
  }

  board.querySelectorAll('.sc-write').forEach(field => {
    const n = field.dataset.n;
    if (typeof saved.written[n] === 'string') field.value = saved.written[n];
    const paper = document.getElementById(field.id + '-paper');
    const mirror = () => {
      paper.textContent = field.value;
      paper.classList.toggle('filled', Boolean(field.value.trim()));
      field.style.height = 'auto';
      field.style.height = Math.max(field.scrollHeight, 66) + 'px';
    };
    mirror();
    field.addEventListener('input', () => {
      saved.written[n] = field.value;
      mirror();
      store();
      paint();
    });
  });

  items.forEach(it => {
    if (it.t === 'mc' && typeof saved.picks[it.n] === 'number') paintChoice(it.n);
    if (it.t !== 'mc' && saved.marks[it.n]) {
      const card = document.getElementById('q' + it.n);
      card.querySelectorAll('[data-mark]').forEach(button => {
        button.setAttribute('aria-pressed', saved.marks[it.n] === button.dataset.mark ? 'true' : 'false');
      });
      card.classList.toggle('needs', saved.marks[it.n] === 'review');
    }
  });

  board.addEventListener('click', event => {
    const choice = event.target.closest('.sc-choice');
    if (choice) {
      const n = Number(choice.dataset.n);
      saved.picks[n] = Number(choice.dataset.pick);
      store();
      paintChoice(n);
      paint();
      return;
    }
    const show = event.target.closest('.sc-show');
    if (show) {
      const answer = document.getElementById(show.getAttribute('aria-controls'));
      const open = answer.hasAttribute('hidden');
      answer.toggleAttribute('hidden', !open);
      show.setAttribute('aria-expanded', open ? 'true' : 'false');
      show.textContent = open ? 'Hide the answer' : 'Compare with the answer';
      return;
    }
    const mark = event.target.closest('[data-mark]');
    if (!mark) return;
    const n = mark.dataset.n;
    saved.marks[n] = saved.marks[n] === mark.dataset.mark ? '' : mark.dataset.mark;
    if (!saved.marks[n]) delete saved.marks[n];
    mark.parentElement.querySelectorAll('[data-mark]').forEach(button => {
      button.setAttribute('aria-pressed', saved.marks[n] === button.dataset.mark ? 'true' : 'false');
    });
    document.getElementById('q' + n).classList.toggle('needs', saved.marks[n] === 'review');
    store();
    paint();
  });

  const tools = document.getElementById('sc-tools');
  tools.querySelectorAll('[data-lesson]').forEach(button => {
    button.addEventListener('click', () => {
      tools.querySelectorAll('[data-lesson]').forEach(b => b.setAttribute('aria-pressed', 'false'));
      button.setAttribute('aria-pressed', 'true');
      const pick = button.dataset.lesson;
      board.querySelectorAll('.sc-lesson').forEach(section => {
        section.hidden = !(pick === 'all' || section.dataset.lesson === pick);
      });
    });
  });

  document.getElementById('sc-finish').addEventListener('click', () => {
    finished = true;
    renderResult();
    result.hidden = false;
    const head = document.getElementById('sc-result-head');
    result.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (head) head.focus();
  });

  document.getElementById('sc-print').addEventListener('click', () => window.print());

  document.getElementById('sc-download').addEventListener('click', () => {
    const lines = ['Cells and Systems Unit Review', 'Grade 8 Science', ''];
    let index = 0;
    LESSONS.forEach((lesson, i) => {
      lines.push('Lesson ' + (i + 1) + ': ' + lesson.title, '');
      lesson.qs.forEach(item => {
        index += 1;
        lines.push(index + '. ' + item.q.replace(/<[^>]+>/g, ''));
        if (item.t === 'mc') {
          const pick = saved.picks[index];
          lines.push(typeof pick === 'number'
            ? 'Chose: ' + item.options[pick] + (pick === item.c ? ' (right)' : ' (wrong — ' + item.options[item.c] + ')')
            : '[not answered]');
        } else {
          lines.push(String(saved.written[index] || '').trim() || '[blank]');
          if (saved.marks[index] === 'review') lines.push('(marked: needs another look)');
        }
        lines.push('');
      });
    });
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'cells-and-systems-review-answers.txt';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  });

  document.getElementById('sc-clear').addEventListener('click', () => {
    if (!window.confirm('Clear every answer on this page?')) return;
    saved = { written: {}, marks: {}, picks: {} };
    store();
    board.querySelectorAll('.sc-write').forEach(field => {
      field.value = '';
      field.dispatchEvent(new Event('input'));
    });
    finished = false;
    result.hidden = true;
    result.innerHTML = '';
    board.querySelectorAll('[data-mark]').forEach(b => b.setAttribute('aria-pressed', 'false'));
    board.querySelectorAll('.sc-q').forEach(card => {
      card.classList.remove('needs');
      if (card.dataset.type === 'mc') paintChoice(Number(card.dataset.n));
    });
    paint();
  });

  paint();
})();
