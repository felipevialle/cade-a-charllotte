// A casa da Charllotte — 4 cômodos lado a lado, cada um com 400 x 680 unidades.
// Os "slots" (data-slot) são os lugares onde a Charllotte (e os enfeites do dia) entram.
// Os "ctr" são móveis que abrem/fecham. Os "toy" reagem ao toque.

export const RW = 400;
export const RH = 680;
export const FLOOR = 512;

export const ROOMS = [
  { id: 'sala', name: 'Sala', prep: 'na sala', icon: '🛋️' },
  { id: 'cozinha', name: 'Cozinha', prep: 'na cozinha', icon: '🍪' },
  { id: 'banheiro', name: 'Banheiro', prep: 'no banheiro', icon: '🛁' },
  { id: 'quarto', name: 'Quarto', prep: 'no quarto', icon: '🛏️' },
];

// ---------- helpers ----------
const r = (x, y, w, h, f, rx = 0, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''} fill="${f}" ${extra}/>`;
const c = (cx, cy, rad, f, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${f}" ${extra}/>`;
const e = (cx, cy, rx, ry, f, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const p = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const line = (d, color, w = 2, extra = '') =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const slot = (n) => `<g data-slot="${n}"></g>`;
const ctr = (name, inner) => `<g class="ctr" data-ctr="${name}">${inner}</g>`;
const inside = (s) => `<g class="inside">${s}</g>`;
const door = (hinge, s) => `<g class="door ${hinge}">${s}</g>`;
const toy = (name, s, sfx = 'boing', cls = '') => `<g class="toy ${cls}" data-toy="${name}" data-sfx="${sfx}">${s}</g>`;

export function starPath(cx, cy, R, rr, n = 5, rot = -90) {
  let d = '';
  for (let i = 0; i < n * 2; i++) {
    const rad = i % 2 ? rr : R;
    const a = ((rot + (i * 180) / n) * Math.PI) / 180;
    d += `${i ? 'L' : 'M'}${(cx + Math.cos(a) * rad).toFixed(1)} ${(cy + Math.sin(a) * rad).toFixed(1)} `;
  }
  return d + 'Z';
}

function sparkle(cx, cy, s, f) {
  return p(`M${cx} ${cy - s} Q${cx} ${cy} ${cx + s} ${cy} Q${cx} ${cy} ${cx} ${cy + s} Q${cx} ${cy} ${cx - s} ${cy} Q${cx} ${cy} ${cx} ${cy - s} Z`, f);
}

// pseudo-aleatório determinístico
function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

function snowfall(x, y, w, h, seed) {
  const rnd = rng(seed);
  let s = '';
  for (let i = 0; i < 12; i++) {
    const cx = (x + rnd() * w).toFixed(1);
    const dur = (5 + rnd() * 4).toFixed(1);
    const delay = (-rnd() * 9).toFixed(1);
    s += `<circle class="flake" cx="${cx}" cy="${y - 10}" r="${(1.6 + rnd() * 2).toFixed(1)}" fill="#fff" style="animation-duration:${dur}s;animation-delay:${delay}s"/>`;
  }
  return s;
}

function woodFloor(base, seam) {
  let s = r(0, FLOOR, RW, 900, base);
  [538, 568, 604, 648].forEach((y) => (s += r(0, y, RW, 2.5, seam, 0, 'opacity=".55"')));
  [[60, 512, 538], [230, 512, 538], [140, 538, 568], [320, 538, 568], [40, 568, 604], [250, 568, 604], [170, 604, 648], [350, 604, 648], [90, 648, 700], [300, 648, 700]]
    .forEach(([x, y1, y2]) => (s += r(x, y1, 2.5, y2 - y1, seam, 0, 'opacity=".45"')));
  return s;
}

function tileFloor(a, b) {
  let s = r(0, FLOOR, RW, 900, a);
  const rows = [[512, 30], [542, 36], [578, 42], [620, 48], [668, 56]];
  rows.forEach(([y, h], ri) => {
    for (let i = 0; i < 10; i++) if ((i + ri) % 2) s += r(i * 40, y, 40, h, b);
  });
  return s;
}

function base(wall, deco, floor) {
  return r(0, -900, RW, 900 + FLOOR, wall) + deco + floor +
    r(0, FLOOR - 12, RW, 12, '#FFFFFF', 0, 'opacity=".92"') + r(0, FLOOR, RW, 5, '#000', 0, 'opacity=".07"') +
    r(0, 0, RW, 16, '#000', 0, 'opacity=".05"');
}

function windowGlass(id, x, y, w, h, seed, extra = '') {
  const k = Math.min(1, h / 170);
  return `<g clip-path="url(#${id})">
    ${r(x, y, w, h, '#BDE3FF')}
    ${p(`M${x} ${y + h - 40 * k} Q${x + w * 0.35} ${y + h - 58 * k} ${x + w * 0.6} ${y + h - 44 * k} Q${x + w * 0.8} ${y + h - 54 * k} ${x + w} ${y + h - 44 * k} L${x + w} ${y + h} L${x} ${y + h} Z`, '#FFFFFF')}
    ${extra}
    <g class="snow">${snowfall(x, y, w, h, seed)}</g>
  </g>`;
}

// ---------- SALA ----------
function tree() {
  const cx = 105;
  const layer = (top, bot, hw) =>
    p(`M${cx} ${top} L${cx + hw} ${bot} Q${cx} ${bot + 16} ${cx - hw} ${bot} Z`, '#2FA35F', 'stroke="#2FA35F" stroke-width="12" stroke-linejoin="round"') +
    p(`M${cx} ${top} L${cx + hw} ${bot} Q${cx + hw * 0.55} ${bot + 11} ${cx + 4} ${bot + 15} Z`, '#24894F');
  const garlands = [
    [cx - 46, 330, cx, 352, cx + 42, 318],
    [cx - 64, 420, cx, 448, cx + 64, 404],
    [cx - 80, 512, cx, 540, cx + 84, 496],
  ];
  const colors = ['#FFE66D', '#FF5C7A', '#5DADE2', '#7CF29C', '#FFB347'];
  let gar = '';
  let bulbs = '';
  let k = 0;
  garlands.forEach(([x0, y0, x1, y1, x2, y2]) => {
    gar += line(`M${x0} ${y0} Q${x1} ${y1} ${x2} ${y2}`, '#F2C14E', 3);
    for (let t = 0.12; t < 0.95; t += 0.16) {
      const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * x1 + t * t * x2;
      const y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * y1 + t * t * y2;
      bulbs += `<circle class="bulb" cx="${x.toFixed(1)}" cy="${(y + 3).toFixed(1)}" r="3.8" fill="${colors[k % 5]}" style="animation-delay:${(k % 4) * 0.3}s"/>`;
      k++;
    }
  });
  const balls = [[72, 334, '#D9263D'], [134, 330, '#F2C14E'], [82, 398, '#3E7CE0'], [142, 418, '#FF6FA3'], [58, 482, '#F2C14E'],
    [108, 470, '#D9263D'], [156, 486, '#3E7CE0'], [36, 520, '#FF6FA3'], [178, 524, '#D9263D'], [118, 378, '#F2C14E'], [92, 520, '#3E7CE0']]
    .map(([x, y, col]) => r(x - 2.5, y - 10, 5, 4, '#C2922A', 1) + c(x, y, 7.5, col) + c(x - 2.5, y - 2.5, 2.2, '#fff', 'opacity=".75"')).join('');
  const star = p(starPath(cx, 242, 21, 9), '#FFD23F', 'stroke="#F2A900" stroke-width="2.5" stroke-linejoin="round"') + c(cx - 5, 236, 3, '#fff', 'opacity=".7"');
  return toy('tree',
    r(97, 538, 16, 16, '#8C5A3C') +
    layer(362, 532, 90) + layer(296, 440, 72) + layer(248, 350, 52) +
    slot('treeBranch') + gar + balls + bulbs + star + slot('treeTop') +
    p('M78 548 L132 548 L126 588 L84 588 Z', '#D9263D') + r(75, 544, 60, 10, '#F2C14E', 4) + p('M112 556 L130 556 L126 586 L118 586 Z', '#A9182C', 'opacity=".35"'),
    'jingle', 'lights-on');
}

function stocking(cx, col, accent) {
  return r(cx - 1, 306, 2, 14, '#8C5A3C') +
    p(`M${cx - 13} 330 L${cx - 13} 368 Q${cx - 13} 390 ${cx + 6} 390 L${cx + 20} 390 Q${cx + 31} 390 ${cx + 31} 379 Q${cx + 31} 368 ${cx + 18} 366 L${cx + 13} 366 L${cx + 13} 330 Z`, col) +
    p(`M${cx + 18} 366 Q${cx + 31} 368 ${cx + 31} 379 Q${cx + 31} 390 ${cx + 20} 390 L${cx + 14} 390 Q${cx + 20} 378 ${cx + 18} 366 Z`, accent) +
    r(cx - 16, 318, 32, 15, '#FFFFFF', 6) + c(cx - 10, 320, 4, '#fff') + c(cx, 318, 4, '#fff') + c(cx + 10, 320, 4, '#fff');
}

function sala() {
  let stripes = '';
  for (let x = 12; x < RW; x += 40) stripes += r(x, -900, 18, 900 + FLOOR, '#FFCDBC');
  const win = toy('window',
    r(30, 94, 136, 192, '#FFFFFF', 10) +
    windowGlass('clipWin0', 40, 104, 116, 172, 11,
      p('M62 238 L76 204 L90 238 Z', '#7FB89A') + p('M66 222 L76 194 L86 222 Z', '#8FC7A8') +
      p('M118 240 L128 216 L138 240 Z', '#7FB89A')) +
    r(95, 104, 6, 172, '#FFFFFF') + r(40, 186, 116, 6, '#FFFFFF') +
    r(22, 282, 152, 12, '#FFFFFF', 5) + r(22, 290, 152, 4, '#000', 0, 'opacity=".06"'), 'wind');
  const curtains = r(14, 84, 168, 7, '#B8863B', 3.5) + c(14, 87.5, 6, '#D9A441') + c(182, 87.5, 6, '#D9A441') +
    p('M18 90 L54 90 Q48 180 58 296 Q38 304 18 298 Z', '#2E9A6E') + line('M31 94 Q29 200 34 298', '#257F5A', 3) +
    p('M178 90 L142 90 Q148 180 138 296 Q158 304 178 298 Z', '#2E9A6E') + line('M165 94 Q167 200 162 298', '#257F5A', 3) +
    r(36, 214, 26, 7, '#D9263D', 3.5) + r(134, 214, 26, 7, '#D9263D', 3.5);

  const globe = toy('globe',
    p('M326 296 L346 296 L343 286 L329 286 Z', '#8C5A3C') + c(336, 272, 15, '#CFEFFF') +
    p('M322 276 Q336 268 350 276 Q349 287 336 287 Q323 287 322 276 Z', '#FFFFFF') + p('M331 277 L336 261 L341 277 Z', '#2FA35F') +
    c(329, 265, 1.5, '#fff') + c(343, 267, 1.3, '#fff') + c(338, 259, 1.2, '#fff') + line('M327 266 Q329 261 333 260', '#fff', 2, 'opacity=".8"'), 'sparkle');
  const shelf = r(282, 296, 114, 10, '#B9814E', 3) + r(282, 304, 114, 4, '#000', 0, 'opacity=".1"') +
    r(288, 262, 10, 34, '#3E7CE0', 2) + r(299, 268, 9, 28, '#F2C14E', 2) + r(309, 258, 11, 38, '#D9263D', 2) + globe +
    r(368, 268, 12, 28, '#FFF4E0', 3) + p('M374 251 Q381 260 374 266 Q367 260 374 251 Z', '#FFB300') + p('M374 257 Q377 261 374 264 Q371 261 374 257 Z', '#FFE66D') + r(366, 292, 16, 5, '#D9263D', 2);
  const stockings = toy('stocking1', stocking(306, '#D9263D', '#2FA35F')) + slot('stocking') + toy('stocking2', stocking(358, '#2FA35F', '#D9263D'));

  const lamp = `<g><animateTransform attributeName="transform" type="rotate" values="-3 215 0;3 215 0;-3 215 0" dur="4s" repeatCount="indefinite"/>
    ${r(214, -20, 2, 92, '#8A7B6E')}
    ${toy('lamp',
      p('M196 104 L234 104 L300 330 L130 330 Z', '#FFF3B0', 'class="lamp-light"') +
      p('M200 70 L230 70 L244 102 L186 102 Z', '#F6C945') + p('M222 70 L230 70 L244 102 L232 102 Z', '#E5B22E') +
      r(184, 99, 62, 6, '#E5B22E', 3) + c(215, 108, 6, '#FFF7C2') + r(208, 64, 14, 8, '#8A7B6E', 3), 'click', 'lamp-on')}
    ${slot('lamp')}</g>`;

  const snowflake = (x, y, s) => line(`M${x} ${y - s} L${x} ${y + s} M${x - s * 0.87} ${y - s / 2} L${x + s * 0.87} ${y + s / 2} M${x - s * 0.87} ${y + s / 2} L${x + s * 0.87} ${y - s / 2}`, '#fff', 2.2);
  const sofa = toy('sofa',
    r(284, 428, 122, 100, '#4FA3C7', 24) + r(284, 428, 122, 12, '#6BB8D8', 6) +
    c(320, 466, 2.5, '#3F8BAD') + c(352, 466, 2.5, '#3F8BAD') + c(384, 466, 2.5, '#3F8BAD') +
    slot('cushion') +
    r(298, 466, 42, 44, '#D9263D', 12) + snowflake(319, 488, 10) +
    r(348, 466, 44, 44, '#2FA35F', 12) + c(360, 478, 3, '#fff') + c(378, 482, 3, '#fff') + c(366, 496, 3, '#fff') + c(384, 498, 3, '#fff') +
    r(282, 506, 124, 40, '#5DB2D3', 14) + r(282, 530, 124, 16, '#3F8BAD', 8) +
    r(272, 470, 32, 84, '#4FA3C7', 16) + r(272, 470, 32, 12, '#6BB8D8', 6) +
    r(284, 544, 122, 18, '#3F8BAD', 6) + r(292, 560, 8, 18, '#8C5A3C', 2) + r(388, 560, 8, 18, '#8C5A3C', 2), 'boing');

  const presents = slot('presents') + toy('gift1',
    r(18, 548, 50, 40, '#D9263D', 4) + r(39, 548, 8, 40, '#F2C14E') + r(18, 563, 50, 8, '#F2C14E') +
    p('M43 548 Q30 532 33 546 Z', '#F2C14E') + p('M43 548 Q56 532 53 546 Z', '#F2C14E')) +
    toy('gift3', r(66, 566, 32, 24, '#F2C14E', 3) + r(79, 566, 6, 24, '#D9263D') + r(66, 575, 32, 6, '#D9263D')) +
    toy('gift2', r(136, 556, 50, 34, '#3E7CE0', 4) + r(157, 556, 8, 34, '#FFFFFF') + r(136, 569, 50, 7, '#FFFFFF') +
      p('M161 556 Q148 542 151 554 Z', '#FFFFFF') + p('M161 556 Q174 542 171 554 Z', '#FFFFFF'));

  const label = `<g font-family="Georgia, 'Times New Roman', serif" font-weight="700" fill="#FFFFFF" text-anchor="middle">
      <text x="236" y="501" font-size="10.5">LETTERS</text><text x="236" y="514" font-size="10.5">FOR</text><text x="236" y="527" font-size="10.5">SANTA</text></g>`;
  const mailbox = toy('mailbox',
    r(204, 476, 64, 104, '#9E2A2B', 5) + p('M252 478 L268 478 L268 580 L252 580 Z', '#7E1F22', 'opacity=".5"') +
    p('M200 482 Q200 452 236 452 Q272 452 272 482 Z', '#B02E35') + p('M244 453 Q272 456 272 482 L258 482 Q258 462 244 453 Z', '#8E1F27', 'opacity=".5"') +
    r(197, 476, 78, 9, '#7E1F22', 4) + label + sparkle(214, 534, 5, '#FFFFFF') +
    r(204, 486, 6, 14, '#E2B04A', 2) + r(262, 486, 6, 14, '#E2B04A', 2) + r(204, 564, 6, 14, '#E2B04A', 2) + r(262, 564, 6, 14, '#E2B04A', 2) +
    p('M266 520 Q280 512 284 522 Q276 524 266 520 Z', '#2E9A6E') + p('M266 520 Q274 532 284 530 Q278 522 266 520 Z', '#2FA35F') + c(266, 520, 3.4, '#D9263D') + c(270, 524, 3, '#D9263D') +
    r(206, 578, 14, 9, '#6A1A1E', 2) + r(252, 578, 14, 9, '#6A1A1E', 2) +
    ctr('mailbox',
      r(211, 538, 50, 36, '#3E0C12', 3) +
      inside(r(216, 544, 14, 10, '#FFFFFF', 1, 'transform="rotate(-8 223 549)"') + r(238, 543, 16, 11, '#FFF4D6', 1, 'transform="rotate(6 246 548)"') + slot('mailboxIn')) +
      `<g class="sc">${r(209, 536, 54, 38, '#B02E35', 4)}${r(209, 536, 54, 5, '#C9454B', 3)}${c(236, 556, 4.5, '#E2B04A')}</g>` +
      `<g class="so">${r(205, 552, 62, 38, '#B02E35', 4)}${r(205, 548, 62, 7, '#6A1A1E', 3)}${c(236, 572, 5, '#E2B04A')}</g>`), 'boing') +
    slot('mailboxTop');

  const rug = e(200, 628, 150, 30, '#D9263D') + e(200, 628, 136, 24, '#F05A6E') + e(200, 628, 120, 19, 'none', 'stroke="#fff" stroke-width="3" stroke-dasharray="10 8"');

  return base('#FFDACC', stripes, woodFloor('#E3AC70', '#C98F55')) + rug + win + curtains + shelf + stockings + lamp + sofa + tree() + presents + mailbox;
}

// ---------- COZINHA ----------
function cozinha() {
  let grid = '';
  for (let x = 138; x <= 400; x += 26) grid += `M${x} 300 L${x} 448 `;
  for (let y = 300; y <= 448; y += 25) grid += `M138 ${y} L400 ${y} `;
  const backsplash = r(138, 300, 262, 150, '#F4FBF8') + line(grid, '#D5EBE2', 1.5);

  const clock = toy('clock', c(166, 172, 25, '#D9263D') + c(166, 172, 20, '#FFFFFF') +
    [0, 1, 2, 3].map((i) => r(165, 155, 2, 4, '#555', 0, `transform="rotate(${i * 90} 166 172)"`)).join('') +
    line('M166 172 L166 160 M166 172 L175 176', '#333', 2.4) + c(166, 172, 2.2, '#D9263D'), 'cuckoo');

  const wreath = toy('wreath', (() => {
    let s = '';
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      s += c((77 + Math.cos(a) * 24).toFixed(1), (128 + Math.sin(a) * 24).toFixed(1), 10, i % 2 ? '#2FA35F' : '#24894F');
    }
    s += c(60, 118, 3.5, '#D9263D') + c(96, 112, 3.5, '#D9263D') + c(98, 140, 3.5, '#D9263D') + c(58, 142, 3.5, '#F2C14E');
    s += p('M77 150 Q62 142 64 156 Q70 158 77 150 Z', '#D9263D') + p('M77 150 Q92 142 90 156 Q84 158 77 150 Z', '#D9263D') + c(77, 151, 4, '#B01E31');
    return s;
  })(), 'jingle');

  const upper = (x, name, hinge, contents) => ctr(name,
    r(x, 130, 92, 140, '#F2A893', 10) + r(x + 6, 136, 80, 128, '#FFF3EA', 6) + r(x + 6, 198, 80, 5, '#E6CDBA') +
    inside(contents) +
    door(hinge, r(x + 2, 132, 88, 136, '#F7B9A8', 8) + r(x + 12, 144, 68, 112, 'none', 6, 'stroke="#E89C88" stroke-width="3"') +
      c(hinge === 'hl' ? x + 78 : x + 14, 200, 4.5, '#FFFFFF', 'stroke="#E89C88" stroke-width="1.5"')));
  const mug = (x, col) => r(x, 242, 20, 22, col, 4) + line(`M${x + 20} 247 Q${x + 28} 252 ${x + 20} 258`, col, 3);
  const cab1 = upper(206, 'cab1', 'hl',
    mug(216, '#D9263D') + mug(262, '#2FA35F') + r(266, 172, 18, 26, '#8C5A3C', 3) + r(266, 178, 18, 8, '#F2C14E') + slot('upperCab'));
  const cab2 = upper(302, 'cab2', 'hr',
    e(330, 196, 18, 4, '#FFFFFF') + e(330, 192, 18, 4, '#F4F8FB') + e(330, 188, 18, 4, '#FFFFFF') +
    r(364, 176, 12, 22, '#CDEAF7', 3, 'opacity=".9"') + r(314, 240, 12, 24, '#CDEAF7', 3, 'opacity=".9"') + r(332, 240, 12, 24, '#CDEAF7', 3, 'opacity=".9"') + e(370, 258, 16, 6, '#3E7CE0'));

  const magnetPaper = `<g transform="rotate(-6 70 470)">${r(52, 446, 38, 46, '#FFFFFF', 2)}${p('M71 452 L82 476 L60 476 Z', '#2FA35F')}${r(68, 476, 6, 8, '#8C5A3C')}${c(71, 450, 2.5, '#F2C14E')}${c(71, 446, 3, '#D9263D')}</g>`;
  const fridge = r(20, 226, 114, 360, '#EEF3F8', 16) + r(116, 230, 16, 352, '#DCE5EE', 8) +
    r(30, 584, 14, 6, '#9AA7B4', 2) + r(110, 584, 14, 6, '#9AA7B4', 2) +
    ctr('freezer',
      r(28, 234, 98, 100, '#D6F0FF', 8) +
      p('M28 244 Q40 236 52 244 Q64 236 76 244 Q88 236 100 244 Q112 236 126 244 L126 234 L28 234 Z', '#FFFFFF') +
      r(34, 314, 44, 16, '#A9DDF5', 3) + r(37, 317, 11, 10, '#EAF9FF', 2) + r(50, 317, 11, 10, '#EAF9FF', 2) + r(63, 317, 11, 10, '#EAF9FF', 2) +
      r(96, 300, 26, 30, '#FFB6C9', 5) + r(94, 296, 30, 7, '#FF8FB0', 3) +
      inside(slot('freezer')) +
      door('hl', r(24, 230, 106, 108, '#F4F8FB', 12) + r(112, 254, 7, 56, '#B8C6D3', 3.5) +
        line('M60 272 L60 296 M50 278 L70 290 M50 290 L70 278', '#7CC4E8', 2.5))) +
    r(22, 338, 110, 6, '#C8D3DE') +
    ctr('fridge',
      r(28, 346, 98, 232, '#EAF7FF', 8) + r(28, 420, 98, 5, '#BFE3F5') + r(28, 498, 98, 5, '#BFE3F5') +
      r(36, 380, 18, 40, '#FFFFFF', 4, 'stroke="#D6E4EE" stroke-width="1"') + r(36, 394, 18, 12, '#5DADE2') + r(39, 374, 12, 7, '#3E7CE0', 2) +
      r(104, 388, 16, 32, '#FFB347', 4) + r(104, 396, 16, 8, '#FFFFFF', 0, 'opacity=".7"') +
      r(34, 486, 48, 12, '#E8D7B9', 3) + c(42, 485, 5.5, '#FFF8EC') + c(54, 485, 5.5, '#FFF8EC') + c(66, 485, 5.5, '#FFF8EC') + c(76, 485, 5, '#FFF8EC') +
      p('M88 498 L122 498 L122 476 Z', '#FFD43B') + c(110, 491, 2.5, '#F2B705') + c(117, 486, 2, '#F2B705') +
      p('M44 540 L52 572 L60 540 Z', '#FF8C42') + p('M64 540 L72 572 L80 540 Z', '#FF8C42') + c(100, 548, 14, '#7BC86C') + c(92, 556, 10, '#8FD67F') +
      r(32, 530, 90, 46, '#CDEAF7', 6, 'opacity=".55"') +
      inside(slot('fridge')) +
      door('hl', r(24, 342, 106, 240, '#F4F8FB', 12) + r(112, 360, 7, 80, '#B8C6D3', 3.5) + magnetPaper +
        c(44, 520, 7, '#D9263D') + p(starPath(100, 520, 9, 4), '#F2C14E') + r(80, 548, 14, 14, '#3E7CE0', 3)));
  const fridgeTop = slot('fridgeTop') + toy('cereal', r(100, 184, 30, 42, '#FFC93C', 4) + r(100, 196, 30, 10, '#E74C3C') + c(115, 216, 5, '#fff'));

  const lowerCab = (x, name, hinge, contents) => ctr(name,
    r(x + 2, 468, 120, 108, '#7A4B3A', 5) + r(x + 2, 520, 120, 4, '#5E3A2D') + inside(contents) +
    door(hinge, r(x, 466, 124, 112, '#F7B9A8', 6) + r(x + 10, 476, 104, 92, 'none', 6, 'stroke="#E89C88" stroke-width="3"') +
      c(hinge === 'hl' ? x + 112 : x + 12, 522, 4.5, '#FFFFFF', 'stroke="#E89C88" stroke-width="1.5"')));
  const counter = r(142, 462, 258, 118, '#F2A893', 6) +
    lowerCab(146, 'cabA', 'hl', r(156, 540, 40, 34, '#9AA7B4', 6) + e(176, 540, 22, 5, '#B8C6D3') + c(176, 534, 3, '#555') + e(240, 566, 22, 7, '#D9263D') + r(258, 563, 22, 4, '#333', 2) + slot('lowerCab')) +
    lowerCab(274, 'cabB', 'hr', e(300, 566, 20, 7, '#FFFFFF') + e(300, 560, 20, 7, '#F4F8FB') + e(300, 554, 20, 7, '#FFFFFF') + p('M330 540 Q352 576 374 540 Z', '#F2C14E') + r(330, 500, 40, 14, '#FFFFFF', 3)) +
    r(142, 576, 258, 10, '#D98F7B') +
    r(136, 446, 264, 18, '#D9A066', 5) + r(136, 458, 264, 6, '#B98250', 3);

  const flour = toy('flour',
    p('M152 448 L190 448 L186 408 Q178 400 171 404 Q164 398 156 408 Z', '#F3E6CF') + r(160, 403, 22, 5, '#C8A97E', 2) +
    r(156, 418, 30, 16, '#FFFFFF', 3) + `<text x="171" y="429" font-size="6.5" font-family="Arial, sans-serif" font-weight="700" fill="#D9263D" text-anchor="middle">FARINHA</text>` +
    e(176, 447, 18, 2.5, '#FFFFFF'), 'puff');

  const jar = ctr('jar',
    `<g class="so">${p('M262 446 Q262 432 276 432 Q290 432 290 446 Z', '#5AA4D6')}${c(276, 430, 3.5, '#3D86BC')}</g>` +
    e(318, 404, 18, 5, '#2F5F80') +
    inside(c(309, 402, 7, '#D99A55') + c(326, 401, 7, '#C98B45') + slot('cookieJar')) +
    p('M298 404 Q294 404 294 414 L296 440 Q298 450 310 450 L326 450 Q338 450 340 440 L342 414 Q342 404 338 404 Z', '#6FB7E8') +
    c(304, 420, 2.5, '#fff') + c(332, 418, 2.5, '#fff') + c(310, 440, 2.5, '#fff') + c(330, 438, 2.5, '#fff') +
    p('M318 426 C314 420 306 426 318 436 C330 426 322 420 318 426 Z', '#D9263D') +
    `<g class="sc">${p('M296 406 Q296 386 318 386 Q340 386 340 406 Z', '#5AA4D6')}${c(318, 383, 4.5, '#3D86BC')}${r(294, 402, 48, 6, '#3D86BC', 3)}</g>`);

  const fruit = toy('fruit',
    c(362, 430, 9, '#E74C3C') + c(379, 428, 9.5, '#F39C12') + p('M352 426 Q366 412 386 420 Q368 418 356 432 Z', '#FFD43B') + c(370, 422, 8, '#7BC86C') +
    p('M350 434 Q374 458 398 434 Z', '#4FA3C7') + r(348, 432, 52, 5, '#3F8BAD', 2.5));

  return base('#CDEFE0', '', tileFloor('#F7E7D0', '#EBCFAE')) + backsplash + clock + wreath + cab1 + cab2 + fridge + fridgeTop + counter + flour + slot('flour') + jar + fruit;
}

