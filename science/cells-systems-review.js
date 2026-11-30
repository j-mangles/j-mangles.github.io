/* Cells and Systems unit review: renders the mixed question bank, keeps a
   student's work on their own device, and collects what they marked to revisit. */
(() => {
  'use strict';

  const LESSONS = window.CellsReviewBank || [];
  const board = document.getElementById('sc-board');
  if (!board || !LESSONS.length) return;

  const esc = value => String(value == null ? '' : value)
    .replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const BANK = window.LabelPractice || [];

  function letterBadge(x, y, letter) {
    return '<g><circle cx="' + x + '" cy="' + y + '" r="16" fill="#2A3645"/>' +
      '<text x="' + x + '" y="' + (y + 6) + '" text-anchor="middle" font-size="18" font-weight="700" fill="#fff">' +
      letter + '</text></g>';
  }

  function diagramFigure(id) {
    const d = BANK.find(entry => entry.id === id);
    if (!d) return '';
    const badges = d.review.map((partIndex, i) => {
      const part = d.parts[partIndex];
      return letterBadge(part.x, part.y, 'ABCDEFGH'.charAt(i));
    }).join('');
    return '<figure class="sc-fig sc-draw">' +
      '<svg viewBox="' + d.viewBox + '" role="img" aria-label="' + esc(d.name) + ' diagram with parts lettered A to F">' +
      d.svg + badges + '</svg>' +
      '<figcaption>Need more practice with these? Open <a href="label-practice.html">Label It</a>.</figcaption></figure>';
  }

  function answerFor(id) {
    const d = BANK.find(entry => entry.id === id);
    if (!d) return '';
    return '<p>' + d.review.map((partIndex, i) =>
      '<b>' + 'ABCDEFGH'.charAt(i) + '</b> ' + esc(d.parts[partIndex].label).toLowerCase()
    ).join(' · ') + '</p>';
  }

  function figure(item) {
    if (item.svg) return diagramFigure(item.svg);
    if (item.img) {
      return '<figure class="sc-fig"><img src="' + esc(item.img.src) + '" alt="" loading="lazy">' +
        '<figcaption>' + esc(item.img.cap) + '</figcaption></figure>';
    }
    return '';
  }

  const shuffle = list => {
    const out = list.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  };

  let total = 0;
  let autoTotal = 0;
  const items = [];
  const order = {};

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

      const model = item.svg ? answerFor(item.svg) + (item.a || '') : item.a;
      let body = '<p class="sc-ask"><b>' + n + '.</b> ' + item.q + '</p>' + figure(item);

      if (item.t === 'match') {
        autoTotal += 1;
        order[n] = shuffle(item.pairs.map((pair, i) => i));
        body += '<div class="sc-match">' + item.pairs.map((pair, row) =>
          '<div class="sc-pair">' +
            '<span class="sc-left">' + esc(pair[0]) + '</span>' +
            '<select class="sc-select" data-n="' + n + '" data-row="' + row + '" aria-label="Match for ' + esc(pair[0]) + '">' +
              '<option value="">choose one</option>' +
              order[n].map(i => '<option value="' + i + '">' + esc(item.pairs[i][1]) + '</option>').join('') +
            '</select>' +
            '<span class="sc-right" data-row="' + row + '"></span>' +
          '</div>').join('') + '</div>' +
          '<button class="sc-pairs-check" type="button" data-n="' + n + '">Check these pairs</button>' +
          '<p class="sc-verdict" id="v' + n + '" role="status" hidden></p>';
      } else if (item.t === 'mc') {
        autoTotal += 1;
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
          '<div class="sc-ans" id="ans' + n + '" hidden>' + model +
            '<div class="sc-mark" role="group" aria-label="How did you do on question ' + n + '?">' +
              '<button type="button" data-mark="got" data-n="' + n + '" aria-pressed="false">I had this</button>' +
              '<button type="button" data-mark="review" data-n="' + n + '" aria-pressed="false">Needs another look</button>' +
            '</div></div>';
      }

      card.innerHTML = body;
      section.appendChild(card);
      items.push({ n: n, t: item.t, c: item.c, why: item.why, pairs: item.pairs, lesson: lesson.title });
    });
    board.appendChild(section);
  });

  const totalLabel = document.getElementById('sc-total');
  if (totalLabel) totalLabel.textContent = String(total);
  const mcTotal = items.filter(it => it.t === 'mc').length;
  const matchTotal = items.filter(it => it.t === 'match').length;
  const mixLabel = document.getElementById('sc-mix');
  if (mixLabel) mixLabel.textContent = mcTotal + ' multiple choice, ' + matchTotal + ' matching and ' +
    (total - mcTotal - matchTotal) + ' written';

  const KEY = 'sci-cells-systems-review-v3';
  let saved = { written: {}, marks: {}, picks: {}, pairs: {} };
  try {
    const stored = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (stored && typeof stored === 'object') {
      ['written', 'marks', 'picks', 'pairs'].forEach(part => {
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
    const done = items.filter(it => it.t === 'mc' ? typeof saved.picks[it.n] === 'number'
      : it.t === 'match' ? pairsFilled(it)
      : String(saved.written[it.n] || '').trim()).length;
    const right = items.filter(it => it.t === 'mc' ? saved.picks[it.n] === it.c
      : it.t === 'match' ? (pairsFilled(it) && pairsRight(it) === it.pairs.length)
      : false).length;
    const again = items.filter(it => it.t === 'mc'
      ? (typeof saved.picks[it.n] === 'number' && saved.picks[it.n] !== it.c)
      : it.t === 'match'
        ? (pairsFilled(it) && pairsRight(it) !== it.pairs.length)
        : saved.marks[it.n] === 'review');
    countLabel.textContent = done + ' of ' + total + ' done · ' + right + ' of ' + autoTotal + ' marked right for you';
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
    const auto = items.filter(it => it.t === 'mc' || it.t === 'match');
    const mcDone = auto.filter(it => it.t === 'mc'
      ? typeof saved.picks[it.n] === 'number'
      : pairsFilled(it));
    const mcRight = mcDone.filter(it => it.t === 'mc'
      ? saved.picks[it.n] === it.c
      : pairsRight(it) === it.pairs.length).length;
    const written = items.filter(it => it.t !== 'mc' && it.t !== 'match');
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
        '<div><b>' + t.mcRight + ' / ' + autoTotal + '</b><span>Multiple choice and matching right</span></div>' +
        '<div><b>' + t.writtenGot + ' / ' + t.written + '</b><span>Written questions you marked right</span></div>' +
        '<div><b>' + scored + ' / ' + total + '</b><span>Total for the unit</span></div>' +
      '</div>' +
      note.map(line => '<p>' + esc(line) + '</p>').join('');
  }

  const pairState = n => (saved.pairs[n] || []);
  const pairsFilled = it => {
    const picked = pairState(it.n);
    return it.pairs.every((pair, row) => typeof picked[row] === 'number');
  };
  const pairsRight = it => pairState(it.n).filter((value, row) => value === row).length;

  function paintPairs(n, show) {
    const card = document.getElementById('q' + n);
    const item = items[n - 1];
    const picked = pairState(n);
    card.querySelectorAll('.sc-select').forEach(select => {
      const row = Number(select.dataset.row);
      select.value = typeof picked[row] === 'number' ? String(picked[row]) : '';
      const tag = card.querySelector('.sc-right[data-row="' + row + '"]');
      select.removeAttribute('data-verdict');
      tag.textContent = '';
      tag.removeAttribute('data-verdict');
      if (!show) return;
      const right = picked[row] === row;
      select.setAttribute('data-verdict', right ? 'correct' : 'picked');
      if (!right) {
        tag.textContent = item.pairs[row][1];
        tag.setAttribute('data-verdict', 'fix');
      }
    });
    const verdict = document.getElementById('v' + n);
    if (!show) { verdict.hidden = true; card.classList.remove('needs'); return; }
    const right = pairsRight(item);
    verdict.hidden = false;
    verdict.dataset.correct = right === item.pairs.length ? 'true' : 'false';
    verdict.innerHTML = '<b>' + right + ' of ' + item.pairs.length + ' right.</b> ' +
      (right === item.pairs.length ? 'Every pair matched.' : 'The right match is shown beside the ones you missed.');
    card.classList.toggle('needs', right !== item.pairs.length);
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
    if (it.t === 'match') paintPairs(it.n, false);
    if (it.t === 'mc' && typeof saved.picks[it.n] === 'number') paintChoice(it.n);
    if (it.t !== 'mc' && saved.marks[it.n]) {
      const card = document.getElementById('q' + it.n);
      card.querySelectorAll('[data-mark]').forEach(button => {
        button.setAttribute('aria-pressed', saved.marks[it.n] === button.dataset.mark ? 'true' : 'false');
      });
      card.classList.toggle('needs', saved.marks[it.n] === 'review');
    }
  });

  board.addEventListener('change', event => {
    const select = event.target.closest('.sc-select');
    if (!select) return;
    const n = Number(select.dataset.n);
    const row = Number(select.dataset.row);
    const picked = (saved.pairs[n] || []).slice();
    picked[row] = select.value === '' ? null : Number(select.value);
    saved.pairs[n] = picked;
    store();
    paintPairs(n, false);
    paint();
  });

  board.addEventListener('click', event => {
    const pairsCheck = event.target.closest('.sc-pairs-check');
    if (pairsCheck) {
      paintPairs(Number(pairsCheck.dataset.n), true);
      paint();
      return;
    }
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
        if (item.t === 'match') {
          const picked = saved.pairs[index] || [];
          item.pairs.forEach((pair, row) => {
            const value = picked[row];
            lines.push('   ' + pair[0] + ' -> ' +
              (typeof value === 'number' ? item.pairs[value][1] + (value === row ? ' (right)' : ' (wrong)') : '[not matched]'));
          });
        } else if (item.t === 'mc') {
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
    saved = { written: {}, marks: {}, picks: {}, pairs: {} };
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
      if (card.dataset.type === 'match') paintPairs(Number(card.dataset.n), false);
    });
    paint();
  });

  paint();
})();
