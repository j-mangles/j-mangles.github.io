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
    // smooth endoplasmic reticulum, tucked inside the membrane
    '<g fill="none" stroke="#6FB7DD" stroke-width="11" stroke-linecap="round">' +
      '<path d="M372 104q34 -24 68 -6"/><path d="M366 128q36 -24 74 -4"/><path d="M364 152q34 -22 70 -4"/>' +
    '</g>' +
    // rough endoplasmic reticulum: folded cisternae wrapped around the nucleus
    '<g fill="none" stroke="#9C6FB8" stroke-width="9" stroke-linecap="round">' +
      '<path d="M348 158q40 54 0 108"/>' +
      '<path d="M372 146q52 66 0 132"/>' +
      '<path d="M396 136q64 78 0 156"/>' +
    '</g>' +
    dots([[352, 170], [362, 196], [362, 224], [352, 250], [376, 160], [390, 196], [390, 230], [376, 262],
          [400, 150], [416, 196], [416, 234], [400, 276]], '#4A3B63') +
    // Golgi apparatus
    '<g fill="none" stroke="#EE8A52" stroke-width="11" stroke-linecap="round">' +
      '<path d="M418 290q52 -26 104 -8"/><path d="M424 312q50 -25 98 -8"/><path d="M432 334q46 -23 90 -8"/>' +
    '</g>' +
    '<g fill="#EE8A52"><circle cx="534" cy="356" r="9"/><circle cx="406" cy="276" r="8"/></g>' +
    // vacuoles
    '<g fill="#CFEBD2" stroke="#3F7F4B" stroke-width="4">' +
      '<ellipse cx="124" cy="166" rx="36" ry="23"/><ellipse cx="300" cy="100" rx="32" ry="21"/>' +
      '<ellipse cx="156" cy="258" rx="30" ry="20"/><ellipse cx="470" cy="300" rx="28" ry="19"/>' +
    '</g>' +
    // mitochondria
    mito(474, 208, 54, 27, '#E8614D', '#8E3528') +
    mito(140, 330, 48, 25, '#E8614D', '#8E3528') +
    mito(368, 356, 50, 25, '#E8614D', '#8E3528') +
    // lysosome and centrosome
    '<circle cx="196" cy="300" r="16" fill="#C05CB0" stroke="#7E3574" stroke-width="3"/>' +
    '<g stroke="#3C6FD1" stroke-width="4" stroke-linecap="round">' +
      '<circle cx="232" cy="330" r="9" fill="#3C6FD1"/>' +
      '<path d="M232 313v-12M232 347v12M215 330h-12M249 330h12M220 318l-9-9M244 342l9 9M244 318l9-9M220 342l-9 9"/>' +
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
    chloroplast(152, 386, 42, 22) +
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
  function flowBox(x, y, fill, text) {
    const body = text
      ? '<text x="' + (x + 76) + '" y="' + (y + 30) + '" text-anchor="middle" font-size="19" font-weight="700" fill="' + INK + '">' + text + '</text>'
      : '';
    return '<g><rect x="' + x + '" y="' + y + '" width="152" height="46" rx="10" fill="' + fill +
      '" stroke="' + INK + '" stroke-width="3"/>' + body + '</g>';
  }

  const heart =
    '<defs><marker id="flowhead" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">' +
      '<path d="M0 0L10 5L0 10z" fill="' + INK + '"/></marker></defs>' +
    '<rect x="26" y="88" width="186" height="296" rx="16" fill="' + DEOXY + '" opacity=".10"/>' +
    '<rect x="348" y="88" width="186" height="296" rx="16" fill="' + OXY + '" opacity=".10"/>' +
    '<text x="119" y="80" text-anchor="middle" font-size="17" font-weight="700" fill="' + DEOXY + '">RIGHT SIDE</text>' +
    '<text x="441" y="80" text-anchor="middle" font-size="17" font-weight="700" fill="' + OXY + '">LEFT SIDE</text>' +
    '<g fill="none" stroke="' + INK + '" stroke-width="4" marker-end="url(#flowhead)">' +
      // up the right side of the heart
      '<path d="M119 322v-26"/><path d="M119 242v-26"/><path d="M119 162v-16"/>' +
      // out to the lungs and back
      '<path d="M195 112C216 72 226 62 236 58"/>' +
      '<path d="M326 58C358 72 380 80 398 92"/>' +
      // down the left side of the heart
      '<path d="M441 146v16"/><path d="M441 216v26"/><path d="M441 296v26"/>' +
      // out to the body and back
      '<path d="M441 376C441 418 404 446 364 450"/>' +
      '<path d="M196 450C150 448 119 424 119 378"/>' +
    '</g>' +
    flowBox(204, 10, '#EDE8F6', 'LUNGS') +
    flowBox(204, 428, '#EDE8F6', 'BODY') +
    flowBox(43, 326, '#DCE6F8', '') +
    flowBox(43, 246, '#DCE6F8', '') +
    flowBox(43, 166, '#DCE6F8', '') +
    flowBox(43, 96, '#DCE6F8', '') +
    flowBox(365, 96, '#F8DEDE', '') +
    flowBox(365, 166, '#F8DEDE', '') +
    flowBox(365, 246, '#F8DEDE', '') +
    flowBox(365, 326, '#F8DEDE', '');

  g.LabelPractice = [
    {
      id: 'animal',
      name: 'Animal cell',
      hint: 'Thirteen parts. Watch the three that sit inside or around the nucleus, and remember that rough ER carries ribosomes while smooth ER does not.',
      viewBox: '0 0 620 460',
      svg: animal,
      parts: [
        { x: 302, y: 54, label: 'Cell membrane' },
        { x: 110, y: 372, label: 'Cytoplasm' },
        { x: 288, y: 250, label: 'Nucleus' },
        { x: 234, y: 192, label: 'Nucleolus' },
        { x: 250, y: 118, label: 'Nuclear membrane' },
        { x: 474, y: 208, label: 'Mitochondrion' },
        { x: 406, y: 212, label: 'Rough endoplasmic reticulum' },
        { x: 400, y: 112, label: 'Smooth endoplasmic reticulum' },
        { x: 470, y: 312, label: 'Golgi apparatus' },
        { x: 124, y: 166, label: 'Vacuole' },
        { x: 196, y: 300, label: 'Lysosome' },
        { x: 232, y: 330, label: 'Centrosome' },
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
      name: 'Blood flow through the heart',
      hint: 'Follow the arrows. Blood comes back from the body, goes through the right side to the lungs, comes back to the left side, and is pumped out again. Blue is deoxygenated, red is oxygenated.',
      viewBox: '0 0 560 500',
      svg: heart,
      parts: [
        { x: 119, y: 349, label: 'Vena cava' },
        { x: 119, y: 269, label: 'Right atrium' },
        { x: 119, y: 189, label: 'Right ventricle' },
        { x: 119, y: 119, label: 'Pulmonary artery' },
        { x: 441, y: 119, label: 'Pulmonary vein' },
        { x: 441, y: 189, label: 'Left atrium' },
        { x: 441, y: 269, label: 'Left ventricle' },
        { x: 441, y: 349, label: 'Aorta' }
      ],
      review: [1, 2, 5, 6, 7, 0]
    }
  ];
})(window);