// ---------- BANHEIRO ----------
function banheiro() {
  let grid = '';
  for (let x = 0; x <= RW; x += 30) grid += `M${x} 300 L${x} 500 `;
  for (let y = 300; y <= 500; y += 30) grid += `M0 ${y} L${RW} ${y} `;
  const tiles = r(0, 300, RW, 212, '#E8F5FC') + line(grid, '#CFE3EE', 1.5);

  const win = toy('window',
    p('M322 222 L322 164 Q322 132 354 132 Q386 132 386 164 L386 222 Z', '#FFFFFF') +
    windowGlass('clipWin2', 330, 140, 48, 76, 23) +
    r(351, 140, 6, 76, '#FFFFFF') + r(330, 176, 48, 6, '#FFFFFF') + r(318, 220, 72, 8, '#FFFFFF', 4), 'wind');

  const towels = r(36, 186, 168, 6, '#D9A441', 3) + c(36, 189, 6, '#E5B85A') + c(204, 189, 6, '#E5B85A') +
    toy('towel1', r(46, 184, 54, 78, '#FFD166', 6) + r(46, 240, 54, 6, '#F4A259') + r(46, 250, 54, 4, '#F4A259') + r(46, 184, 54, 12, '#FFC14D', 6)) +
    toy('towel2', r(140, 184, 54, 70, '#8FD9C3', 6) + r(140, 232, 54, 6, '#5DBFA3') + r(140, 242, 54, 4, '#5DBFA3') + r(140, 184, 54, 12, '#7FCFB6', 6)) +
    slot('towel');

  const mirror = ctr('mirror',
    r(228, 220, 80, 118, '#F2F6F9', 8) + r(234, 226, 68, 106, '#E3F1F8', 4) + r(234, 276, 68, 4, '#C9DDE8') +
    r(282, 254, 14, 22, '#7FD6C4', 3) + line('M286 254 L284 240 M291 254 L294 242', '#F7A6C8', 3) +
    r(240, 266, 26, 9, '#FFFFFF', 4) + r(262, 267, 6, 7, '#5DADE2', 2) +
    r(284, 300, 12, 30, '#F7A6C8', 3) + r(286, 294, 8, 7, '#FFFFFF', 2) +
    inside(slot('mirror')) +
    door('hr', r(230, 222, 76, 114, '#BFE3F5', 6) + r(230, 222, 76, 114, 'none', 6, 'stroke="#F2F6F9" stroke-width="5"') +
      p('M244 236 L264 230 L244 300 Z', '#FFFFFF', 'opacity=".55"') + p('M270 236 L278 232 L256 318 L250 320 Z', '#FFFFFF', 'opacity=".4"') + c(238, 280, 3, '#9AA7B4')));

  const sink = r(288, 396, 10, 22, '#B8C6D3', 3) + r(276, 396, 22, 6, '#B8C6D3', 3) + c(306, 410, 4, '#B8C6D3') +
    slot('sink') +
    toy('sink', p('M228 420 L308 420 Q306 452 268 454 Q230 452 228 420 Z', '#FFFFFF') + p('M290 420 L308 420 Q306 452 268 454 Q296 444 290 420 Z', '#E3EEF4') +
      r(226, 413, 84, 10, '#F4FAFD', 5) +
      p('M254 452 L282 452 L286 582 L250 582 Z', '#F4FAFD') + p('M272 452 L282 452 L286 582 L276 582 Z', '#E3EEF4'), 'splash') +
    slot('sinkFront');

  const toilet = toy('flush', r(324, 398, 52, 70, '#FFFFFF', 8) + r(364, 400, 12, 66, '#E3EEF4', 6) + r(320, 392, 60, 10, '#F4FAFD', 5) + c(350, 391, 4, '#B8C6D3'), 'flush') +
    ctr('toilet',
      `<g class="so">${r(322, 404, 56, 70, '#FFFFFF', 24)}${r(330, 416, 40, 46, '#F7A6C8', 17)}${c(340, 430, 2, '#fff')}${c(356, 444, 2, '#fff')}${c(346, 452, 2, '#fff')}</g>` +
      p('M312 482 Q312 538 338 544 L336 582 L364 582 L362 544 Q388 538 388 482 Z', '#FFFFFF') + p('M370 486 Q388 500 384 520 Q376 540 362 544 L364 582 L356 582 L356 540 Q376 520 370 486 Z', '#E3EEF4') +
      e(350, 481, 39, 10, '#F4FAFD') +
      `<g class="so">${e(350, 481, 30, 6, '#7CC4E8')}</g>` +
      `<g class="sc">${e(350, 478, 39, 11, '#FFFFFF', 'stroke="#DDE9F0" stroke-width="1.5"')}${e(350, 476, 30, 7, '#F7A6C8')}</g>`) +
    slot('toilet');

  let dots = '';
  for (let y = 318; y < 470; y += 26) for (let x = 34; x < 220; x += 26) dots += c(x + ((y / 26) % 2) * 13, y, 4, '#FFFFFF', 'opacity=".9"');
  const curtain = p('M18 300 L222 300 L222 470 Q205 484 188 470 Q171 484 154 470 Q137 484 120 470 Q103 484 86 470 Q69 484 52 470 Q35 484 18 470 Z', '#FFB3C7') +
    dots + line('M60 304 Q56 390 62 472 M110 304 Q106 390 112 472 M160 304 Q156 390 162 472', '#F497B1', 3) +
    [24, 48, 72, 96, 120, 144, 168, 192, 216].map((x) => c(x, 299, 4, 'none', 'stroke="#9AA7B4" stroke-width="2"')).join('');
  const tub = r(10, 292, 220, 6, '#B8C6D3', 3) +
    ctr('tub',
      p('M14 476 Q14 464 26 464 L214 464 Q226 464 226 476 Z', '#D4EAF5') +
      inside(slot('tub')) +
      door('hl', curtain) +
      p('M18 474 L222 474 L220 540 Q218 568 190 568 L50 568 Q22 568 20 540 Z', '#FFFFFF') +
      p('M180 474 L222 474 L220 540 Q218 568 190 568 L172 568 Q196 540 180 474 Z', '#E3EEF4') +
      r(12, 466, 216, 13, '#F4FAFD', 6.5) +
      p('M36 562 Q30 586 44 586 L52 586 L50 566 Z', '#E2B04A') + p('M204 562 Q210 586 196 586 L188 586 L190 566 Z', '#E2B04A') +
      inside(slot('tubFront'))) +
    toy('duck', e(42, 460, 10, 7, '#FFD43B') + c(48, 450, 6, '#FFD43B') + p('M53 450 L59 452 L53 454 Z', '#FF8C42') + c(49, 448, 1.3, '#333'), 'quack');

  const mat = r(60, 606, 130, 18, '#7CC4E8', 9) + line('M70 624 v6 M86 624 v6 M102 624 v6 M118 624 v6 M134 624 v6 M150 624 v6 M166 624 v6 M180 624 v6', '#7CC4E8', 2);

  return base('#CFE8F7', '', tileFloor('#EAF4FA', '#D4E7F2')) + tiles + win + towels + mirror + mat + sink + toilet + tub;
}

