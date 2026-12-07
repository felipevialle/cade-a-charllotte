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
  owl: e(0, -16, 13, 16, '#C9A27A') + e(0, -12, 8, 9, '#EBD7BE') + c(-5, -24, 5, '#FFFFFF') + c(5, -24, 5, '#FFFFFF') + c(-5, -24, 2.2, '#3B2A2A') + c(5, -24, 2.2, '#3B2A2A') +
    p('M-2 -19 L2 -19 L0 -15 Z', '#F2A33A') + p('M-12 -30 L-8 -36 L-4 -31 Z M12 -30 L8 -36 L4 -31 Z', '#C9A27A') + line('M-6 -8 l2 2 l2 -2 l2 2 l2 -2', '#C9A27A', 1.2) + e(-11, -12, 4, 8, '#B78F66') + e(11, -12, 4, 8, '#B78F66'),
  soccer: c(0, -12, 12, '#FFFFFF', 'stroke="#C9D1DA" stroke-width="1"') + p('M0 -17 L4.5 -14 L3 -9 L-3 -9 L-4.5 -14 Z', '#22222A') +
    p('M-12 -13 L-8 -15 L-7 -10 L-11 -7 Z M12 -13 L8 -15 L7 -10 L11 -7 Z M-4 -1 L-2 -4 L2 -4 L4 -1 L0 0 Z', '#22222A'),
  beachball: c(0, -13, 13, '#FFFFFF') + p('M0 -26 A13 13 0 0 1 11 -19 L0 -13 Z', '#E5533D') + p('M11 -19 A13 13 0 0 1 11 -7 L0 -13 Z', '#FFD23F') +
    p('M11 -7 A13 13 0 0 1 0 0 L0 -13 Z', '#3FA7D6') + p('M0 0 A13 13 0 0 1 -11 -7 L0 -13 Z', '#E5533D') + p('M-11 -7 A13 13 0 0 1 -11 -19 L0 -13 Z', '#FFD23F') +
    p('M-11 -19 A13 13 0 0 1 0 -26 L0 -13 Z', '#3FA7D6') + c(0, -13, 3, '#FFFFFF') + c(-5, -20, 2.4, '#FFFFFF', 'opacity=".6"'),
  coconut: c(0, -12, 12, '#8C5A3C') + c(-4, -16, 3, '#A8754E', 'opacity=".6"') + r(-2, -30, 4, 18, '#FF6FA3', 2) + p('M-1 -30 L6 -36', 'none', 'stroke="#FF6FA3" stroke-width="3"') + c(3, -12, 2, '#5A3A22'),
  floatDuck: e(0, -10, 18, 10, '#FFD43B') + e(0, -12, 9, 4, '#E8B70E') + c(12, -24, 8, '#FFD43B') + p('M19 -24 L27 -22 L19 -20 Z', '#FF8C42') + c(14, -26, 1.6, '#333'),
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
  icecream: { icon: '🍦', label: 'Tomar' },
  cookies: { icon: '🍪', label: 'Comer' },
};

