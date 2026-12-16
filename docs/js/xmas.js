// v5.8: enfeitar a árvore de Natal da sala e embrulhar presentes (que ela entrega para quem quiser).
// Sem import de art.js (o art.js é que usa este arquivo para desenhar a árvore e os pacotes).
import { jackStarSVG, noelMugOrnSVG } from './natal-art.js';
import { hutOrnSVG } from './yaga-art.js';

const r = (x, y, w, h, fill, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${extra}/>`;
const c = (cx, cy, rr, fill, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="${fill}" ${extra}/>`;
const e = (cx, cy, rx, ry, fill, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
const p = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
const ln = (d, stroke, w, extra = '') => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const tx = (x, y, s, size, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" dominant-baseline="central" ${extra}>${s}</text>`;
function starPath(cx, cy, R, ri) {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? ri : R;
    const a = (-90 + i * 36) * (Math.PI / 180);
    d += `${i ? 'L' : 'M'}${(cx + Math.cos(a) * rad).toFixed(1)} ${(cy + Math.sin(a) * rad).toFixed(1)} `;
  }
  return `${d}Z`;
}
const emojiFont = 'font-family="Noto Color Emoji, Apple Color Emoji, Segoe UI Emoji, sans-serif"';

// ======================= ÁRVORE =======================
const CX = 380;
const LAYERS = [[190, 362, 118], [112, 252, 90], [52, 152, 62]];
const GARL = [[[CX - 46, 140], [CX, 162], [CX + 46, 128]], [[CX - 74, 236], [CX, 264], [CX + 78, 220]], [[CX - 102, 340], [CX, 374], [CX + 106, 322]]];
const BALL_COLORS = ['#D9263D', '#F2C14E', '#3E7CE0', '#FF6FA3', '#C9CED6', '#9B6BF2', '#2FBF71', '#FF8C1A'];

export const DEFAULT_TREE = {
  lights: 'multi', top: 'star',
  orn: [[342, 128, '#D9263D'], [418, 120, '#F2C14E'], [326, 196, '#3E7CE0'], [436, 210, '#FF6FA3'], [372, 184, '#F2C14E'], [298, 292, '#F2C14E'],
    [382, 286, '#D9263D'], [458, 300, '#3E7CE0'], [282, 344, '#FF6FA3'], [474, 348, '#D9263D'], [352, 330, '#3E7CE0'], [412, 244, '#D9263D'], [318, 252, '#F2C14E'], [430, 330, '#F2C14E']]
    .map(([x, y, col]) => ({ k: 'ball', c: col, x, y })),
};

const ORN = {
  ball: (o) => r(o.x - 3, o.y - 12, 6, 5, '#C2922A', 1) + c(o.x, o.y, 9, o.c || '#D9263D') + c(o.x - 3, o.y - 3, 2.6, '#fff', 'opacity=".75"'),
  cane: (o) => {
    const d = `M${o.x + 3} ${o.y + 12} L${o.x + 3} ${o.y - 4} Q${o.x + 3} ${o.y - 11} ${o.x - 3} ${o.y - 11} Q${o.x - 8} ${o.y - 11} ${o.x - 8} ${o.y - 5}`;
    return ln(d, '#FFFFFF', 4.6) + ln(d, '#E0213B', 4.6, 'stroke-dasharray="3 3" stroke-linecap="butt"');
  },
  bow: (o) => p(`M${o.x} ${o.y} Q${o.x - 15} ${o.y - 13} ${o.x - 12} ${o.y + 3} Z`, '#E0213B') + p(`M${o.x} ${o.y} Q${o.x + 15} ${o.y - 13} ${o.x + 12} ${o.y + 3} Z`, '#E0213B') +
    p(`M${o.x - 2} ${o.y} L${o.x - 7} ${o.y + 13} L${o.x - 2} ${o.y + 10} Z`, '#B5172C') + p(`M${o.x + 2} ${o.y} L${o.x + 7} ${o.y + 13} L${o.x + 2} ${o.y + 10} Z`, '#B5172C') + c(o.x, o.y, 3.4, '#B5172C'),
  bell: (o) => r(o.x - 2, o.y - 14, 4, 4, '#C2922A', 1) + p(`M${o.x - 9} ${o.y + 6} Q${o.x - 9} ${o.y - 11} ${o.x} ${o.y - 11} Q${o.x + 9} ${o.y - 11} ${o.x + 9} ${o.y + 6} Z`, '#F2C14E') +
    r(o.x - 11, o.y + 4, 22, 4.5, '#E0A92E', 2) + c(o.x, o.y + 10, 2.8, '#C2922A') + c(o.x - 3.5, o.y - 5, 1.8, '#fff', 'opacity=".7"'),
  star: (o) => p(starPath(o.x, o.y, 10.5, 4.6), '#FFD23F', 'stroke="#F2A900" stroke-width="1.5" stroke-linejoin="round"'),
  heart: (o) => p(`M${o.x} ${o.y + 9} C${o.x - 15} ${o.y} ${o.x - 9} ${o.y - 13} ${o.x} ${o.y - 5} C${o.x + 9} ${o.y - 13} ${o.x + 15} ${o.y} ${o.x} ${o.y + 9} Z`, '#FF4F8B') + c(o.x - 4.5, o.y - 3.5, 1.8, '#fff', 'opacity=".7"'),
  ginger: (o) => ln(`M${o.x - 5} ${o.y + 1} L${o.x - 10} ${o.y - 2} M${o.x + 5} ${o.y + 1} L${o.x + 10} ${o.y - 2} M${o.x - 3} ${o.y + 10} L${o.x - 6} ${o.y + 15} M${o.x + 3} ${o.y + 10} L${o.x + 6} ${o.y + 15}`, '#B87333', 3.8) +
    e(o.x, o.y + 4, 6, 7.5, '#B87333') + c(o.x, o.y - 7, 5.6, '#B87333') + c(o.x - 2, o.y - 8, 0.95, '#fff') + c(o.x + 2, o.y - 8, 0.95, '#fff') + c(o.x, o.y + 2, 1.2, '#fff') + c(o.x, o.y + 6, 1.2, '#fff'),
  flake: (o) => ln(`M${o.x} ${o.y - 11} L${o.x} ${o.y + 11} M${o.x - 9.5} ${o.y - 5.5} L${o.x + 9.5} ${o.y + 5.5} M${o.x - 9.5} ${o.y + 5.5} L${o.x + 9.5} ${o.y - 5.5}`, '#FFFFFF', 2.6) + c(o.x, o.y, 2.6, '#9FD8FF'),
  candy: (o) => p(`M${o.x - 6} ${o.y} L${o.x - 13} ${o.y - 6} L${o.x - 13} ${o.y + 6} Z`, '#2FBF71') + p(`M${o.x + 6} ${o.y} L${o.x + 13} ${o.y - 6} L${o.x + 13} ${o.y + 6} Z`, '#2FBF71') +
    c(o.x, o.y, 7.5, '#2FBF71') + ln(`M${o.x - 5} ${o.y - 4} Q${o.x} ${o.y} ${o.x + 5} ${o.y + 4}`, '#fff', 2.2),
  // v5.13: enfeites de quintal (aba "Lá fora" do pinheiro)
  cone: (o) => ln(`M${o.x} ${o.y - 17} L${o.x} ${o.y - 10}`, '#D9263D', 2.2) + e(o.x, o.y + 1, 8, 11, '#9A6233') +
    [-5, 0, 5].map((dy) => ln(`M${o.x - 6.5} ${o.y + dy} Q${o.x - 3.2} ${o.y + dy + 3.5} ${o.x} ${o.y + dy} Q${o.x + 3.2} ${o.y + dy + 3.5} ${o.x + 6.5} ${o.y + dy}`, '#6B3F1F', 1.6)).join('') +
    e(o.x, o.y - 8.5, 6, 3, '#FFFFFF'),
  feeder: (o) => ln(`M${o.x} ${o.y - 21} L${o.x} ${o.y - 14}`, '#8C5A3C', 1.6) + r(o.x - 10, o.y - 8, 20, 16, '#E9B97A', 2) +
    p(`M${o.x - 14} ${o.y - 6} L${o.x} ${o.y - 16} L${o.x + 14} ${o.y - 6} Z`, '#D9263D') + p(`M${o.x - 14} ${o.y - 6} L${o.x} ${o.y - 16} L${o.x + 3} ${o.y - 14} L${o.x - 10} ${o.y - 5} Z`, '#fff', 'opacity=".35"') +
    c(o.x, o.y, 4, '#5A3A2A') + r(o.x - 13, o.y + 7, 26, 4.5, '#B9855A', 2) +
    [[-8, '#F2C14E'], [-4, '#C98B45'], [3, '#F2C14E'], [8, '#C98B45']].map(([dx, col]) => c(o.x + dx, o.y + 6.6, 1.5, col)).join(''),
  bigbow: (o) => `<g transform="translate(${o.x} ${o.y}) scale(1.6)">${ORN.bow({ x: 0, y: 0 })}</g>`,
  icicle: (o) => r(o.x - 4, o.y - 15, 8, 3.5, '#C9CED6', 1.5) +
    p(`M${o.x - 5} ${o.y - 12} L${o.x + 5} ${o.y - 12} L${o.x + 1} ${o.y + 15} L${o.x - 1} ${o.y + 15} Z`, '#BFE6FF', 'stroke="#8FCDF5" stroke-width="1.2" stroke-linejoin="round"') +
    p(`M${o.x - 2.6} ${o.y - 10} L${o.x - 0.6} ${o.y - 10} L${o.x - 0.6} ${o.y + 6} Z`, '#fff', 'opacity=".8"'),
  snowmini: (o) => c(o.x, o.y + 5, 7.5, '#fff', 'stroke="#C9DDEB" stroke-width="1.2"') + c(o.x, o.y - 6, 5.5, '#fff', 'stroke="#C9DDEB" stroke-width="1.2"') +
    c(o.x - 2, o.y - 7, 0.9, '#333') + c(o.x + 2, o.y - 7, 0.9, '#333') + p(`M${o.x} ${o.y - 5.6} L${o.x + 5} ${o.y - 4.8} L${o.x} ${o.y - 4} Z`, '#FF8C42') +
    r(o.x - 5.5, o.y - 2, 11, 2.8, '#D9263D', 1.4) + r(o.x - 4, o.y - 16, 8, 6, '#333', 1) + r(o.x - 6, o.y - 11, 12, 2, '#333', 1),
  // v5.17: enfeites da Vila das Abóboras (aba "Da Vila" da árvore torta da Praça)
  vbat: (o) => p(`M${o.x} ${o.y} Q${o.x - 8} ${o.y - 9} ${o.x - 17} ${o.y - 4} Q${o.x - 13} ${o.y - 1} ${o.x - 14} ${o.y + 4} Q${o.x - 9} ${o.y} ${o.x - 6} ${o.y + 5} Q${o.x - 3} ${o.y + 1} ${o.x} ${o.y + 3} Z`, '#5E4B86') +
    p(`M${o.x} ${o.y} Q${o.x + 8} ${o.y - 9} ${o.x + 17} ${o.y - 4} Q${o.x + 13} ${o.y - 1} ${o.x + 14} ${o.y + 4} Q${o.x + 9} ${o.y} ${o.x + 6} ${o.y + 5} Q${o.x + 3} ${o.y + 1} ${o.x} ${o.y + 3} Z`, '#5E4B86') +
    e(o.x, o.y + 1, 5.5, 7, '#7462A4') + p(`M${o.x - 4} ${o.y - 4} L${o.x - 3} ${o.y - 9} L${o.x - 1} ${o.y - 5} Z M${o.x + 4} ${o.y - 4} L${o.x + 3} ${o.y - 9} L${o.x + 1} ${o.y - 5} Z`, '#7462A4') +
    c(o.x - 2, o.y - 1, 1.5, '#FFE066') + c(o.x + 2, o.y - 1, 1.5, '#FFE066') + r(o.x - 5, o.y + 4, 10, 3, '#D9263D', 1.5),
  vpump: (o) => ln(`M${o.x} ${o.y - 16} L${o.x} ${o.y - 11}`, '#C2922A', 2) + e(o.x - 5, o.y, 6.5, 9, '#FF8C1A') + e(o.x + 5, o.y, 6.5, 9, '#FF8C1A') + e(o.x, o.y, 7.5, 9.5, '#FF9F2E') +
    r(o.x - 1.5, o.y - 12, 3, 4, '#2FA35F', 1) + p(`M${o.x - 5} ${o.y - 2} L${o.x - 2} ${o.y - 5} L${o.x - 1} ${o.y - 1} Z M${o.x + 5} ${o.y - 2} L${o.x + 2} ${o.y - 5} L${o.x + 1} ${o.y - 1} Z`, '#5A2A00') +
    p(`M${o.x - 4} ${o.y + 3} Q${o.x} ${o.y + 7} ${o.x + 4} ${o.y + 3} Q${o.x} ${o.y + 5} ${o.x - 4} ${o.y + 3} Z`, '#5A2A00'),
  vspider: (o) => ln(`M${o.x} ${o.y - 22} L${o.x} ${o.y - 6}`, '#E6E3F4', 1.2) +
    [-1, 1].map((sg) => [0, 1, 2].map((k) => ln(`M${o.x + sg * 4} ${o.y - 1 + k * 3} Q${o.x + sg * (10 + k)} ${o.y - 6 + k * 4} ${o.x + sg * (12 + k)} ${o.y + 3 + k * 3}`, '#2B2340', 1.8)).join('')).join('') +
    e(o.x, o.y + 2, 6.5, 6, '#3A3150') + c(o.x - 2.2, o.y + 1, 1.6, '#fff') + c(o.x + 2.2, o.y + 1, 1.6, '#fff') +
    p(`M${o.x - 6} ${o.y - 3} Q${o.x} ${o.y - 15} ${o.x + 8} ${o.y - 9} Q${o.x + 4} ${o.y - 6} ${o.x + 5} ${o.y - 3} Z`, '#D9263D') + c(o.x + 8.5, o.y - 9, 2.2, '#fff') + r(o.x - 7, o.y - 4.5, 13, 3, '#fff', 1.5),
  vbone: (o) => `<g transform="rotate(-20 ${o.x} ${o.y})">${c(o.x - 10, o.y - 3, 4, '#F7F4EE')}${c(o.x - 10, o.y + 3, 4, '#F7F4EE')}${c(o.x + 10, o.y - 3, 4, '#F7F4EE')}${c(o.x + 10, o.y + 3, 4, '#F7F4EE')}` +
    `${r(o.x - 10, o.y - 3, 20, 6, '#F7F4EE')}</g>` + p(`M${o.x} ${o.y} Q${o.x - 7} ${o.y - 8} ${o.x - 6} ${o.y + 1} Z M${o.x} ${o.y} Q${o.x + 7} ${o.y - 8} ${o.x + 6} ${o.y + 1} Z`, '#D9263D') + c(o.x, o.y, 2, '#A9182C'),
  // v5.18: presente da Vovó Yaga (a casinha de pernas de galinha); só aparece no editor depois de ganhar
  yagaHut: (o) => hutOrnSVG(o.x, o.y),
  // v5.24: presente do Papai Noel na barraca de chá (a caneca dele)
  noelMug: (o) => noelMugOrnSVG(o.x, o.y),
};
// enfeites de presente (gifts do openTreeEditor diz quais ela já ganhou); entram no fim da aba Enfeites
export const ORN_GIFTS = [{ k: 'yagaHut', name: 'Casinha da Vovó Yaga', vb: '-20 -21 40 40' }, { k: 'noelMug', name: 'Caneca do Papai Noel', vb: '-20 -21 40 40' }];
export const ORN_VILA = [
  { k: 'vbat', name: 'Morceguinho' }, { k: 'vpump', name: 'Abobrinha' }, { k: 'vspider', name: 'Aranhinha' }, { k: 'vbone', name: 'Osso' }, { k: 'bell', name: 'Sininho' },
];
export const ORN_KINDS = [
  { k: 'cane', name: 'Bengalinha' }, { k: 'bow', name: 'Laço' }, { k: 'bell', name: 'Sino' }, { k: 'star', name: 'Estrelinha' },
  { k: 'heart', name: 'Coração' }, { k: 'ginger', name: 'Biscoitinho' }, { k: 'flake', name: 'Floco' }, { k: 'candy', name: 'Bala' },
];
export const ORN_OUT = [
  { k: 'feeder', name: 'Comedouro' }, { k: 'cone', name: 'Pinha' }, { k: 'bigbow', name: 'Laço grande' }, { k: 'icicle', name: 'Gelo' }, { k: 'snowmini', name: 'Bonequinho' },
];
// com comedouro ou pinha no pinheiro, o passarinho da casinha vem visitar (pousa em cima do enfeite)
export const BIRD_PERCH = { feeder: [0, -25], cone: [0, -20] };
const ornSVG = (o) => (ORN[o.k] || ORN.ball)(o);

export const LIGHTS = {
  multi: { name: 'Coloridas', cols: ['#FFE66D', '#FF5C7A', '#5DADE2', '#7CF29C', '#FFB347'] },
  gold: { name: 'Douradas', cols: ['#FFE08A', '#FFD23F'] },
  blue: { name: 'Azuis', cols: ['#8FDCFF', '#4FC3F7'] },
  red: { name: 'Vermelhas', cols: ['#FF7A88', '#FF3D57'] },
  none: { name: 'Sem luzes', cols: [] },
};
// pisca-pisca nas curvas da guirlanda (sh = formato da árvore: sala ou pinheiro do quintal)
function bulbs(cols, sh) {
  if (!cols.length) return '';
  let s = '';
  let k = 0;
  sh.garl.forEach(([[x0, y0], [x1, y1], [x2, y2]], gi) => {
    const step = sh.steps[gi];
    if (sh.kReset) k = 0;
    for (let t = step / 2; t < 1; t += step) {
      const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * x1 + t * t * x2;
      const y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * y1 + t * t * y2;
      s += `<circle class="bulb" cx="${x.toFixed(1)}" cy="${(y + sh.boff).toFixed(1)}" r="4.5" fill="${cols[k % cols.length]}" style="animation-delay:${(k % 4) * 0.3}s"/>`;
      k++;
    }
  });
  return s;
}

const T = (x, y) => `translate(${x} ${y})`;
export const TOPS = {
  star: { name: 'Estrela', svg: p(starPath(CX, 46, 26, 11), '#FFD23F', 'stroke="#F2A900" stroke-width="3" stroke-linejoin="round"') + c(CX - 6, 39, 3.5, '#fff', 'opacity=".7"') },
  angel: { name: 'Anjinho', svg: `<g transform="${T(CX, 50)}">${e(-15, -4, 13, 19, '#EAF6FF', 'stroke="#CFE3F5" stroke-width="1.5" transform="rotate(-20 -15 -4)"')}${e(15, -4, 13, 19, '#EAF6FF', 'stroke="#CFE3F5" stroke-width="1.5" transform="rotate(20 15 -4)"')}
      ${p('M0 -14 L17 22 Q0 28 -17 22 Z', '#FFFFFF', 'stroke="#E3E8F0" stroke-width="1.5"')}${c(0, -20, 9, '#F7D2B0')}${p('M-9 -21 Q-9 -32 0 -31 Q9 -32 9 -21 Q4 -27 0 -26 Q-4 -27 -9 -21 Z', '#F6C945')}
      ${c(-3, -20, 1.2, '#3B2A2A')}${c(3, -20, 1.2, '#3B2A2A')}${e(0, -36, 9, 3, 'none', 'stroke="#FFD23F" stroke-width="2.6"')}</g>` },
  bow: { name: 'Laço', svg: `<g transform="${T(CX, 48)} scale(2.2)">${ORN.bow({ x: 0, y: 0 })}</g>` },
  heart: { name: 'Coração', svg: `<g transform="${T(CX, 44)} scale(2.3)">${ORN.heart({ x: 0, y: 0 })}</g>` },
  flake: { name: 'Floco de neve', svg: `<g transform="${T(CX, 44)} scale(2.3)">${ORN.flake({ x: 0, y: 0 })}</g>` },
  // v5.12: presente do Jack na manhã de Natal (só aparece no editor depois de ganhar)
  jack: { name: 'Estrela do Jack', gift: true, svg: jackStarSVG(CX, 48, 28) },
};

const layerSVG = (top, bot, hw) =>
  p(`M${CX} ${top} L${CX + hw} ${bot} Q${CX} ${bot + 18} ${CX - hw} ${bot} Z`, '#2FA35F', 'stroke="#2FA35F" stroke-width="14" stroke-linejoin="round"') +
  p(`M${CX} ${top} L${CX + hw} ${bot} Q${CX + hw * 0.55} ${bot + 12} ${CX + 4} ${bot + 17} Z`, '#24894F');

// v5.13: o pinheiro do quintal usa o mesmo editor, com o desenho dele (sem os enfeites, fica igual ao de sempre)
export const DEFAULT_PINE = { lights: 'multi', top: 'star', orn: [] };
const PCX = 140;
const PK = 0.62; // as ponteiras da sala, menores, no alto do pinheiro
const SHAPES = {
  sala: {
    cx: CX, layers: LAYERS, garl: GARL, steps: [0.15, 0.15, 0.15], boff: 4, rope: true, kReset: false, def: DEFAULT_TREE,
    view: '232 4 296 416', title: '🎄 Enfeitar a árvore',
    base: () => r(CX - 10, 356, 20, 18, '#8C5A3C') + layerSVG(190, 362, 118) + layerSVG(112, 252, 90) + layerSVG(52, 152, 62),
    top: (id) => (TOPS[id] || TOPS.star).svg,
    pot: () => p(`M${CX - 34} 370 L${CX + 34} 370 L${CX + 27} 410 L${CX - 27} 410 Z`, '#D9263D') + r(CX - 38, 366, 76, 11, '#F2C14E', 5),
  },
  quintal: {
    cx: PCX, layers: [[40, 150, 70], [110, 250, 92], [190, 336, 110]],
    garl: [[[92, 140], [140, 164], [188, 136]], [[70, 238], [140, 270], [212, 232]], [[50, 322], [140, 358], [232, 318]]],
    steps: [0.18, 0.14, 0.12], boff: 3, rope: false, kReset: true, def: DEFAULT_PINE,
    view: '6 6 268 380', title: '🌲 Enfeitar o pinheiro', out: true,
    base: () => p('M140 40 L210 150 Q140 162 70 150 Z', '#2FA35F') + p('M140 110 L232 250 Q140 266 48 250 Z', '#2FA35F') + p('M140 190 L250 336 Q140 352 30 336 Z', '#2FA35F') +
      p('M140 40 L166 80 Q150 74 140 86 Q130 74 114 80 Z', '#FFFFFF') + p('M100 250 Q130 240 150 252 Q180 238 210 250 L200 260 Q160 250 110 262 Z', '#FFFFFF', 'opacity=".9"') +
      p('M70 336 Q120 320 160 338 Q200 322 240 334 L236 344 Q160 336 76 346 Z', '#FFFFFF', 'opacity=".9"') + r(130, 340, 20, 28, '#8C5A3C'),
    top: (id) => (!TOPS[id] || id === 'star' ? p(starPath(PCX, 36, 16, 7), '#FFD23F')
      : `<g transform="translate(${(PCX - CX * PK).toFixed(1)} ${(36 - 46 * PK).toFixed(1)}) scale(${PK})">${TOPS[id].svg}</g>`),
    // no editor, um montinho de neve no pé (no quintal o chão já é de neve)
    pot: () => e(PCX, 370, 74, 11, '#FFFFFF', 'stroke="#D6E8F5" stroke-width="2"'),
  },
};

// v5.17: a árvore torta da Praça da Vila (cômodo 7). Coordenadas do cômodo. Os galhos são curvas; o toque vale perto deles.
// A estrela da 1ª aula fica sempre no topo (o editor só abre depois dela). Sem nada salvo, fica igual à de antes.
const VILA_BRANCHES = [
  [[392, 424], [360, 340], [392, 270], 22], [[392, 270], [420, 210], [372, 150], 22],
  [[384, 248], [430, 214], [470, 204], 11], [[470, 204], [500, 198], [494, 176], 11], [[494, 176], [486, 160], [470, 170], 11],
  [[378, 196], [330, 180], [300, 150], 10], [[300, 150], [284, 132], [300, 122], 10], [[300, 122], [312, 116], [316, 130], 10],
  [[372, 150], [352, 118], [370, 96], 8], [[370, 96], [384, 82], [394, 96], 8],
];
const qpt = ([x0, y0], [x1, y1], [x2, y2], t) => [(1 - t) ** 2 * x0 + 2 * (1 - t) * t * x1 + t * t * x2, (1 - t) ** 2 * y0 + 2 * (1 - t) * t * y1 + t * t * y2];
export const DEFAULT_VILA_TREE = {
  lights: 'multi', top: 'star',
  orn: [[318, 170, '#7CF29C'], [452, 230, '#B58CF2'], [400, 310, '#FF8C1A'], [370, 130, '#FFE066']].map(([x, y, col]) => ({ k: 'ball', c: col, x, y })),
};
SHAPES.vila = {
  cx: 392, layers: [], garl: [[[300, 150], [340, 190], [380, 196]], [[388, 246], [440, 220], [490, 186]]], steps: [0.2, 0.2], boff: 0, rope: false, kReset: false, def: DEFAULT_VILA_TREE,
  view: '258 54 276 400', title: '🎃 Enfeitar a árvore torta', vila: true, noTop: true,
  hit: (x, y) => y < 404 && VILA_BRANCHES.some(([a, b, d, w]) => {
    for (let t = 0; t <= 1; t += 0.1) { const [px, py] = qpt(a, b, d, t); if (Math.hypot(x - px, y - py) <= w / 2 + 16) return true; }
    return false;
  }),
  base: () => ln('M392 424 Q360 340 392 270 Q420 210 372 150', '#3A2E2A', 22) + ln('M384 248 Q430 214 470 204 Q500 198 494 176 Q486 160 470 170', '#3A2E2A', 11) +
    ln('M378 196 Q330 180 300 150 Q284 132 300 122 Q312 116 316 130', '#3A2E2A', 10) + ln('M372 150 Q352 118 370 96 Q384 82 394 96', '#3A2E2A', 8),
  top: () => c(382, 80, 30, '#FFE066', 'opacity=".25"') + p(starPath(382, 80, 20, 9), '#FFD23F') + p(starPath(382, 80, 11, 5), '#FFF4B0'),
  pot: () => e(392, 428, 70, 10, '#E6E3F4') + e(392, 426, 52, 6, '#F4F2FB'),
};

// pedaços da árvore (o art.js encaixa os esconderijos entre eles)
export function treeParts(tree, kind = 'sala') {
  const sh = SHAPES[kind] || SHAPES.sala;
  const t = tree || sh.def;
  const gar = !sh.rope || t.lights === 'none' ? '' : sh.garl.map(([a, b, d]) => ln(`M${a} Q${b} ${d}`, '#F2C14E', 3.5)).join('');
  const deco = gar + (t.orn || []).map(ornSVG).join('') + bulbs((LIGHTS[t.lights] || LIGHTS.multi).cols, sh);
  return { base: sh.base(), deco, top: sh.top(t.top), pot: sh.pot() };
}
// tem comedouro ou pinha? (o passarinho só vem se tiver)
export const pineBirdSpots = (tree) => ((tree && tree.orn) || []).filter((o) => BIRD_PERCH[o.k]);

function inTree(sh, x, y) {
  if (sh.hit) return sh.hit(x, y);
  return sh.layers.some(([top, bot, hw]) => y >= top - 2 && y <= bot + 12 && Math.abs(x - sh.cx) <= (hw * (y - top)) / (bot - top) + 8);
}

const MAX_ORN = 40;
const clone = (t) => JSON.parse(JSON.stringify(t));

// editor da árvore; devolve a árvore nova, 'reset' (voltar à original) ou null (cancelou)
// kind: 'sala' (árvore de Natal) ou 'quintal' (pinheiro lá fora, com a aba "Lá fora"); jackStar: já ganhou a Estrela do Jack (5.12)
// gifts: enfeites de presente que ela já ganhou (ORN_GIFTS, v5.18)
export function openTreeEditor({ tree, sfx = () => {}, kind = 'sala', jackStar = false, gifts = [] } = {}) {
  return new Promise((resolve) => {
    const sh = SHAPES[kind] || SHAPES.sala;
    const t = clone(tree || sh.def);
    let tab = sh.vila ? 'vila' : 'balls';
    let brush = sh.vila ? { k: 'vbat', c: null } : { k: 'ball', c: BALL_COLORS[0] };
    let sel = -1;
    let drag = null;
    const el = document.createElement('div');
    el.className = `trip treeed${kind === 'quintal' ? ' pineed' : ''}${sh.vila ? ' vilaed' : ''}`;
    el.innerHTML = `<div class="te-stage"><svg class="te-svg" viewBox="${sh.view}" preserveAspectRatio="xMidYMid meet"><g class="te-tree lights-on"></g></svg></div>
      <div class="te-side">
        <h2>${sh.title}</h2>
        <div class="te-tabs">
          ${sh.vila ? '<button data-tab="vila">🎃 Da Vila</button>' : ''}<button data-tab="balls">🔴 Bolinhas</button><button data-tab="orn">🎀 Enfeites</button>${sh.out ? '<button data-tab="out">🌲 Lá fora</button>' : ''}
          <button data-tab="lights">💡 Luzes</button>${sh.noTop ? '' : '<button data-tab="top">⭐ Ponteira</button>'}
        </div>
        <div class="te-items"></div>
        <p class="te-tip"></p>
        <div class="te-tools"><button data-t="del">🗑️ Tirar</button><button data-t="clear">🧹 Tirar tudo</button><button data-t="reset">↩️ Original</button></div>
        <div class="te-btns"><button class="big-btn grey" data-x="cancel">Cancelar</button><button class="big-btn red" data-x="ok">✅ Pronto!</button></div>
      </div>`;
    document.getElementById('app').appendChild(el);
    const $ = (s) => el.querySelector(s);
    const svgEl = $('.te-svg');
    const treeG = $('.te-tree');

    const prev = (inner, vb = '-16 -16 32 32') => `<svg viewBox="${vb}" aria-hidden="true">${inner}</svg>`;
    function renderTree() {
      const parts = treeParts(t, kind);
      treeG.innerHTML = parts.base + parts.deco + parts.top + parts.pot +
        t.orn.map((o, i) => `<circle class="te-o" data-i="${i}" cx="${o.x}" cy="${o.y}" r="13" fill="#fff" fill-opacity="0"/>`).join('') +
        (sel >= 0 && t.orn[sel] ? `<circle class="te-sel" cx="${t.orn[sel].x}" cy="${t.orn[sel].y}" r="15" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="4 3"/>` : '');
    }
    function renderItems() {
      el.querySelectorAll('.te-tabs button').forEach((b) => b.classList.toggle('on', b.dataset.tab === tab));
      const box = $('.te-items');
      if (tab === 'balls') {
        box.innerHTML = BALL_COLORS.map((col) => `<button class="te-it ${brush.k === 'ball' && brush.c === col ? 'on' : ''}" data-k="ball" data-c="${col}">${prev(ORN.ball({ x: 0, y: 3, c: col }))}</button>`).join('');
      } else if (tab === 'orn') {
        box.innerHTML = ORN_KINDS.map((o) => `<button class="te-it ${brush.k === o.k ? 'on' : ''}" data-k="${o.k}">${prev(ORN[o.k]({ x: 0, y: 1 }))}<small>${o.name}</small></button>`).join('') +
          ORN_GIFTS.filter((o) => gifts.includes(o.k)).map((o) => `<button class="te-it ${brush.k === o.k ? 'on' : ''}" data-k="${o.k}">${prev(ORN[o.k]({ x: 0, y: 0 }), o.vb)}<small>${o.name}</small></button>`).join('');
      } else if (tab === 'vila') {
        box.innerHTML = ORN_VILA.map((o) => `<button class="te-it ${brush.k === o.k ? 'on' : ''}" data-k="${o.k}">${prev(ORN[o.k]({ x: 0, y: o.k === 'vspider' ? 5 : 1 }), o.k === 'vspider' ? '-17 -20 34 38' : '-18 -18 36 36')}<small>${o.name}</small></button>`).join('');
      } else if (tab === 'out') {
        box.innerHTML = ORN_OUT.map((o) => `<button class="te-it ${brush.k === o.k ? 'on' : ''}" data-k="${o.k}">${prev(ORN[o.k]({ x: 0, y: o.k === 'feeder' ? 3 : 1 }), o.k === 'bigbow' ? '-24 -24 48 48' : '-17 -20 34 38')}<small>${o.name}</small></button>`).join('');
      } else if (tab === 'lights') {
        box.innerHTML = Object.entries(LIGHTS).map(([id, L]) => `<button class="te-it wide ${t.lights === id ? 'on' : ''}" data-lights="${id}"><span class="te-dots">${(L.cols.length ? L.cols : ['#555']).slice(0, 4).map((col) => `<i style="background:${col}"></i>`).join('')}</span><small>${L.name}</small></button>`).join('');
      } else {
        box.innerHTML = Object.entries(TOPS).filter(([id, T0]) => !T0.gift || jackStar || t.top === id).map(([id, T0]) => `<button class="te-it ${t.top === id ? 'on' : ''}" data-top="${id}">${prev(T0.svg, id === 'jack' ? `${CX - 38} 14 76 76` : `${CX - 32} ${id === 'angel' ? 6 : 12} 64 64`)}<small>${T0.name}</small></button>`).join('');
      }
      box.querySelectorAll('.te-it').forEach((b) => b.addEventListener('click', () => {
        sfx('tap');
        if (b.dataset.k) { brush = { k: b.dataset.k, c: b.dataset.c || null }; }
        if (b.dataset.lights) { t.lights = b.dataset.lights; renderTree(); }
        if (b.dataset.top) { t.top = b.dataset.top; renderTree(); sfx('sparkle'); }
        renderItems();
      }));
      $('.te-tip').textContent = tab === 'vila' ? 'Enfeites da Vila das Abóboras! Escolha um e toque num galho. 🎃' : tab === 'out' ? 'Enfeites de quintal! Com comedouro ou pinha, um passarinho vem visitar. 🐦'
        : tab === 'balls' || tab === 'orn' ? `Escolha um enfeite e toque ${kind === 'quintal' ? 'no pinheiro' : 'na árvore'}! Arraste para mudar de lugar.` : tab === 'lights' ? 'Escolha a cor do pisca-pisca.' : 'Escolha o que vai lá no alto!';
    }
    function svgPt(ev) {
      const m = svgEl.getScreenCTM();
      if (!m) return { x: 0, y: 0 };
      const pt = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse());
      return { x: pt.x, y: pt.y };
    }
    svgEl.addEventListener('pointerdown', (ev) => {
      const pt = svgPt(ev);
      const hit = ev.target.closest && ev.target.closest('.te-o');
      if (hit) {
        sel = +hit.dataset.i;
        drag = { id: ev.pointerId, moved: false };
        try { svgEl.setPointerCapture(ev.pointerId); } catch { /* */ }
        renderTree();
        return;
      }
      if (tab === 'lights' || tab === 'top') { tab = sh.vila ? 'vila' : 'balls'; renderItems(); }
      if (!inTree(sh, pt.x, pt.y)) { sel = -1; renderTree(); return; }
      if (t.orn.length >= MAX_ORN) { $('.te-tip').textContent = `${kind === 'quintal' ? 'O pinheiro já está cheinho' : 'A árvore já está cheinha'}! Tire algum enfeite para colocar outro.`; return; }
      t.orn.push({ k: brush.k, c: brush.c || undefined, x: Math.round(pt.x), y: Math.round(pt.y) });
      sel = t.orn.length - 1;
      sfx('pop');
      renderTree();
    });
    svgEl.addEventListener('pointermove', (ev) => {
      if (!drag || ev.pointerId !== drag.id || sel < 0) return;
      const pt = svgPt(ev);
      if (!inTree(sh, pt.x, pt.y)) return;
      drag.moved = true;
      t.orn[sel].x = Math.round(pt.x);
      t.orn[sel].y = Math.round(pt.y);
      renderTree();
    });
    const end = () => { drag = null; };
    svgEl.addEventListener('pointerup', end);
    svgEl.addEventListener('pointercancel', end);
    el.querySelectorAll('.te-tabs button').forEach((b) => b.addEventListener('click', () => { sfx('tap'); tab = b.dataset.tab; renderItems(); }));
    el.querySelectorAll('.te-tools button').forEach((b) => b.addEventListener('click', () => {
      sfx('tap');
      const k = b.dataset.t;
      if (k === 'del') {
        if (sel < 0) { $('.te-tip').textContent = `Toque primeiro num enfeite ${kind === 'quintal' ? 'do pinheiro' : 'da árvore'} 😉`; return; }
        t.orn.splice(sel, 1);
        sel = -1;
      }
      if (k === 'clear') { t.orn = []; sel = -1; }
      if (k === 'reset') { Object.assign(t, clone(sh.def)); t.reset = true; sel = -1; }
      renderTree();
      renderItems();
    }));
    const close = (val) => { el.classList.add('bye'); setTimeout(() => el.remove(), 380); resolve(val); };
    $('[data-x="cancel"]').addEventListener('click', () => { sfx('tap'); close(null); });
    $('[data-x="ok"]').addEventListener('click', () => { const out = clone(t); const wasReset = out.reset; delete out.reset; close(wasReset && JSON.stringify(out) === JSON.stringify(sh.def) ? 'reset' : out); });
    renderTree();
    renderItems();
  });
}

// ======================= PRESENTES =======================
export const GIFT_ITEMS = [
  { id: 'urso', icon: '🧸', name: 'Ursinho', a: 'um' }, { id: 'livro', icon: '📚', name: 'Livro', a: 'um' }, { id: 'bola', icon: '⚽', name: 'Bola', a: 'uma' },
  { id: 'giz', icon: '🖍️', name: 'Giz de cera', a: 'um' }, { id: 'la', icon: '🧶', name: 'Novelo de lã', a: 'um' }, { id: 'biscoito', icon: '🍪', name: 'Biscoitos', a: 'uns' },
  { id: 'cachecol', icon: '🧣', name: 'Cachecol', a: 'um' }, { id: 'ioio', icon: '🪀', name: 'Ioiô', a: 'um' }, { id: 'chocalho', icon: '🪇', name: 'Chocalho', a: 'um' },
  { id: 'flores', icon: '💐', name: 'Flores', a: 'umas' }, { id: 'cha', icon: '🫖', name: 'Bule de chá', a: 'um' }, { id: 'desenho', icon: '🖼️', name: 'Desenho', a: 'um' },
];
export const GIFT_BOXES = [
  { id: 'quad', name: 'Quadrada', w: 84, h: 72 }, { id: 'alta', name: 'Alta', w: 62, h: 100 },
  { id: 'comp', name: 'Comprida', w: 122, h: 54 }, { id: 'mini', name: 'Pequenininha', w: 54, h: 46 },
];
export const GIFT_PAPERS = [
  { id: 'red', name: 'Bolinhas', base: '#D9263D', mc: '#FFFFFF' }, { id: 'green', name: 'Listras', base: '#2FA35F', mc: '#E9FFE9' },
  { id: 'blue', name: 'Estrelas', base: '#2E5BD6', mc: '#FFD23F' }, { id: 'gold', name: 'Dourado', base: '#F2C14E', mc: '#FFE7A0' },
  { id: 'pink', name: 'Corações', base: '#FF8DB6', mc: '#FFFFFF' }, { id: 'purple', name: 'Xadrez', base: '#8E5BD6', mc: '#B794F0' },
];
export const GIFT_RIBBONS = [
  { c: '#F2C14E', name: 'Dourada' }, { c: '#FFFFFF', name: 'Branca' }, { c: '#E0213B', name: 'Vermelha' }, { c: '#2FA35F', name: 'Verde' }, { c: '#4FC3F7', name: 'Azul' },
];

// estampas dos papéis (cada svg precisa ter estas defs uma vez)
export function giftDefs(pre = 'gp') {
  const pat = (id, w, inner) => `<pattern id="${pre}-${id}" width="${w}" height="${w}" patternUnits="userSpaceOnUse">${inner}</pattern>`;
  return `<defs>
    ${pat('red', 16, c(4, 4, 2.4, '#FFFFFF') + c(12, 12, 2.4, '#FFFFFF'))}
    ${pat('green', 14, r(0, 0, 5, 14, '#E9FFE9', 0, 'opacity=".75"'))}
    ${pat('blue', 22, p(starPath(6, 6, 4, 1.8), '#FFD23F') + p(starPath(17, 16, 3, 1.3), '#FFD23F'))}
    ${pat('gold', 18, c(9, 9, 1.4, '#FFF4C8'))}
    ${pat('pink', 18, p('M5 8 C1 5 3 1 5 3.5 C7 1 9 5 5 8 Z', '#FFFFFF') + p('M14 17 C10 14 12 10 14 12.5 C16 10 18 14 14 17 Z', '#FFFFFF'))}
    ${pat('purple', 16, r(0, 0, 8, 8, '#B794F0', 0, 'opacity=".7"') + r(8, 8, 8, 8, '#B794F0', 0, 'opacity=".7"'))}
  </defs>`;
}

// o pacote: base no chão em (cx, by). parts: { paper, ribbon, tape: n, lid, item, open }
export function giftSVG(g, cx, by, { pre = 'gp', tapes = null } = {}) {
  const B = GIFT_BOXES.find((b) => b.id === g.box) || GIFT_BOXES[0];
  const x = cx - B.w / 2;
  const y = by - B.h;
  const P = GIFT_PAPERS.find((q) => q.id === g.paper);
  let s = e(cx, by + 2, B.w / 2 + 6, 6, '#000', 'opacity=".12"');
  if (!P) {
    // caixa de papelão aberta, com o presente dentro
    s += r(x, y, B.w, B.h, '#C9965A', 4) + r(x, y, B.w, 10, '#B07F45', 3) + p(`M${x} ${y} L${x - 14} ${y - 16} L${x + 10} ${y - 8} Z`, '#D9A86A') + p(`M${x + B.w} ${y} L${x + B.w + 14} ${y - 16} L${x + B.w - 10} ${y - 8} Z`, '#D9A86A');
    const it = GIFT_ITEMS.find((i) => i.id === g.item);
    if (it) s += tx(cx, y - 4, it.icon, Math.min(44, B.w * 0.62), emojiFont);
    return s;
  }
  s += r(x, y, B.w, B.h, P.base, 4) + r(x, y, B.w, B.h, `url(#${pre}-${P.id})`, 4) + r(x, y + B.h - 7, B.w, 7, '#000', 3, 'opacity=".1"');
  (tapes || []).forEach(([tx0, ty0, rot]) => { s += `<rect x="${tx0 - 11}" y="${ty0 - 4}" width="22" height="8" rx="1.5" fill="#EAF6FF" opacity=".85" transform="rotate(${rot} ${tx0} ${ty0})"/>`; });
  if (g.ribbon) {
    const rb = g.ribbon;
    s += r(cx - 5, y, 10, B.h, rb) + r(x, y + B.h * 0.42, B.w, 9, rb) +
      p(`M${cx} ${y} Q${cx - 24} ${y - 22} ${cx - 20} ${y + 2} Z`, rb, 'stroke="#000" stroke-opacity=".12"') + p(`M${cx} ${y} Q${cx + 24} ${y - 22} ${cx + 20} ${y + 2} Z`, rb, 'stroke="#000" stroke-opacity=".12"') +
      c(cx, y, 5, rb, 'stroke="#000" stroke-opacity=".15"');
  }
  return s;
}
// onde vão os 3 pedaços de durex (para o passo do durex)
export function tapeSpots(g, cx, by) {
  const B = GIFT_BOXES.find((b) => b.id === g.box) || GIFT_BOXES[0];
  const y = by - B.h;
  return [[cx - B.w / 2 + 4, y + B.h / 2, 90], [cx + B.w / 2 - 4, y + B.h / 2, 90], [cx, y + 4, 0]];
}

// pacotes embrulhados debaixo da árvore da sala (coordenadas da sala)
const PILE = [[214, 450], [546, 452], [168, 462], [594, 462], [262, 464], [500, 464], [124, 452], [640, 452]];
export const MAX_GIFTS = PILE.length;
export function giftPileInner(gifts = []) {
  if (!gifts.length) return '';
  return giftDefs('gpp') + gifts.map((g, i) => {
    const [x, y] = PILE[i % PILE.length];
    return `<g class="wgift" data-g="${i}" transform="translate(${x} ${y}) scale(.55)">${giftSVG(g, 0, 0, { pre: 'gpp' })}<rect x="-70" y="-120" width="140" height="130" fill="#fff" fill-opacity="0"/></g>`;
  }).join('');
}
export const giftPileSVG = (gifts = []) => `<g class="wgifts">${giftPileInner(gifts)}</g>`;

const STEPS = [
  { id: 'item', title: '1. O que vai dentro?' }, { id: 'box', title: '2. Escolha a caixa' }, { id: 'paper', title: '3. Escolha o papel' },
  { id: 'tape', title: '4. Passe o durex' }, { id: 'ribbon', title: '5. Escolha a fita' }, { id: 'to', title: '6. Para quem é?' },
];

// embrulhar um presente; recipients = [{id, name, icon}]; devolve o presente ou null
export function openGiftWrap({ recipients, from = '', sfx = () => {} } = {}) {
  return new Promise((resolve) => {
    const g = { item: null, box: null, paper: null, ribbon: null, to: null };
    let step = 0;
    let tapes = [];
    const el = document.createElement('div');
    el.className = 'trip giftwrap';
    el.innerHTML = `<div class="te-stage gw-stage"><svg class="gw-svg" viewBox="-110 -170 220 200" preserveAspectRatio="xMidYMid meet">${giftDefs('gpw')}<g class="gw-box"></g><g class="gw-tag"></g></svg></div>
      <div class="te-side">
        <h2 class="gw-title"></h2>
        <div class="gw-steps">${STEPS.map((s, i) => `<i data-s="${i}"></i>`).join('')}</div>
        <div class="te-items gw-items"></div>
        <p class="te-tip gw-tip"></p>
        <div class="te-btns"><button class="big-btn grey" data-x="back">⬅️ Voltar</button><button class="big-btn red" data-x="next">Próximo ➡️</button></div>
      </div>`;
    document.getElementById('app').appendChild(el);
    const $ = (s) => el.querySelector(s);
    const boxG = $('.gw-box');
    const tagG = $('.gw-tag');
    const ok = () => [g.item, g.box, g.paper, tapes.length >= 3, g.ribbon, g.to][step];

    function renderStage() {
      const id = STEPS[step].id;
      const show = { ...g, paper: step >= 2 ? g.paper : null, ribbon: step >= 4 ? g.ribbon : null };
      if (step < 2) show.box = g.box || 'quad';
      let s = giftSVG(show, 0, 0, { pre: 'gpw', tapes: step >= 3 && step < 4 ? tapes : null });
      if (id === 'tape') {
        tapeSpots(g, 0, 0).forEach(([x, y], i) => {
          if (!tapes.find((t) => t.i === i)) s += `<circle class="gw-spot" data-spot="${i}" cx="${x}" cy="${y}" r="13" fill="#fff" fill-opacity=".25" stroke="#fff" stroke-width="2.5" stroke-dasharray="4 3"/>`;
        });
      }
      boxG.innerHTML = s;
      const R = recipients.find((x) => x.id === g.to);
      tagG.innerHTML = step >= 5 && R ? `<g transform="translate(58 -40) rotate(10)">${r(-6, -20, 58, 36, '#FFFDF5', 4, 'stroke="#D8C9B0"')}${c(0, -2, 2.4, '#D8C9B0')}
        <text x="23" y="-6" font-size="9" text-anchor="middle" font-family="Patrick Hand, cursive" fill="#7A1020">Para: ${R.name}</text>
        <text x="23" y="7" font-size="8" text-anchor="middle" font-family="Patrick Hand, cursive" fill="#6B5B53">De: ${from}</text></g>` : '';
      boxG.querySelectorAll('.gw-spot').forEach((sp) => sp.addEventListener('pointerdown', () => {
        const i = +sp.dataset.spot;
        const spot = tapeSpots(g, 0, 0)[i];
        tapes.push(Object.assign([spot[0], spot[1], spot[2] + (Math.random() * 16 - 8)], { i }));
        sfx('click');
        renderAll();
      }));
    }
    function renderItems() {
      const id = STEPS[step].id;
      const box = $('.gw-items');
      const opt = (attr, on, inner, label) => `<button class="te-it ${on ? 'on' : ''}" data-v="${attr}">${inner}<small>${label}</small></button>`;
      if (id === 'item') box.innerHTML = GIFT_ITEMS.map((it) => opt(it.id, g.item === it.id, `<span class="gw-emo">${it.icon}</span>`, it.name)).join('');
      if (id === 'box') box.innerHTML = GIFT_BOXES.map((b) => opt(b.id, g.box === b.id, `<svg viewBox="-70 -110 140 120">${r(-b.w / 2, -b.h, b.w, b.h, '#C9965A', 4)}${r(-b.w / 2, -b.h, b.w, 9, '#B07F45', 3)}</svg>`, b.name)).join('');
      if (id === 'paper') box.innerHTML = GIFT_PAPERS.map((q) => opt(q.id, g.paper === q.id, `<svg viewBox="0 0 40 40">${r(0, 0, 40, 40, q.base, 6)}${r(0, 0, 40, 40, `url(#gpw-${q.id})`, 6)}</svg>`, q.name)).join('');
      if (id === 'tape') box.innerHTML = '<p class="gw-big">✂️ Toque nos 3 círculos da caixa para passar o durex!</p>';
      if (id === 'ribbon') box.innerHTML = GIFT_RIBBONS.map((rb) => opt(rb.c, g.ribbon === rb.c, `<span class="gw-rib" style="background:${rb.c}"></span>`, rb.name)).join('');
      if (id === 'to') box.innerHTML = recipients.map((R) => opt(R.id, g.to === R.id, `<span class="gw-emo">${R.icon}</span>`, R.name)).join('');
      box.querySelectorAll('[data-v]').forEach((b) => b.addEventListener('click', () => {
        sfx('tap');
        const v = b.dataset.v;
        if (id === 'item') g.item = v;
        if (id === 'box') g.box = v;
        if (id === 'paper') { g.paper = v; sfx('page'); }
        if (id === 'ribbon') g.ribbon = v;
        if (id === 'to') g.to = v;
        renderAll();
      }));
    }
    function renderAll() {
      $('.gw-title').textContent = `🎁 ${STEPS[step].title}`;
      el.querySelectorAll('.gw-steps i').forEach((d, i) => { d.className = i < step ? 'ok' : i === step ? 'now' : ''; });
      $('[data-x="back"]').textContent = step ? '⬅️ Voltar' : 'Cancelar';
      const nx = $('[data-x="next"]');
      nx.textContent = step === STEPS.length - 1 ? '🎄 Pôr na árvore!' : 'Próximo ➡️';
      nx.disabled = !ok();
      $('.gw-tip').textContent = STEPS[step].id === 'tape' ? `Durex: ${tapes.length} de 3` : ok() ? 'Boa escolha!' : 'Escolha uma opção.';
      renderStage();
      renderItems();
    }
    const close = (val) => { el.classList.add('bye'); setTimeout(() => el.remove(), 380); resolve(val); };
    $('[data-x="back"]').addEventListener('click', () => {
      sfx('tap');
      if (!step) { close(null); return; }
      step--;
      if (STEPS[step].id === 'tape' || STEPS[step].id === 'paper') tapes = [];
      renderAll();
    });
    $('[data-x="next"]').addEventListener('click', () => {
      if (!ok()) return;
      sfx('tap');
      if (step === STEPS.length - 1) { close({ ...g, t: Date.now() }); return; }
      step++;
      renderAll();
    });
    renderAll();
  });
}

// abrir o presente: o papel rasga em 3 toques e o presente aparece
// v5.12: title, pop (desenho que sai da caixa), popText e ok servem para os presentes do Papai Noel
export function openGiftReveal({ gift, face = '', name = '', line = '', handoff = '', sky = false, sfx = () => {}, title = '', pop = '', popText = '', ok = '💖 De nada!' } = {}) {
  return new Promise((resolve) => {
    const it = GIFT_ITEMS.find((i) => i.id === gift.item) || GIFT_ITEMS[0];
    const el = document.createElement('div');
    el.className = `trip giftreveal${sky ? ' sky' : ''}`;
    el.innerHTML = `<div class="gr-top">${handoff ? `<p class="gr-hand">${handoff}</p>` : ''}<h2>${title || `🎁 Para: ${name}`}</h2></div>
      <div class="gr-stage"><svg class="gr-svg" viewBox="-110 -180 220 200">${giftDefs('gpr')}<g class="gr-box">${giftSVG(gift, 0, 0, { pre: 'gpr' })}</g><g class="gr-out"></g></svg>
        <p class="gr-tap">👆 Toque no presente para abrir!</p></div>
      <div class="gr-end hidden"><div class="gr-face">${face}</div><div class="gr-say">${line}</div><button class="big-btn red gr-ok">${ok}</button></div>`;
    document.getElementById('app').appendChild(el);
    const $ = (s) => el.querySelector(s);
    let taps = 0;
    const boxEl = $('.gr-box');
    $('.gr-svg').addEventListener('pointerdown', () => {
      if (taps >= 3) return;
      taps++;
      boxEl.classList.remove('shake');
      void boxEl.getBoundingClientRect();
      boxEl.classList.add('shake');
      sfx(taps < 3 ? 'page' : 'gift');
      // pedacinhos de papel voando
      const P = GIFT_PAPERS.find((q) => q.id === gift.paper) || GIFT_PAPERS[0];
      const bits = Array.from({ length: 6 }, (_, i) => `<rect class="gr-bit" x="-6" y="-6" width="12" height="9" rx="2" fill="${P.base}" style="--dx:${(Math.random() * 160 - 80).toFixed(0)}px;--dy:${(-60 - Math.random() * 80).toFixed(0)}px;--rt:${(Math.random() * 360).toFixed(0)}deg" transform="translate(${(Math.random() * 40 - 20).toFixed(0)} -40)"/>`).join('');
      $('.gr-out').insertAdjacentHTML('beforeend', bits);
      boxEl.style.opacity = String(1 - taps * 0.22);
      if (taps === 3) {
        boxEl.innerHTML = giftSVG({ ...gift, paper: null, item: null }, 0, 0, { pre: 'gpr' });
        boxEl.style.opacity = '1';
        $('.gr-out').insertAdjacentHTML('beforeend', `<g class="gr-pop">${pop || tx(0, -110, it.icon, 70, emojiFont)}</g>`);
        $('.gr-tap').textContent = popText || `${/s$/.test(it.a || '') ? 'Eram' : 'Era'} ${it.a || 'um'} ${it.name.toLowerCase()}! 🎉`;
        setTimeout(() => { $('.gr-end').classList.remove('hidden'); sfx('reward'); }, 900);
      }
    });
    $('.gr-ok').addEventListener('click', () => { sfx('tap'); el.classList.add('bye'); setTimeout(() => el.remove(), 380); resolve(true); });
  });
}
