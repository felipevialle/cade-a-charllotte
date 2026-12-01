// Coisas que a criança pode pegar, carregar e usar + lugares de ação (cama, sofá, mesa...).
// Coordenadas do cômodo (0..1100). Os objetos são desenhados com a base no (0,0).
import { RW } from './art.js';

const r = (x, y, w, h, f, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''} fill="${f}" ${extra}/>`;
const c = (cx, cy, rad, f, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${f}" ${extra}/>`;
const e = (cx, cy, rx, ry, f, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const p = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const line = (d, col, w = 2, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

const ART = {
  cookie: c(0, -10, 11, '#D99A55') + c(-4, -13, 2, '#6B3E1E') + c(4, -8, 2, '#6B3E1E') + c(2, -15, 1.6, '#6B3E1E') + c(-3, -6, 1.6, '#6B3E1E'),
  apple: c(0, -11, 11, '#E74C3C') + c(-4, -14, 3, '#FF8A7A', 'opacity=".7"') + line('M0 -21 L1 -27', '#6B3E1E', 2.4) + e(5, -25, 5, 2.6, '#4FA85A', 'transform="rotate(-25 5 -25)"'),
  milk: r(-8, -28, 16, 28, '#FFFFFF', 3, 'stroke="#D6E4EE" stroke-width="1.5"') + r(-6, -20, 12, 18, '#F4F8FB', 2) + r(-9, -30, 18, 4, '#BFE3F5', 2),
  gingerman: c(0, -26, 7, '#C98B55') + p('M-6 -20 L6 -20 L9 -8 L14 -12 L15 -8 L8 -3 L7 0 L2 0 L0 -6 L-2 0 L-7 0 L-8 -3 L-15 -8 L-14 -12 L-9 -8 Z', '#C98B55') +
    c(-2.5, -27, 1.2, '#333') + c(2.5, -27, 1.2, '#333') + c(0, -16, 1.6, '#FFFFFF') + c(0, -11, 1.6, '#FFFFFF') + line('M-3 -23 Q0 -21 3 -23', '#FFFFFF', 1.2),
  candycane: line('M2 0 L2 -26 Q2 -34 -5 -34 Q-11 -34 -11 -27', '#FFFFFF', 6) + line('M2 0 L2 -26 Q2 -34 -5 -34 Q-11 -34 -11 -27', '#E0213B', 6, 'stroke-dasharray="4 4"'),
  candy: p('M-14 -14 L-8 -10 L-14 -6 Z', '#B58CF2') + p('M14 -14 L8 -10 L14 -6 Z', '#B58CF2') + c(0, -10, 8, '#FF8C1A') + line('M-4 -14 L4 -6 M-5 -9 L1 -5 M-1 -15 L5 -11', '#FFFFFF', 1.6),
  carrot: p('M-4 -4 L4 -4 L1 -30 L-1 -30 Z', '#FF8C42', 'transform="rotate(20)"') + line('M-6 -28 L-10 -36 M-6 -28 L-4 -37 M-6 -28 L-1 -35', '#4FA85A', 2.4, 'transform="rotate(20)"'),
  snowball: c(0, -11, 11, '#FFFFFF', 'stroke="#D6E8F5" stroke-width="2"') + c(-4, -14, 3, '#EAF6FF'),
  ball: c(0, -12, 12, '#E74C3C') + p('M-12 -12 Q0 -22 12 -12', 'none', 'stroke="#fff" stroke-width="3"') + c(-4, -17, 2.6, '#FF9A8A', 'opacity=".8"'),
  yarn: c(0, -11, 11, '#E0213B') + line('M-8 -15 Q0 -22 8 -15 M-10 -8 Q0 -15 10 -8 M-7 -3 Q0 -8 7 -3', '#9E1030', 1.8) + line('M-9 -6 Q-20 0 -24 -4', '#E0213B', 1.6),
  book: r(-14, -22, 28, 22, '#5DADE2', 3) + r(-14, -22, 5, 22, '#3E8CC4', 2) + r(-6, -17, 16, 3, '#FFFFFF', 1.5) + r(-6, -11, 12, 3, '#FFFFFF', 1.5),
  gift: r(-13, -24, 26, 24, '#3E7CE0', 3) + r(-2.5, -24, 5, 24, '#FFE066') + r(-13, -15, 26, 5, '#FFE066') + p('M0 -24 Q-10 -34 -8 -24 Z M0 -24 Q10 -34 8 -24 Z', '#FFE066'),
  duck: e(0, -9, 13, 9, '#FFD43B') + c(7, -21, 7.5, '#FFD43B') + p('M13 -21 L21 -19 L13 -17 Z', '#FF8C42') + c(9, -23, 1.6, '#333') + e(-3, -10, 6, 4, '#F2C12E'),
  snakePlush: line('M-22 -6 Q-14 -18 -4 -8 Q6 2 14 -10', '#69B85C', 9) + line('M-22 -6 Q-14 -18 -4 -8 Q6 2 14 -10', '#C9EA8A', 3.5, 'stroke-dasharray="3 6"') +
    e(18, -14, 9, 7, '#69B85C') + c(21, -17, 1.8, '#222') + line('M26 -13 L31 -13 M31 -13 L33 -15 M31 -13 L33 -11', '#E0213B', 1.3),
  teddy: e(0, -12, 12, 11, '#B07443') + c(0, -29, 10, '#B07443') + c(-8, -37, 4, '#B07443') + c(8, -37, 4, '#B07443') + e(0, -26, 4.5, 3.4, '#E8C9A0') +
    c(-3.5, -31, 1.5, '#333') + c(3.5, -31, 1.5, '#333') + c(0, -27, 1.4, '#333') + r(-4, -20, 8, 4, '#D9263D', 2),
  pumpkin: e(-6, -10, 8, 10, '#FF8C1A') + e(6, -10, 8, 10, '#FF8C1A') + e(0, -11, 9, 11, '#FF9F2E') + r(-1.5, -26, 3, 6, '#5B8C4A', 1.5) +
    p('M-6 -13 L-3 -17 L-1 -12 Z M6 -13 L3 -17 L1 -12 Z', '#FFE066') + p('M-5 -6 Q0 -2 5 -6 Q0 -4 -5 -6 Z', '#FFE066'),
};

// kind → o que acontece quando ela usa
export const USES = {
  food: { icon: '🍪', label: 'Comer' },
  drink: { icon: '🥛', label: 'Beber' },
  plush: { icon: '🤗', label: 'Abraçar' },
  ball: { icon: '⚾', label: 'Jogar' },
  yarn: { icon: '🧶', label: 'Jogar' },
  snow: { icon: '❄️', label: 'Jogar' },
  book: { icon: '📖', label: 'Ler' },
  gift: { icon: '🎁', label: 'Chacoalhar' },
  duck: { icon: '🦆', label: 'Apertar' },
  glow: { icon: '✨', label: 'Brilhar' },
};

export const OBJECTS = [
  { id: 'cobrinha', room: 3, x: 750, y: 268, art: 'snakePlush', kind: 'plush', name: 'Cobrinha de pelúcia' },
  { id: 'bola', room: 3, x: 330, y: 486, art: 'ball', kind: 'ball', name: 'Bola' },
  { id: 'livro', room: 3, x: 500, y: 296, art: 'book', kind: 'book', name: 'Livro' },
  { id: 'novelo', room: 3, x: 880, y: 492, art: 'yarn', kind: 'yarn', name: 'Novelo de lã' },
  { id: 'bengala', room: 0, x: 742, y: 436, art: 'candycane', kind: 'food', name: 'Bengala doce' },
  { id: 'presentinho', room: 0, x: 500, y: 488, art: 'gift', kind: 'gift', name: 'Presentinho' },
  { id: 'biscoito', room: 1, x: 1000, y: 368, art: 'cookie', kind: 'food', name: 'Biscoito' },
  { id: 'maca', room: 1, x: 742, y: 238, art: 'apple', kind: 'food', name: 'Maçã' },
  { id: 'leite', room: 1, x: 530, y: 250, art: 'milk', kind: 'drink', name: 'Copo de leite' },
  { id: 'bonequinho', room: 1, x: 300, y: 250, art: 'gingerman', kind: 'food', name: 'Biscoito de gengibre' },
  { id: 'patinho', room: 2, x: 236, y: 452, art: 'duck', kind: 'duck', name: 'Patinho' },
  { id: 'bolaNeve', room: 4, x: 452, y: 482, art: 'snowball', kind: 'snow', name: 'Bola de neve' },
  { id: 'cenoura', room: 4, x: 560, y: 496, art: 'carrot', kind: 'food', name: 'Cenoura' },
  { id: 'ursoVelho', room: 5, x: 880, y: 484, art: 'teddy', kind: 'plush', name: 'Ursinho antigo' },
  { id: 'doce', room: 6, x: 620, y: 490, art: 'candy', kind: 'food', name: 'Docinho' },
  { id: 'aboborinha', room: 6, x: 200, y: 494, art: 'pumpkin', kind: 'glow', name: 'Aboborinha' },
];

export const objArt = (o) => ART[o.art] || '';

export function objSVG(o, x, y) {
  return `<g class="obj" data-obj="${o.id}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g class="obj-in">${objArt(o)}</g><circle cy="-14" r="30" fill="#fff" fill-opacity="0"/></g>`;
}

// ---------- lugares de ação ----------
// key: nome do brinquedo/móvel (data-toy ou data-ctr) + @cômodo.
// stand: onde ela para (chão). seat/lie: onde o corpo fica. z: profundidade (quem fica na frente).
export const SPOTS = {
  'bed@3': { act: 'sleep', stand: [760, 448], lie: [790, 262], z: 300, label: 'Dormir' },
  'chair@3': { act: 'draw', stand: [486, 448], seat: [486, 348], z: 410 },
  'desk@3': { act: 'draw', stand: [486, 448], seat: [486, 348], z: 410 },
  'closet@3': { act: 'closet', stand: [218, 456] },
  'sofa@0': { act: 'sofa', stand: [972, 452], seat: [972, 334], z: 400 },
  'fire@0': { act: 'warm', stand: [745, 452] },
  'musicbox@0': { act: 'dance', stand: [720, 456] },
  'table@1': { act: 'eat', stand: [940, 456], seat: [940, 358], z: 360, overlay: 'kitchenTable' },
  'gingerbread@1': { act: 'eat', stand: [940, 456], seat: [940, 358], z: 360, overlay: 'kitchenTable' },
  'duck@2': { act: 'bath', stand: [210, 456], seat: [210, 322], z: 300, overlay: 'tub' },
  'sink@2': { act: 'brush', stand: [486, 446] },
  'snowman@4': { act: 'hug', stand: [436, 472], face: -1 },
  'sled@4': { act: 'sled', stand: [740, 466] },
  'sledFront@4': { act: 'sled', stand: [740, 466] },
  'reindeer@4': { act: 'pet', stand: [560, 474], face: 1 },
  'dog@4': { act: 'pet', stand: [900, 476], face: 1 },
  'doghouse@4': { act: 'pet', stand: [900, 476], face: 1 },
  'horse@5': { act: 'ride', stand: [385, 462], seat: [392, 292], z: 420 },
  'telescope@5': { act: 'look', stand: [700, 456], face: -1 },
  'mirror@5': { act: 'closet', stand: [948, 462] },
  'ossinho@6': { act: 'dance', stand: [770, 476], face: 1 },
};

export function spotFor(name, room) {
  const s = SPOTS[`${name}@${room}`];
  if (!s) return null;
  const off = room * RW;
  const shift = (pt) => (pt ? [pt[0] + off, pt[1]] : null);
  return { ...s, key: `${name}@${room}`, room, stand: shift(s.stand), seat: shift(s.seat), lie: shift(s.lie) };
}

// partes da casa desenhadas NA FRENTE dela (cobertor, mesa, banheira, trenó)
export function overlaySVG(kind, room) {
  const off = room * RW;
  const RAIN = ['#FF6B6B', '#FFA94D', '#FFE066', '#69D184', '#5DADE2', '#A882E8'];
  let s = '';
  switch (kind) {
    case 'blanket': {
      // colcha xadrez arco-íris por cima dela
      s += r(686, 254, 166, 50, '#FFFFFF', 14);
      for (let i = 0, k = 0; i < 166; i += 30, k++) s += r(686 + i, 254, 15, 50, RAIN[k % 6], 0, 'opacity=".55"');
      for (let j = 0, k = 0; j < 50; j += 26, k++) s += r(686, 254 + j, 166, 13, RAIN[(k + 3) % 6], 0, 'opacity=".38"');
      s += r(686, 254, 166, 50, 'none', 14, 'stroke="#FFFFFF" stroke-width="3"') + r(686, 296, 166, 30, '#FFFFFF', 0, 'opacity=".0"');
      break;
    }
    case 'kitchenTable':
      s += e(940, 378, 132, 25, '#B98250') + e(940, 372, 132, 25, '#D9A066') + e(940, 366, 30, 8, '#FFFFFF') + e(940, 364, 22, 5, '#F4F8FB') +
        c(932, 360, 7, '#D99A55') + c(946, 359, 7, '#C98B45') + r(976, 340, 16, 26, '#FFFFFF', 3, 'stroke="#D6E4EE" stroke-width="1.5"');
      break;
    case 'tub':
      s += p('M42 292 L376 292 L374 360 Q372 396 336 396 L82 396 Q46 396 44 360 Z', '#FFFFFF') + p('M320 292 L376 292 L374 360 Q372 396 336 396 L312 396 Q344 360 320 292 Z', '#E3EEF4') +
        r(32, 282, 354, 16, '#F4FAFD', 8) + p('M70 388 Q62 416 80 416 L90 416 L88 392 Z', '#E2B04A') + p('M348 388 Q356 416 338 416 L328 416 L330 392 Z', '#E2B04A');
      [[60, 284, 12], [86, 276, 14], [112, 284, 11], [140, 276, 15], [168, 282, 12], [250, 282, 12], [276, 274, 15], [304, 282, 12], [330, 276, 14], [356, 284, 11], [196, 278, 10], [224, 280, 11]]
        .forEach(([x, y, rad]) => (s += c(x, y, rad, '#FFFFFF', 'stroke="#D6ECF7" stroke-width="1.2"')));
      s += `<g transform="translate(300 270)">${e(0, 0, 12, 8, '#FFD43B')}${c(7, -11, 7, '#FFD43B')}${p('M13 -11 L20 -9 L13 -7 Z', '#FF8C42')}${c(9, -13, 1.5, '#333')}</g>`;
      break;
    case 'sled':
      s += `<g class="ov-sled">${r(-54, -16, 108, 24, '#D9263D', 9)}${r(-48, -12, 96, 6, '#F05A6E', 3)}${line('M-58 18 L58 18 Q82 18 78 -4', '#8C5A3C', 6)}${line('M-36 8 L-36 18 M38 8 L38 18', '#8C5A3C', 5)}</g>`;
      return s;
    default: break;
  }
  return `<g transform="translate(${off} 0)">${s}</g>`;
}
