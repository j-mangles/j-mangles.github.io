/* Cells and Systems unit review: written answers for every lesson in the unit,
   with a model answer to compare against and a self-mark for each question. */
(() => {
  'use strict';

  const LESSONS = [
    { id: 'theory', title: 'Cell Theory and Cell Size', qs: [
      { q: 'Write the four points of cell theory in your own words.',
        a: '<ul><li>All living things are made of one or more cells.</li><li>The cell is the basic unit of structure and function in a living thing.</li><li>All cells come from cells that already exist.</li><li>Cells carry hereditary information (DNA) that is passed on when they divide.</li></ul>' },
      { q: 'A classmate says that when a cut heals, new cells appear out of nothing. Use cell theory to correct them.',
        a: '<p>Cells only come from cells that already exist. The skin cells around the cut copy their DNA and divide, and those new cells fill the gap. Nothing is created from nothing.</p>' },
      { q: 'Why do scientists measure cells in micrometres instead of millimetres?',
        a: '<p>Most cells are only a few micrometres across, far smaller than a millimetre. Using millimetres would mean writing tiny decimals, so the micrometre gives numbers that are easier to work with and compare.</p>' },
      { q: 'Robert Hooke looked at a thin slice of cork under his microscope. What was he actually looking at, and why did it still matter?',
        a: '<p>Cork is dead, so what he saw were the empty boxes left behind by the cell walls, not living cells. It still mattered because he named those boxes cells and gave science its first look at the structure living things are built from.</p>' }
    ]},
    { id: 'plant', title: 'Plant Cells and Their Organelles', qs: [
      { q: 'Name the two organelles found in plant cells but not animal cells, and give the job of each.',
        a: '<p>The cell wall, a rigid layer outside the membrane that supports the cell and holds its shape, and the chloroplast, which holds chlorophyll and carries out photosynthesis.</p>' },
      { q: 'What are plant cell walls made of, and what do they do for the plant?',
        a: '<p>They are made of cellulose. The wall protects the cell and keeps it rigid, and because every cell is held in shape, the whole plant can stand upright without a skeleton.</p>' },
      { q: 'A plant is left in a dark closet for two weeks. It turns pale and stops growing. Explain what has happened, using chloroplasts and photosynthesis.',
        a: '<p>Photosynthesis needs light. In the dark the chloroplasts cannot make glucose, so the plant runs out of the sugar it needs for energy and growth. The chlorophyll in the leaves also breaks down without being replaced, which is why the colour fades.</p>' },
      { q: 'Plant cells have one large central vacuole. Explain why that is useful, and connect it to what happens when a plant is not watered.',
        a: '<p>The vacuole stores water and pushes outward against the cell wall, which keeps the cell firm and holds the plant up. Without water the vacuole shrinks, that push disappears and the plant wilts.</p>' }
    ]},
    { id: 'animal', title: 'Animal Cells and Their Organelles', qs: [
      { q: 'Give the job of each of these: nucleus, mitochondria, cytoplasm, cell membrane.',
        a: '<ul><li><b>Nucleus</b> — the control centre, and where the cell’s DNA is kept.</li><li><b>Mitochondria</b> — release usable energy from glucose through cellular respiration.</li><li><b>Cytoplasm</b> — the jelly-like fluid that fills the cell and holds the organelles in place.</li><li><b>Cell membrane</b> — the selectively permeable boundary that controls what enters and leaves.</li></ul>' },
      { q: 'How can you tell the endoplasmic reticulum from the Golgi apparatus in a diagram, and what does each one do?',
        a: '<p>The endoplasmic reticulum is a folded network of passageways spreading out from the nucleus, and it moves materials around inside the cell. The Golgi apparatus is a stack of separate flattened sacs, and it packages materials and ships them out of the cell.</p>' },
      { q: 'A muscle cell contains far more mitochondria than a skin cell. Explain why that makes sense.',
        a: '<p>Muscle cells contract, which takes a lot of energy. More mitochondria means more cellular respiration happening at once, so the cell can release the energy it needs. A skin cell does far less work, so it needs fewer.</p>' },
      { q: 'People often compare a cell to a factory. Pick two organelles and explain the job each one would have in that factory.',
        a: '<p>Answers will vary, but each one should match the organelle’s real job. For example: the nucleus is the office holding the instructions, the mitochondria are the generators, the Golgi apparatus is the shipping department, the cell membrane is security at the door, and the vacuole is the storage room.</p>' }
    ]},
    { id: 'transport', title: 'The Cell Membrane and Transport', qs: [
      { q: 'Explain what selectively permeable means, and compare it to something outside of science.',
        a: '<p>The membrane lets some substances through and keeps others out. It is like a door with someone checking who comes in, not a sealed wall and not an open doorway.</p>' },
      { q: 'Name the three types of passive transport and explain how each one moves material.',
        a: '<ul><li><b>Simple diffusion</b> — particles pass straight through the membrane, high concentration to low.</li><li><b>Facilitated diffusion</b> — particles that cannot cross on their own pass through a protein channel, still high to low.</li><li><b>Osmosis</b> — water moves across the membrane, from where there is more water to where there is less.</li></ul>' },
      { q: 'How is active transport different from diffusion, and why does it cost the cell energy?',
        a: '<p>Active transport moves particles from low concentration to high, the opposite of the direction they would drift on their own. Pushing against that difference takes energy, so the cell spends ATP. Diffusion goes with the difference, so it is free.</p>' },
      { q: 'A potato strip left in salt water for an hour comes out limp. Explain what happened inside its cells.',
        a: '<p>The salt water holds less water than the inside of the potato cells, so water moved out of the cells by osmosis. The vacuoles shrank, the cells lost the pressure holding them firm, and the strip went limp.</p>' }
    ]},
    { id: 'metabolism', title: 'Cellular Metabolism', qs: [
      { q: 'What is metabolism?',
        a: '<p>All the chemical reactions happening in a cell or an organism, both the reactions that build things up and the ones that break things down.</p>' },
      { q: 'Photosynthesis: write the inputs, the outputs, where in the cell it happens and which organisms do it.',
        a: '<p><b>In:</b> carbon dioxide, water and light energy. <b>Out:</b> glucose and oxygen. It happens in the chloroplasts, and plants, algae and some bacteria do it.</p>' },
      { q: 'Cellular respiration: write the inputs, the outputs, where in the cell it happens and which organisms do it.',
        a: '<p><b>In:</b> glucose and oxygen. <b>Out:</b> usable energy, carbon dioxide and water. It happens in the mitochondria, and every living thing does it, plants included.</p>' },
      { q: 'Photosynthesis and cellular respiration are often called mirror images. Explain why, and say whether a plant does both.',
        a: '<p>The outputs of one are the inputs of the other. Photosynthesis uses carbon dioxide and water to make glucose and oxygen, and cellular respiration uses glucose and oxygen and releases carbon dioxide and water. A plant does both, because making glucose is not the same as releasing the energy stored inside it.</p>' },
      { q: 'Enzymes only work well within a narrow pH range. Explain what that means for a cell if its pH shifts too far.',
        a: '<p>Each enzyme speeds up a reaction the cell depends on. Outside its pH range an enzyme stops working properly, so those reactions slow down or stop and the cell cannot get what it needs. That is why keeping pH balanced is part of staying alive.</p>' }
    ]},
    { id: 'reproduction', title: 'Cell Division and Cancer', qs: [
      { q: 'Give three reasons an organism needs to make new cells.',
        a: '<p>To grow larger, to replace cells that wear out or die, and to repair damage such as a cut or a broken bone.</p>' },
      { q: 'Explain how cancer develops, starting from damage to a cell’s DNA.',
        a: '<p>Something damages the DNA that controls when a cell divides. The cell stops responding to the signals telling it to stop, so it keeps dividing. The copies carry the same damage and keep dividing too, they build up into a tumour, and they crowd out or interfere with healthy tissue.</p>' },
      { q: 'What is a carcinogen? Give two examples.',
        a: '<p>Anything that damages DNA in a way that can lead to cancer. Examples include tobacco smoke, UV radiation, asbestos, radon gas and certain chemicals.</p>' },
      { q: 'Radium was once put into household and beauty products. Explain what went wrong, and what the watch-dial painters show about using something before its effects are understood.',
        a: '<p>Radium is radioactive and damages DNA, but it was sold as healthy before anyone understood that. The watch-dial painters pointed their brushes with their lips and swallowed radium every day, and many became seriously ill. They were harmed by a risk they had no way of knowing about, which is why a product needs to be tested, and the results shared honestly, before people are exposed to it.</p>' }
    ]},
    { id: 'specialized', title: 'Specialized Cells and Stem Cells', qs: [
      { q: 'What is differentiation?',
        a: '<p>The process where an unspecialized cell develops into a particular type of cell with a specific job, such as a muscle cell, a nerve cell or a red blood cell.</p>' },
      { q: 'Explain three advantages of being multicellular.',
        a: '<ul><li>Cells can specialize and divide up the work, so each job is done better.</li><li>The organism can grow far larger than one cell could.</li><li>Damaged or worn out cells can be replaced, so the organism lives longer and can recover from injury.</li></ul>' },
      { q: 'What is the difference between embryonic and tissue-specific stem cells? Give one example of a stem cell treatment.',
        a: '<p>Embryonic stem cells can become almost any kind of cell. Tissue-specific stem cells can only become certain kinds, such as the bone marrow cells that become blood cells. One treatment is a bone marrow transplant that rebuilds blood cells for a patient with leukemia. Another is skin grown for a graft on a burn patient.</p>' },
      { q: 'The Pacific yew makes taxol. Explain what a secondary product is, what taxol does, and who knew about the yew as medicine first.',
        a: '<p>A secondary product is something a plant makes that it does not need for basic survival, often for defence. Taxol stops cells from dividing, which is why it became a cancer treatment. Indigenous peoples of the Pacific Northwest used the yew medicinally long before Western scientists isolated taxol.</p>' }
    ]},
    { id: 'levels', title: 'Levels of Organization', qs: [
      { q: 'List the five levels of organization from smallest to largest, and define each one.',
        a: '<ul><li><b>Cell</b> — the smallest unit that can perform the functions of life.</li><li><b>Tissue</b> — many similar cells working together for one purpose.</li><li><b>Organ</b> — a structure made of tissues that performs a specific function.</li><li><b>Organ system</b> — a group of organs working together for one purpose.</li><li><b>Organism</b> — one whole individual living thing.</li></ul>' },
      { q: 'Use the heart to show three of those levels in order.',
        a: '<p>Muscle cells are the cells. Many of them together make muscle tissue. That tissue, with other tissues, makes the heart, which is an organ. The heart together with the blood vessels and blood makes the circulatory system.</p>' },
      { q: 'Name the four types of animal tissue and state what each does.',
        a: '<ul><li><b>Connective</b> — supports, joins and protects. Bone, blood, fat and tendon.</li><li><b>Epithelial</b> — covers and lines surfaces, inside and out.</li><li><b>Muscle</b> — contracts to produce movement.</li><li><b>Nervous</b> — carries electrical signals around the body.</li></ul>' },
      { q: 'What is homeostasis? Give one example from your own body.',
        a: '<p>Keeping conditions inside the body steady while conditions outside change. Examples: sweating to hold body temperature near 37 °C, shivering when cold, and feeling thirsty so water balance is restored.</p>' }
    ]},
    { id: 'systems', title: 'Systems of the Human Body', qs: [
      { q: 'Digestive system: what is its job, and which organs does food pass through, in order?',
        a: '<p>It breaks food down into nutrients small enough to be absorbed into the blood. Food passes through the mouth, esophagus, stomach, small intestine and large intestine, with the liver and pancreas helping along the way. Most absorption happens in the small intestine.</p>' },
      { q: 'Respiratory system: what is its job, and what are its major organs?',
        a: '<p>It brings oxygen into the body and removes carbon dioxide. Major organs: nose and mouth, trachea, bronchi, lungs and the diaphragm.</p>' },
      { q: 'Explain the difference between the central nervous system and the peripheral nervous system.',
        a: '<p>The central nervous system is the brain and spinal cord, where signals are processed and decisions are made. The peripheral nervous system is the nerves running through the rest of the body, carrying signals in from the senses and out to the muscles.</p>' },
      { q: 'Name three jobs the integumentary system does.',
        a: '<p>It keeps pathogens and water out, it senses touch, pressure and temperature, and it helps control body temperature through sweating and blood flow near the skin. It is also the largest organ of the body.</p>' }
    ]},
    { id: 'circulatory', title: 'The Circulatory System', qs: [
      { q: 'Name the three kinds of blood vessels and state what each one does.',
        a: '<ul><li><b>Arteries</b> — carry blood away from the heart; thick muscular walls.</li><li><b>Veins</b> — carry blood back to the heart; thinner walls with valves.</li><li><b>Capillaries</b> — one cell thick, where oxygen, nutrients and wastes are exchanged with the body’s cells.</li></ul>' },
      { q: 'Arteries usually carry oxygen-rich blood, but the pulmonary artery does not. Explain why it is still called an artery.',
        a: '<p>The name depends on direction, not on oxygen. An artery carries blood away from the heart, and the pulmonary artery carries blood from the heart to the lungs, where it picks up oxygen. The pulmonary vein then brings that oxygen-rich blood back to the heart.</p>' },
      { q: 'Name the four components of blood, say what each does, and give the rough percentage of a sample each makes up.',
        a: '<ul><li><b>Plasma, about 55%</b> — the liquid part that carries everything else, plus nutrients, wastes and heat.</li><li><b>Red blood cells, about 45%</b> — carry oxygen using hemoglobin.</li><li><b>White blood cells, under 1%</b> — fight infection.</li><li><b>Platelets, under 1%</b> — clot the blood to stop bleeding.</li></ul>' },
      { q: 'Explain how the circulatory and respiratory systems work together, from a breath to a working muscle cell.',
        a: '<p>Air is drawn into the lungs and oxygen crosses into the blood in the capillaries around the alveoli. The heart pumps that blood out through the arteries to the capillaries in the muscle, where oxygen passes into the muscle cells for cellular respiration. The blood picks up the carbon dioxide they produce and carries it back to the lungs to be breathed out.</p>' },
      { q: 'You sprint the length of the gym. Describe two changes that get more oxygen to your muscle cells, and one way your body cools down afterward.',
        a: '<p>Your heart beats faster and harder, so blood moves around the body more often, and your breathing gets faster and deeper, so more oxygen enters the blood. Afterwards the blood vessels near your skin widen so heat can escape, and sweat evaporates and cools you. All of it is homeostasis: the body working to bring conditions back to normal.</p>' }
    ]}
  ];

  const board = document.getElementById('sc-board');
  if (!board) return;

  const esc = value => String(value == null ? '' : value)
    .replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  let total = 0;
  const items = [];

  LESSONS.forEach((lesson, index) => {
    const section = document.createElement('section');
    section.className = 'sc-lesson';
    section.dataset.lesson = lesson.id;
    const head = document.createElement('h2');
    head.textContent = 'Lesson ' + (index + 1) + ' · ' + lesson.title;
    const meta = document.createElement('p');
    meta.className = 'meta';
    meta.innerHTML = lesson.qs.length + ' questions · <a href="./#cells/' + lesson.id + '">open this lesson</a>';
    section.append(head, meta);

    lesson.qs.forEach(item => {
      total += 1;
      const n = total;
      const card = document.createElement('div');
      card.className = 'sc-q';
      card.id = 'q' + n;
      card.innerHTML =
        '<p class="sc-ask"><b>' + n + '.</b> ' + item.q + '</p>' +
        '<label class="sc-label" for="a' + n + '">Your answer</label>' +
        '<textarea id="a' + n + '" class="sc-write" rows="3" data-n="' + n + '" placeholder="Answer in full sentences."></textarea>' +
        '<p class="sc-paper" id="a' + n + '-paper"></p>' +
        '<button class="sc-show" type="button" aria-expanded="false" aria-controls="ans' + n + '">Compare with the answer</button>' +
        '<div class="sc-ans" id="ans' + n + '" hidden>' + item.a +
          '<div class="sc-mark" role="group" aria-label="How did you do on question ' + n + '?">' +
            '<button type="button" data-mark="got" data-n="' + n + '" aria-pressed="false">I had this</button>' +
            '<button type="button" data-mark="review" data-n="' + n + '" aria-pressed="false">Needs another look</button>' +
          '</div>' +
        '</div>';
      section.appendChild(card);
      items.push({ n: n, lesson: lesson.title });
    });
    board.appendChild(section);
  });

  const totalLabel = document.getElementById('sc-total');
  if (totalLabel) totalLabel.textContent = String(total);

  const KEY = 'sci-cells-systems-review-v2';
  let saved = { written: {}, marks: {} };
  try {
    const stored = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (stored && typeof stored === 'object') {
      if (stored.written && typeof stored.written === 'object') saved.written = stored.written;
      if (stored.marks && typeof stored.marks === 'object') saved.marks = stored.marks;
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
    const written = Object.keys(saved.written).filter(k => String(saved.written[k]).trim()).length;
    const review = items.filter(it => saved.marks[it.n] === 'review');
    const got = items.filter(it => saved.marks[it.n] === 'got').length;
    countLabel.textContent = written + ' of ' + total + ' answered · ' + got + ' marked right';
    status.textContent = canSave
      ? 'Your answers are saved on this computer.'
      : 'Saving is off in this browser, so download your answers before you leave the page.';
    if (!review.length) {
      summary.hidden = true;
      summary.innerHTML = '';
      return;
    }
    summary.hidden = false;
    summary.innerHTML = '<h2>Come back to these</h2><ol class="sc-again">' +
      review.map(it => '<li><a href="#q' + it.n + '">Question ' + it.n + ' · ' + esc(it.lesson) + '</a></li>').join('') +
      '</ol>';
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

  board.addEventListener('click', event => {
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

  Object.keys(saved.marks).forEach(n => {
    const card = document.getElementById('q' + n);
    if (!card) return;
    card.querySelectorAll('[data-mark]').forEach(button => {
      button.setAttribute('aria-pressed', saved.marks[n] === button.dataset.mark ? 'true' : 'false');
    });
    card.classList.toggle('needs', saved.marks[n] === 'review');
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

  document.getElementById('sc-print').addEventListener('click', () => window.print());

  document.getElementById('sc-download').addEventListener('click', () => {
    const lines = ['Cells and Systems Unit Review', 'Grade 8 Science', ''];
    let index = 0;
    LESSONS.forEach((lesson, i) => {
      lines.push('Lesson ' + (i + 1) + ': ' + lesson.title, '');
      lesson.qs.forEach(item => {
        index += 1;
        lines.push(index + '. ' + item.q.replace(/<[^>]+>/g, ''));
        lines.push(String(saved.written[index] || '').trim() || '[blank]');
        if (saved.marks[index] === 'review') lines.push('(marked: needs another look)');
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
    saved = { written: {}, marks: {} };
    store();
    board.querySelectorAll('.sc-write').forEach(field => {
      field.value = '';
      field.dispatchEvent(new Event('input'));
    });
    board.querySelectorAll('[data-mark]').forEach(b => b.setAttribute('aria-pressed', 'false'));
    board.querySelectorAll('.sc-q').forEach(c => c.classList.remove('needs'));
    paint();
  });

  paint();
})();
