/* Question bank for the Cells and Systems unit review.
   Every lesson in the unit, mixing multiple choice, diagram work and written answers.
   t: "mc" needs options and c (index of the correct one) and why.
   t: "write" needs a (the model answer).
   img: a figure from the lesson, with the lesson's own caption and credit. */
window.CellsReviewBank = [
{ id: 'theory', title: 'Cell Theory and Cell Size', qs: [
  { t: 'mc', q: 'Robert Hooke gave us the word <em>cell</em> after looking at a thin slice of cork. What was he actually looking at?',
    img: { src: 'img/hooke.jpg', cap: 'A modern portrait of Robert Hooke. No portrait of him from his own lifetime survives. Image from the lesson slides.' },
    options: ['Living plant cells dividing', 'The empty boxes left behind by dead cell walls', 'Bacteria growing on the cork', 'The nucleus of a single large cell'],
    c: 1,
    why: 'Cork is dead. What Hooke saw were the empty boxes left by the cell walls, and they reminded him of the small rooms, or cells, that monks lived in.' },
  { t: 'write', q: 'Write the four points of cell theory in your own words.',
    a: '<ul><li>All living things are made of one or more cells.</li><li>The cell is the basic unit of structure and function in a living thing.</li><li>All cells come from cells that already exist.</li><li>Cells carry hereditary information (DNA) that is passed on when they divide.</li></ul>' },
  { t: 'mc', q: 'Each step on this scale is ten times larger than the one before. Which unit do we use for the size of most cells?',
    img: { src: 'img/scale.jpg', cap: 'Relative sizes, from atoms to an adult human, on a scale where each step is 10 times bigger. Image from the lesson slides.' },
    options: ['Millimetres (mm)', 'Centimetres (cm)', 'Micrometres (µm)', 'Metres (m)'],
    c: 2,
    why: 'Most cells are only a few micrometres across. Measuring them in millimetres would mean writing tiny decimals every time.' },
  { t: 'write', q: 'A classmate says that when a cut heals, new cells appear out of nothing. Use cell theory to correct them.',
    a: '<p>Cells only come from cells that already exist. The skin cells around the cut copy their DNA and divide, and those new cells fill the gap. Nothing is created from nothing.</p>' }
]},

{ id: 'plant', title: 'Plant Cells and Their Organelles', qs: [
  { t: 'write', q: 'Name the six lettered parts of this plant cell, then say which of them an animal cell would not have.',
    svg: 'plant',
    a: '<p>An animal cell has no cell wall, no chloroplasts and no large central vacuole.</p>' },
  { t: 'mc', q: 'Part A in that diagram is made of one particular material. Which one?',
    options: ['Chitin', 'Cellulose', 'Protein', 'Starch'],
    c: 1,
    why: 'Plant cell walls are made of cellulose. Fungi also have cell walls, but theirs are made of chitin.' },
  { t: 'match', q: 'Match each plant cell part to what it does.',
    pairs: [
      ['Cell wall', 'Gives the cell its shape and holds it rigid'],
      ['Chloroplast', 'Carries out photosynthesis'],
      ['Central vacuole', 'Stores water and keeps the cell firm'],
      ['Nucleus', 'Holds the DNA and controls the cell'],
      ['Cell membrane', 'Controls what enters and leaves the cell'],
      ['Cytoplasm', 'The jelly-like fluid the organelles sit in']
    ] },
  { t: 'write', q: 'A plant is left in a dark closet for two weeks. It turns pale and stops growing. Explain what has happened, using chloroplasts and photosynthesis.',
    a: '<p>Photosynthesis needs light. In the dark the chloroplasts cannot make glucose, so the plant runs out of the sugar it needs for energy and growth. The chlorophyll in the leaves also breaks down without being replaced, which is why the colour fades.</p>' },
  { t: 'mc', q: 'A houseplant that has not been watered for a week is drooping. What is happening in its cells?',
    options: ['The cell walls have dissolved', 'The chloroplasts have stopped making chlorophyll', 'The vacuoles have lost water, so they no longer push out against the cell walls', 'The cells have divided too many times'],
    c: 2,
    why: 'A full vacuole presses outward on the cell wall and keeps the cell firm. Lose the water and you lose the pressure, so the plant wilts. The wall itself is still there.' }
]},

{ id: 'animal', title: 'Animal Cells and Their Organelles', qs: [
  { t: 'write', q: 'Name the six lettered parts of this animal cell, and give the job of any three of them.',
    svg: 'animal',
    a: '<p>Jobs: the membrane controls what enters and leaves, the nucleus holds the DNA and controls the cell, the nucleolus sits inside the nucleus, the mitochondria release usable energy from glucose, the rough ER moves materials around inside the cell and carries the ribosomes that build proteins, and the Golgi packages materials and ships them out.</p>' },
  { t: 'mc', q: 'You are looking at a diagram and see a stack of separate flattened sacs near the nucleus. Which organelle is it?',
    options: ['Endoplasmic reticulum', 'Golgi apparatus', 'Mitochondrion', 'Vacuole'],
    c: 1,
    why: 'The Golgi apparatus is a stack of separate sacs. The endoplasmic reticulum is one folded, connected network spreading out from the nucleus.' },
  { t: 'match', q: 'Match each organelle to its job.',
    pairs: [
      ['Nucleus', 'Holds the DNA and controls the cell'],
      ['Mitochondrion', 'Releases usable energy from glucose'],
      ['Cell membrane', 'Controls what enters and leaves'],
      ['Golgi apparatus', 'Packages materials and ships them out'],
      ['Rough endoplasmic reticulum', 'Moves materials around and carries ribosomes'],
      ['Lysosome', 'Breaks down waste and worn-out parts']
    ] },
  { t: 'write', q: 'A muscle cell contains far more mitochondria than a skin cell. Explain why that makes sense.',
    a: '<p>Muscle cells contract, which takes a lot of energy. More mitochondria means more cellular respiration happening at once, so the cell can release the energy it needs. A skin cell does far less work, so it needs fewer.</p>' },
  { t: 'mc', q: 'Which organelle would a cell be unable to survive without if it needed to release energy from glucose?',
    options: ['Golgi apparatus', 'Nucleus', 'Mitochondria', 'Cytoplasm'],
    c: 2,
    why: 'Cellular respiration happens in the mitochondria. That is where the energy stored in glucose is released in a form the cell can use.' }
]},

{ id: 'transport', title: 'The Cell Membrane and Transport', qs: [
  { t: 'mc', q: 'Look at the three processes in this diagram. Which one needs the cell to spend energy?',
    img: { src: 'img/transport.jpg', cap: 'Simple diffusion, facilitated diffusion through proteins, and active transport using ATP. Image from the lesson slides.' },
    options: ['Simple diffusion', 'Facilitated diffusion', 'Active transport', 'All three cost the same energy'],
    c: 2,
    why: 'Active transport pushes particles from low concentration to high, against the direction they would drift on their own, so it costs ATP. Both kinds of diffusion go with the difference and are free.' },
  { t: 'write', q: 'Name the three types of passive transport and explain how each one moves material.',
    a: '<ul><li><b>Simple diffusion</b> — particles pass straight through the membrane, high concentration to low.</li><li><b>Facilitated diffusion</b> — particles that cannot cross on their own pass through a protein channel, still high to low.</li><li><b>Osmosis</b> — water moves across the membrane, from where there is more water to where there is less.</li></ul>' },
  { t: 'match', q: 'Match each transport term to what it means.',
    pairs: [
      ['Simple diffusion', 'Particles pass straight through, high concentration to low'],
      ['Facilitated diffusion', 'Particles pass through a protein channel, high to low'],
      ['Osmosis', 'Water crosses toward the side with less water'],
      ['Active transport', 'The cell spends energy to move particles low to high'],
      ['Selectively permeable', 'Lets some substances through and blocks others']
    ] },
  { t: 'write', q: 'Use this diagram to explain which way the water moves and why.',
    img: { src: 'img/osmosis.jpg', cap: 'Osmosis: water moves across the membrane toward the side with more dissolved solute. Image from the lesson slides.' },
    a: '<p>Water moves toward the side with more dissolved solute, because that side has less water. Water keeps crossing the membrane until the concentration is even on both sides. The solute particles are too large to cross, so only the water moves.</p>' },
  { t: 'mc', q: 'A potato strip is left in salt water for an hour and comes out limp. Why?',
    options: ['Salt moved into the cells and broke the cell walls', 'Water moved out of the cells by osmosis, so they lost pressure', 'The cells used up their energy and stopped working', 'Water moved into the cells and made them swell'],
    c: 1,
    why: 'The salt water holds less water than the inside of the cells, so water moved out by osmosis. The vacuoles shrank and the cells lost the pressure holding them firm.' },
  { t: 'write', q: 'Explain what selectively permeable means, and compare it to something outside of science.',
    a: '<p>The membrane lets some substances through and keeps others out. It is like a door with someone checking who comes in, not a sealed wall and not an open doorway.</p>' }
]},

{ id: 'metabolism', title: 'Cellular Metabolism', qs: [
  { t: 'mc', q: 'Your stomach sits at about pH 2. Using this graph, which enzyme works well there?',
    img: { src: 'img/ph.jpg', cap: 'Activity of three enzymes across a range of pH values. Image from the lesson slides.' },
    options: ['Amylase', 'Pepsin', 'Trypsin', 'None of them work at pH 2'],
    c: 1,
    why: 'Pepsin peaks near pH 2, which is why it is the enzyme that works in the stomach. Amylase peaks near 7 and trypsin near 8.' },
  { t: 'write', q: 'Using the same graph, describe what happens to amylase as the pH drops from 7 to 3, and explain why that matters to a cell.',
    a: '<p>Amylase activity peaks near pH 7 and falls away sharply as the pH drops, so by pH 3 it is barely working. It matters because each enzyme speeds up a reaction the cell depends on. If the pH shifts out of range the enzyme stops working properly, the reaction slows or stops, and the cell cannot get what it needs.</p>' },
  { t: 'write', q: 'Photosynthesis: write the inputs, the outputs, where in the cell it happens and which organisms do it.',
    a: '<p><b>In:</b> carbon dioxide, water and light energy. <b>Out:</b> glucose and oxygen. It happens in the chloroplasts, and plants, algae and some bacteria do it.</p>' },
  { t: 'write', q: 'Cellular respiration: write the inputs, the outputs, where in the cell it happens and which organisms do it.',
    a: '<p><b>In:</b> glucose and oxygen. <b>Out:</b> usable energy, carbon dioxide and water. It happens in the mitochondria, and every living thing does it, plants included.</p>' },
  { t: 'mc', q: 'Photosynthesis and cellular respiration are often called mirror images. Which statement is correct?',
    options: ['Plants only do photosynthesis and animals only do cellular respiration', 'Plants do both, because making glucose is not the same as releasing the energy stored in it', 'Both happen in the chloroplasts', 'Cellular respiration uses light energy at night'],
    c: 1,
    why: 'The outputs of one are the inputs of the other, and a plant runs both. It makes glucose in the chloroplasts and then releases the energy from that glucose in the mitochondria.' }
]},

{ id: 'reproduction', title: 'Cell Division and Cancer', qs: [
  { t: 'mc', q: 'These onion root cells are in the middle of dividing. What are the dark threads?',
    img: { src: 'img/onion-dividing.jpg', cap: 'Onion root cells dividing. The dark threads are copies of DNA being separated into two new cells. Image from the lesson slides.' },
    options: ['Cell walls forming', 'Copies of DNA being pulled into the two new cells', 'Chloroplasts lining up', 'Water moving in by osmosis'],
    c: 1,
    why: 'Before a cell divides it copies its DNA, and those copies are separated so each new cell gets a full set.' },
  { t: 'write', q: 'Explain how cancer develops, starting from damage to a cell’s DNA.',
    a: '<p>Something damages the DNA that controls when a cell divides. The cell stops responding to the signals telling it to stop, so it keeps dividing. The copies carry the same damage and keep dividing too, they build up into a tumour, and they crowd out or interfere with healthy tissue.</p>' },
  { t: 'mc', q: 'Which of these is the best definition of a carcinogen?',
    options: ['A cell that divides out of control', 'Any substance that is poisonous to humans', 'Anything that damages DNA in a way that can lead to cancer', 'A treatment that kills cancer cells'],
    c: 2,
    why: 'A carcinogen causes the DNA damage that can start cancer. Tobacco smoke, UV radiation, asbestos and radon gas are all examples.' },
  { t: 'write', q: 'Radium was sold in household and beauty products. Explain what went wrong, and what the dial painters show about using something before its effects are understood.',
    img: { src: 'img/radium.jpg', cap: 'Left: dial painters at a U.S. radium factory, about 1922. Right: a 1921 ad for "Undark" radium paint. Image from the lesson slides.' },
    a: '<p>Radium is radioactive and damages DNA, but it was advertised as healthy before anyone understood that. The dial painters pointed their brushes with their lips and swallowed radium every day, and many became seriously ill. They were harmed by a risk they had no way of knowing about, which is why a product needs to be tested, and the results shared honestly, before people are exposed to it.</p>' }
]},

{ id: 'specialized', title: 'Specialized Cells and Stem Cells', qs: [
  { t: 'mc', q: 'One of the cells in this image is long and branching, shaped for carrying signals across the body. Which type is it?',
    img: { src: 'img/specialized.jpg', cap: 'Specialized cells: cheek (epithelial), blood, muscle and nerve cells. Images from the lesson slides.' },
    options: ['Cheek cell', 'Red blood cell', 'Muscle cell', 'Nerve cell'],
    c: 3,
    why: 'A nerve cell has long branching extensions so signals can travel a long way. Its shape matches its job, which is what specialization means.' },
  { t: 'write', q: 'Explain three advantages of being multicellular.',
    a: '<ul><li>Cells can specialize and divide up the work, so each job is done better.</li><li>The organism can grow far larger than one cell could.</li><li>Damaged or worn out cells can be replaced, so the organism lives longer and can recover from injury.</li></ul>' },
  { t: 'mc', q: 'A patient needs a treatment that rebuilds their blood cells. Which kind of stem cell is used, and why?',
    img: { src: 'img/stem-cells.jpg', cap: 'A colony of human embryonic stem cells (the dense patch) growing in a lab dish. Image from the lesson slides.' },
    options: ['Embryonic stem cells, because they are the only stem cells that exist', 'Tissue-specific stem cells from bone marrow, because those already become blood cells', 'Specialized muscle cells, because they divide quickly', 'No stem cells are involved in blood treatments'],
    c: 1,
    why: 'Bone marrow holds tissue-specific stem cells that become blood cells, which is what a bone marrow transplant replaces. Embryonic stem cells can become almost any cell type, but they are not what this treatment uses.' },
  { t: 'write', q: 'Explain what a secondary product is, what taxol from the Pacific yew does, and who knew about the yew as a medicine first.',
    img: { src: 'img/yew.jpg', cap: 'Bark being stripped from a Pacific yew. Paclitaxel (taxol) was first made from this bark. Image from the lesson slides.' },
    a: '<p>A secondary product is something a plant makes that it does not need for basic survival, often for defence. Taxol stops cells from dividing, which is why it became a cancer treatment. Indigenous peoples of the Pacific Northwest used the yew medicinally long before Western scientists isolated taxol.</p>' }
]},

{ id: 'levels', title: 'Levels of Organization', qs: [
  { t: 'mc', q: 'Using this diagram, which list is in order from smallest to largest?',
    img: { src: 'img/levels.jpg', cap: 'The five levels: cell, tissue, organ, organ system, organism. Image from the lesson slides.' },
    options: ['Cell, organ, tissue, organ system, organism', 'Tissue, cell, organ, organism, organ system', 'Cell, tissue, organ, organ system, organism', 'Organ, organ system, tissue, cell, organism'],
    c: 2,
    why: 'Cells make tissues, tissues make organs, organs make organ systems, and the systems together make the organism.' },
  { t: 'write', q: 'Name the four types of animal tissue shown here and state what each one does.',
    img: { src: 'img/tissues.jpg', cap: 'The four tissue types in the body. OpenStax Anatomy and Physiology, CC BY.' },
    a: '<ul><li><b>Connective</b> — supports, joins and protects. Bone, blood, fat and tendon.</li><li><b>Epithelial</b> — covers and lines surfaces, inside and out.</li><li><b>Muscle</b> — contracts to produce movement.</li><li><b>Nervous</b> — carries electrical signals around the body.</li></ul>' },
  { t: 'write', q: 'Use the heart to show three of the levels of organization in order.',
    img: { src: 'img/organs.jpg', cap: 'Three organs: lungs, liver and heart. NIAID NIH BioArt, public domain.' },
    a: '<p>Muscle cells are the cells. Many of them together make muscle tissue. That tissue, with other tissues, makes the heart, which is an organ. The heart together with the blood vessels and blood makes the circulatory system, and all the systems together make the organism.</p>' },
  { t: 'match', q: 'Match each type of animal tissue to its function.',
    pairs: [
      ['Connective', 'Supports, joins and protects other tissues'],
      ['Epithelial', 'Covers and lines surfaces, inside and out'],
      ['Muscle', 'Contracts to produce movement'],
      ['Nervous', 'Carries electrical signals around the body']
    ] },
  { t: 'mc', q: 'Which of these is the best example of homeostasis?',
    options: ['A plant growing toward a window', 'Shivering when you are cold, until your temperature comes back up', 'A cell dividing to replace a damaged one', 'Food being broken down in the stomach'],
    c: 1,
    why: 'Homeostasis is keeping conditions inside the body steady while conditions outside change. Shivering generates heat to bring your temperature back to normal.' }
]},

{ id: 'systems', title: 'Systems of the Human Body', qs: [
  { t: 'write', q: 'Using this diagram, list the organs a bite of bread passes through in order, and say where most of it is absorbed.',
    img: { src: 'img/digestive.jpg', cap: 'The digestive system. Mariana Ruiz (LadyofHats), public domain.' },
    a: '<p>Mouth, esophagus, stomach, small intestine, large intestine. The liver and pancreas help along the way without the food passing through them. Most absorption of nutrients happens in the small intestine.</p>' },
  { t: 'mc', q: 'Trace the path of a breath of air on this diagram. Which order is right?',
    img: { src: 'img/respiratory.jpg', cap: 'The respiratory system. Public domain, Wikimedia Commons.' },
    options: ['Nose, bronchi, trachea, lungs', 'Nose, trachea, bronchi, lungs', 'Trachea, nose, lungs, bronchi', 'Lungs, trachea, bronchi, nose'],
    c: 1,
    why: 'Air enters through the nose or mouth, goes down the trachea, splits into the bronchi and reaches the lungs, where oxygen crosses into the blood.' },
  { t: 'mc', q: 'Which pair makes up the central nervous system?',
    img: { src: 'img/nervous.jpg', cap: 'The central and peripheral nervous system. OpenStax, CC BY.' },
    options: ['The brain and the spinal cord', 'The brain and the nerves in the arms and legs', 'The spinal cord and the skin', 'All the nerves in the body'],
    c: 0,
    why: 'The brain and spinal cord form the central nervous system, where signals are processed. The nerves running through the rest of the body are the peripheral nervous system.' },
  { t: 'match', q: 'Match each body system to its major organs.',
    pairs: [
      ['Digestive', 'Stomach, small intestine, large intestine'],
      ['Respiratory', 'Trachea, bronchi, lungs'],
      ['Nervous', 'Brain, spinal cord, nerves'],
      ['Circulatory', 'Heart, blood vessels, blood'],
      ['Integumentary', 'Skin, hair, nails']
    ] },
  { t: 'write', q: 'This is a slice through human skin. Name three jobs the integumentary system does.',
    img: { src: 'img/skin.jpg', cap: 'A slice through human skin. Don Bliss, National Cancer Institute, public domain.' },
    a: '<p>It keeps pathogens and water out, it senses touch, pressure and temperature, and it helps control body temperature through sweating and blood flow near the skin. It is also the largest organ of the body.</p>' }
]},

{ id: 'circulatory', title: 'The Circulatory System', qs: [
  { t: 'mc', q: 'Follow the blood through this heart. Which statement is correct?',
    img: { src: 'img/heart-flow.jpg', cap: 'Blood flow through the heart. Wapcaplet, CC BY-SA 3.0.' },
    options: ['Arteries carry blood toward the heart and veins carry it away', 'Arteries carry blood away from the heart and veins carry it back', 'Both arteries and veins carry blood away from the heart', 'Capillaries carry blood away from the heart'],
    c: 1,
    why: 'The name depends on direction. Arteries carry blood away from the heart, veins bring it back, and capillaries are the tiny vessels in between.' },
  { t: 'write', q: 'Arteries usually carry oxygen-rich blood, but the pulmonary artery does not. Explain why it is still called an artery.',
    a: '<p>The name depends on direction, not on oxygen. An artery carries blood away from the heart, and the pulmonary artery carries blood from the heart to the lungs, where it picks up oxygen. The pulmonary vein then brings that oxygen-rich blood back to the heart.</p>' },
  { t: 'match', q: 'Match each part of the blood or the circulatory system to its job.',
    pairs: [
      ['Plasma', 'The liquid that carries everything else'],
      ['Red blood cells', 'Carry oxygen using hemoglobin'],
      ['White blood cells', 'Fight infection'],
      ['Platelets', 'Clot the blood to stop bleeding'],
      ['Capillaries', 'Where exchange with the body\u2019s cells happens'],
      ['Aorta', 'Carries oxygen-rich blood from the heart to the body']
    ] },
  { t: 'mc', q: 'Capillary walls are only one cell thick. Why does that matter?',
    img: { src: 'img/capillary.jpg', cap: 'A capillary bed between an artery (red) and a vein (blue). OpenStax, CC BY.' },
    options: ['It makes blood travel faster through them', 'It lets oxygen, nutrients and wastes pass between the blood and the body’s cells', 'It keeps blood from clotting', 'It gives the capillary more strength than an artery'],
    c: 1,
    why: 'Exchange happens in the capillaries. A wall one cell thick is short enough for oxygen and nutrients to cross into the cells, and for wastes to cross back into the blood.' },
  { t: 'write', q: 'Name the four components of blood in this sample, say what each does, and give the rough percentage each makes up.',
    img: { src: 'img/blood.jpg', cap: 'Red blood cells, white blood cells and platelets under an electron microscope. Bruce Wetzel and Harry Schaefer, National Cancer Institute, public domain.' },
    a: '<ul><li><b>Plasma, about 55%</b> — the liquid part that carries everything else, plus nutrients, wastes and heat.</li><li><b>Red blood cells, about 45%</b> — carry oxygen using hemoglobin.</li><li><b>White blood cells, under 1%</b> — fight infection.</li><li><b>Platelets, under 1%</b> — clot the blood to stop bleeding.</li></ul>' },
  { t: 'write', q: 'This student jogged, then stopped and rested. Using the graph, say roughly how long the recovery took, then explain why the heart rate climbed in the first place and how the body cools down afterward.',
    img: { src: 'img/heart-rate.jpg', cap: 'One student’s heart rate before, during and after jogging. Image from the lesson slides.' },
    a: '<p>The heart rate starts near 70 beats per minute at rest, climbs above 140 during the jog, and then falls gradually, taking several minutes to get back near resting.</p><p>It climbed because the working muscle cells needed more oxygen and glucose for cellular respiration, so the heart pumped faster to deliver them and to carry carbon dioxide away. Afterwards the blood vessels near the skin widen so heat can escape, and sweat evaporates and cools the body. All of it is homeostasis: the body bringing conditions back to normal.</p>' }
]}
];