// ---------- QUARTO ----------
function quarto() {
  const rnd = rng(77);
  let stars = '';
  for (let i = 0; i < 26; i++) stars += sparkle(Math.round(rnd() * 390 + 5), Math.round(rnd() * 480 + 10), 4 + rnd() * 3, '#FFF6C9');

  const win = toy('window',
    r(66, 128, 128, 156, '#FFFFFF', 10) +
    windowGlass('clipWin3', 76, 138, 108, 136, 37,
      c(150, 248, 14, '#FFFFFF') + c(150, 228, 10, '#FFFFFF') + c(146, 226, 1.4, '#333') + c(154, 226, 1.4, '#333') + p('M150 229 L158 231 L150 232 Z', '#FF8C42') +
      r(141, 214, 18, 4, '#333') + r(144, 206, 12, 9, '#333')) +
    r(127, 138, 6, 136, '#FFFFFF') + r(76, 203, 108, 6, '#FFFFFF'), 'wind');
  const curtains = r(50, 114, 160, 6, '#C98B55', 3) +
    p('M56 118 L88 118 Q80 200 90 290 Q70 296 56 290 Z', '#FFD166') + p('M204 118 L172 118 Q180 200 170 290 Q190 296 204 290 Z', '#FFD166') +
    line('M68 122 Q66 200 70 290 M192 122 Q194 200 190 290', '#F4B740', 3);
  const sill = r(58, 280, 144, 12, '#FFFFFF', 5) + r(58, 288, 144, 4, '#000', 0, 'opacity=".06"');

  const poster = toy('poster', r(222, 150, 62, 76, '#FFFFFF', 4) +
    p('M232 206 A21 21 0 0 1 274 206', 'none', 'stroke="#FF6F82" stroke-width="5"') + p('M238 206 A15 15 0 0 1 268 206', 'none', 'stroke="#FFD166" stroke-width="5"') +
    p('M244 206 A9 9 0 0 1 262 206', 'none', 'stroke="#7FD6C4" stroke-width="5"') + c(236, 208, 6, '#E8F0FA') + c(270, 208, 6, '#E8F0FA') +
    r(246, 146, 14, 8, '#FFE9A8', 2, 'opacity=".8"'), 'sparkle');

  const P0 = [8, 92], P1 = [154, 150], P2 = [300, 92];
  const colors = ['#FFE66D', '#FF5C7A', '#5DADE2', '#7CF29C', '#FFB347'];
  let bulbs = '';
  for (let i = 1; i < 14; i++) {
    const t = i / 14;
    const x = (1 - t) ** 2 * P0[0] + 2 * (1 - t) * t * P1[0] + t * t * P2[0];
    const y = (1 - t) ** 2 * P0[1] + 2 * (1 - t) * t * P1[1] + t * t * P2[1];
    bulbs += r(x - 1.5, y - 1, 3, 4, '#3F3A5A') + `<ellipse class="bulb" cx="${x.toFixed(1)}" cy="${(y + 7).toFixed(1)}" rx="3.6" ry="5" fill="${colors[i % 5]}" style="animation-delay:${(i % 4) * 0.3}s"/>`;
  }
  const lights = toy('lights', line(`M${P0} Q${P1} ${P2}`, '#3F3A5A', 2) + c(8, 92, 3, '#3F3A5A') + c(300, 92, 3, '#3F3A5A') + bulbs, 'jingle', 'lights-on');

  let flakes = '';
  [[120, 480], [160, 500], [200, 476], [140, 516], [190, 512], [220, 494]].forEach(([x, y]) => {
    flakes += line(`M${x} ${y - 6} L${x} ${y + 6} M${x - 5} ${y - 3} L${x + 5} ${y + 3} M${x - 5} ${y + 3} L${x + 5} ${y - 3}`, '#FFFFFF', 2);
  });
  const bed = toy('bed',
    p('M12 566 L12 410 Q12 380 30 380 Q48 380 48 410 L48 566 Z', '#C98B55') + p('M30 402 C24 394 16 402 30 414 C44 402 36 394 30 402 Z', '#FF8FA3') +
    r(44, 546, 182, 40, '#4B3F6B', 0, 'opacity=".5"') +
    slot('underBed') +
    r(44, 546, 182, 40, '#2B2340', 0, 'opacity=".22" pointer-events="none"') +
    r(20, 560, 12, 26, '#A8703F', 3) + r(222, 560, 12, 26, '#A8703F', 3) +
    r(40, 468, 190, 52, '#FFFFFF', 10) +
    r(50, 444, 64, 34, '#FFFFFF', 14) + r(50, 466, 64, 12, '#E6E1F5', 6) +
    slot('bed') +
    p('M96 460 Q96 452 104 452 L228 452 Q236 452 236 460 L236 528 Q236 536 228 536 L104 536 Q96 536 96 528 Z', '#E74C5C') + flakes +
    r(96, 452, 140, 16, '#FFFFFF', 6) + line('M104 460 L228 460', '#F2C9D0', 2) +
    r(36, 518, 200, 30, '#C98B55', 6) + r(36, 540, 200, 8, '#A8703F', 4) +
    p('M208 566 L208 440 Q208 424 222 424 Q236 424 236 440 L236 566 Z', '#C98B55') + p('M226 426 Q236 430 236 440 L236 566 L228 566 Z', '#A8703F'), 'boing');

  const chest = ctr('chest',
    `<g class="so">${p('M242 530 L296 530 L304 488 L234 488 Z', '#F08A80')}${p('M236 496 L302 496 L301 502 L237 502 Z', '#F2C14E')}</g>` +
    r(242, 520, 54, 14, '#4A2420', 3) +
    inside(c(258, 522, 9, '#3E7CE0') + c(256, 519, 3, '#fff', 'opacity=".6"') + c(284, 521, 7, '#B07443') + slot('chest')) +
    r(238, 530, 62, 54, '#E2574C', 6) + r(238, 540, 62, 5, '#F2C14E') + r(238, 570, 62, 5, '#F2C14E') + p(starPath(269, 557, 9, 4), '#F2C14E') +
    `<g class="sc">${r(234, 514, 70, 20, '#D9473C', 8)}${r(234, 522, 70, 4, '#F2C14E')}</g>`);

  const teddy = toy('teddy', e(372, 312, 15, 14, '#B07443') + c(372, 290, 12, '#B07443') + c(362, 280, 5, '#B07443') + c(382, 280, 5, '#B07443') +
    c(362, 280, 2.5, '#E8C9A0') + c(382, 280, 2.5, '#E8C9A0') + e(372, 295, 5, 4, '#E8C9A0') + c(368, 288, 1.6, '#333') + c(376, 288, 1.6, '#333') + c(372, 293, 1.5, '#333') +
    c(360, 318, 5, '#B07443') + c(384, 318, 5, '#B07443'), 'squeak');
  const bunny = toy('bunny', e(318, 398, 11, 13, '#F7A6C8') + c(318, 378, 10, '#F7A6C8') + e(313, 360, 4, 11, '#F7A6C8') + e(323, 360, 4, 11, '#F7A6C8') +
    e(313, 360, 2, 7, '#FFFFFF') + e(323, 360, 2, 7, '#FFFFFF') + c(314, 377, 1.5, '#333') + c(322, 377, 1.5, '#333') + c(318, 381, 1.5, '#D9263D'), 'squeak');
  const penguin = toy('penguin', e(382, 390, 13, 21, '#2E3A59') + e(382, 395, 8, 14, '#FFFFFF') + c(378, 379, 1.6, '#fff') + c(386, 379, 1.6, '#fff') +
    p('M379 384 L385 384 L382 389 Z', '#FF8C42') + p('M370 374 Q382 352 394 374 Z', '#D9263D') + c(394, 362, 3.5, '#FFFFFF') + r(369, 372, 26, 5, '#FFFFFF', 2.5), 'squeak');
  const blocks = toy('blocks', r(308, 470, 24, 24, '#E74C3C', 3) + r(334, 470, 24, 24, '#3E7CE0', 3) + r(321, 446, 24, 24, '#F2C14E', 3) +
    `<g font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="15" fill="#fff" text-anchor="middle"><text x="320" y="488">A</text><text x="346" y="488">B</text><text x="333" y="464">C</text></g>`, 'boing');
  const robot = toy('robot', r(362, 452, 26, 40, '#9AA7B4', 4) + r(366, 432, 18, 18, '#B8C6D3', 4) + c(371, 441, 2.5, '#7CC4E8') + c(379, 441, 2.5, '#7CC4E8') +
    line('M375 432 L375 424', '#9AA7B4', 2) + c(375, 422, 3, '#D9263D') + r(367, 462, 16, 10, '#7CC4E8', 2), 'beep');
  const shelf = r(300, 236, 96, 350, '#B9855A', 6) + r(306, 242, 84, 338, '#F6E7D8', 3) +
    r(300, 326, 96, 8, '#A8734A') + r(300, 412, 96, 8, '#A8734A') + r(300, 496, 96, 8, '#A8734A') +
    r(310, 282, 10, 44, '#3E7CE0', 2) + r(321, 288, 9, 38, '#2FA35F', 2) + r(331, 278, 11, 48, '#F2C14E', 2) +
    teddy + bunny + penguin + slot('plush') + blocks + robot +
    r(308, 536, 38, 42, '#D9A066', 6) + r(350, 536, 38, 42, '#D9A066', 6) + line('M308 550 L346 550 M308 564 L346 564 M350 550 L388 550 M350 564 L388 564', '#B98250', 2) +
    toy('ball', c(369, 530, 10, '#E74C3C') + p('M359 530 Q369 522 379 530', 'none', 'stroke="#fff" stroke-width="2.5"'), 'boing') +
    toy('rocket', p('M340 236 L340 206 Q348 188 356 206 L356 236 Z', '#FFFFFF') + c(348, 214, 4, '#7CC4E8') + p('M340 222 L332 236 L340 236 Z', '#D9263D') + p('M356 222 L364 236 L356 236 Z', '#D9263D'), 'whoosh');

  const rug = e(206, 632, 130, 26, '#F7A6C8') + e(206, 632, 114, 20, '#FBC4DA') + e(206, 632, 100, 16, 'none', 'stroke="#fff" stroke-width="3" stroke-dasharray="3 9"');

  return base('#DDD3F7', stars, woodFloor('#D9A26B', '#BE8650')) + rug + win + curtains + sill + slot('window') + poster + lights + slot('lights') + bed + chest + shelf;
}

