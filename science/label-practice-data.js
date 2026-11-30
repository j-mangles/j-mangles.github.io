/* Diagrams for labelling practice and for the unit review's diagram questions:
   animal cell, plant cell, human heart. Drawn here as original SVG so the site
   carries no third-party figures, and so they stay sharp on a projector.
   Each diagram keeps its own light palette, like a printed figure, so it reads
   the same in light and dark mode.
   parts:  every labelled structure, numbered in order on the practice page.
   review: the subset lettered A onward for the unit review's diagram question. */
(function (g) {
  'use strict';

  const INK = '#2A3645';
  const OXY = '#D2414B';
  const DEOXY = '#4A73C9';

  function mito(cx, cy, rx, ry, fill, edge) {
    const step = (rx * 2 - 16) / 4;
    let cristae = '';
    for (let i = 0; i < 4; i++) {
      const x = cx - rx + 10 + step * i;
      cristae += '<path d="M' + x + ' ' + (cy - ry + 5) + 'q' + (step * 0.55) + ' ' + (ry * 0.9) +
        ' 0 ' + (ry * 1.8 - 10) + '" fill="none" stroke="' + edge + '" stroke-width="3.5" stroke-linecap="round"/>';
    }
    return '<g><ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry +
      '" fill="' + fill + '" stroke="' + edge + '" stroke-width="4"/>' + cristae + '</g>';
  }

  function chloroplast(cx, cy, rx, ry) {
    let grana = '';
    for (let i = -1; i <= 1; i++) {
      const x = cx + i * 18;
      grana += '<path d="M' + (x - 8) + ' ' + (cy - 8) + 'h16M' + (x - 8) + ' ' + cy + 'h16M' +
        (x - 8) + ' ' + (cy + 8) + 'h16" stroke="#1F5630" stroke-width="3.5" stroke-linecap="round"/>';
    }
    return '<g><ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry +
      '" fill="#5CA167" stroke="#2F6B3A" stroke-width="4"/>' + grana + '</g>';
  }

  function dots(list, fill, r) {
    return '<g fill="' + (fill || '#3B3350') + '">' +
      list.map(p => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (r || 3.6) + '"/>').join('') + '</g>';
  }

  /* ---------------------------------------------------------------- animal */
  const animal =
    '<path d="M62 236C62 128 154 58 302 52c150-6 274 62 278 180 5 118-108 192-270 192C164 424 62 344 62 236Z" ' +
      'fill="#DCEBF7" stroke="' + INK + '" stroke-width="9"/>' +
    '<path d="M76 236C76 138 160 72 302 66c142-6 260 60 264 170 4 110-102 180-256 180C168 416 76 338 76 236Z" ' +
      'fill="none" stroke="' + INK + '" stroke-width="2" opacity=".45"/>' +
    // smooth endoplasmic reticulum
    '<g fill="none" stroke="#6FB7DD" stroke-width="11" stroke-linecap="round">' +
      '<path d="M404 96q44 -30 86 -8t72 6"/><path d="M410 124q46 -28 88 -6t62 10"/>' +
    '</g>' +
    // rough endoplasmic reticulum
    '<g fill="none" stroke="#9C6FB8" stroke-width="10" stroke-linecap="round">' +
      '<path d="M352 136c28 20 24 54 2 70s-26 48 2 66"/>' +
      '<path d="M382 154c28 20 24 54 2 70s-26 48 2 66"/>' +
      '<path d="M146 168c-24 22 -20 52 0 68s-20 48 4 62"/>' +
    '</g>' +
    dots([[352, 140], [356, 176], [354, 212], [358, 248], [382, 158], [386, 194], [384, 230], [388, 266],
          [146, 172], [142, 206], [146, 240], [150, 274]], '#4A3B63') +
    // Golgi apparatus
    '<g fill="none" stroke="#EE8A52" stroke-width="11" stroke-linecap="round">' +
      '<path d="M418 290q52 -26 104 -8"/><path d="M424 312q50 -25 98 -8"/><path d="M432 334q46 -23 90 -8"/>' +
    '</g>' +
    '<g fill="#EE8A52"><circle cx="534" cy="356" r="9"/><circle cx="406" cy="276" r="8"/></g>' +
    // vacuoles
    '<g fill="#79C27E" stroke="#3F7F4B" stroke-width="3">' +
      '<ellipse cx="124" cy="166" rx="36" ry="23"/><ellipse cx="300" cy="104" rx="32" ry="21"/>' +
      '<ellipse cx="248" cy="358" rx="34" ry="22"/><ellipse cx="540" cy="212" rx="27" ry="19"/>' +
    '</g>' +
    // mitochondria
    mito(474, 208, 54, 27, '#E8614D', '#8E3528') +
    mito(140, 330, 48, 25, '#E8614D', '#8E3528') +
    mito(368, 356, 50, 25, '#E8614D', '#8E3528') +
    // lysosome and centrosome
    '<circle cx="196" cy="300" r="16" fill="#C05CB0" stroke="#7E3574" stroke-width="3"/>' +
    '<g stroke="#3C6FD1" stroke-width="4" stroke-linecap="round">' +
      '<circle cx="330" cy="156" r="9" fill="#3C6FD1"/>' +
      '<path d="M330 139v-12M330 173v12M313 156h-12M347 156h12M318 144l-9-9M342 168l9 9M342 144l9-9M318 168l-9 9"/>' +
    '</g>' +
    // free ribosomes
    dots([[96, 252], [108, 262], [92, 272], [118, 248], [316, 404], [330, 414], [344, 402], [320, 392],
          [520, 134], [532, 144], [516, 152]], '#3B3350', 4) +
    // nucleus
    '<circle cx="250" cy="208" r="90" fill="#F6DE72" stroke="#B8902A" stroke-width="8"/>' +
    '<circle cx="250" cy="208" r="80" fill="none" stroke="#B8902A" stroke-width="2" opacity=".5"/>' +
    '<circle cx="234" cy="192" r="35" fill="#E2567F" stroke="#A83158" stroke-width="3"/>';

  /* ----------------------------------------------------------------- plant */
  const plant =
    '<rect x="26" y="26" width="568" height="408" rx="30" fill="#A9C68F" stroke="#5F7D45" stroke-width="9"/>' +
    '<rect x="48" y="48" width="524" height="364" rx="22" fill="#EDF2D8" stroke="#86A65C" stroke-width="6"/>' +
    // central vacuole
    '<rect x="92" y="96" width="186" height="272" rx="74" fill="#E7F5FF" stroke="#6FA9CE" stroke-width="7"/>' +
    // smooth endoplasmic reticulum
    '<g fill="none" stroke="#8E7BC8" stroke-width="11" stroke-linecap="round">' +
      '<path d="M322 282q46 -24 92 -4"/><path d="M328 306q44 -23 88 -4"/>' +
    '</g>' +
    // rough endoplasmic reticulum
    '<g fill="none" stroke="#9C6FB8" stroke-width="10" stroke-linecap="round">' +
      '<path d="M520 112c28 22 32 60 10 84s-20 56 6 74"/>' +
      '<path d="M548 140c22 22 24 52 6 72s-16 46 6 62"/>' +
    '</g>' +
    dots([[520, 116], [524, 152], [520, 188], [524, 224], [548, 144], [552, 180], [548, 216]], '#4A3B63') +
    // Golgi apparatus
    '<g fill="none" stroke="#E9799B" stroke-width="11" stroke-linecap="round">' +
      '<path d="M434 332q50 -26 100 -8"/><path d="M440 354q48 -25 94 -8"/>' +
    '</g>' +
    '<circle cx="546" cy="376" r="9" fill="#E9799B"/>' +
    // chloroplasts
    chloroplast(330, 166, 44, 25) +
    chloroplast(332, 376, 44, 25) +
    chloroplast(186, 408, 42, 22) +
    // mitochondria
    mito(336, 86, 48, 24, '#E8A07A', '#A4582F') +
    mito(500, 262, 44, 23, '#E8A07A', '#A4582F') +
    // free ribosomes
    dots([[300, 236], [312, 246], [296, 256], [412, 196], [424, 206], [408, 216]], '#3B3350', 4) +
    // nucleus
    '<circle cx="430" cy="178" r="84" fill="#B9A3DA" stroke="#6F55A0" stroke-width="8"/>' +
    '<circle cx="430" cy="178" r="74" fill="none" stroke="#6F55A0" stroke-width="2" opacity=".55"/>' +
    '<circle cx="446" cy="194" r="32" fill="#6B4E9B" stroke="#4A3375" stroke-width="3"/>';

  /* ----------------------------------------------------------------- heart */
  const heart =
    '<g fill="none" stroke-linecap="round">' +
      '<path d="M188 120V16" stroke="' + DEOXY + '" stroke-width="30"/>' +
      '<path d="M168 300q-18 50 -26 92" stroke="' + DEOXY + '" stroke-width="26"/>' +
      '<path d="M250 118q-16 -58 -76 -72 -34 -8 -58 6" stroke="' + DEOXY + '" stroke-width="26"/>' +
      '<path d="M312 108q10 -56 68 -62 48 -5 62 36 12 38 6 112" stroke="' + OXY + '" stroke-width="28"/>' +
      '<path d="M372 140q44 -12 86 -4" stroke="' + OXY + '" stroke-width="18"/>' +
      '<path d="M372 168q44 4 84 22" stroke="' + OXY + '" stroke-width="18"/>' +
    '</g>' +
    '<path d="M150 104c-40 24 -54 96 -24 168 26 62 96 100 148 76 62 -28 100 -112 86 -186 -10 -52 -58 -78 -112 -66 -34 8 -66 -10 -98 8z" ' +
      'fill="#F3DCDC" stroke="' + INK + '" stroke-width="6"/>' +
    '<ellipse cx="202" cy="158" rx="48" ry="36" fill="' + DEOXY + '" opacity=".45" stroke="' + INK + '" stroke-width="3"/>' +
    '<ellipse cx="196" cy="262" rx="52" ry="60" fill="' + DEOXY + '" opacity=".45" stroke="' + INK + '" stroke-width="3"/>' +
    '<ellipse cx="318" cy="156" rx="44" ry="34" fill="' + OXY + '" opacity=".45" stroke="' + INK + '" stroke-width="3"/>' +
    '<ellipse cx="310" cy="258" rx="48" ry="62" fill="' + OXY + '" opacity=".45" stroke="' + INK + '" stroke-width="3"/>' +
    '<path d="M256 112q8 110 -2 212" fill="none" stroke="' + INK + '" stroke-width="6" opacity=".75"/>' +
    '<g fill="#fff" stroke="' + INK + '" stroke-width="2.5">' +
      '<path d="M178 198l14 12 14 -12z"/><path d="M296 196l14 12 14 -12z"/>' +
    '</g>';

  g.LabelPractice = [
    {
      id: 'animal',
      name: 'Animal cell',
      hint: 'Thirteen parts. Watch the three that sit inside or around the nucleus, and remember that rough ER carries ribosomes while smooth ER does not.',
      viewBox: '0 0 620 460',
      svg: animal,
      parts: [
        { x: 302, y: 54, label: 'Cell membrane' },
        { x: 170, y: 404, label: 'Cytoplasm' },
        { x: 288, y: 250, label: 'Nucleus' },
        { x: 234, y: 192, label: 'Nucleolus' },
        { x: 250, y: 118, label: 'Nuclear membrane' },
        { x: 474, y: 208, label: 'Mitochondrion' },
        { x: 368, y: 196, label: 'Rough endoplasmic reticulum' },
        { x: 492, y: 100, label: 'Smooth endoplasmic reticulum' },
        { x: 470, y: 312, label: 'Golgi apparatus' },
        { x: 124, y: 166, label: 'Vacuole' },
        { x: 196, y: 300, label: 'Lysosome' },
        { x: 330, y: 156, label: 'Centrosome' },
        { x: 330, y: 404, label: 'Ribosomes' }
      ],
      review: [0, 2, 3, 5, 6, 8]
    },
    {
      id: 'plant',
      name: 'Plant cell',
      hint: 'Eleven parts. Three of them are found in plant cells but not animal cells.',
      viewBox: '0 0 620 460',
      svg: plant,
      parts: [
        { x: 196, y: 36, label: 'Cell wall' },
        { x: 420, y: 62, label: 'Cell membrane' },
        { x: 240, y: 430, label: 'Cytoplasm' },
        { x: 186, y: 232, label: 'Central vacuole' },
        { x: 392, y: 228, label: 'Nucleus' },
        { x: 446, y: 194, label: 'Nucleolus' },
        { x: 332, y: 376, label: 'Chloroplast' },
        { x: 336, y: 86, label: 'Mitochondrion' },
        { x: 536, y: 164, label: 'Rough endoplasmic reticulum' },
        { x: 368, y: 294, label: 'Smooth endoplasmic reticulum' },
        { x: 484, y: 344, label: 'Golgi apparatus' }
      ],
      review: [0, 1, 3, 4, 6, 7]
    },
    {
      id: 'heart',
      name: 'Human heart',
      hint: 'Eight parts. The heart is drawn as you would face it, so its right side is on your left. Blue is deoxygenated blood, red is oxygenated.',
      viewBox: '0 0 520 400',
      svg: heart,
      parts: [
        { x: 202, y: 158, label: 'Right atrium' },
        { x: 196, y: 272, label: 'Right ventricle' },
        { x: 318, y: 156, label: 'Left atrium' },
        { x: 310, y: 268, label: 'Left ventricle' },
        { x: 188, y: 46, label: 'Vena cava' },
        { x: 150, y: 62, label: 'Pulmonary artery' },
        { x: 418, y: 60, label: 'Aorta' },
        { x: 446, y: 150, label: 'Pulmonary vein' }
      ],
      review: [0, 1, 2, 3, 6, 4]
    }
  ];
})(window);