export const OBJECTS = [
  { id: 'cobrinha', room: 3, x: 750, y: 268, art: 'snakePlush', kind: 'plush', name: 'Cobrinha de pelúcia' },
  { id: 'bola', room: 3, x: 330, y: 486, art: 'ball', kind: 'ball', name: 'Bola' },
  { id: 'livro', room: 3, x: 500, y: 296, art: 'book', kind: 'book', name: 'Livro' },
  { id: 'novelo', room: 3, x: 1040, y: 500, art: 'yarn', kind: 'yarn', name: 'Novelo de lã' },
  { id: 'bengala', room: 0, x: 742, y: 436, art: 'candycane', kind: 'food', name: 'Bengala doce' },
  { id: 'presentinho', room: 0, x: 500, y: 488, art: 'gift', kind: 'gift', name: 'Presentinho' },
  { id: 'biscoito', room: 1, x: 1000, y: 368, art: 'cookie', kind: 'food', name: 'Biscoito' },
  { id: 'maca', room: 1, x: 742, y: 238, art: 'apple', kind: 'food', name: 'Maçã' },
  { id: 'leite', room: 1, x: 530, y: 250, art: 'milk', kind: 'drink', name: 'Copo de leite' },
  { id: 'bonequinho', room: 1, x: 300, y: 250, art: 'gingerman', kind: 'food', name: 'Biscoito de gengibre' },
  { id: 'coruja', room: 4, x: 164, y: 498, art: 'owl', kind: 'plush', name: 'Corujinha de crochê' },
  { id: 'bolaFutebol', room: 4, x: 730, y: 494, art: 'soccer', kind: 'ball', name: 'Bola de futebol' },
  { id: 'patinho', room: 2, x: 236, y: 452, art: 'duck', kind: 'duck', name: 'Patinho' },
  { id: 'bolaNeve', room: 5, x: 452, y: 482, art: 'snowball', kind: 'snow', name: 'Bola de neve' },
  { id: 'cenoura', room: 5, x: 560, y: 496, art: 'carrot', kind: 'food', name: 'Cenoura' },
  { id: 'ursoVelho', room: 6, x: 880, y: 484, art: 'teddy', kind: 'plush', name: 'Ursinho antigo' },
  { id: 'doce', room: 7, x: 620, y: 490, art: 'candy', kind: 'food', name: 'Docinho' },
  { id: 'aboborinha', room: 7, x: 200, y: 494, art: 'pumpkin', kind: 'glow', name: 'Aboborinha' },
  // Casa de Praia
  { id: 'bolaPraia', room: 11, x: 760, y: 500, art: 'beachball', kind: 'ball', name: 'Bola de praia' },
  { id: 'coco', room: 13, x: 220, y: 500, art: 'coconut', kind: 'drink', name: 'Água de coco' },
  { id: 'boiaPato', room: 12, x: 520, y: 506, art: 'floatDuck', kind: 'duck', name: 'Boia de patinho' },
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
  'duck@2': { act: 'bath', stand: [210, 456], seat: [306, 356], z: 300, overlay: 'shower' },
  'sink@2': { act: 'brush', stand: [486, 446] },
  'chairA@4': { act: 'chairRide', stand: [842, 454], seat: [842, 370], z: 430 },
  'chairB@4': { act: 'chairRide', stand: [1012, 454], seat: [1012, 370], z: 430 },
  'monitorA@4': { act: 'call', stand: [842, 454], seat: [842, 370], z: 430, chair: 'chairA' },
  'monitorB@4': { act: 'type', stand: [1012, 454], seat: [1012, 370], z: 430, chair: 'chairB' },
  'futon@4': { act: 'futonRead', stand: [556, 454], seat: [556, 384], z: 420 },
  'guides@4': { act: 'guides', stand: [556, 454], seat: [556, 384], z: 420 },
  'whiteboard@4': { act: 'board', stand: [672, 458] },
  'yoga@4': { act: 'yoga', stand: [690, 474] },
  'headphones@4': { act: 'phones', stand: [792, 458] },
  'snowman@5': { act: 'hug', stand: [436, 472], face: -1 },
  'sled@5': { act: 'sled', stand: [740, 466] },
  'sledFront@5': { act: 'sled', stand: [740, 466] },
  'reindeer@5': { act: 'pet', stand: [560, 474], face: 1 },
  'dog@5': { act: 'pet', stand: [900, 476], face: 1 },
  'doghouse@5': { act: 'pet', stand: [900, 476], face: 1 },
  'horse@6': { act: 'ride', stand: [385, 462], seat: [392, 292], z: 420 },
  'telescope@6': { act: 'look', stand: [700, 456], face: -1 },
  'mirror@6': { act: 'closet', stand: [948, 462] },
  'ossinho@7': { act: 'dance', stand: [770, 476], face: 1 },
  // v5.15: Oficina do Ossinho e Morro Caracol (Vila das Abóboras)
  'ossinho@22': { act: 'dance', stand: [710, 480], face: 1 },
  'ossinho@23': { act: 'dance', stand: [750, 484], face: 1 },
  'ofFire@22': { act: 'warm', stand: [960, 490] },
  'moSnowman@23': { act: 'hug', stand: [930, 482], face: 1 },
  // Casa de Praia (bsleep e sunbathe são da beach.js)
  'bedA@8': { act: 'bsleep', stand: [470, 452], lie: [506, 294], z: 320, s: 0.8, cover: [400, 272, 128, 44], catAt: [712, 288], blanket: 'A' },
  'bedB@8': { act: 'bsleep', stand: [850, 452], lie: [886, 294], z: 320, s: 0.8, cover: [780, 272, 128, 44], catAt: [520, 288], blanket: 'B' },
  'bedS@9': { act: 'bsleep', stand: [760, 452], lie: [820, 312], z: 360, s: 0.84, cover: [650, 288, 190, 50], catAt: [560, 302], blanket: 'S' },
  'sofaP@10': { act: 'sofa', stand: [225, 452], seat: [225, 330], z: 400 },
  'lounger1@12': { act: 'sunbathe', stand: [150, 452], lie: [206, 366], z: 400, s: 0.72 },
  // casa da Lúcia (v5.6)
  'sofaL@15': { act: 'sofa', stand: [940, 452], seat: [940, 356], z: 400 },
  'camaL@16': { act: 'sleep', stand: [470, 452], lie: [505, 352], z: 380, label: 'Deitar' },
  'poltrona@17': { act: 'sofa', stand: [250, 452], seat: [250, 346], z: 420 },
  'pufe@17': { act: 'sofa', stand: [1044, 452], seat: [1044, 362], z: 420 },
  'umbrella@13': { act: 'sunbathe', stand: [780, 512], lie: [852, 474], z: 500, s: 0.76 },
  // casa da vó Silvana (v5.9): a cadeira de vime da varanda e a cadeira de junco da mesa de jantar
  'cadeiraV@18': { act: 'sofa', stand: [528, 452], seat: [528, 352], z: 440 },
  'cadeiraJ@19': { act: 'nap', stand: [1000, 458], seat: [1002, 410], z: 476 },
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
    case 'shower':
      // frente da banheira com um pouco de espuma e o patinho
      s += p('M42 292 L376 292 L374 360 Q372 396 336 396 L82 396 Q46 396 44 360 Z', '#FFFFFF') + p('M320 292 L376 292 L374 360 Q372 396 336 396 L312 396 Q344 360 320 292 Z', '#E3EEF4') +
        r(32, 282, 354, 16, '#F4FAFD', 8) + p('M70 388 Q62 416 80 416 L90 416 L88 392 Z', '#E2B04A') + p('M348 388 Q356 416 338 416 L328 416 L330 392 Z', '#E2B04A');
      [[60, 284, 10], [84, 278, 12], [108, 285, 9], [236, 285, 9], [262, 279, 11], [356, 284, 10]]
        .forEach(([x, y, rad]) => (s += c(x, y, rad, '#FFFFFF', 'stroke="#D6ECF7" stroke-width="1.2"')));
      s += `<g transform="translate(150 272)">${e(0, 0, 12, 8, '#FFD43B')}${c(-7, -11, 7, '#FFD43B')}${p('M-13 -11 L-20 -9 L-13 -7 Z', '#FF8C42')}${c(-9, -13, 1.5, '#333')}</g>`;
      break;
    case 'showerWater': {
      // gotas caindo do chuveiro, vapor e espuma de xampu na cabeça
      const drops = [[302, 0], [308, 0.31], [313, 0.12], [318, 0.44], [323, 0.2], [328, 0.53], [333, 0.07], [305, 0.38], [316, 0.27], [326, 0.48], [298, 0.17], [337, 0.36]];
      drops.forEach(([x, d], i) => {
        const dx = (x - 318) * 0.18;
        s += `<line class="sh-drop" x1="${x}" y1="${150 + (i % 3) * 4}" x2="${(x + dx).toFixed(1)}" y2="${164 + (i % 3) * 4}" stroke="#7CC8F0" stroke-width="2.4" stroke-linecap="round" style="animation-delay:-${d}s"/>`;
      });
      s += `<g class="sh-steam">${e(250, 214, 22, 12, '#FFFFFF')}${e(272, 204, 16, 10, '#FFFFFF')}</g>` +
        `<g class="sh-steam" style="animation-delay:-1.6s">${e(368, 220, 20, 11, '#FFFFFF')}${e(352, 208, 14, 9, '#FFFFFF')}</g>`;
      s += `<g class="sh-foam">${[[291, 178, 9], [306, 171, 11], [320, 178, 9], [298, 165, 7], [313, 162, 6.5], [284, 188, 6], [327, 189, 6]]
        .map(([x, y, rad]) => c(x, y, rad, '#FFFFFF', 'stroke="#DCEFFA" stroke-width="1.2"')).join('')}</g>`;
      break;
    }
    case 'chairBack':
      // cadeira de escritório de frente (encosto atrás dela); origem = assento
      s += `<g class="ov-chair">${r(-36, -78, 72, 74, '#1F1F26', 22)}${r(-30, -72, 60, 62, '#34343E', 18)}${r(-48, -10, 96, 16, '#25252C', 8)}${r(-54, -40, 12, 30, '#2A2A30', 5)}${r(42, -40, 12, 30, '#2A2A30', 5)}${r(-6, 6, 12, 26, '#2A2A30', 3)}</g>`;
      return s;
    case 'chairFront':
      s += `<g class="ov-chair">${line('M0 38 L-40 48 M0 38 L40 48 M0 38 L-20 52 M0 38 L22 52', '#22222A', 6)}${c(-40, 50, 5, '#111')}${c(40, 50, 5, '#111')}${c(-20, 54, 5, '#111')}${c(22, 54, 5, '#111')}${r(-58, -44, 18, 8, '#1C1C22', 4)}${r(40, -44, 18, 8, '#1C1C22', 4)}</g>`;
      return s;
    case 'yogaMat':
      s += `<g>${p('M-70 0 L70 0 L84 22 L-84 22 Z', '#F48FB1')}${line('M-60 11 L60 11', '#F8B4CB', 2)}</g>`;
      return s;
    case 'sled':
      s += `<g class="ov-sled">${r(-54, -16, 108, 24, '#D9263D', 9)}${r(-48, -12, 96, 6, '#F05A6E', 3)}${line('M-58 18 L58 18 Q82 18 78 -4', '#8C5A3C', 6)}${line('M-36 8 L-36 18 M38 8 L38 18', '#8C5A3C', 5)}</g>`;
      return s;
    default: break;
  }
  return `<g transform="translate(${off} 0)">${s}</g>`;
}