// ---------- casa inteira ----------
function outside() {
  return r(-3000, -2000, 7600, 5000, '#CFEAFB') + r(-3000, 716, 7600, 3000, '#FFFFFF') +
    e(-120, 720, 160, 40, '#FFFFFF') + e(1720, 720, 160, 40, '#FFFFFF');
}

function frame() {
  let s = r(-24, -900, 1648, 882, '#C0392B') + r(-24, -60, 1648, 42, '#A93226');
  for (let x = -24; x < 1630; x += 26) s += c(x + 13, -26, 13, '#C0392B');
  s += r(-24, -18, 1648, 22, '#F3E1CF') + r(-24, 0, 1648, 4, '#E2C8AF');
  s += r(-24, 700, 1648, 18, '#F3E1CF') + r(-24, 716, 1648, 26, '#D9B79A');
  for (let i = 0; i <= 4; i++) {
    const x = i * RW;
    s += r(x - 7, -18, 14, 736, '#F3E1CF') + r(x + 3, -18, 4, 736, '#E2C8AF');
  }
  return s;
}

export const SCENE_CSS = `
.ctr{cursor:pointer}
.door{transition:transform .4s cubic-bezier(.34,1.5,.64,1);transform-box:fill-box}
.hl{transform-origin:0% 50%}.hr{transform-origin:100% 50%}
.ctr.open .door{transform:scaleX(.14)}
.so{opacity:0}.ctr.open .so{opacity:1}.ctr.open .sc{opacity:0}
.ctr:not(.open) .inside{visibility:hidden}
.toy{transform-box:fill-box;transform-origin:50% 100%;cursor:pointer}
.boing{animation:boing .55s ease}
@keyframes boing{0%{transform:scale(1,1)}30%{transform:scale(1.08,.9)}55%{transform:scale(.95,1.07)}78%{transform:scale(1.02,.98)}100%{transform:scale(1,1)}}
.bulb{transition:opacity .3s;opacity:.25}
.lights-on .bulb{opacity:1;animation:tw 1.1s ease-in-out infinite alternate}
@keyframes tw{from{opacity:1}to{opacity:.4}}
.lamp-light{opacity:0;transition:opacity .3s;pointer-events:none}
.lamp-on .lamp-light{opacity:.4}
.flake{animation-name:fall;animation-timing-function:linear;animation-iteration-count:infinite}
@keyframes fall{from{transform:translateY(0)}to{transform:translateY(190px)}}
.ch-inner{transform-box:fill-box;transform-origin:50% 100%}
.found .ch-inner{animation:hop .55s ease 3}
@keyframes hop{0%,100%{transform:translateY(0)}45%{transform:translateY(-14%)}}
.trail,.trail *{pointer-events:none}
`;

