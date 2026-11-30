/* Diagrams for the labelling practice: animal cell, plant cell, human heart.
   Each diagram is drawn from theme tokens so it works in light and dark mode.
   Blood colours match the Blood Flow model: oxygenated red, deoxygenated blue.
   targets: the numbered markers, in the order they are numbered on the diagram. */
(function (g) {
  'use strict';

  const OXY = '#D2414B';
  const DEOXY = '#4A73C9';

  const animal =
    '<ellipse cx="260" cy="190" rx="238" ry="162" fill="var(--soft)" stroke="var(--ink)" stroke-width="7"/>' +
    '<ellipse cx="260" cy="190" rx="226" ry="150" fill="none" stroke="var(--ink)" stroke-width="1.5" opacity=".35"/>' +
    // endoplasmic reticulum, folded bands with ribosome dots
    '<g fill="none" stroke="var(--ink)" stroke-width="4" opacity=".8">' +
      '<path d="M296 112q40 -16 78 4t74 6"/><path d="M300 134q40 -16 78 4t72 8"/><path d="M306 156q38 -15 74 4t66 10"/>' +
    '</g>' +
    '<g fill="var(--ink)" opacity=".55">' +
      '<circle cx="330" cy="104" r="3.4"/><circle cx="372" cy="110" r="3.4"/><circle cx="416" cy="118" r="3.4"/>' +
      '<circle cx="336" cy="126" r="3.4"/><circle cx="380" cy="133" r="3.4"/><circle cx="424" cy="142" r="3.4"/>' +
    '</g>' +
    // Golgi apparatus
    '<g fill="none" stroke="var(--ink)" stroke-width="5" opacity=".85">' +
      '<path d="M330 248q44 -22 92 -6"/><path d="M334 264q44 -22 88 -6"/><path d="M340 280q42 -21 82 -6"/>' +
    '</g>' +
    '<circle cx="432" cy="296" r="7" fill="none" stroke="var(--ink)" stroke-width="3"/>' +
    // mitochondrion
    '<g><ellipse cx="146" cy="92" rx="52" ry="27" fill="var(--paper)" stroke="var(--ink)" stroke-width="4"/>' +
      '<path d="M106 92q12 -16 24 0t24 0t24 0" fill="none" stroke="var(--ink)" stroke-width="3" opacity=".7"/></g>' +
    // vacuole
    '<circle cx="300" cy="320" r="26" fill="var(--paper)" stroke="var(--ink)" stroke-width="4"/>' +
    // nucleus
    '<circle cx="196" cy="208" r="74" fill="var(--paper)" stroke="var(--ink)" stroke-width="5"/>' +
    '<circle cx="196" cy="208" r="66" fill="none" stroke="var(--ink)" stroke-width="1.5" opacity=".45"/>' +
    '<circle cx="182" cy="196" r="24" fill="var(--ink)" opacity=".4"/>';

  const plant =
    '<rect x="14" y="14" width="492" height="352" rx="20" fill="var(--ink)" opacity=".13"/>' +
    '<rect x="14" y="14" width="492" height="352" rx="20" fill="none" stroke="var(--ink)" stroke-width="7"/>' +
    '<rect x="30" y="30" width="460" height="320" rx="13" fill="var(--soft)" stroke="var(--ink)" stroke-width="3"/>' +
    // central vacuole
    '<rect x="196" y="74" width="266" height="226" rx="44" fill="var(--paper)" stroke="var(--ink)" stroke-width="4"/>' +
    // chloroplasts
    '<g>' +
      '<ellipse cx="96" cy="286" rx="36" ry="19" fill="#3F8F5B" opacity=".55" stroke="var(--ink)" stroke-width="3"/>' +
      '<ellipse cx="172" cy="322" rx="36" ry="19" fill="#3F8F5B" opacity=".55" stroke="var(--ink)" stroke-width="3"/>' +
      '<ellipse cx="258" cy="330" rx="36" ry="19" fill="#3F8F5B" opacity=".55" stroke="var(--ink)" stroke-width="3"/>' +
      '<g stroke="var(--ink)" stroke-width="2.5" opacity=".6">' +
        '<path d="M84 286h24M166 322h24M250 330h24"/>' +
      '</g>' +
    '</g>' +
    // mitochondrion
    '<g><ellipse cx="124" cy="226" rx="44" ry="22" fill="var(--paper)" stroke="var(--ink)" stroke-width="4"/>' +
      '<path d="M90 226q10 -14 20 0t20 0t20 0" fill="none" stroke="var(--ink)" stroke-width="2.5" opacity=".7"/></g>' +
    // Golgi
    '<g fill="none" stroke="var(--ink)" stroke-width="4.5" opacity=".85">' +
      '<path d="M330 322q40 -18 80 -4"/><path d="M334 336q38 -17 76 -4"/>' +
    '</g>' +
    // nucleus
    '<circle cx="108" cy="124" r="62" fill="var(--paper)" stroke="var(--ink)" stroke-width="5"/>' +
    '<circle cx="108" cy="124" r="54" fill="none" stroke="var(--ink)" stroke-width="1.5" opacity=".45"/>' +
    '<circle cx="96" cy="114" r="20" fill="var(--ink)" opacity=".4"/>';

  const heart =
    // vessels first, so the muscle sits over their openings
    '<g fill="none" stroke-linecap="round">' +
      '<path d="M188 120V16" stroke="' + DEOXY + '" stroke-width="30"/>' +
      '<path d="M168 300q-18 50 -26 92" stroke="' + DEOXY + '" stroke-width="26"/>' +
      '<path d="M250 118q-16 -58 -76 -72 -34 -8 -58 6" stroke="' + DEOXY + '" stroke-width="26"/>' +
      '<path d="M312 108q10 -56 68 -62 48 -5 62 36 12 38 6 112" stroke="' + OXY + '" stroke-width="28"/>' +
      '<path d="M372 140q44 -12 86 -4" stroke="' + OXY + '" stroke-width="18"/>' +
      '<path d="M372 168q44 4 84 22" stroke="' + OXY + '" stroke-width="18"/>' +
      '<path d="M188 120V16" stroke="var(--ink)" stroke-width="32" opacity=".16"/>' +
    '</g>' +
    // heart muscle
    '<path d="M150 104c-40 24 -54 96 -24 168 26 62 96 100 148 76 62 -28 100 -112 86 -186 -10 -52 -58 -78 -112 -66 -34 8 -66 -10 -98 8z" ' +
      'fill="var(--soft)" stroke="var(--ink)" stroke-width="6"/>' +
    // chambers
    '<ellipse cx="202" cy="158" rx="48" ry="36" fill="' + DEOXY + '" opacity=".42" stroke="var(--ink)" stroke-width="3"/>' +
    '<ellipse cx="196" cy="262" rx="52" ry="60" fill="' + DEOXY + '" opacity=".42" stroke="var(--ink)" stroke-width="3"/>' +
    '<ellipse cx="318" cy="156" rx="44" ry="34" fill="' + OXY + '" opacity=".42" stroke="var(--ink)" stroke-width="3"/>' +
    '<ellipse cx="310" cy="258" rx="48" ry="62" fill="' + OXY + '" opacity=".42" stroke="var(--ink)" stroke-width="3"/>' +
    // septum and valves
    '<path d="M256 112q8 110 -2 212" fill="none" stroke="var(--ink)" stroke-width="6" opacity=".75"/>' +
    '<g fill="var(--paper)" stroke="var(--ink)" stroke-width="2.5">' +
      '<path d="M178 198l14 12 14 -12z"/><path d="M296 196l14 12 14 -12z"/>' +
    '</g>';

  g.LabelPractice = [
    {
      id: 'animal',
      name: 'Animal cell',
      hint: 'Seven parts. Two of them are inside the nucleus or make it up, so read the marker position carefully.',
      viewBox: '0 0 520 380',
      svg: animal,
      targets: [
        { x: 260, y: 32, label: 'Cell membrane' },
        { x: 232, y: 250, label: 'Nucleus' },
        { x: 182, y: 196, label: 'Nucleolus' },
        { x: 146, y: 92, label: 'Mitochondrion' },
        { x: 372, y: 133, label: 'Endoplasmic reticulum' },
        { x: 376, y: 266, label: 'Golgi apparatus' },
        { x: 300, y: 320, label: 'Vacuole' },
        { x: 110, y: 300, label: 'Cytoplasm' }
      ]
    },
    {
      id: 'plant',
      name: 'Plant cell',
      hint: 'Eight parts. Two of them are found in plant cells but not animal cells.',
      viewBox: '0 0 520 380',
      svg: plant,
      targets: [
        { x: 160, y: 22, label: 'Cell wall' },
        { x: 380, y: 46, label: 'Cell membrane' },
        { x: 330, y: 186, label: 'Central vacuole' },
        { x: 140, y: 152, label: 'Nucleus' },
        { x: 96, y: 114, label: 'Nucleolus' },
        { x: 172, y: 322, label: 'Chloroplast' },
        { x: 124, y: 226, label: 'Mitochondrion' },
        { x: 370, y: 330, label: 'Golgi apparatus' }
      ]
    },
    {
      id: 'heart',
      name: 'Human heart',
      hint: 'Eight parts. The heart is drawn as you would face it, so its right side is on your left. Blue is deoxygenated blood, red is oxygenated.',
      viewBox: '0 0 520 400',
      svg: heart,
      targets: [
        { x: 202, y: 158, label: 'Right atrium' },
        { x: 196, y: 272, label: 'Right ventricle' },
        { x: 318, y: 156, label: 'Left atrium' },
        { x: 310, y: 268, label: 'Left ventricle' },
        { x: 188, y: 46, label: 'Vena cava' },
        { x: 150, y: 62, label: 'Pulmonary artery' },
        { x: 418, y: 60, label: 'Aorta' },
        { x: 446, y: 150, label: 'Pulmonary vein' }
      ]
    }
  ];
})(window);
