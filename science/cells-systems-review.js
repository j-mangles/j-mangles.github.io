/* Cells and Systems self-check. Questions follow the unit review sheet, Topics 1 to 7. */
(() => {
  'use strict';

  const TOPICS = [
    { n: 1, title: 'Topic 1 · Introduction to Cells', qs: [
      { q: 'What is biology? What does the word <em>cell</em> mean in biology?',
        a: '<p>Biology is the scientific study of living things. A cell is the smallest unit that can carry out the functions of life, and every living thing is built from them.</p>' },
      { q: 'List the four points of cell theory.',
        a: '<ul><li>All living things are made of one or more cells.</li><li>The cell is the basic unit of structure and function in living things.</li><li>All cells come from cells that already exist.</li><li>Cells carry hereditary information (DNA) that is passed on when the cell divides.</li></ul>' },
      { q: 'What is the difference between unicellular and multicellular life? Name examples of each.',
        a: '<p>A unicellular organism is one single cell that does every job needed to stay alive, such as bacteria, amoeba, paramecium and yeast. A multicellular organism is made of many cells that each do a specialized job, such as humans, trees, mushrooms and dogs.</p>' },
      { q: 'What are organelles?',
        a: '<p>Structures inside a cell that each do a specific job, the way organs do specific jobs in your body.</p>' },
      { q: 'Describe each of these organelles: nucleus, mitochondria, cell membrane, cell wall, chloroplast, cytoplasm, vacuole, endoplasmic reticulum, Golgi apparatus.',
        a: '<ul><li><b>Nucleus</b> — the control centre; holds the cell’s DNA.</li><li><b>Mitochondria</b> — release usable energy from glucose through cellular respiration.</li><li><b>Cell membrane</b> — the selectively permeable boundary that controls what enters and leaves.</li><li><b>Cell wall</b> — a rigid layer outside the membrane in plant and fungal cells; gives support and shape.</li><li><b>Chloroplast</b> — where photosynthesis happens; holds chlorophyll. Plant cells only.</li><li><b>Cytoplasm</b> — the jelly-like fluid that fills the cell and holds the organelles.</li><li><b>Vacuole</b> — storage for water, food and waste. Plant cells have one large one.</li><li><b>Endoplasmic reticulum</b> — passageways that move materials around inside the cell.</li><li><b>Golgi apparatus</b> — packages materials and ships them out of the cell.</li></ul>' },
      { q: 'Name two organelles found in plant cells but not animal cells.',
        a: '<p>The cell wall and chloroplasts. Plant cells also hold one large central vacuole instead of several small ones.</p>' },
      { q: 'Which two types of organisms have cell walls, and what are the walls made of?',
        a: '<p>Plants, with cell walls made of cellulose, and fungi, with cell walls made of chitin.</p>' }
    ]},
    { n: 2, title: 'Topic 2 · Cellular Resources and Transport', qs: [
      { q: 'Cell membranes are <b>selectively permeable</b>. What does that mean?',
        a: '<p>The membrane lets some substances through and blocks others. It is not a sealed wall and not an open door, and that is how the cell keeps the right conditions inside.</p>' },
      { q: 'Name and explain the three main types of passive transport.',
        a: '<ul><li><b>Simple diffusion</b> — particles move straight through the membrane, high concentration to low.</li><li><b>Facilitated diffusion</b> — particles that cannot cross on their own pass through a protein channel, still high to low.</li><li><b>Osmosis</b> — the diffusion of water across the membrane, high water concentration to low.</li></ul><p>All three are passive, so the cell spends no energy on them.</p>' },
      { q: 'Explain active transport through the cell membrane. How is it different from passive transport?',
        a: '<p>Active transport uses the cell’s energy to move particles from low concentration to high, the opposite direction to diffusion. Passive transport costs the cell nothing and only moves particles high to low.</p>' },
      { q: 'What is metabolism?',
        a: '<p>All of the chemical reactions happening in a cell or an organism, both the ones that build things up and the ones that break things down.</p>' },
      { q: 'Photosynthesis: what is it, where in the cell does it happen, which organisms do it, and what are the inputs and outputs?',
        a: '<p>Photosynthesis uses light energy to make glucose. It happens in the chloroplasts, and plants, algae and some bacteria do it.</p><p><b>In:</b> carbon dioxide, water and light energy. <b>Out:</b> glucose and oxygen.</p>' },
      { q: 'Cellular respiration: what is it, where in the cell does it happen, which organisms do it, and what are the inputs and outputs?',
        a: '<p>Cellular respiration releases usable energy from glucose. It happens in the mitochondria, and every living thing does it, plants included.</p><p><b>In:</b> glucose and oxygen. <b>Out:</b> usable energy, carbon dioxide and water.</p>' },
      { q: 'Why does pH matter to a cell?',
        a: '<p>The reactions a cell depends on only work properly within a narrow pH range. If the inside of the cell becomes too acidic or too basic, those reactions slow down or stop, so the cell has to keep its pH balanced.</p>' }
    ]},
    { n: 3, title: 'Topic 3 · Cellular Reproduction', qs: [
      { q: 'How do cells reproduce, and why do organisms need to make new cells?',
        a: '<p>A cell copies its DNA and then divides into two identical cells. Organisms need new cells to grow, to replace cells that die and to repair injuries.</p>' },
      { q: 'What is cancer? Explain how it works.',
        a: '<p>Cancer is uncontrolled cell division. Damage to a cell’s DNA means it no longer responds to the signals that tell it to stop dividing. Those cells keep multiplying, build up into a tumour and crowd out or interfere with healthy tissue.</p>' },
      { q: 'What are carcinogens? Give at least two examples.',
        a: '<p>A carcinogen is anything that damages DNA in a way that can lead to cancer. Examples include tobacco smoke, UV radiation, asbestos, radon gas, certain chemicals, and radiation used in treatment.</p>' }
    ]},
    { n: 4, title: 'Topic 4 · Specialized Cells', qs: [
      { q: 'Explain three advantages of multicellularity.',
        a: '<ul><li>Cells can specialize and divide up the work, so each job is done better.</li><li>The organism can grow far larger than a single cell could.</li><li>Worn out or damaged cells can be replaced, so the organism lives longer and can recover from injury.</li></ul>' },
      { q: 'What is cell differentiation?',
        a: '<p>The process where an unspecialized cell develops into a particular type of cell with a specific job, such as a muscle cell, a nerve cell or a red blood cell.</p>' },
      { q: 'What are stem cells? Explain at least two examples of stem cell treatments.',
        a: '<p>Stem cells are unspecialized cells that can divide and become other cell types. Embryonic stem cells can become almost any kind of cell, while tissue-specific stem cells can only become certain kinds.</p><p>Treatments include bone marrow transplants that rebuild blood cells for patients with leukemia, and skin grown for grafts on burn patients.</p>' },
      { q: 'What is the difference between primary products and secondary products in plant cells?',
        a: '<p>Primary products are the substances a plant makes to stay alive and grow, such as glucose and proteins. Secondary products are not needed for basic survival. They do jobs like defending the plant or attracting pollinators, and many are useful to people as medicines, flavours and dyes.</p>' },
      { q: 'What is special about some cells in the Pacific yew tree, and who knew about its properties first?',
        a: '<p>The Pacific yew makes a secondary product called taxol, which stops cells from dividing, so it became a cancer treatment. Indigenous peoples of the Pacific Northwest used the yew medicinally long before Western scientists isolated taxol.</p>' }
    ]},
    { n: 5, title: 'Topic 5 · Levels of Biological Organization', qs: [
      { q: 'Name the five levels of biological organization from smallest to largest, and define each one.',
        a: '<ul><li><b>Cell</b> — the smallest unit that can perform the functions of life.</li><li><b>Tissue</b> — many similar cells working together for one purpose.</li><li><b>Organ</b> — a distinct structure made of tissues that performs a specific function.</li><li><b>Organ system</b> — a group of organs working together for one purpose.</li><li><b>Organism</b> — one whole individual living thing.</li></ul>' },
      { q: 'State the function of each type of animal tissue: connective, epithelial, muscle, nervous.',
        a: '<ul><li><b>Connective</b> — supports, joins and protects other tissues. Bone, blood, fat and tendon.</li><li><b>Epithelial</b> — covers and lines surfaces inside and out, such as skin and the lining of the gut.</li><li><b>Muscle</b> — contracts to produce movement.</li><li><b>Nervous</b> — carries electrical signals around the body.</li></ul>' },
      { q: 'What are vascular tissues in plants? Name and define the two types.',
        a: '<p>Vascular tissues are the transport tissues of a plant. <b>Xylem</b> carries water and minerals up from the roots. <b>Phloem</b> carries the sugars made in the leaves to the rest of the plant.</p>' },
      { q: 'What is homeostasis?',
        a: '<p>Keeping conditions inside the body steady, such as temperature, water, pH and sugar levels, even while conditions outside the body change.</p>' }
    ]},
    { n: 6, title: 'Topic 6 · Systems of the Human Body', qs: [
      { q: 'Digestive system: what does it do, and what are its major organs?',
        a: '<p>It breaks food down into nutrients small enough to be absorbed into the blood. Major organs: mouth, esophagus, stomach, small intestine and large intestine, with help from the liver and pancreas.</p>' },
      { q: 'Respiratory system: what does it do, and what are its major organs?',
        a: '<p>It brings oxygen into the body and removes carbon dioxide. Major organs: nose and mouth, trachea, bronchi, lungs and diaphragm.</p>' },
      { q: 'Nervous system: what does it do, and what are its major organs?',
        a: '<p>It senses what is happening and sends signals that control the body. The central nervous system is the brain and spinal cord. The peripheral nervous system is the nerves running through the rest of the body.</p>' },
      { q: 'Immune system: what does it do, and what are its major parts?',
        a: '<p>It defends the body against pathogens, using white blood cells, lymph nodes and vessels, the spleen and bone marrow.</p>' },
      { q: 'Circulatory system: what does it do, and what are its major organs?',
        a: '<p>It transports oxygen, nutrients, wastes and heat around the body. Major parts: the heart, the blood vessels and the blood.</p>' },
      { q: 'What does the integumentary system do?',
        a: '<p>Skin, hair and nails form the body’s outer barrier. It keeps pathogens and water out, senses touch, and helps control body temperature through sweating and blood flow near the surface.</p>' }
    ]},
    { n: 7, title: 'Topic 7 · The Human Circulatory System', qs: [
      { q: 'Name the three kinds of blood vessels and state the function of each.',
        a: '<ul><li><b>Arteries</b> — carry blood away from the heart; thick muscular walls.</li><li><b>Veins</b> — carry blood back to the heart; thinner walls with valves.</li><li><b>Capillaries</b> — one cell thick, where oxygen, nutrients and wastes are exchanged with the body’s cells.</li></ul><p class="sc-watch">Watch the exception: the pulmonary artery carries deoxygenated blood and the pulmonary vein carries oxygenated blood. The name depends on direction, not on oxygen.</p>' },
      { q: 'How do the circulatory and respiratory systems work together?',
        a: '<p>Oxygen enters the lungs and crosses into the blood in the capillaries around the alveoli. The heart pumps that oxygen-rich blood to the body’s cells, which use it for cellular respiration. The blood then carries the carbon dioxide they produce back to the lungs to be breathed out.</p>' },
      { q: 'How does the body maintain homeostasis for body temperature?',
        a: '<p>When it is too hot, blood vessels near the skin widen so heat escapes, and sweat evaporates to cool the body. When it is too cold, those vessels narrow to hold heat in the core, and shivering generates more heat.</p>' },
      { q: 'How does the body maintain water and salt balance?',
        a: '<p>The kidneys filter the blood and adjust how much water leaves as urine, more when you have had plenty and less when you are low. Thirst brings more water in, and some water and salt also leave through sweat.</p>' },
      { q: 'Name the four components of blood, state what each does, and give the rough percentage of a blood sample each makes up.',
        a: '<ul><li><b>Plasma, about 55%</b> — the liquid part; carries everything else, plus nutrients, wastes and heat.</li><li><b>Red blood cells, about 45%</b> — carry oxygen using hemoglobin.</li><li><b>White blood cells, under 1%</b> — fight infection.</li><li><b>Platelets, under 1%</b> — clot the blood to stop bleeding.</li></ul>' },
      { q: 'Describe a red blood cell: its shape, where it is made and how long it lasts.',
        a: '<p>It is a flat disc pinched in on both sides, with no nucleus. That shape gives it more surface area for carrying oxygen and lets it squeeze through capillaries. Red blood cells are made in the bone marrow and last about 120 days.</p>' }
    ]}
  ];

  const board = document.getElementById('sc-board');
  if (!board) return;

  let total = 0;
  TOPICS.forEach(topic => {
    const section = document.createElement('section');
    section.className = 'sc-topic';
    section.dataset.topic = String(topic.n);
    const head = document.createElement('h2');
    head.textContent = topic.title;
    const meta = document.createElement('p');
    meta.className = 'meta';
    meta.textContent = topic.qs.length + ' questions';
    section.append(head, meta);

    topic.qs.forEach(item => {
      total += 1;
      const id = 'q' + total;
      const card = document.createElement('div');
      card.className = 'sc-q';
      card.innerHTML =
        '<button class="sc-tick" type="button" data-id="' + id + '" aria-pressed="false"></button>' +
        '<div class="sc-body">' +
          '<p class="sc-ask"><b>' + total + '.</b>' + item.q + '</p>' +
          '<button class="sc-show" type="button" aria-expanded="false">Show answer</button>' +
          '<div class="sc-ans" hidden>' + item.a + '</div>' +
        '</div>';
      card.querySelector('.sc-tick').setAttribute('aria-label', 'Mark question ' + total + ' as known');
      section.appendChild(card);
    });
    board.appendChild(section);
  });

  const totalLabel = document.getElementById('sc-total');
  if (totalLabel) totalLabel.textContent = String(total);

  const KEY = 'sci-cells-systems-review-v1';
  let known = {};
  try { known = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (err) { known = {}; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(known)); } catch (err) { /* private mode */ } };

  const countLabel = document.getElementById('sc-count');
  function paintCount() {
    const done = Object.keys(known).filter(k => known[k]).length;
    countLabel.textContent = done + ' of ' + total + ' ticked';
  }

  board.querySelectorAll('.sc-tick').forEach(tick => {
    const id = tick.dataset.id;
    const set = on => {
      tick.setAttribute('aria-pressed', on ? 'true' : 'false');
      tick.textContent = on ? '✓' : '';
    };
    set(!!known[id]);
    tick.addEventListener('click', () => {
      known[id] = !known[id];
      if (!known[id]) delete known[id];
      set(!!known[id]);
      save();
      paintCount();
    });
  });
  paintCount();

  board.addEventListener('click', event => {
    const button = event.target.closest('.sc-show');
    if (!button) return;
    const answer = button.nextElementSibling;
    const open = answer.hasAttribute('hidden');
    answer.toggleAttribute('hidden', !open);
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
    button.textContent = open ? 'Hide answer' : 'Show answer';
  });

  const tools = document.getElementById('sc-tools');
  tools.querySelectorAll('[data-topic]').forEach(button => {
    button.addEventListener('click', () => {
      tools.querySelectorAll('[data-topic]').forEach(b => b.setAttribute('aria-pressed', 'false'));
      button.setAttribute('aria-pressed', 'true');
      const pick = button.dataset.topic;
      board.querySelectorAll('.sc-topic').forEach(section => {
        section.hidden = !(pick === 'all' || section.dataset.topic === pick);
      });
    });
  });

  let allOpen = false;
  const allButton = document.getElementById('sc-all');
  allButton.addEventListener('click', () => {
    allOpen = !allOpen;
    board.querySelectorAll('.sc-ans').forEach(a => a.toggleAttribute('hidden', !allOpen));
    board.querySelectorAll('.sc-show').forEach(b => {
      b.setAttribute('aria-expanded', allOpen ? 'true' : 'false');
      b.textContent = allOpen ? 'Hide answer' : 'Show answer';
    });
    allButton.textContent = allOpen ? 'Hide all answers' : 'Show all answers';
  });

  document.getElementById('sc-clear').addEventListener('click', () => {
    known = {};
    save();
    board.querySelectorAll('.sc-tick').forEach(tick => {
      tick.setAttribute('aria-pressed', 'false');
      tick.textContent = '';
    });
    paintCount();
  });
})();