export function houseSVG() {
  const defs = `<defs>
    <clipPath id="clipWin0"><rect x="40" y="104" width="116" height="172" rx="5"/></clipPath>
    <clipPath id="clipWin2"><path d="M330 216 L330 166 Q330 140 354 140 Q378 140 378 166 L378 216 Z"/></clipPath>
    <clipPath id="clipWin3"><rect x="76" y="138" width="108" height="136" rx="4"/></clipPath>
  </defs>`;
  const rooms = [sala(), cozinha(), banheiro(), quarto()]
    .map((s, i) => `<g data-room="${i}" transform="translate(${i * RW} 0)">${s}<g class="trail" data-trail="${i}"></g></g>`).join('');
  return `<style>${SCENE_CSS}</style>${defs}${outside()}${rooms}${frame()}`;
}

// ---------- pistas no chão ----------
const TRAIL_KINDS = ['boots', 'glitter', 'candy', 'snow', 'cookie'];
function trailItem(kind, x, y, rot, i) {
  switch (kind) {
    case 'boots':
      return `<g transform="translate(${x} ${y}) rotate(${rot})" opacity=".75">${e(i % 2 ? 4 : -4, 0, 5, 3, '#D9263D')}${c(i % 2 ? 10 : 2, -1.5, 2.2, '#D9263D')}</g>`;
    case 'glitter':
      return sparkle(x, y, 6, '#F2C14E') + sparkle(x + 9, y - 5, 3, '#FFE66D');
    case 'candy':
      return `<g transform="translate(${x} ${y}) rotate(${rot})">${p('M-9 -4 L-5 0 L-9 4 Z', '#D9263D')}${p('M9 -4 L5 0 L9 4 Z', '#D9263D')}${c(0, 0, 5, '#FFFFFF')}${line('M-3 -3 L3 3 M-4 1 L1 4 M-1 -4 L4 -1', '#D9263D', 1.5)}</g>`;
    case 'snow':
      return line(`M${x} ${y - 6} L${x} ${y + 6} M${x - 5} ${y - 3} L${x + 5} ${y + 3} M${x - 5} ${y + 3} L${x + 5} ${y - 3}`, '#FFFFFF', 2.2) + c(x, y, 1.8, '#9BD3F2');
    default:
      return c(x, y, 3, '#B87A3A') + c(x + 6, y + 2, 2, '#D99A55') + c(x - 4, y + 3, 1.6, '#B87A3A');
  }
}

export function trailSVG(day, targetX) {
  const kind = TRAIL_KINDS[day % TRAIL_KINDS.length];
  const rnd = rng(day * 97 + 13);
  const startX = targetX > 200 ? 30 : 370;
  const n = 6;
  let s = '';
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const x = startX + (targetX - startX) * t + (rnd() - 0.5) * 10;
    const y = 640 - t * 34 + (i % 2 ? 6 : -6);
    const rot = targetX > startX ? 0 : 180;
    s += trailItem(kind, x.toFixed(1), y.toFixed(1), rot + (rnd() - 0.5) * 30, i);
  }
  return s;
}
