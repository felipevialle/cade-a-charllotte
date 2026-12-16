// A casa da Charllotte — 8 cômodos lado a lado, cada um com 1100 x 540 unidades (tela deitada).
// "slots" (data-slot): lugares onde a Charllotte, as falsas e os enfeites do dia entram.
// "ctr": móveis que abrem/fecham. "toy": reagem ao toque. "mess": bagunça do dia.
import { CAT_CSS } from './cats.js';
import { ossinhoHead } from './ossinho.js';
import { beachInside, BEACH_IN_CSS, BEACH_IN_KEYS, BEACH_IN_MESS } from './beach-in.js';
import { beachOutside, BEACH_OUT_CSS, BEACH_OUT_KEYS, BEACH_OUT_MESS } from './beach-out.js';
import { luciaRooms, LUCIA_CSS, LUCIA_KEYS, LUCIA_MESS } from './lucia-rooms.js';
import { silvanaRooms, SILVANA_CSS, SILVANA_KEYS, SILVANA_MESS } from './silvana-rooms.js';
import { treeParts, giftPileSVG } from './xmas.js';
import { pinballCabSVG } from './pinball-cab.js';
import { vilaRooms, vilaPracaDecor, VILA_CSS, VILA_KEYS } from './vila-rooms.js';
import { snowmanSVG } from './boneco.js';
import { fabricaRooms, FABRICA_CSS } from './fabrica-rooms.js';

export const RW = 1100;
export const RH = 540;
export const FLOOR = 330;

// cost = quantas chaves douradas (somadas) abrem o cômodo. 0 = sempre aberto.
export const ROOMS = [
  { id: 'sala', name: 'Sala', art: 'a', prep: 'na sala', icon: '🛋️', cost: 0 },
  { id: 'cozinha', name: 'Cozinha', art: 'a', prep: 'na cozinha', icon: '🍪', cost: 0 },
  { id: 'banheiro', name: 'Banheiro', art: 'o', prep: 'no banheiro', icon: '🛁', cost: 0 },
  { id: 'quarto', name: 'Quarto', art: 'o', prep: 'no quarto', icon: '🛏️', cost: 0 },
  { id: 'escritorio', name: 'Escritório', art: 'o', prep: 'no escritório', icon: '💻', cost: 0, short: 'Escritório' },
  { id: 'quintal', name: 'Quintal', art: 'o', prep: 'no quintal', icon: '☃️', cost: 6 },
  { id: 'sotao', name: 'Sótão', art: 'o', prep: 'no sótão', icon: '🏚️', cost: 15 },
  { id: 'vila', loc: 'vila', name: 'Vila das Abóboras', art: 'a', prep: 'na praça da Vila das Abóboras', icon: '🎃', cost: 25, pumpkinKey: true, short: 'Vila' },
  // Casa de Praia (Frade, Angra dos Reis)
  { id: 'pQuarto', loc: 'praia', name: 'Quarto', art: 'o', prep: 'no seu quarto da Casa de Praia', icon: '🛏️', cost: 0 },
  { id: 'pSuite', loc: 'praia', name: 'Suíte', art: 'a', prep: 'na suíte da Casa de Praia', icon: '👒', cost: 0 },
  { id: 'pSala', loc: 'praia', name: 'Sala', art: 'a', prep: 'na sala da Casa de Praia', icon: '🛋️', cost: 0 },
  { id: 'pMarina', loc: 'praia', name: 'Marina', art: 'a', prep: 'no gramado da marina', icon: '⛵', cost: 0 },
  { id: 'pPiscina', loc: 'praia', name: 'Piscina', art: 'a', prep: 'na piscina', icon: '🏊', cost: 0 },
  { id: 'pPraia', loc: 'praia', name: 'Praia', art: 'a', prep: 'na praia', icon: '🏖️', cost: 0 },
  // Casa da Lúcia (apartamento em Botafogo, Rio)
  { id: 'lPortaria', loc: 'lucia', name: 'Portaria', art: 'a', prep: 'na portaria do prédio da Lúcia', icon: '🏢', cost: 0 },
  { id: 'lSala', loc: 'lucia', name: 'Sala', art: 'a', prep: 'na sala da Lúcia', icon: '🍰', cost: 0 },
  { id: 'lQuartoL', loc: 'lucia', name: 'Quarto da Lúcia', art: 'o', prep: 'no quarto da Lúcia', icon: '🛏️', cost: 0, short: 'Lúcia' },
  { id: 'lQuartoT', loc: 'lucia', name: 'Quarto do Tomás', art: 'o', prep: 'no quarto do Tomás', icon: '👶', cost: 0, short: 'Tomás' },
  // Casa da vó Silvana (Piratininga, Niterói)
  { id: 'sFrente', loc: 'silvana', name: 'Varanda', art: 'a', prep: 'na varanda da vó Silvana', icon: '🏡', cost: 0 },
  { id: 'sSala', loc: 'silvana', name: 'Sala', art: 'a', prep: 'na sala da vó Silvana', icon: '🌀', cost: 0 },
  { id: 'sChurras', loc: 'silvana', name: 'Churrasqueira', art: 'a', prep: 'na churrasqueira da vó Silvana', icon: '☕', cost: 0, short: 'Churrasco' },
  { id: 'sPiscina', loc: 'silvana', name: 'Piscina', art: 'a', prep: 'na piscina da vó Silvana', icon: '🏊', cost: 0 },
  // Vila das Abóboras, os lugares novos do mapa (v5.15): abrem com as aulas de Natal do Ossinho (lesson = quantas aulas)
  { id: 'vOficina', loc: 'vila', name: 'Oficina do Ossinho', art: 'a', prep: 'na oficina do Ossinho, na Vila das Abóboras', icon: '🛠️', cost: 0, lesson: 1, short: 'Oficina' },
  { id: 'vMorro', loc: 'vila', name: 'Morro Caracol', art: 'o', prep: 'no Morro Caracol, na Vila das Abóboras', icon: '⛰️', cost: 0, lesson: 5, short: 'Morro' },
  // Fábrica de Brinquedos do Polo Norte (v5.25): chega sacudindo o globo de neve. Não tem esconderijo: a Charllotte nunca se esconde lá
  { id: 'fCorreio', loc: 'fabrica', name: 'Correio das Cartinhas', art: 'o', prep: 'no Correio das Cartinhas da Fábrica', icon: '📮', cost: 0, short: 'Correio' },
  { id: 'fMontagem', loc: 'fabrica', name: 'Linha de Montagem', art: 'a', prep: 'na Linha de Montagem da Fábrica', icon: '🔧', cost: 0, short: 'Montagem' },
  { id: 'fExpedicao', loc: 'fabrica', name: 'Expedição', art: 'a', prep: 'na Expedição da Fábrica', icon: '🛷', cost: 0, short: 'Expedição' },
];

// lugares que dá para visitar (cada um é uma faixa de cômodos lado a lado)
export const LOCATIONS = {
  casa: { id: 'casa', name: 'Nossa casa', first: 0, last: 6, start: 0 },
  // a Vila das Abóboras é um lugar mágico: só se chega pelo portal de abóbora
  // rooms: os lugares da Vila não ficam lado a lado; ela escolhe no mapa de cima (vila.js)
  vila: { id: 'vila', name: 'Vila das Abóboras', first: 7, last: 7, start: 7, rooms: [7, 22, 23] },
  praia: { id: 'praia', name: 'Casa de Praia', first: 8, last: 13, start: 10 },
  // chega de bike na portaria (com o laguinho de carpas) e sobe de elevador
  lucia: { id: 'lucia', name: 'Casa da Lúcia', first: 14, last: 17, start: 14 },
  // chega de carro pela ponte Rio–Niterói e estaciona na frente da casa
  silvana: { id: 'silvana', name: 'Casa da vó Silvana', first: 18, last: 21, start: 18 },
  // v5.25: a Fábrica de Brinquedos do Polo Norte (globo de neve). A esteira atravessa os 3 cômodos
  fabrica: { id: 'fabrica', name: 'Fábrica de Brinquedos', first: 24, last: 26, start: 24 },
};
export const locOf = (room) => (ROOMS[room] && ROOMS[room].loc) || 'casa';

// ---------- helpers ----------
const r = (x, y, w, h, f, rx = 0, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''} fill="${f}" ${extra}/>`;
const c = (cx, cy, rad, f, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${f}" ${extra}/>`;
const e = (cx, cy, rx, ry, f, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const p = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const line = (d, color, w = 2, extra = '') =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const txt = (x, y, s, size, fill, extra = '') =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="middle" font-family="Arial Rounded MT Bold, Arial, sans-serif" font-weight="700" ${extra}>${s}</text>`;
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

export function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

function flakes(x, y, w, fall, n, seed, big = false) {
  const rnd = rng(seed);
  let s = '';
  for (let i = 0; i < n; i++) {
    const cx = (x + rnd() * w).toFixed(1);
    const dur = ((big ? 7 : 5) + rnd() * 5).toFixed(1);
    const delay = (-rnd() * 12).toFixed(1);
    const rad = ((big ? 2.5 : 1.8) + rnd() * (big ? 3 : 2)).toFixed(1);
    s += `<circle class="flake" cx="${cx}" cy="${y - 12}" r="${rad}" fill="#fff" style="--fall:${fall}px;animation-duration:${dur}s;animation-delay:${delay}s"/>`;
  }
  return `<g class="snow">${s}</g>`;
}

function woodFloor(base, seam) {
  let s = r(0, FLOOR, RW, 1200, base);
  [352, 378, 410, 448, 494].forEach((y) => (s += r(0, y, RW, 3, seam, 0, 'opacity=".5"')));
  [[90, 330, 352], [420, 330, 352], [760, 330, 352], [250, 352, 378], [600, 352, 378], [950, 352, 378], [140, 378, 410], [500, 378, 410], [860, 378, 410],
    [320, 410, 448], [690, 410, 448], [1040, 410, 448], [60, 448, 494], [470, 448, 494], [880, 448, 494], [260, 494, 560], [640, 494, 560], [1000, 494, 560]]
    .forEach(([x, y1, y2]) => (s += r(x, y1, 3, y2 - y1, seam, 0, 'opacity=".4"')));
  return s;
}

function tileFloor(a, b) {
  let s = r(0, FLOOR, RW, 1200, a);
  const rows = [[330, 26], [356, 32], [388, 40], [428, 50], [478, 62], [540, 80]];
  rows.forEach(([y, h], ri) => {
    for (let i = 0; i < 22; i++) if ((i + ri) % 2) s += r(i * 50, y, 50, h, b);
  });
  return s;
}

function base(wall, deco, floor, wainscot = null) {
  return r(0, -900, RW, 900 + FLOOR, wall) + deco +
    (wainscot ? r(0, FLOOR - 112, RW, 112, wainscot) + r(0, FLOOR - 118, RW, 7, '#FFFFFF', 3, 'opacity=".85"') : '') +
    floor + r(0, FLOOR - 10, RW, 10, '#FFFFFF', 0, 'opacity=".92"') + r(0, FLOOR, RW, 6, '#000', 0, 'opacity=".06"') +
    r(0, 0, RW, 14, '#000', 0, 'opacity=".05"');
}

function windowGlass(id, x, y, w, h, seed, extra = '') {
  const k = Math.min(1, h / 170);
  return `<g clip-path="url(#${id})">
    ${r(x - 5, y - 5, w + 10, h + 10, '#BDE3FF')}
    ${p(`M${x - 5} ${y + h - 40 * k} Q${x + w * 0.35} ${y + h - 60 * k} ${x + w * 0.6} ${y + h - 44 * k} Q${x + w * 0.8} ${y + h - 56 * k} ${x + w + 5} ${y + h - 44 * k} L${x + w + 5} ${y + h + 5} L${x - 5} ${y + h + 5} Z`, '#FFFFFF')}
    ${extra}
    ${flakes(x, y, w, h + 20, 12, seed)}
  </g>`;
}

function plant(x, y, s = 1, pot = '#E9D5C0') {
  const L = (lx, ly, rot, col = '#3FA66B', w = 13, h = 24) => `<ellipse cx="${lx}" cy="${ly}" rx="${w}" ry="${h}" fill="${col}" transform="rotate(${rot} ${lx} ${ly})"/>`;
  return toy(`plant${x}`, `<g transform="translate(${x} ${y}) scale(${s})">
    ${line('M0 -30 Q-4 -80 2 -132', '#5B8C4A', 4)}
    ${L(-22, -120, -40)}${L(20, -112, 40, '#4CB87A')}${L(-26, -82, -50)}${L(24, -72, 50, '#4CB87A')}${L(-18, -48, -62, '#4CB87A')}${L(19, -42, 62)}${L(2, -148, 0, '#4CB87A', 12, 22)}
    ${p('M-24 -32 L24 -32 L18 0 L-18 0 Z', pot)}${r(-27, -37, 54, 9, pot, 4)}${p('M8 -32 L24 -32 L18 0 L10 0 Z', '#000', 'opacity=".07"')}
  </g>`, 'boing');
}

function rug(cx, cy, rx, ry, a, b, dash = '12 9') {
  return e(cx, cy, rx, ry, a) + e(cx, cy, rx - 16, ry - 7, b) + e(cx, cy, rx - 34, ry - 13, 'none', `stroke="#fff" stroke-width="3" stroke-dasharray="${dash}" opacity=".85"`);
}

function stocking(cx, top, col, accent, name) {
  return toy(name,
    p(`M${cx - 14} ${top + 12} L${cx - 14} ${top + 52} Q${cx - 14} ${top + 74} ${cx + 6} ${top + 74} L${cx + 22} ${top + 74} Q${cx + 33} ${top + 74} ${cx + 33} ${top + 63} Q${cx + 33} ${top + 52} ${cx + 19} ${top + 50} L${cx + 14} ${top + 50} L${cx + 14} ${top + 12} Z`, col) +
    p(`M${cx + 19} ${top + 50} Q${cx + 33} ${top + 52} ${cx + 33} ${top + 63} Q${cx + 33} ${top + 74} ${cx + 22} ${top + 74} L${cx + 15} ${top + 74} Q${cx + 22} ${top + 62} ${cx + 19} ${top + 50} Z`, accent) +
    r(cx - 17, top, 34, 17, '#FFFFFF', 7) + c(cx - 10, top + 2, 4.5, '#fff') + c(cx, top, 4.5, '#fff') + c(cx + 10, top + 2, 4.5, '#fff'));
}

function snowflakeIcon(x, y, s, col = '#fff', w = 2.4) {
  return line(`M${x} ${y - s} L${x} ${y + s} M${x - s * 0.87} ${y - s / 2} L${x + s * 0.87} ${y + s / 2} M${x - s * 0.87} ${y + s / 2} L${x + s * 0.87} ${y - s / 2}`, col, w);
}

const BULB_COLORS = ['#FFE66D', '#FF5C7A', '#5DADE2', '#7CF29C', '#FFB347'];
function bulbsOnCurve([x0, y0], [x1, y1], [x2, y2], step, offset = 4, shape = 'circle') {
  let s = '';
  let k = 0;
  for (let t = step / 2; t < 1; t += step) {
    const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * x1 + t * t * x2;
    const y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * y1 + t * t * y2;
    const col = BULB_COLORS[k % 5];
    const delay = `style="animation-delay:${(k % 4) * 0.3}s"`;
    s += shape === 'drop'
      ? r(x - 1.8, y - 1, 3.6, 5, '#3F3A5A') + `<ellipse class="bulb" cx="${x.toFixed(1)}" cy="${(y + 8).toFixed(1)}" rx="4.2" ry="6" fill="${col}" ${delay}/>`
      : `<circle class="bulb" cx="${x.toFixed(1)}" cy="${(y + offset).toFixed(1)}" r="4.5" fill="${col}" ${delay}/>`;
    k++;
  }
  return s;
}

// ---------- SALA ----------
// a árvore pode ter sido enfeitada pela criança (v5.8): os enfeites ficam em grupos próprios para trocar sem refazer a cena
function xmasTree(tree) {
  const t = treeParts(tree);
  return toy('tree', t.base + slot('treeBranch') + `<g class="tree-deco">${t.deco}</g><g class="tree-top">${t.top}</g>` + slot('treeTop') + t.pot, 'jingle', 'lights-on');
}

function sala(F) {
  let stripes = '';
  for (let x = 20; x < RW; x += 56) stripes += r(x, -900, 24, 900 + FLOOR, '#FFD7CA');
  const win = toy('window',
    r(60, 60, 190, 190, '#FFFFFF', 12) +
    windowGlass('clipWin0', 72, 72, 166, 166, 11, p('M96 214 L114 172 L132 214 Z', '#7FB89A') + p('M104 190 L114 160 L124 190 Z', '#8FC7A8') + p('M194 218 L210 184 L226 218 Z', '#7FB89A')) +
    r(151, 72, 8, 166, '#FFFFFF') + r(72, 151, 166, 8, '#FFFFFF') +
    r(48, 246, 214, 14, '#FFFFFF', 6) + r(48, 256, 214, 5, '#000', 0, 'opacity=".06"'), 'wind');
  const curtains = r(34, 46, 242, 8, '#B8863B', 4) + c(34, 50, 7, '#D9A441') + c(276, 50, 7, '#D9A441') +
    p('M38 52 L88 52 Q80 160 92 272 Q62 280 38 272 Z', '#2E9A6E') + line('M58 56 Q55 170 62 270', '#257F5A', 3) +
    p('M272 52 L222 52 Q230 160 218 272 Q248 280 272 272 Z', '#2E9A6E') + line('M252 56 Q255 170 248 270', '#257F5A', 3) +
    r(60, 188, 34, 9, '#D9263D', 4.5) + r(216, 188, 34, 9, '#D9263D', 4.5);

  const frame = toy('photo', r(930, 96, 96, 78, '#C98B55', 6) + r(938, 104, 80, 62, '#FFF4E6', 3) +
    c(962, 126, 9, '#F7C59F') + c(990, 124, 10, '#F7C59F') + r(952, 134, 20, 26, '#3E7CE0', 8) + r(980, 134, 22, 26, '#D9263D', 8) + c(962, 118, 9, '#8C5A3C', 'opacity=".8"') + c(990, 116, 10, '#F2C14E'), 'sparkle');

  const lamp = `<g><animateTransform attributeName="transform" type="rotate" values="-3 600 0;3 600 0;-3 600 0" dur="4s" repeatCount="indefinite"/>
    ${r(599, -40, 2, 132, '#8A7B6E')}
    ${toy('lamp',
      p('M578 126 L622 126 L710 330 L490 330 Z', '#FFF3B0', 'class="lamp-light"') +
      p('M584 92 L616 92 L634 124 L566 124 Z', '#F6C945') + p('M606 92 L616 92 L634 124 L620 124 Z', '#E5B22E') +
      r(562, 121, 76, 7, '#E5B22E', 3.5) + c(600, 132, 7, '#FFF7C2') + r(593, 85, 14, 9, '#8A7B6E', 3), 'click', 'lamp-on')}
    ${slot('lamp')}</g>`;

  let bricks = '';
  for (let y = 206, row = 0; y < 300; y += 20, row++) for (let x = 668 + (row % 2) * 18; x < 820; x += 36) bricks += r(x, y, 30, 14, '#EAD6C4', 3);
  const flames = `<g class="flames">${p('M745 386 Q716 350 736 320 Q742 346 754 340 Q748 316 766 296 Q774 334 786 344 Q792 360 776 386 Z', '#FF8C42')}${p('M748 386 Q734 362 746 344 Q752 360 760 356 Q760 340 770 330 Q776 356 772 386 Z', '#FFD23F')}</g>`;
  const fireplace = toy('fire',
    r(660, 196, 170, 206, '#F4E6D8', 4) + bricks +
    p('M700 402 L700 304 Q700 274 745 274 Q790 274 790 304 L790 402 Z', '#3A2A2A') + r(712, 384, 68, 13, '#8C5A3C', 6.5) + flames +
    r(648, 396, 194, 14, '#D9C6B4', 5) + r(640, 180, 210, 18, '#B9814E', 5) + r(640, 196, 210, 5, '#000', 0, 'opacity=".12"') +
    r(656, 152, 12, 28, '#FFF4E0', 3) + p('M662 136 Q669 146 662 152 Q655 146 662 136 Z', '#FFB300') +
    r(822, 156, 12, 24, '#FFF4E0', 3) + p('M828 140 Q835 150 828 156 Q821 150 828 140 Z', '#FFB300') +
    line('M690 180 Q720 168 745 178 Q770 168 800 180', '#2FA35F', 6) + c(710, 175, 4, '#D9263D') + c(745, 176, 4, '#D9263D') + c(782, 175, 4, '#D9263D'), 'crackle');
  const stockings = r(688.5, 194, 3, 12, '#8C5A3C') + r(788.5, 194, 3, 12, '#8C5A3C') +
    stocking(690, 202, '#D9263D', '#2FA35F', 'stocking1') + slot('stocking') + stocking(790, 202, '#2FA35F', '#D9263D', 'stocking2');

  const presents = slot('presents') +
    toy('gift1', r(260, 356, 66, 54, '#D9263D', 5) + r(289, 356, 9, 54, '#F2C14E') + r(260, 377, 66, 9, '#F2C14E') + p('M293 356 Q276 336 280 354 Z', '#F2C14E') + p('M293 356 Q310 336 306 354 Z', '#F2C14E')) +
    toy('gift3', r(318, 380, 36, 30, '#F2C14E', 4) + r(332, 380, 8, 30, '#D9263D') + r(318, 391, 36, 7, '#D9263D')) +
    toy('gift2', r(420, 362, 72, 48, '#3E7CE0', 5) + r(452, 362, 9, 48, '#FFFFFF') + r(420, 381, 72, 9, '#FFFFFF') + p('M456 362 Q440 344 444 360 Z', '#FFFFFF') + p('M456 362 Q472 344 468 360 Z', '#FFFFFF'));
  const train = toy('train',
    r(262, 424, 230, 4, '#8C5A3C', 2) +
    r(270, 398, 44, 22, '#3E7CE0', 5) + c(282, 422, 6, '#333') + c(302, 422, 6, '#333') +
    r(320, 398, 44, 22, '#2FA35F', 5) + c(332, 422, 6, '#333') + c(352, 422, 6, '#333') +
    r(372, 390, 58, 30, '#D9263D', 6) + r(414, 378, 12, 14, '#333', 3) + r(376, 380, 22, 16, '#FFE66D', 3) + c(388, 422, 7, '#333') + c(416, 422, 7, '#333'), 'choo');

  const label = `<g font-family="Georgia, 'Times New Roman', serif" font-weight="700" fill="#FFFFFF" text-anchor="middle">
      <text x="568" y="306" font-size="12.5">LETTERS</text><text x="568" y="321" font-size="12.5">FOR</text><text x="568" y="336" font-size="12.5">SANTA</text></g>`;
  const mailbox = toy('mailbox',
    r(528, 282, 80, 118, '#9E2A2B', 6) + p('M590 284 L608 284 L608 400 L590 400 Z', '#7E1F22', 'opacity=".5"') +
    p('M523 288 Q523 252 568 252 Q613 252 613 288 Z', '#B02E35') + p('M578 253 Q613 257 613 288 L596 288 Q596 264 578 253 Z', '#8E1F27', 'opacity=".5"') +
    r(519, 281, 98, 10, '#7E1F22', 5) + label + sparkle(540, 340, 6, '#FFFFFF') +
    r(528, 292, 7, 16, '#E2B04A', 2) + r(601, 292, 7, 16, '#E2B04A', 2) + r(528, 380, 7, 16, '#E2B04A', 2) + r(601, 380, 7, 16, '#E2B04A', 2) +
    p('M606 320 Q622 310 628 322 Q618 326 606 320 Z', '#2E9A6E') + p('M606 320 Q615 334 628 332 Q620 322 606 320 Z', '#2FA35F') + c(606, 320, 4, '#D9263D') + c(611, 325, 3.5, '#D9263D') +
    r(532, 398, 16, 10, '#6A1A1E', 3) + r(588, 398, 16, 10, '#6A1A1E', 3) +
    ctr('mailbox',
      r(536, 346, 64, 40, '#3E0C12', 3) +
      inside(r(544, 352, 18, 12, '#FFFFFF', 1, 'transform="rotate(-8 553 358)"') + r(574, 351, 20, 13, '#FFF4D6', 1, 'transform="rotate(6 584 357)"') + slot('mailboxIn')) +
      `<g class="sc">${r(534, 344, 68, 42, '#B02E35', 5)}${r(534, 344, 68, 6, '#C9454B', 3)}${c(568, 366, 5.5, '#E2B04A')}</g>` +
      `<g class="so">${r(529, 362, 78, 42, '#B02E35', 5)}${r(529, 357, 78, 8, '#6A1A1E', 4)}${c(568, 385, 6, '#E2B04A')}</g>`), 'santa') +
    slot('mailboxTop');

  const sofa = toy('sofa',
    r(872, 232, 216, 108, '#5FA8D3', 30) + r(872, 232, 216, 14, '#7DBCE0', 7) +
    c(920, 278, 3, '#4F96BF') + c(980, 278, 3, '#4F96BF') + c(1040, 278, 3, '#4F96BF') +
    slot('cushion') +
    r(894, 272, 62, 58, '#D9263D', 16) + snowflakeIcon(925, 301, 13) +
    r(966, 272, 64, 58, '#2FA35F', 16) + c(982, 288, 3.5, '#fff') + c(1008, 292, 3.5, '#fff') + c(990, 312, 3.5, '#fff') + c(1016, 316, 3.5, '#fff') +
    r(866, 316, 228, 46, '#6DB6DC', 16) + r(866, 344, 228, 18, '#4F96BF', 9) +
    r(852, 282, 42, 98, '#5FA8D3', 19) + r(852, 282, 42, 14, '#7DBCE0', 7) +
    r(872, 360, 220, 22, '#4F96BF', 8) + r(884, 380, 10, 18, '#8C5A3C', 3) + r(1072, 380, 10, 18, '#8C5A3C', 3), 'boing');

  const table = toy('table',
    r(690, 446, 10, 52, '#A8703F', 4) + r(822, 446, 10, 52, '#A8703F', 4) +
    e(760, 446, 104, 17, '#B98250') + e(760, 440, 104, 17, '#D9A066') +
    e(730, 432, 26, 7, '#FFFFFF') + c(720, 428, 7, '#D99A55') + c(736, 427, 7, '#C98B45') + c(744, 431, 6, '#D99A55') +
    r(778, 408, 18, 28, '#FFFFFF', 4, 'stroke="#DDE9F0" stroke-width="1.5"') + r(780, 418, 14, 16, '#F4F8FB', 3), 'boing');

  return base('#FFE2D6', stripes, woodFloor('#E8B27A', '#CF9761'), '#FFD2C2') +
    rug(600, 474, 360, 54, '#D9263D', '#F05A6E') + win + curtains + slot('picture') + frame + lamp + fireplace + stockings + plant(628, 404, 0.72) +
    xmasTree(F.tree) + presents + train + slot('train') + mailbox + sofa + slot('sofaTop') + table + giftPileSVG(F.gifts) +
    (F.has('globe') ? toy('globe', r(210, 236, 44, 12, '#8C5A3C', 4) + r(214, 232, 36, 6, '#A8703F', 3) + c(232, 214, 20, '#D6F1FF') +
      p('M214 222 Q232 214 250 222 Q248 234 232 234 Q216 234 214 222 Z', '#FFFFFF') + p('M226 222 L232 204 L238 222 Z', '#2FA35F') +
      c(224, 206, 1.8, '#fff') + c(240, 210, 1.6, '#fff') + c(233, 200, 1.5, '#fff') + line('M219 204 Q222 198 228 197', '#fff', 2.5, 'opacity=".8"'), 'sparkle') : '') +
    (F.has('musicbox') ? toy('musicbox', r(700, 162, 40, 20, '#9B59B6', 4) + r(700, 168, 40, 4, '#F2C14E') + p('M698 164 L742 164 L736 150 L704 150 Z', '#B07CC6') +
      c(720, 157, 3, '#F2C14E') + r(741, 170, 8, 3, '#C9A86A', 1.5) + c(750, 171, 3, '#C9A86A'), 'click') : '') +
    (F.has('prints') ? starPrints([[1040, 470], [960, 488], [880, 470], [800, 486], [720, 470]]) : '');
}

// ---------- COZINHA ----------
function cozinha() {
  let grid = '';
  for (let x = 210; x <= 760; x += 30) grid += `M${x} 150 L${x} 250 `;
  for (let y = 150; y <= 250; y += 25) grid += `M210 ${y} L760 ${y} `;
  const backsplash = r(210, 150, 550, 100, '#F4FBF8') + line(grid, '#D5EBE2', 1.5);

  let checks = '';
  for (let i = 0; i < 10; i++) checks += r(386 + i * 16, 22, 8, 16, i % 2 ? '#FFFFFF' : '#F05A6E');
  const win = toy('window', r(388, 30, 152, 116, '#FFFFFF', 10) +
    windowGlass('clipWin1', 398, 40, 132, 96, 17, p('M420 120 L432 94 L444 120 Z', '#7FB89A') + p('M486 124 L500 98 L514 124 Z', '#8FC7A8')) +
    r(461, 40, 6, 96, '#FFFFFF') + r(398, 86, 132, 6, '#FFFFFF') + r(380, 142, 168, 10, '#FFFFFF', 5) +
    r(382, 18, 164, 26, '#F05A6E', 6) + checks + p('M382 40 Q400 52 418 40 Q436 52 454 40 Q472 52 490 40 Q508 52 526 40 Q536 48 546 40 L546 36 L382 36 Z', '#F05A6E'), 'wind');

  const clock = toy('clock', c(870, 92, 32, '#D9263D') + c(870, 92, 26, '#FFFFFF') +
    [0, 1, 2, 3].map((i) => r(869, 70, 2.5, 5, '#555', 0, `transform="rotate(${i * 90} 870 92)"`)).join('') +
    line('M870 92 L870 76 M870 92 L882 98', '#333', 3) + c(870, 92, 3, '#D9263D'), 'cuckoo');

  const wreath = toy('wreath', (() => {
    let s = '';
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      s += c((1010 + Math.cos(a) * 30).toFixed(1), (96 + Math.sin(a) * 30).toFixed(1), 12, i % 2 ? '#2FA35F' : '#24894F');
    }
    s += c(990, 82, 4, '#D9263D') + c(1034, 76, 4, '#D9263D') + c(1036, 114, 4, '#D9263D') + c(986, 116, 4, '#F2C14E');
    s += p('M1010 124 Q992 114 994 132 Q1002 134 1010 124 Z', '#D9263D') + p('M1010 124 Q1028 114 1026 132 Q1018 134 1010 124 Z', '#D9263D') + c(1010, 125, 5, '#B01E31');
    return s;
  })(), 'jingle');

  const hanging = toy('hangplant', r(789, -40, 2, 80, '#8A7B6E') + slot('hangingPlant') + p('M772 40 L808 40 L802 66 L778 66 Z', '#E9D5C0') + r(768, 36, 44, 8, '#E9D5C0', 4) +
    line('M778 60 Q770 100 776 140 M790 64 Q794 110 788 160 M804 60 Q812 96 806 128', '#3FA66B', 3) +
    [[774, 84], [778, 112], [776, 136], [794, 94], [790, 124], [788, 152], [810, 86], [806, 112]].map(([x, y], i) => e(x + (i % 2 ? 6 : -6), y, 7, 4.5, i % 2 ? '#4CB87A' : '#3FA66B', `transform="rotate(${i % 2 ? 30 : -30} ${x} ${y})"`)).join(''), 'boing');

  const upper = (x, name, hinge, contents) => ctr(name,
    r(x, 24, 96, 128, '#F2A893', 10) + r(x + 6, 30, 84, 116, '#FFF3EA', 6) + r(x + 6, 88, 84, 5, '#E6CDBA') +
    inside(contents) +
    door(hinge, r(x + 2, 26, 92, 124, '#F7B9A8', 8) + r(x + 12, 36, 72, 104, 'none', 6, 'stroke="#E89C88" stroke-width="3"') +
      c(hinge === 'hl' ? x + 80 : x + 16, 90, 5, '#FFFFFF', 'stroke="#E89C88" stroke-width="1.5"')));
  const mug = (x, col) => r(x, 122, 22, 24, col, 5) + line(`M${x + 22} 127 Q${x + 31} 133 ${x + 22} 140`, col, 3.5);
  const cab1 = upper(560, 'cab1', 'hl', mug(570, '#D9263D') + mug(618, '#2FA35F') + r(626, 56, 20, 32, '#8C5A3C', 4) + r(626, 64, 20, 9, '#F2C14E') + slot('upperCab'));
  const cab2 = upper(658, 'cab2', 'hr', e(700, 84, 30, 5, '#FFFFFF') + e(700, 78, 30, 5, '#F4F8FB') + e(700, 72, 30, 5, '#FFFFFF') +
    r(670, 118, 14, 28, '#CDEAF7', 3, 'opacity=".9"') + r(690, 118, 14, 28, '#CDEAF7', 3, 'opacity=".9"') + e(732, 140, 18, 7, '#3E7CE0'));

  const magnetPaper = `<g transform="rotate(-6 92 236)">${r(70, 208, 46, 56, '#FFFFFF', 2)}${p('M93 216 L106 244 L80 244 Z', '#2FA35F')}${r(90, 244, 7, 9, '#8C5A3C')}${c(93, 213, 3.5, '#F2C14E')}</g>`;
  const fridge = r(40, 66, 150, 336, '#EEF3F8', 18) + r(168, 70, 22, 328, '#DCE5EE', 10) +
    r(52, 400, 18, 8, '#9AA7B4', 2) + r(160, 400, 18, 8, '#9AA7B4', 2) +
    ctr('freezer',
      r(50, 76, 130, 94, '#D6F0FF', 8) +
      p('M50 86 Q64 78 78 86 Q92 78 106 86 Q120 78 134 86 Q148 78 162 86 Q172 80 180 86 L180 76 L50 76 Z', '#FFFFFF') +
      r(56, 148, 58, 18, '#A9DDF5', 3) + r(59, 151, 12, 12, '#EAF9FF', 2) + r(73, 151, 12, 12, '#EAF9FF', 2) + r(87, 151, 12, 12, '#EAF9FF', 2) + r(101, 151, 12, 12, '#EAF9FF', 2) +
      r(140, 130, 34, 36, '#FFB6C9', 6) + r(137, 126, 40, 9, '#FF8FB0', 4) +
      inside(slot('freezer')) +
      door('hl', r(44, 70, 142, 104, '#F4F8FB', 14) + r(164, 92, 8, 56, '#B8C6D3', 4) + snowflakeIcon(100, 122, 14, '#7CC4E8', 3))) +
    r(42, 174, 146, 6, '#C8D3DE') +
    ctr('fridge',
      r(50, 182, 130, 214, '#EAF7FF', 8) + r(50, 258, 130, 5, '#BFE3F5') + r(50, 326, 130, 5, '#BFE3F5') +
      r(58, 212, 22, 46, '#FFFFFF', 5, 'stroke="#D6E4EE" stroke-width="1"') + r(58, 228, 22, 14, '#5DADE2') + r(61, 205, 16, 8, '#3E7CE0', 2) +
      r(152, 224, 20, 34, '#FFB347', 5) + r(152, 233, 20, 9, '#FFFFFF', 0, 'opacity=".7"') +
      r(56, 312, 62, 14, '#E8D7B9', 3) + [66, 80, 94, 108].map((x) => c(x, 311, 6.5, '#FFF8EC')).join('') +
      p('M122 326 L174 326 L174 298 Z', '#FFD43B') + c(160, 318, 3, '#F2B705') + c(168, 310, 2.4, '#F2B705') +
      p('M66 352 L76 388 L86 352 Z', '#FF8C42') + p('M92 352 L102 388 L112 352 Z', '#FF8C42') + c(142, 362, 18, '#7BC86C') + c(130, 372, 13, '#8FD67F') +
      r(54, 344, 122, 48, '#CDEAF7', 6, 'opacity=".55"') +
      inside(slot('fridge')) +
      door('hl', r(44, 178, 142, 222, '#F4F8FB', 14) + r(164, 196, 8, 84, '#B8C6D3', 4) + magnetPaper +
        c(70, 300, 8, '#D9263D') + p(starPath(140, 300, 11, 5), '#F2C14E') + r(110, 330, 16, 16, '#3E7CE0', 3)));
  const fridgeTop = slot('fridgeTop') + toy('cereal', r(150, 22, 34, 44, '#FFC93C', 4) + r(150, 34, 34, 11, '#E74C3C') + c(167, 56, 6, '#fff'));

  const lowerCab = (x, w, name, hinge, contents) => ctr(name,
    r(x + 2, 270, w - 4, 126, '#7A4B3A', 5) + r(x + 2, 330, w - 4, 4, '#5E3A2D') + inside(contents) +
    door(hinge, r(x, 268, w, 130, '#F7B9A8', 6) + r(x + 10, 278, w - 20, 110, 'none', 6, 'stroke="#E89C88" stroke-width="3"') +
      c(hinge === 'hl' ? x + w - 14 : x + 14, 332, 5, '#FFFFFF', 'stroke="#E89C88" stroke-width="1.5"')));
  const counter = r(210, 266, 550, 136, '#F2A893', 6) +
    lowerCab(214, 178, 'cabA', 'hl', r(226, 348, 52, 46, '#9AA7B4', 7) + e(252, 348, 28, 6, '#B8C6D3') + c(252, 342, 4, '#555') + e(334, 386, 32, 9, '#D9263D') + r(356, 382, 26, 5, '#333', 2) + slot('lowerCab')) +
    lowerCab(396, 132, 'cabS', 'hl', r(414, 352, 24, 42, '#7FD6C4', 6) + r(420, 342, 12, 12, '#5DBFA3', 2) + r(448, 360, 30, 34, '#F7A6C8', 5) + r(488, 346, 26, 48, '#FFD166', 6)) +
    lowerCab(532, 224, 'cabB', 'hr', e(590, 386, 30, 8, '#FFFFFF') + e(590, 378, 30, 8, '#F4F8FB') + e(590, 370, 30, 8, '#FFFFFF') + p('M640 350 Q676 396 712 350 Z', '#F2C14E') + r(640, 290, 60, 18, '#FFFFFF', 3)) +
    r(210, 398, 550, 10, '#D98F7B') +
    r(204, 248, 562, 20, '#D9A066', 6) + r(204, 262, 562, 6, '#B98250', 3) +
    e(462, 252, 48, 6, '#9AA7B4') + e(462, 251, 42, 4, '#7F8C99') +
    toy('faucet', r(456, 210, 10, 40, '#B8C6D3', 5) + r(436, 208, 30, 9, '#B8C6D3', 4.5) + c(482, 242, 5, '#B8C6D3') + c(442, 242, 5, '#B8C6D3'), 'splash');

  const flour = toy('flour',
    p('M222 250 L272 250 L266 198 Q256 188 247 194 Q238 186 228 198 Z', '#F3E6CF') + r(233, 191, 30, 6, '#C8A97E', 3) +
    r(228, 210, 40, 22, '#FFFFFF', 3) + txt(248, 225, 'FARINHA', 8, '#D9263D') + e(250, 249, 26, 3, '#FFFFFF'), 'puff');

  const jar = ctr('jar',
    `<g class="so">${p('M546 250 Q546 232 565 232 Q584 232 584 250 Z', '#5AA4D6')}${c(565, 229, 4.5, '#3D86BC')}</g>` +
    e(615, 200, 22, 6, '#2F5F80') +
    inside(c(605, 198, 8, '#D99A55') + c(626, 197, 8, '#C98B45') + slot('cookieJar')) +
    p('M592 200 Q588 200 588 212 L590 240 Q592 252 606 252 L624 252 Q638 252 640 240 L642 212 Q642 200 638 200 Z', '#6FB7E8') +
    c(598, 218, 3, '#fff') + c(632, 216, 3, '#fff') + c(604, 242, 3, '#fff') + c(628, 240, 3, '#fff') +
    p('M615 222 C610 215 600 222 615 234 C630 222 620 215 615 222 Z', '#D9263D') +
    `<g class="sc">${p('M590 203 Q590 180 615 180 Q640 180 640 203 Z', '#5AA4D6')}${c(615, 177, 5.5, '#3D86BC')}${r(587, 198, 56, 7, '#3D86BC', 3.5)}</g>`);

  const fruit = toy('fruit',
    c(696, 226, 11, '#E74C3C') + c(716, 223, 12, '#F39C12') + p('M682 222 Q700 204 726 214 Q704 212 688 230 Q684 228 682 222 Z', '#FFD43B') + c(734, 226, 10, '#7BC86C') + slot('fruitBowl') +
    p('M680 232 Q715 262 750 232 Z', '#4FA3C7') + r(677, 229, 76, 7, '#3F8BAD', 3.5));

  const table = toy('table',
    r(842, 250, 58, 116, '#E2B07A', 20) + r(852, 264, 38, 6, '#C9935A', 3) + r(852, 282, 38, 6, '#C9935A', 3) +
    r(992, 250, 58, 116, '#E2B07A', 20) + r(1002, 264, 38, 6, '#C9935A', 3) + r(1002, 282, 38, 6, '#C9935A', 3) +
    r(926, 380, 28, 92, '#B98250', 6) + e(940, 472, 62, 11, '#B98250') +
    e(940, 378, 132, 25, '#B98250') + e(940, 372, 132, 25, '#D9A066') +
    e(1000, 366, 28, 7, '#FFFFFF') + c(990, 361, 8, '#D99A55') + c(1008, 360, 8, '#C98B45'), 'boing') +
    toy('gingerbread',
      r(882, 318, 66, 46, '#C98B55', 3) + p('M874 322 L915 284 L956 322 Z', '#A8703F') + p('M874 322 L915 284 L956 322 L950 326 L915 294 L880 326 Z', '#FFFFFF') +
      r(906, 336, 18, 28, '#7A4B3A', 8) + r(888, 330, 12, 12, '#FFE66D', 2) + r(930, 330, 12, 12, '#FFE66D', 2) +
      c(896, 356, 3, '#D9263D') + c(940, 354, 3, '#2FA35F') + c(915, 306, 3, '#D9263D') + line('M884 364 Q890 360 896 364 Q902 360 908 364', '#FFFFFF', 2), 'sparkle');

  const mat = r(380, 432, 190, 28, '#F05A6E', 14) + line('M398 446 L552 446', '#FFFFFF', 4, 'stroke-dasharray="14 10"');

  return base('#D4F0E4', '', tileFloor('#F7E7D0', '#EBCFAE')) + backsplash + win + clock + wreath + hanging + cab1 + cab2 +
    fridge + fridgeTop + counter + flour + slot('flour') + jar + fruit + mat + table + slot('kitchenTable') + plant(1060, 404, 0.8, '#F2A893');
}

// ---------- BANHEIRO ----------
function banheiro() {
  let grid = '';
  for (let x = 0; x <= RW; x += 34) grid += `M${x} 170 L${x} 330 `;
  for (let y = 170; y <= 330; y += 32) grid += `M0 ${y} L${RW} ${y} `;
  const tiles = r(0, 170, RW, 162, '#E9F5FC') + line(grid, '#CFE3EE', 1.5);

  const win = toy('window',
    p('M610 124 L610 72 Q610 30 655 30 Q700 30 700 72 L700 124 Z', '#FFFFFF') +
    windowGlass('clipWin2', 620, 40, 70, 78, 23) +
    r(652, 40, 6, 78, '#FFFFFF') + r(620, 82, 70, 6, '#FFFFFF') + r(602, 120, 106, 10, '#FFFFFF', 5), 'wind');

  const towels = r(780, 96, 222, 7, '#D9A441', 3.5) + c(780, 99.5, 7, '#E5B85A') + c(1002, 99.5, 7, '#E5B85A') +
    toy('towel1', r(796, 94, 70, 98, '#FFD166', 8) + r(796, 166, 70, 7, '#F4A259') + r(796, 178, 70, 5, '#F4A259') + r(796, 94, 70, 14, '#FFC14D', 7)) +
    toy('towel2', r(900, 94, 70, 88, '#8FD9C3', 8) + r(900, 156, 70, 7, '#5DBFA3') + r(900, 168, 70, 5, '#5DBFA3') + r(900, 94, 70, 14, '#7FCFB6', 7)) +
    slot('towel');

  const shelf = r(780, 238, 240, 10, '#B9814E', 4) +
    `<g transform="translate(812 238) scale(.42)">${p('M-24 -32 L24 -32 L18 0 L-18 0 Z', '#FFFFFF')}${e(-14, -60, 12, 26, '#4CB87A', 'transform="rotate(-20 -14 -60)"')}${e(10, -66, 12, 30, '#3FA66B', 'transform="rotate(15 10 -66)"')}${e(0, -80, 10, 26, '#4CB87A')}</g>` +
    r(868, 206, 16, 32, '#F7A6C8', 5) + r(872, 198, 8, 9, '#FFFFFF', 2) + r(892, 214, 14, 24, '#7FD6C4', 5) +
    r(940, 218, 14, 20, '#FFF4E0', 3) + r(962, 222, 14, 16, '#FFF4E0', 3) + c(947, 214, 3, '#FFB300') + c(969, 218, 3, '#FFB300') +
    r(986, 222, 30, 16, '#F7A6C8', 8) + r(990, 210, 24, 14, '#8FD9C3', 7);

  const mirror = ctr('mirror',
    r(426, 46, 120, 140, '#F2F6F9', 10) + r(434, 54, 104, 124, '#E3F1F8', 5) + r(434, 116, 104, 5, '#C9DDE8') +
    r(510, 88, 20, 28, '#7FD6C4', 4) + line('M515 88 L512 70 M524 88 L528 72', '#F7A6C8', 4) +
    r(444, 102, 36, 13, '#FFFFFF', 6) + r(474, 103, 9, 11, '#5DADE2', 2) +
    r(512, 140, 16, 36, '#F7A6C8', 4) + r(515, 132, 10, 9, '#FFFFFF', 2) +
    inside(slot('mirror')) +
    door('hr', r(428, 48, 116, 136, '#BFE3F5', 8) + r(428, 48, 116, 136, 'none', 8, 'stroke="#F2F6F9" stroke-width="6"') +
      p('M446 66 L472 58 L446 150 Z', '#FFFFFF', 'opacity=".55"') + p('M482 64 L492 60 L462 170 L454 172 Z', '#FFFFFF', 'opacity=".4"') + c(440, 118, 4, '#9AA7B4')));

  const sink = r(498, 196, 10, 32, '#B8C6D3', 4) + r(480, 196, 28, 8, '#B8C6D3', 4) + c(522, 214, 5, '#B8C6D3') +
    slot('sink') +
    toy('sink', p('M430 236 L540 236 Q538 278 485 280 Q432 278 430 236 Z', '#FFFFFF') + p('M512 236 L540 236 Q538 278 485 280 Q522 266 512 236 Z', '#E3EEF4') +
      r(426, 226, 118, 14, '#F4FAFD', 7) +
      p('M468 278 L502 278 L508 402 L462 402 Z', '#F4FAFD') + p('M490 278 L502 278 L508 402 L494 402 Z', '#E3EEF4'), 'splash') +
    slot('sinkFront');

  const toilet = toy('flush', r(622, 212, 66, 84, '#FFFFFF', 10) + r(674, 214, 14, 80, '#E3EEF4', 7) + r(616, 204, 78, 12, '#F4FAFD', 6) + c(655, 203, 5, '#B8C6D3'), 'flush') +
    ctr('toilet',
      `<g class="so">${r(620, 218, 70, 86, '#FFFFFF', 28)}${r(630, 232, 50, 56, '#F7A6C8', 20)}${c(643, 248, 2.5, '#fff')}${c(664, 266, 2.5, '#fff')}${c(650, 278, 2.5, '#fff')}</g>` +
      p('M606 306 Q606 368 640 376 L638 402 L672 402 L670 376 Q704 368 704 306 Z', '#FFFFFF') + p('M682 310 Q704 326 700 348 Q690 372 670 376 L672 402 L662 402 L662 372 Q690 350 682 310 Z', '#E3EEF4') +
      e(655, 305, 50, 13, '#F4FAFD') +
      `<g class="so">${e(655, 305, 39, 8, '#7CC4E8')}</g>` +
      `<g class="sc">${e(655, 302, 50, 14, '#FFFFFF', 'stroke="#DDE9F0" stroke-width="1.5"')}${e(655, 300, 38, 9, '#F7A6C8')}</g>`) +
    slot('toilet') +
    toy('tp', r(722, 268, 30, 6, '#B8C6D3', 3) + c(737, 284, 13, '#FFFFFF') + c(737, 284, 4, '#DDE9F0') + r(724, 284, 26, 22, '#FFFFFF', 2), 'boing');

  let dots = '';
  for (let y = 130; y < 284; y += 30) for (let x = 56; x < 372; x += 30) dots += c(x + ((y / 30) % 2) * 15, y, 5, '#FFFFFF', 'opacity=".9"');
  let rings = '';
  for (let x = 48; x <= 370; x += 32) rings += c(x, 112, 5, 'none', 'stroke="#9AA7B4" stroke-width="2.5"');
  const curtain = p('M40 114 L378 114 L378 284 Q357 300 336 284 Q315 300 294 284 Q273 300 252 284 Q231 300 210 284 Q189 300 168 284 Q147 300 126 284 Q105 300 84 284 Q63 300 40 284 Z', '#FFB3C7') +
    dots + line('M110 118 Q104 200 112 288 M200 118 Q194 200 202 288 M290 118 Q284 200 292 288', '#F497B1', 3.5) + rings;
  const tub = r(30, 104, 358, 7, '#B8C6D3', 3.5) +
    ctr('tub',
      p('M38 294 Q38 278 54 278 L364 278 Q380 278 380 294 Z', '#D4EAF5') +
      r(355, 134, 7, 128, '#B8C6D3', 3.5) + line('M358.5 136 Q358.5 126 348 126 L318 126', '#B8C6D3', 7) +
      p('M300 128 L336 128 L329 144 L307 144 Z', '#C9D6E0') + e(318, 145, 13, 3.6, '#9AA7B4') +
      r(343, 236, 30, 11, '#C9D6E0', 5.5) + r(352, 228, 12, 9, '#E3EEF4', 3) + c(358, 241.5, 2.2, '#5DADE2') +
      inside(slot('tub')) +
      door('hl', curtain) +
      p('M42 292 L376 292 L374 360 Q372 396 336 396 L82 396 Q46 396 44 360 Z', '#FFFFFF') +
      p('M320 292 L376 292 L374 360 Q372 396 336 396 L312 396 Q344 360 320 292 Z', '#E3EEF4') +
      r(32, 282, 354, 16, '#F4FAFD', 8) +
      p('M70 388 Q62 416 80 416 L90 416 L88 392 Z', '#E2B04A') + p('M348 388 Q356 416 338 416 L328 416 L330 392 Z', '#E2B04A') +
      inside(slot('tubFront'))) +
    toy('duck', e(84, 276, 13, 9, '#FFD43B') + c(92, 263, 8, '#FFD43B') + p('M99 262 L107 265 L99 268 Z', '#FF8C42') + c(94, 260, 1.6, '#333'), 'quack');

  const mat = r(120, 430, 220, 28, '#7CC4E8', 14) + line('M132 458 v8 M152 458 v8 M172 458 v8 M192 458 v8 M212 458 v8 M232 458 v8 M252 458 v8 M272 458 v8 M292 458 v8 M312 458 v8 M328 458 v8', '#7CC4E8', 2.5);
  const basket = toy('basket', p('M1000 330 L1084 330 L1076 412 L1008 412 Z', '#D9A066') + line('M1004 352 L1080 352 M1006 374 L1078 374 M1007 394 L1077 394', '#B98250', 2.5) +
    p('M1012 332 Q1030 306 1050 326 Q1064 312 1074 332 Z', '#F7A6C8') + r(998, 324, 88, 9, '#C98B55', 4.5), 'boing');
  const snake = toy('snakeplant', p('M748 404 L784 404 L780 372 L752 372 Z', '#FFFFFF') +
    p('M756 374 Q748 330 760 296 Q764 336 766 374 Z', '#3FA66B') + p('M764 374 Q766 316 778 286 Q780 330 774 374 Z', '#4CB87A') + p('M772 374 Q784 336 790 312 Q788 346 780 374 Z', '#3FA66B'), 'boing');

  return base('#D5EBF8', '', tileFloor('#EAF4FA', '#D4E7F2')) + tiles + win + slot('windowBath') + towels + shelf + slot('shelfBath') + mirror + mat + sink + toilet + tub + slot('basket') + basket + snake;
}

// ---------- QUARTO (inspirado no quarto de verdade da criança) ----------
// guarda-roupa branco com ímãs | porta | escrivaninha com prateleira e cadeira | cama com colcha
// xadrez arco-íris, placa com o nome e o quadro dos gatinhos | estante de madeira com a luminária
// azul e o ventiladorzinho | janela com persiana | baú rosa. Ventilador de teto e tapete de onça.
const RAINBOW = ['#FF6B6B', '#FFA94D', '#FFE066', '#69D184', '#5DADE2', '#A882E8'];

function rainbowStrip(x, y, w, h) {
  return RAINBOW.map((col, i) => r(x, y + (i * h) / 6, w, h / 6 + 0.4, col)).join('');
}

function gingham(x, y, w, h) {
  let s = r(x, y, w, h, '#FFFFFF');
  for (let i = 0, k = 0; i < w; i += 30, k++) s += r(x + i, y, 15, h, RAINBOW[k % 6], 0, 'opacity=".55"');
  for (let j = 0, k = 0; j < h; j += 26, k++) s += r(x, y + j, w, 13, RAINBOW[(k + 3) % 6], 0, 'opacity=".38"');
  return s;
}

function cupCat(x, y, fur, cup, ear = fur) {
  return p(`M${x - 12} ${y} L${x + 12} ${y} Q${x + 11} ${y + 14} ${x} ${y + 14} Q${x - 11} ${y + 14} ${x - 12} ${y} Z`, cup) +
    line(`M${x + 11} ${y + 3} Q${x + 17} ${y + 6} ${x + 10} ${y + 10}`, cup, 2) +
    c(x, y - 3, 8, fur) + p(`M${x - 7} ${y - 6} L${x - 7} ${y - 15} L${x - 2} ${y - 9} Z M${x + 7} ${y - 6} L${x + 7} ${y - 15} L${x + 2} ${y - 9} Z`, ear) +
    c(x - 3, y - 4, 1.2, '#222') + c(x + 3, y - 4, 1.2, '#222');
}

function leopardRug(cx, cy) {
  const fur = '#E6C38F';
  let s = '';
  // patinhas e rabo
  [[-150, -24], [-150, 26], [120, -26], [120, 28]].forEach(([dx, dy]) => (s += e(cx + dx, cy + dy, 26, 12, fur)));
  s += line(`M${cx - 196} ${cy + 4} Q${cx - 236} ${cy + 10} ${cx - 236} ${cy + 30}`, fur, 12);
  s += e(cx - 20, cy, 178, 38, fur);
  // cabeça (de olhinhos fechados, igual ao tapete dela)
  const hx = cx + 186;
  s += p(`M${hx - 24} ${cy - 30} L${hx - 18} ${cy - 50} L${hx - 4} ${cy - 34} Z M${hx + 24} ${cy - 30} L${hx + 18} ${cy - 50} L${hx + 4} ${cy - 34} Z`, fur) + e(hx, cy - 4, 36, 30, fur);
  s += line(`M${hx - 20} ${cy - 8} Q${hx - 13} ${cy - 3} ${hx - 6} ${cy - 8} M${hx + 6} ${cy - 8} Q${hx + 13} ${cy - 3} ${hx + 20} ${cy - 8}`, '#2E3550', 2.6);
  s += p(`M${hx - 6} ${cy + 4} L${hx + 6} ${cy + 4} L${hx} ${cy + 10} Z`, '#2E3550') + line(`M${hx} ${cy + 10} Q${hx - 5} ${cy + 16} ${hx - 10} ${cy + 13} M${hx} ${cy + 10} Q${hx + 5} ${cy + 16} ${hx + 10} ${cy + 13}`, '#2E3550', 1.8);
  // pintas
  const rnd = rng(311);
  for (let i = 0; i < 34; i++) {
    const a = rnd() * Math.PI * 2;
    const k = Math.sqrt(rnd());
    const x = cx - 20 + Math.cos(a) * 160 * k;
    const y = cy + Math.sin(a) * 30 * k;
    s += e(x.toFixed(1), y.toFixed(1), (4 + rnd() * 4).toFixed(1), (2.5 + rnd() * 2).toFixed(1), '#2E3550', 'opacity=".85"');
  }
  [[hx - 22, cy - 22], [hx + 22, cy - 22], [hx - 26, cy + 10], [hx + 26, cy + 10]].forEach(([x, y]) => (s += e(x, y, 4, 3, '#2E3550', 'opacity=".85"')));
  return `<g class="rug">${s}</g>`;
}

function quarto(F) {
  const rnd = rng(77);
  // estrelinhas que brilham no escuro, coladas no alto da parede
  let stars = '';
  for (let i = 0; i < 18; i++) stars += p(starPath(Math.round(rnd() * 1060 + 20), Math.round(rnd() * 30 + 8), 4.5, 2), ['#FFE38A', '#BDE7FF', '#FFC2DC'][i % 3], 'opacity=".9"');

  // ---- guarda-roupa embutido ----
  let wardrobe = r(10, 56, 282, 354, '#E7E3DC', 6) + r(14, 60, 274, 346, '#FBFAF7', 4) + r(14, 400, 274, 8, '#E2DED6', 2);
  [0, 1, 2, 3].forEach((i) => {
    const x = 17 + i * 67.5;
    wardrobe += r(x, 63, 64, 78, '#FFFFFF', 3, 'stroke="#E3E0DA" stroke-width="1.5"') + r(i % 2 ? x + 6 : x + 53, 118, 5, 18, '#B9BEC6', 2.5);
  });
  const doorL = (x, deco, handleX) => r(x, 146, 64, 252, '#FFFFFF', 3, 'stroke="#E3E0DA" stroke-width="1.5"') + deco + r(handleX, 236, 6, 70, '#B9BEC6', 3);
  const hanger = (x, col, len = 120) => line(`M${x} 170 L${x} 176`, '#9AA7B4', 2) + p(`M${x - 18} ${len + 64} L${x - 12} 180 L${x + 12} 180 L${x + 18} ${len + 64} Z`, col);
  const wardrobeL = ctr('wardrobe',
    r(17, 146, 131, 252, '#EFE9E0') + r(17, 168, 131, 5, '#B9BEC6', 2) +
    inside(hanger(40, '#7FB3E0') + hanger(70, '#FF8FB0', 110) + hanger(104, '#FFD166', 130) + hanger(130, '#9B6BF2', 100) + slot('wardrobe')) +
    door('hl', doorL(17, rainbowStrip(26, 300, 46, 18) + r(30, 176, 12, 12, '#69D184', 2) + r(56, 196, 12, 12, '#A882E8', 2) + r(36, 330, 30, 34, '#FFFFFF', 2, 'stroke="#DDD" stroke-width="1"') + line('M42 352 L50 340 L58 352', '#5DADE2', 2.5), 74)) +
    door('hr', doorL(84.5, rainbowStrip(92, 270, 48, 18) + r(98, 190, 32, 26, '#FFF4D6', 2) + r(126, 230, 10, 10, '#FF6B6B', 2) + rainbowStrip(96, 340, 40, 14), 90)));
  const closet = ctr('closet',
    r(152, 146, 131, 252, '#EFE9E0') +
    inside(r(176, 164, 82, 200, '#DCEFFA', 6, 'stroke="#C9A86A" stroke-width="5"') + p('M190 180 L214 172 L190 300 Z', '#FFFFFF', 'opacity=".5"') +
      r(170, 372, 22, 12, '#FF8FBA', 5) + r(240, 372, 22, 12, '#FFFFFF', 5) + c(217, 150, 10, '#FFE066', 'opacity=".0"')) +
    door('hl', doorL(152, r(164, 162, 40, 52, '#A882E8', 2) + p(starPath(184, 188, 12, 5), '#FFE066') + r(172, 240, 24, 16, '#FFFFFF', 2), 208)) +
    door('hr', doorL(219.5, r(232, 262, 38, 44, '#FFF4D6', 2) + line('M236 272 L266 272 M236 282 L266 282 M236 292 L266 292 M246 266 L246 302 M256 266 L256 302', '#E2C79A', 1.2) + r(240, 190, 12, 12, '#5DADE2', 2), 225)));
  const rocket = toy('rocket', p('M221 58 L221 22 Q230 2 239 22 L239 58 Z', '#FFFFFF') + c(230, 30, 5, '#7CC4E8') + p('M221 42 L211 58 L221 58 Z', '#D9263D') + p('M239 42 L249 58 L239 58 Z', '#D9263D'), 'whoosh');

  // ---- porta para o corredor ----
  const doorway = toy('door',
    r(296, 112, 100, 298, '#ECE7DF', 3) + r(304, 120, 84, 286, '#E9E3D8') + r(304, 330, 84, 76, '#C98F5E') + r(304, 330, 84, 4, '#B07A4C') +
    r(330, 176, 46, 70, '#FFFFFF', 3, 'opacity=".95"') + r(320, 300, 40, 30, '#D8D2C8', 6) +
    p('M388 118 L424 104 L424 418 L388 406 Z', '#FFFFFF') + p('M388 118 L424 104 L424 418 L388 406 Z', 'none', 'stroke="#E3DFD8" stroke-width="2"') + c(414, 268, 4.5, '#B9BEC6'), 'click');

  // ---- escrivaninha com prateleira ----
  const lego = r(420, 128, 10, 22, '#FF6B6B', 2) + r(432, 134, 10, 16, '#FFE066', 2) + r(444, 124, 8, 26, '#5DADE2', 2) + c(470, 140, 9, '#69D184') + r(486, 130, 22, 20, '#FFFFFF', 3, 'stroke="#5DADE2" stroke-width="2"') +
    r(514, 124, 6, 26, '#A882E8', 1) + r(522, 128, 6, 22, '#FF8FBA', 1) + r(530, 120, 6, 30, '#FFA94D', 1) + r(538, 126, 6, 24, '#69D184', 1);
  const teddy = toy('teddy', e(432, 210, 13, 12, '#B07443') + c(432, 192, 11, '#B07443') + c(423, 183, 4.5, '#B07443') + c(441, 183, 4.5, '#B07443') +
    e(432, 196, 4.5, 3.5, '#E8C9A0') + c(428, 189, 1.6, '#333') + c(436, 189, 1.6, '#333') + c(432, 195, 1.5, '#333'), 'squeak');
  const bunny = toy('bunny', e(462, 210, 10, 12, '#F7A6C8') + c(462, 192, 9, '#F7A6C8') + e(457, 175, 3.6, 10, '#F7A6C8') + e(467, 175, 3.6, 10, '#F7A6C8') +
    c(458, 191, 1.5, '#333') + c(466, 191, 1.5, '#333') + c(462, 195, 1.5, '#D9263D'), 'squeak');
  const penguin = toy('penguin', e(540, 204, 12, 18, '#2E3A59') + e(540, 208, 7, 12, '#FFFFFF') + c(536, 194, 1.6, '#fff') + c(544, 194, 1.6, '#fff') +
    p('M537 199 L543 199 L540 203 Z', '#FF8C42') + p('M528 190 Q540 170 552 190 Z', '#D9263D') + c(552, 180, 3.5, '#FFFFFF'), 'squeak');
  const desk = r(408, 148, 150, 6, '#FFFFFF', 2, 'stroke="#E3E0DA" stroke-width="1"') + r(408, 220, 150, 7, '#FFFFFF', 2, 'stroke="#E3E0DA" stroke-width="1"') +
    r(408, 148, 5, 79, '#F1EEE8') + r(553, 148, 5, 79, '#F1EEE8') + lego + teddy + bunny + slot('plush') + penguin +
    toy('desk', r(402, 294, 160, 11, '#FFFFFF', 3, 'stroke="#E3E0DA" stroke-width="1.5"') + r(402, 303, 160, 4, '#000', 0, 'opacity=".06"') +
      r(414, 270, 16, 24, '#FF8FBA', 3) + line('M418 270 L416 256 M422 270 L424 254 M426 270 L430 258', '#5DADE2', 2.5) +
      r(452, 286, 54, 8, '#FFFFFF', 1, 'stroke="#DDD" stroke-width="1"') + r(456, 280, 48, 7, '#FFF4D6', 1, 'transform="rotate(-4 480 284)"') +
      r(522, 262, 26, 32, '#5DADE2', 3) + r(526, 266, 18, 24, '#E8F4FB', 2), 'page');
  const jacket = p('M452 286 Q486 278 520 286 L524 336 Q486 344 448 336 Z', '#22202A') +
    [[462, 298, '#FF6B6B'], [482, 304, '#FFE066'], [504, 296, '#5DADE2'], [470, 322, '#A882E8'], [496, 324, '#FF8FBA'], [514, 316, '#69D184']]
      .map(([x, y, col]) => [0, 1, 2, 3, 4].map((i) => c((x + Math.cos(i * 1.257) * 4).toFixed(1), (y + Math.sin(i * 1.257) * 4).toFixed(1), 3.2, col)).join('') + c(x, y, 2, '#FFE9A8')).join('');
  const chair = toy('chair',
    r(444, 352, 8, 54, '#232B44', 3) + r(520, 352, 8, 54, '#232B44', 3) + r(456, 352, 6, 48, '#1A2036', 3) + r(510, 352, 6, 48, '#1A2036', 3) +
    r(450, 290, 72, 44, '#2A3550', 12) + jacket + r(438, 340, 96, 14, '#2A3550', 7), 'boing');

  // ---- cama ----
  let flk = '';
  const bed = toy('bed',
    r(566, 354, 280, 46, '#3D3550', 0, 'opacity=".55"') +
    slot('underBed') +
    r(566, 354, 280, 46, '#2B2340', 0, 'opacity=".2" pointer-events="none"') +
    r(572, 382, 12, 24, '#E6E2DA', 3) + r(828, 382, 12, 24, '#E6E2DA', 3) +
    r(560, 322, 292, 36, '#F6F4EF', 6) + r(560, 346, 292, 12, '#E4E0D8', 5) +
    r(566, 278, 280, 48, '#FFFFFF', 12) +
    r(574, 248, 98, 44, '#FFFFFF', 18) + r(574, 276, 98, 16, '#E8E6F0', 8) +
    // boneca de pano no travesseiro
    `<g transform="translate(-52 0)">${e(650, 262, 13, 15, '#FFFFFF')}${c(650, 244, 11, '#FFE1D2')}${p('M639 240 Q650 226 661 240 L661 236 Q650 222 639 236 Z', '#3B2A2A')}${c(646, 244, 1.5, '#333')}${c(654, 244, 1.5, '#333')}${p('M646 262 C642 256 650 254 650 260 C650 254 658 256 654 262 L650 266 Z', '#FF4F7B')}</g>` +
    slot('bed') +
    `<g>${gingham(660, 264, 186, 86)}</g>` + r(660, 264, 186, 86, 'none', 10, 'stroke="#FFFFFF" stroke-width="2"') +
    p('M660 270 Q676 252 700 262 Q722 252 736 270 Q714 280 700 274 Q682 284 660 270 Z', '#6FCF6F') + line('M672 266 Q690 260 706 268 Q720 262 730 268', '#4FAE57', 2.5) +
    r(776, 262, 70, 36, '#FFFFFF', 12) + r(776, 284, 70, 14, '#ECEAF2', 7) + flk, 'boing');
  const sign = `<g class="namesign">${r(612, 106, 160, 42, '#2B2B30', 7)}${r(616, 110, 152, 34, 'none', 5, 'stroke="#55555E" stroke-width="2"')}
    <text class="name-text" x="692" y="136" font-size="24" fill="#FFFFFF" text-anchor="middle" letter-spacing="3" font-family="Arial Rounded MT Bold, Arial, sans-serif" font-weight="700">★ ★ ★</text>
    ${c(622, 116, 2.4, '#FFE066')}${c(762, 116, 2.4, '#FF8FBA')}${c(622, 138, 2.4, '#5DADE2')}${c(762, 138, 2.4, '#69D184')}</g>`;
  const catsPic = toy('catspic', r(640, 164, 66, 86, '#F4F1EA', 2, 'stroke="#D9D3C7" stroke-width="3"') + r(646, 170, 54, 74, '#FFFFFF') +
    cupCat(661, 186, '#FF9F43', '#69D184') + cupCat(686, 186, '#3B3A45', '#FF6B6B') +
    cupCat(661, 208, '#FFFFFF', '#5DADE2', '#E9E4F2') + cupCat(686, 208, '#9AA7B4', '#FFE066') +
    cupCat(661, 230, '#C98B55', '#A882E8') + cupCat(686, 230, '#2C2329', '#FF8FBA'), 'meow');
  const redFrame = r(716, 176, 30, 30, '#E0473A', 2) + r(720, 180, 22, 22, '#FFFFFF') + c(731, 194, 6, '#3B3A45') + p('M726 189 L727 183 L730 188 Z M736 189 L735 183 L732 188 Z', '#3B3A45');

  // ---- estante de madeira, luminária e ventiladorzinho ----
  let books = '';
  let bx = 864;
  const bcols = ['#5DADE2', '#FF6B6B', '#FFE066', '#69D184', '#A882E8', '#FF8FBA', '#FFA94D', '#2E3A59', '#FFFFFF'];
  for (let i = 0; bx < 996; i++) { const w = 6 + ((i * 7) % 5); const h = 26 + ((i * 11) % 9); books += r(bx, 316 - h, w, h, bcols[i % 9], 1); bx += w + 1; }
  bx = 864;
  for (let i = 0; bx < 960; i++) { const w = 7 + ((i * 5) % 4); const h = 28 + ((i * 13) % 8); books += r(bx, 358 - h, w, h, bcols[(i + 4) % 9], 1); bx += w + 1; }
  books += `<g transform="rotate(-18 978 356)">${r(966, 330, 9, 28, '#FF6B6B', 1)}${r(976, 330, 8, 28, '#5DADE2', 1)}</g>`;
  const bookcase = r(856, 266, 150, 140, '#E3B87F', 4) + r(862, 272, 138, 128, '#C9935A', 2) + books +
    r(858, 316, 146, 7, '#E3B87F') + r(858, 358, 146, 7, '#E3B87F') +
    r(862, 366, 66, 34, '#D9A666', 3) + r(934, 366, 66, 34, '#D9A666', 3) + r(886, 378, 18, 5, '#A8703F', 2.5) + r(958, 378, 18, 5, '#A8703F', 2.5) +
    r(852, 262, 158, 8, '#D6A86C', 3) + slot('bookcase');
  const lamp = toy('abajur',
    p('M870 228 L898 228 L944 404 L824 404 Z', '#FFF3B0', 'class="lamp-light"') +
    e(884, 264, 15, 4.5, '#6F889E') + r(882, 226, 4, 38, '#6F889E', 2) +
    p('M874 204 L894 204 L904 230 L864 230 Z', '#7E98AE') + p('M886 204 L894 204 L904 230 L894 230 Z', '#6A8399') + r(862, 228, 44, 4, '#6A8399', 2) +
    c(884, 234, 5, '#FFF7C2', 'class="lamp-light"'), 'click');
  // caixinha de som (ruído branco) igual à do quarto dela: toca canção de ninar
  const soundbox = toy('soundbox',
    `<circle class="box-glow" cx="931" cy="248" r="30" fill="#BFE3FF"/>` +
    p('M912 240 L946 240 L952 234 L918 234 Z', '#FFFFFF', 'stroke="#E3E0DA" stroke-width="1"') +
    r(910, 240, 38, 24, '#F6F6F4', 4, 'stroke="#E3E0DA" stroke-width="1"') + r(913, 245, 32, 16, '#A9AFB6', 2) +
    [0, 1, 2, 3, 4].map((i) => [0, 1, 2].map((j) => c(916 + i * 6.5, 248 + j * 5, 1, '#8E949B')).join('')).join('') +
    c(921, 236.5, 1.8, '#E9E9E6') + c(931, 236.5, 1.8, '#E9E9E6') + c(941, 236.5, 1.8, '#E9E9E6') + c(926, 239, 1.6, '#E9E9E6') + c(936, 239, 1.6, '#E9E9E6') +
    `<circle class="box-led" cx="944" cy="238.5" r="1.6" fill="#5DADE2"/>`, 'click');
  const deskFan = toy('deskfan',
    r(972, 244, 10, 20, '#9AA7B4', 3) + e(977, 264, 16, 4, '#9AA7B4') +
    c(977, 228, 22, '#F4F6F8', 'stroke="#C9D1DA" stroke-width="2"') +
    `<g transform="translate(977 228)"><g class="fanrot">${[0, 120, 240].map((a) => e(0, -10, 6, 10, '#7CC4E8', `transform="rotate(${a})"`)).join('')}</g></g>` +
    c(977, 228, 4, '#5D8CF2') + line('M955 228 L999 228 M977 206 L977 250 M962 213 L992 243 M992 213 L962 243', '#C9D1DA', 1, 'opacity=".9"'), 'whoosh');

  // ---- janela com persiana ----
  let grate = '';
  for (let x = 894; x < 992; x += 12) grate += r(x, 62, 1.4, 124, '#FFFFFF', 0, 'opacity=".75"');
  for (let y = 74; y < 186; y += 12) grate += r(882, y, 110, 1.4, '#FFFFFF', 0, 'opacity=".75"');
  const win = toy('window',
    r(872, 52, 130, 144, '#FFFFFF', 8) +
    windowGlass('clipWin3', 882, 62, 110, 124, 37, c(960, 168, 12, '#FFFFFF') + c(960, 150, 9, '#FFFFFF') + c(957, 148, 1.4, '#333') + c(963, 148, 1.4, '#333') + p('M960 151 L968 153 L960 155 Z', '#FF8C42')) +
    grate + r(868, 46, 138, 52, '#E8DFCF', 3) + r(868, 92, 138, 7, '#D3C6AE', 3) + line('M996 99 L996 126', '#CFC4B2', 2) + c(996, 128, 3, '#CFC4B2'), 'wind');
  const sill = r(866, 194, 142, 10, '#FFFFFF', 4) + r(866, 200, 142, 4, '#000', 0, 'opacity=".06"');

  // ---- baú rosa ----
  const chest = ctr('chest',
    `<g class="so">${p('M1018 340 L1090 340 L1102 300 L1006 300 Z', '#FF9CC4')}${p('M1010 306 L1098 306 L1096 312 L1012 312 Z', '#FFFFFF')}</g>` +
    r(1016, 330, 76, 16, '#5A2A40', 4) +
    inside(c(1034, 334, 9, '#5DADE2') + c(1074, 332, 8, '#FFE066') + slot('chest')) +
    r(1012, 340, 84, 64, '#FF8FBA', 9) + r(1012, 352, 84, 5, '#FFFFFF', 0, 'opacity=".8"') + r(1012, 388, 84, 5, '#FFFFFF', 0, 'opacity=".8"') +
    p('M1054 378 C1046 368 1040 376 1054 386 C1068 376 1062 368 1054 378 Z', '#FFFFFF') +
    `<g class="sc">${r(1006, 322, 96, 22, '#F777A8', 9)}${r(1006, 332, 96, 4, '#FFFFFF', 0, 'opacity=".7"')}${r(1040, 314, 28, 9, '#FFFFFF', 4)}</g>`);

  // ---- ventilador de teto com luz ----
  const ceilingFan = toy('fan',
    p('M708 46 L732 46 L800 330 L640 330 Z', '#FFF6C9', 'class="lamp-light"') +
    r(718, 0, 4, 16, '#E3E0DA') + e(720, 18, 17, 7, '#FFFFFF', 'stroke="#E3E0DA" stroke-width="1.5"') +
    `<g transform="translate(720 24) scale(1 .22)"><g class="fanrot">${[0, 120, 240].map((a) => r(14, -13, 106, 26, '#FFFFFF', 13, `transform="rotate(${a})" stroke="#E3E0DA" stroke-width="4"`)).join('')}</g></g>` +
    c(720, 38, 13, '#FFFDF2', 'stroke="#E9E4D8" stroke-width="1.5"'), 'whoosh');

  const P0 = [296, 40], P1 = [440, 104], P2 = [590, 40];
  const lights = toy('lights', line(`M${P0} Q${P1} ${P2}`, '#3F3A5A', 2.5) + c(296, 40, 4, '#3F3A5A') + c(590, 40, 4, '#3F3A5A') + bulbsOnCurve(P0, P1, P2, 1 / 14, 0, 'drop'), 'jingle', 'lights-on');

  return base('#F7F2EB', stars, tileFloor('#EFE6D6', '#E7DCC9')) + leopardRug(600, 466) +
    wardrobe + wardrobeL + closet + slot('rocket') + rocket + doorway + desk + chair +
    sign + slot('poster') + catsPic + redFrame + bed +
    bookcase + win + sill + slot('window') + lamp + soundbox + deskFan + chest + ceilingFan + lights + slot('lights') +
    // v5.7: o piano fica no quarto desde o começo (para o "Aprender música")
    toyPiano(812, 428) +
    (F.has('prints') ? starPrints([[40, 492], [110, 476], [190, 492], [270, 476], [350, 492], [430, 476], [510, 490], [590, 474], [650, 452], [690, 428], [712, 406]]) : '');
}

// ---------- ESCRITÓRIO (inspirado no escritório de verdade da família) ----------
// armário de vidro com as medalhas de futebol do pai | caixa de papelão | quadro de viagens da mãe sobre
// o carrinho de metal | futon vermelho | prateleira "Alegrias" com a carinha do Ossinho, quadro branco |
// janela com tela | duas escrivaninhas, monitores, luminária amarela e cadeiras de escritório.
export const PLACES = [
  { id: 'ny', de: 'de Nova York', name: 'Nova York', icon: '🗽', sfx: 'beep', fact: 'A Estátua da Liberdade foi um presente da França. Ela é verdinha porque o cobre muda de cor com o tempo!' },
  { id: 'londres', de: 'de Londres', name: 'Londres', icon: '💂', sfx: 'dong', fact: 'Big Ben é o nome do sino gigante dentro da torre do relógio. E os ônibus de Londres são vermelhos e de dois andares!' },
  { id: 'paris', de: 'de Paris', name: 'Paris', icon: '🗼', sfx: 'sparkle', fact: 'A Torre Eiffel tem mais de 1.600 degraus! E no frio do inverno ela encolhe um pouquinho.' },
  { id: 'praga', de: 'de Praga', name: 'Praga', icon: '🏰', sfx: 'cuckoo', fact: 'Praga tem um relógio de mais de 600 anos, com bonequinhos que aparecem a cada hora!' },
  { id: 'chile', de: 'do Chile', name: 'Chile', icon: '🗿', sfx: 'boing', fact: 'Na Ilha de Páscoa, que é do Chile, tem estátuas gigantes de pedra chamadas moais!' },
  { id: 'argentina', de: 'da Argentina', name: 'Argentina', icon: '💃', sfx: 'magic', fact: 'Em Buenos Aires fica o Obelisco. Foi na Argentina que nasceu o tango, uma dança bem elegante!' },
  { id: 'japao', de: 'do Japão', name: 'Japão', icon: '🗻', sfx: 'tweet', fact: 'O Monte Fuji é a montanha mais alta do Japão e tem o topo branquinho de neve!' },
];

function travelPainting() {
  const X0 = 262; const Y0 = 48; const W = 248; const H = 184;
  const cx = X0 + 124; const cy = Y0 + 58;
  const cols = ['#FF5C5C', '#FFB833', '#FFE14D', '#5CCB6B', '#4DA8F0', '#B06BF0', '#FF7FB8', '#FF8C42'];
  let rays = '';
  for (let i = 0; i < 16; i++) {
    const a1 = (i / 16) * Math.PI * 2;
    const a2 = ((i + 1) / 16) * Math.PI * 2;
    rays += p(`M${cx} ${cy} L${(cx + Math.cos(a1) * 400).toFixed(1)} ${(cy + Math.sin(a1) * 400).toFixed(1)} L${(cx + Math.cos(a2) * 400).toFixed(1)} ${(cy + Math.sin(a2) * 400).toFixed(1)} Z`, cols[i % 8]);
  }
  let dots = '';
  for (let y = Y0 + 8; y < Y0 + 80; y += 14) for (let x = X0 + 6 + ((y / 14) % 2) * 7; x < X0 + 70; x += 14) dots += c(x, y, 4, '#FFFFFF', 'opacity=".55"');
  for (let y = Y0 + 8; y < Y0 + 70; y += 14) for (let x = X0 + 184 + ((y / 14) % 2) * 7; x < X0 + W; x += 14) dots += c(x, y, 4, '#2E7D32', 'opacity=".55"');
  const lm = (id, inner) => `<g class="landmark" data-place="${id}">${inner}</g>`;
  const base = Y0 + H - 14; // chão das cidades
  const japao = lm('japao', p(`M${X0 + 4} ${base} L${X0 + 30} ${base - 58} L${X0 + 56} ${base} Z`, '#5B6FD6') + p(`M${X0 + 22} ${base - 42} L${X0 + 30} ${base - 58} L${X0 + 38} ${base - 42} L${X0 + 34} ${base - 38} L${X0 + 30} ${base - 42} L${X0 + 26} ${base - 38} Z`, '#FFFFFF') +
    r(X0 + 8, base - 30, 30, 4, '#E0213B', 1) + r(X0 + 12, base - 26, 3, 26, '#E0213B') + r(X0 + 31, base - 26, 3, 26, '#E0213B') + r(X0 + 10, base - 22, 26, 3, '#E0213B') + r(X0 + 2, base - 62, 56, 64, '#fff', 0, 'fill-opacity="0"'));
  const ny = lm('ny', p(`M${X0 + 64} ${base} L${X0 + 64} ${base - 40} L${X0 + 74} ${base - 40} L${X0 + 74} ${base} Z`, '#4FB79A') + c(X0 + 69, base - 47, 6, '#4FB79A') +
    p(`M${X0 + 63} ${base - 52} L${X0 + 66} ${base - 60} L${X0 + 69} ${base - 54} L${X0 + 72} ${base - 60} L${X0 + 75} ${base - 52} Z`, '#4FB79A') + r(X0 + 73, base - 70, 3, 20, '#4FB79A') + p(`M${X0 + 71} ${base - 74} Q${X0 + 74.5} ${base - 82} ${X0 + 78} ${base - 74} Z`, '#FFD23F') +
    r(X0 + 82, base - 78, 20, 78, '#8E7CC3') + r(X0 + 86, base - 92, 12, 14, '#8E7CC3') + r(X0 + 90, base - 108, 4, 16, '#8E7CC3') + [0, 1, 2, 3, 4, 5].map((k) => r(X0 + 85, base - 72 + k * 11, 14, 4, '#FFE14D', 1)).join('') +
    r(X0 + 60, base - 2, 30, 12, '#FFD23F', 4) + r(X0 + 66, base - 8, 16, 7, '#FFD23F', 3) + c(X0 + 66, base + 10, 3.5, '#222') + c(X0 + 84, base + 10, 3.5, '#222') + r(X0 + 70, base - 6, 8, 4, '#222', 1) +
    r(X0 + 58, base - 112, 48, 124, '#fff', 0, 'fill-opacity="0"'));
  const londres = lm('londres', r(X0 + 108, base - 74, 14, 74, '#D9A35B') + p(`M${X0 + 106} ${base - 74} L${X0 + 115} ${base - 96} L${X0 + 124} ${base - 74} Z`, '#6B4A2A') + c(X0 + 115, base - 62, 5, '#FFFFFF') + line(`M${X0 + 115} ${base - 62} L${X0 + 115} ${base - 65} M${X0 + 115} ${base - 62} L${X0 + 117} ${base - 61}`, '#333', 1) +
    r(X0 + 104, base - 22, 40, 26, '#E0213B', 4) + r(X0 + 107, base - 19, 34, 7, '#BFE3FF', 1) + r(X0 + 107, base - 9, 34, 6, '#BFE3FF', 1) + c(X0 + 112, base + 6, 3.5, '#222') + c(X0 + 136, base + 6, 3.5, '#222') +
    r(X0 + 102, base - 98, 44, 110, '#fff', 0, 'fill-opacity="0"'));
  const paris = lm('paris', p(`M${X0 + 150} ${base} L${X0 + 160} ${base - 60} L${X0 + 163} ${base - 92} L${X0 + 166} ${base - 60} L${X0 + 176} ${base} L${X0 + 170} ${base} Q${X0 + 163} ${base - 16} ${X0 + 156} ${base} Z`, '#4A3A6E') +
    r(X0 + 156, base - 34, 14, 3, '#4A3A6E') + r(X0 + 159, base - 62, 8, 3, '#4A3A6E') + r(X0 + 146, base - 96, 34, 98, '#fff', 0, 'fill-opacity="0"'));
  const praga = lm('praga', r(X0 + 182, base - 40, 26, 40, '#F2C14E') + p(`M${X0 + 182} ${base - 40} L${X0 + 187} ${base - 66} L${X0 + 192} ${base - 40} Z M${X0 + 198} ${base - 40} L${X0 + 203} ${base - 66} L${X0 + 208} ${base - 40} Z`, '#2E3A59') +
    c(X0 + 187, base - 68, 2, '#FFD23F') + c(X0 + 203, base - 68, 2, '#FFD23F') + r(X0 + 191, base - 22, 8, 22, '#8C5A3C', 3) + r(X0 + 180, base - 72, 30, 74, '#fff', 0, 'fill-opacity="0"'));
  const chile = lm('chile', p(`M${X0 + 206} ${base - 6} L${X0 + 224} ${base - 52} L${X0 + 242} ${base - 6} Z`, '#8D99AE') + p(`M${X0 + 218} ${base - 38} L${X0 + 224} ${base - 52} L${X0 + 230} ${base - 38} Z`, '#FFFFFF') +
    p(`M${X0 + 214} ${base} L${X0 + 214} ${base - 26} Q${X0 + 214} ${base - 34} ${X0 + 222} ${base - 34} Q${X0 + 230} ${base - 34} ${X0 + 230} ${base - 26} L${X0 + 228} ${base} Z`, '#7D7468') + r(X0 + 216, base - 22, 10, 3, '#4A4038') + r(X0 + 217, base - 14, 9, 2, '#4A4038') +
    r(X0 + 204, base - 54, 40, 56, '#fff', 0, 'fill-opacity="0"'));
  const argentina = lm('argentina', p(`M${X0 + 236} ${base} L${X0 + 239} ${base - 70} L${X0 + 242} ${base - 76} L${X0 + 245} ${base - 70} L${X0 + 248} ${base} Z`, '#FFFFFF') + r(X0 + 230, base - 8, 18, 3, '#74ACDF') + r(X0 + 230, base - 4, 18, 3, '#74ACDF') +
    r(X0 + 230, base - 80, 18, 82, '#fff', 0, 'fill-opacity="0"'));
  return toy('painting', `<g clip-path="url(#clipArt4)">
      ${rays}${dots}
      ${c(cx, cy, 22, '#FFD23F')}${c(cx, cy, 16, '#FF9F1C')}
      ${p(`M${X0} ${base - 30} Q${X0 + 60} ${base - 46} ${X0 + 124} ${base - 34} Q${X0 + 190} ${base - 22} ${X0 + W} ${base - 40} L${X0 + W} ${Y0 + H} L${X0} ${Y0 + H} Z`, '#2E7D32', 'opacity=".9"')}
      ${r(X0, base + 2, W, 20, '#3B3B4A')}${[0, 1, 2, 3, 4, 5, 6, 7].map((k) => r(X0 + 6 + k * 31, base + 10, 16, 3, '#FFFFFF')).join('')}
      ${japao}${ny}${londres}${paris}${praga}${chile}${argentina}
    </g>
    ${r(X0, Y0, W, H, 'none', 3, 'stroke="#22202A" stroke-width="4"')}`, 'sparkle');
}

function officeChair(cx) {
  // de costas para a gente (virada para a mesa), com encosto de tela
  let mesh = '';
  for (let x = cx - 30; x <= cx + 30; x += 6) mesh += line(`M${x} 304 L${x} 366`, '#3E3E48', 1, 'opacity=".9"');
  for (let y = 310; y <= 364; y += 6) mesh += line(`M${cx - 32} ${y} L${cx + 32} ${y}`, '#3E3E48', 1, 'opacity=".7"');
  return r(cx - 6, 384, 12, 22, '#2A2A30', 3) +
    line(`M${cx} 408 L${cx - 40} 418 M${cx} 408 L${cx + 40} 418 M${cx} 408 L${cx - 20} 422 M${cx} 408 L${cx + 22} 422`, '#22222A', 6) +
    c(cx - 40, 420, 5, '#111') + c(cx + 40, 420, 5, '#111') + c(cx - 20, 424, 5, '#111') + c(cx + 22, 424, 5, '#111') +
    r(cx - 44, 370, 88, 16, '#25252C', 8) +
    r(cx - 52, 342, 10, 30, '#2A2A30', 4) + r(cx + 42, 342, 10, 30, '#2A2A30', 4) + r(cx - 56, 336, 18, 8, '#1C1C22', 4) + r(cx + 38, 336, 18, 8, '#1C1C22', 4) +
    r(cx - 38, 298, 76, 74, '#1F1F26', 22) + `<g clip-path="url(#clipChair${cx})">${mesh}</g>` + r(cx - 38, 298, 76, 74, 'none', 22, 'stroke="#15151A" stroke-width="5"');
}

function escritorio(F) {
  // ---- armário de vidro com livros e medalhas do pai; tapetes de ioga em cima ----
  const yoga = toy('yoga', r(28, 26, 32, 84, '#F48FB1', 15) + e(44, 28, 16, 6, '#F8B4CB') + c(44, 28, 4, '#E07A9C') +
    r(64, 40, 28, 70, '#8E6BD6', 13) + e(78, 42, 14, 5, '#A78BE6') + c(78, 42, 3.5, '#7552C2') + r(100, 66, 50, 44, '#2B2B33', 3) + r(104, 72, 42, 6, '#44444E', 2), 'boing');
  let dadMedals = '';
  [[34, '#F2C14E'], [52, '#C0C6CF'], [70, '#F2C14E'], [88, '#CD7F32'], [106, '#F2C14E'], [124, '#C0C6CF'], [142, '#F2C14E'], [160, '#CD7F32']].forEach(([x, col], i) => {
    const y = 196 + (i % 2) * 8;
    dadMedals += p(`M${x - 5} 188 L${x} ${y + 12} L${x + 5} 188 Z`, ['#2E5BD6', '#E0213B', '#2FA35F', '#FFD23F'][i % 4]) + c(x, y + 18, 7, col) + c(x - 2, y + 16, 2, '#fff', 'opacity=".7"');
  });
  let books = '';
  let bx = 22;
  const bcol = ['#5DADE2', '#E74C3C', '#F2C14E', '#2E3A59', '#69D184', '#A882E8', '#FFFFFF', '#FF8C42'];
  for (let i = 0; bx < 168; i++) { const w = 7 + ((i * 3) % 5); const h = 46 + ((i * 7) % 16); books += r(bx, 184 - h, w, h, bcol[i % 8], 1); bx += w + 1; }
  const trophies = [[40, '#F2C14E'], [76, '#C0C6CF'], [112, '#F2C14E']].map(([x, col]) => p(`M${x - 9} 280 Q${x - 9} 296 ${x} 298 Q${x + 9} 296 ${x + 9} 280 Z`, col) + r(x - 2, 298, 4, 10, col) + r(x - 7, 308, 14, 6, '#6B4A2A', 2) + line(`M${x - 9} 284 Q${x - 16} 284 ${x - 9} 292 M${x + 9} 284 Q${x + 16} 284 ${x + 9} 292`, col, 2)).join('') +
    c(150, 304, 12, '#FFFFFF') + p('M150 296 L156 300 L154 307 L146 307 L144 300 Z', '#222');
  const binders = [24, 46, 68, 90, 112, 134].map((x, i) => r(x, 336, 20, 62, ['#3E7CE0', '#2B2B33', '#E74C3C', '#69D184', '#2B2B33', '#F2C14E'][i], 2) + r(x + 5, 380, 10, 10, '#FFFFFF', 5, 'opacity=".8"')).join('');
  const cabinet = r(10, 106, 170, 302, '#E9E6E0', 6) + r(14, 110, 162, 296, '#FAF9F6', 4) +
    ctr('cabinet',
      r(20, 116, 150, 284, '#E6ECF0') + books + r(20, 184, 150, 6, '#FFFFFF') + dadMedals + r(20, 256, 150, 6, '#FFFFFF') + trophies + r(20, 326, 150, 6, '#FFFFFF') + binders +
      inside(slot('medals')) +
      door('hl', r(20, 116, 75, 284, '#CFE6F2', 2, 'opacity=".38"') + r(20, 116, 75, 284, 'none', 2, 'stroke="#FFFFFF" stroke-width="5"') + p('M30 130 L50 122 L34 220 Z', '#FFFFFF', 'opacity=".45"') + r(86, 250, 4, 16, '#B9BEC6', 2)) +
      door('hr', r(95, 116, 75, 284, '#CFE6F2', 2, 'opacity=".38"') + r(95, 116, 75, 284, 'none', 2, 'stroke="#FFFFFF" stroke-width="5"') + p('M108 140 L120 134 L104 260 Z', '#FFFFFF', 'opacity=".35"') + r(100, 250, 4, 16, '#B9BEC6', 2)));

  // ---- caixa de papelão (as gatas adoram) ----
  const box = ctr('box',
    `<g class="so">${p('M186 340 L170 304 L196 300 L206 336 Z', '#D9AE73')}${p('M254 340 L270 304 L244 300 L234 336 Z', '#D9AE73')}</g>` +
    r(190, 334, 60, 10, '#7A5530', 2) +
    inside(slot('box')) +
    p('M186 338 L254 338 L250 406 L190 406 Z', '#C99A62') + p('M232 338 L254 338 L250 406 L236 406 Z', '#B48550') + r(214, 350, 14, 30, '#E8D3B0', 2, 'opacity=".55"') +
    `<g class="sc">${p('M184 340 L220 328 L222 346 L186 348 Z', '#D9AE73')}${p('M256 340 L220 328 L218 346 L254 348 Z', '#CFA36A')}</g>`);

  // ---- quadro de viagens da mãe + carrinho de metal ----
  const chrome = '#B8C0C8';
  const backpack = (x, name) => ctr(name,
    `<g class="so">${p(`M${x + 4} ${300} Q${x + 26} ${276} ${x + 48} ${300} Z`, '#2B2B33')}</g>` +
    r(x + 6, 300, 40, 12, '#101014', 4) + inside(slot(name)) +
    r(x, 302, 52, 56, '#26262E', 12) + r(x + 8, 322, 36, 26, '#30303A', 8) + line(`M${x + 8} 322 L${x + 44} 322`, '#888', 1.5) + r(x + 22, 316, 8, 4, '#888', 2) +
    `<g class="sc">${p(`M${x} 312 Q${x + 26} 286 ${x + 52} 312 Z`, '#26262E')}${line(`M${x + 6} 304 Q${x + 26} 292 ${x + 46} 304`, '#888', 1.5)}</g>`);
  const cart = r(278, 258, 5, 148, chrome, 2) + r(487, 258, 5, 148, chrome, 2) +
    r(274, 256, 222, 6, chrome, 2) + line('M280 262 L490 262', '#9AA3AC', 1) +
    toy('magazines', r(286, 244, 70, 12, '#FFFFFF', 2, 'stroke="#DDD" stroke-width="1"') + r(292, 239, 58, 6, '#5DADE2', 1) + r(362, 240, 50, 16, '#E74C3C', 2) + r(366, 236, 42, 6, '#FFE14D', 1) + r(420, 246, 66, 10, '#69D184', 2) + r(428, 242, 52, 5, '#FFFFFF', 1), 'page') +
    r(274, 356, 222, 5, chrome, 2) + r(274, 398, 222, 5, chrome, 2) +
    r(288, 316, 70, 40, '#E8DCC4', 5) + line('M292 326 L354 326 M292 336 L354 336 M292 346 L354 346', '#D1C2A4', 1.5) +
    backpack(374, 'backpack') + r(432, 304, 50, 54, '#26262E', 12) + r(438, 322, 38, 24, '#30303A', 8) +
    r(290, 364, 82, 34, '#E8DCC4', 5) + r(386, 364, 92, 34, '#E8DCC4', 5) + line('M294 374 L368 374 M294 386 L368 386 M390 374 L474 374 M390 386 L474 386', '#D1C2A4', 1.5) +
    c(282, 410, 5, '#555') + c(488, 410, 5, '#555');

  // ---- futon vermelho ----
  const futon = toy('futon',
    `<g transform="rotate(-6 560 340)">${r(514, 298, 92, 84, '#D63B35', 16)}${r(514, 298, 92, 14, '#E85A52', 7)}</g>` +
    r(500, 370, 116, 44, '#C9302C', 14) + r(500, 370, 116, 10, '#E04A43', 6) + r(588, 344, 34, 36, '#9AA3AC', 10) + c(605, 362, 3, '#C9302C'), 'boing');

  // ---- medalhas da criança (preenchidas pelo jogo) ----
  const kidMedals = toy('kidmedals', r(516, 150, 84, 10, '#B9814E', 4) + c(520, 155, 4, '#8C5A3C') + c(596, 155, 4, '#8C5A3C') +
    txt(558, 146, 'MINHAS MEDALHAS', 8, '#8C5A3C') + `<g class="kid-medals"></g>` + r(512, 140, 92, 150, '#fff', 0, 'fill-opacity="0"'), 'jingle');
  // v5.13: o 2º quadro (Natal e viagens), na parede entre o armário e o quadro de viagens, acima da caixa
  const kidMedals2 = toy('kidmedals2', r(192, 66, 60, 8, '#B9814E', 4) + c(196, 70, 3, '#8C5A3C') + c(248, 70, 3, '#8C5A3C') +
    txt(222, 61, 'AVENTURAS', 8, '#8C5A3C') + `<g class="kid-medals2"></g>` + r(188, 50, 68, 236, '#fff', 0, 'fill-opacity="0"'), 'jingle');

  // ---- prateleira "Alegrias" ----
  let guides = '';
  const gcol = [['#1F4E9C', 'USA'], ['#2E5BD6', 'CHILE'], ['#3E7CE0', 'ARG'], ['#C0392B', 'PARIS'], ['#2E3A59', 'LONDRES'], ['#8E44AD', 'PRAGA'], ['#E74C3C', 'JAPÃO'], ['#16A085', 'NY']];
  let gx = 662;
  gcol.forEach(([col, label], i) => {
    const h = 44 + ((i * 5) % 10);
    guides += r(gx, 112 - h, 9, h, col, 1) + (label ? `<text x="${gx + 6.4}" y="${112 - 4}" font-size="5.5" fill="#FFFFFF" transform="rotate(-90 ${gx + 6.4} ${112 - 4})" font-family="Arial, sans-serif" font-weight="700">${label}</text>` : '');
    gx += 10;
  });
  const alegrias = toy('alegrias', `<text x="612" y="111" text-anchor="middle" font-size="23" font-family="Georgia, 'Times New Roman', serif" font-weight="700" fill="#F7A6C8" stroke="#E57AA6" stroke-width="1" letter-spacing="-1">Alegrias</text>` +
    [570, 580, 590, 600, 610, 620, 630, 640, 650].map((x, i) => c(x, 114, 1.8, ['#FF6B6B', '#FFE066', '#5DADE2', '#69D184', '#A882E8'][i % 5])).join(''), 'sparkle');
  const shelf = r(556, 112, 298, 10, '#FFFFFF', 2, 'stroke="#E6E2DA" stroke-width="1"') + r(556, 121, 298, 3, '#000', 0, 'opacity=".06"') +
    alegrias + toy('guides', guides + r(660, 56, 82, 58, '#fff', 0, 'fill-opacity="0"'), 'page') +
    p('M752 112 L748 92 Q746 74 754 66 L758 60 L764 66 Q772 74 770 92 L766 112 Z', '#F39C12') + p('M758 60 L764 66 Q768 72 768 80 Q762 68 758 60 Z', '#FFFFFF', 'opacity=".35"') +
    r(774, 92, 12, 20, '#5B2A1E', 3) + line('M777 92 L773 66 M780 92 L780 64 M783 92 L788 66', '#C9A06A', 1.5) +
    slot('ossShelf') +
    toy('ossbust', `<g transform="translate(808 88) scale(.28)">${ossinhoHead()}</g>`, 'bones') +
    p('M850 112 L828 112 L826 98 Q828 86 839 86 Q850 86 852 98 Z', '#E0B33A') + r(833, 98, 12, 9, '#C9962A', 3);
  // porta-retratos sem rostos (só desenhos simples)
  const frames = '';

  // ---- quadro branco (a Charllotte deixa recados e a criança desenha) ----
  const board = toy('whiteboard', r(638, 136, 68, 18, '#22252B', 3) + txt(672, 149, 'ESCRITÓRIO', 9, '#FFFFFF') +
    r(608, 160, 128, 88, '#9AA3AC', 4) + r(612, 164, 120, 80, '#FFFFFF', 2) + `<g class="wb-content"></g>` +
    r(606, 246, 132, 6, '#B8C0C8', 2) + r(640, 241, 14, 5, '#2E5BD6', 2) + r(658, 241, 14, 5, '#E0213B', 2) + r(676, 241, 14, 5, '#1FA35A', 2) + r(700, 240, 18, 7, '#3B3B4A', 2), 'click') +
    slot('wbTray');
  const kidDrawing = r(744, 170, 24, 40, '#FFFFFF', 1, 'stroke="#DDD" stroke-width="1"') + p('M748 196 A8 8 0 0 1 764 196', 'none', 'stroke="#FF6B6B" stroke-width="2.5"') +
    p('M750 196 A6 6 0 0 1 762 196', 'none', 'stroke="#FFE066" stroke-width="2.5"') + p('M752 196 A4 4 0 0 1 760 196', 'none', 'stroke="#5DADE2" stroke-width="2.5"') + r(752, 174, 16, 4, '#BDE3FF', 1, 'opacity=".8"');
  const phones = toy('headphones', c(792, 190, 2.5, '#9AA3AC') + p('M778 214 Q778 192 792 192 Q806 192 806 214', 'none', 'stroke="#1C1C22" stroke-width="4"') +
    r(772, 208, 10, 16, '#1C1C22', 4) + r(802, 208, 10, 16, '#1C1C22', 4) + c(792, 210, 26, '#fff', 'fill-opacity="0"'), 'click', 'phones-hook');
  const sw = r(816, 228, 14, 20, '#FFFFFF', 2, 'stroke="#DDD" stroke-width="1"') + r(820, 232, 6, 12, '#EEE', 1);

  // ---- janela com tela ----
  let grate = '';
  for (let x = 870; x < 1092; x += 10) grate += r(x, 66, 1.2, 162, '#FFFFFF', 0, 'opacity=".55"');
  for (let y = 70; y < 228; y += 10) grate += r(866, y, 224, 1.2, '#FFFFFF', 0, 'opacity=".55"');
  const win = toy('window', r(858, 56, 236, 180, '#FFFFFF', 4) +
    windowGlass('clipWin4', 866, 64, 220, 164, 49, r(866, 120, 220, 110, '#E3E6EA') + r(900, 140, 40, 30, '#CFD5DC') + r(980, 136, 50, 36, '#CFD5DC') + c(975, 96, 8, '#FFF6C9', 'opacity=".8"')) +
    grate + r(974, 64, 6, 164, '#FFFFFF') + r(852, 44, 248, 12, '#8C949E', 4) + r(852, 232, 248, 8, '#FFFFFF', 3) +
    `<g transform="translate(1056 232)">${p('M-8 0 L8 0 L6 -12 L-6 -12 Z', '#D9A066')}${e(-4, -18, 5, 8, '#4CB87A')}${e(4, -20, 5, 9, '#3FA66B')}</g>`, 'wind');

  // ---- escrivaninhas, monitores, luminária amarela ----
  const desk = (x0, x1) => r(x0, 296, x1 - x0, 12, '#A8693F', 3) + r(x0 + 4, 308, x1 - x0 - 8, 26, '#8E552F', 2) +
    r(x0 + 10, 314, (x1 - x0) / 2 - 16, 14, '#9B5E35', 2) + r(x0 + (x1 - x0) / 2 + 6, 314, (x1 - x0) / 2 - 16, 14, '#9B5E35', 2) +
    c(x0 + (x1 - x0) / 4, 321, 2, '#D9A066') + c(x0 + ((x1 - x0) * 3) / 4, 321, 2, '#D9A066') + r(x0 + 4, 334, 8, 72, '#8E552F', 2) + r(x1 - 12, 334, 8, 72, '#8E552F', 2);
  const screenA = `<g class="screen screen-a" clip-path="url(#clipScreenA)">
      <g class="call-off">${r(794, 236, 76, 50, '#2E3A59')}${r(798, 240, 34, 22, '#4A5A80', 2)}${r(834, 240, 32, 22, '#5A6A90', 2)}${r(798, 264, 68, 18, '#3E4A70', 2)}${c(815, 251, 6, '#C9D1DA')}${c(850, 251, 6, '#C9D1DA')}</g>
      <g class="call-on">${r(794, 236, 76, 50, '#BDE3FF')}${r(794, 270, 76, 16, '#FFFFFF')}${p('M800 276 Q808 266 816 276 Q824 266 832 276', 'none', 'stroke="#DDE9F0" stroke-width="3"')}
        <g transform="translate(832 300) scale(.3)"><g class="mini-ch"></g></g>${r(856, 240, 12, 6, '#E0213B', 3)}${txt(862, 245, 'AO VIVO', 3.6, '#FFFFFF')}</g>
    </g>`;
  const screensB = `<g class="screen screen-b">
      ${r(946, 234, 62, 52, '#FFFFFF')}${r(1018, 234, 62, 52, '#FFFFFF')}
      ${[0, 1, 2, 3, 4].map((k) => r(950, 240 + k * 9, 30 + ((k * 13) % 22), 4, '#C9D1DA', 2, `class="tline" style="animation-delay:${k * 0.4}s"`)).join('')}
      ${r(1022, 238, 54, 20, '#E8F4FB')}${r(1024, 262, 16, 20, '#69D184')}${r(1042, 268, 16, 14, '#5DADE2')}${r(1060, 256, 16, 26, '#F2C14E')}
    </g>`;
  const monA = toy('monitorA', r(790, 232, 84, 58, '#1C1C22', 4) + screenA + r(826, 290, 12, 8, '#2A2A30') + r(814, 294, 36, 4, '#2A2A30', 2) +
    r(878, 284, 42, 12, '#C9D1DA', 2) + p('M882 284 L886 262 L918 262 L916 284 Z', '#9AA3AC') + r(798, 298, 62, 6, '#2A2A30', 2), 'beep');
  const monB = toy('monitorB', r(942, 230, 70, 60, '#1C1C22', 4) + r(1014, 230, 70, 60, '#1C1C22', 4) + screensB +
    r(972, 290, 10, 8, '#2A2A30') + r(1044, 290, 10, 8, '#2A2A30') + r(980, 298, 72, 6, '#2A2A30', 2) + r(1062, 290, 12, 8, '#69D184', 3), 'beep');
  const yellowLamp = toy('yellowlamp',
    p('M874 208 L902 208 L934 296 L838 296 Z', '#FFF3B0', 'class="lamp-light"') +
    e(929, 404, 14, 4, '#E0B820') + line('M929 402 L936 228', '#F2C81E', 4) + line('M936 228 L900 196', '#F2C81E', 4) + c(936, 228, 4, '#E0B820') +
    p('M906 198 L886 182 L872 204 Z', '#F7CE1E') + p('M906 198 L896 190 L882 210 L872 204 Z', '#E5B714') + c(880, 206, 5, '#FFF7C2', 'class="lamp-light"') + c(902, 196, 3.5, '#E0B820'), 'click', 'lamp-on');
  const deskStuff = r(808, 304, 60, 8, '#2A2A30', 2) + r(780, 288, 14, 12, '#FFFFFF', 3) + c(787, 288, 6, '#F4EDE2') +
    r(960, 304, 70, 8, '#2A2A30', 2) + r(1066, 288, 12, 14, '#5BA87A', 3) + `<g transform="translate(1046 296) scale(.55)">${c(0, -10, 10, '#E0B48C')}${c(-7, -20, 4, '#E0B48C')}${c(7, -20, 4, '#E0B48C')}${c(-3, -11, 1.4, '#333')}${c(3, -11, 1.4, '#333')}</g>`;

  // ---- ventilador de teto com luz ----
  const fanX = 560;
  const ceilingFan = toy('fan',
    p(`M${fanX - 12} 46 L${fanX + 12} 46 L${fanX + 80} 330 L${fanX - 80} 330 Z`, '#FFF6C9', 'class="lamp-light"') +
    r(fanX - 2, 0, 4, 16, '#E3E0DA') + e(fanX, 18, 17, 7, '#FFFFFF', 'stroke="#E3E0DA" stroke-width="1.5"') +
    `<g transform="translate(${fanX} 24) scale(1 .22)"><g class="fanrot">${[0, 120, 240].map((a) => r(14, -13, 106, 26, '#FFFFFF', 13, `transform="rotate(${a})" stroke="#E3E0DA" stroke-width="4"`)).join('')}</g></g>` +
    c(fanX, 38, 13, '#FFFDF2', 'stroke="#E9E4D8" stroke-width="1.5"'), 'whoosh');

  const chairs = toy('chairA', officeChair(842)) + toy('chairB', officeChair(1012));

  return base('#F6F3EE', '', tileFloor('#EFE6D6', '#E7DCC9')) +
    cabinet + yoga + kidMedals2 + box + travelPainting() + slot('paintingTop') + cart + kidMedals + slot('futon') + futon +
    shelf + frames + board + kidDrawing + phones + sw + win +
    desk(762, 926) + desk(932, 1096) + slot('monitorBack') + monA + monB + deskStuff + yellowLamp + slot('yellowLamp') + chairs + ceilingFan;
}

// ---------- QUINTAL ----------
function quintal(F) {
  let pines = '';
  [[60, 230, 30], [160, 236, 24], [520, 226, 28], [600, 232, 22], [860, 228, 30], [960, 234, 22], [1060, 230, 28]].forEach(([x, y, s]) => {
    pines += p(`M${x} ${y - s * 2.6} L${x + s} ${y} L${x - s} ${y} Z`, '#A8D1BC');
  });
  let fence = r(0, 262, RW, 10, '#E3CDB3', 3) + r(0, 300, RW, 10, '#E3CDB3', 3);
  for (let x = 0; x < RW; x += 44) fence += r(x + 6, 236, 30, 98, '#F4E7D8', 8) + r(x + 4, 230, 34, 12, '#FFFFFF', 6);

  // v5.13: o pinheiro pode ter sido enfeitado por ela e o boneco de neve é o dela (sem nada salvo, ficam os de sempre)
  const pine = treeParts(F.pine, 'quintal');
  const bigTree = toy('pine', pine.base + `<g class="tree-deco">${pine.deco}</g><g class="tree-top">${pine.top}</g>`, 'jingle', 'lights-on');

  const snowman = toy('snowman', snowmanSVG(F.snowman), 'boing');

  const birdhouse = toy('birdhouse',
    r(505, 196, 12, 210, '#B9855A', 4) + r(476, 150, 70, 62, '#F4A259', 6) +
    p('M464 156 L511 112 L558 156 Z', '#D9263D') + p('M468 152 L511 114 L554 152 L550 157 L511 123 L472 157 Z', '#FFFFFF') +
    c(511, 180, 12, '#5A3A2A') + r(505, 196, 12, 5, '#B9855A', 2) + r(470, 210, 82, 8, '#B9855A', 4), 'tweet') +
    slot('birdhouse') +
    toy('bird', `<g class="bird-fly">${e(570, 204, 12, 9, '#D9263D') + c(578, 196, 7, '#D9263D') + p('M583 196 L591 198 L583 200 Z', '#FF8C42') + c(580, 194, 1.5, '#333') + p('M560 202 L550 196 L552 208 Z', '#B01E31')}</g>`, 'tweet');

  const hill = p('M590 404 Q640 300 740 294 Q840 290 890 404 Z', '#FFFFFF') + p('M820 300 Q870 330 890 404 L840 404 Q850 350 820 300 Z', '#E3F1FA');
  const sled = toy('sled', r(694, 288, 108, 24, '#D9263D', 9) + r(700, 292, 96, 6, '#F05A6E', 3)) + slot('sled') +
    toy('sledFront', line('M690 322 L806 322 Q830 322 826 300', '#8C5A3C', 6) + line('M712 312 L712 322 M786 312 L786 322', '#8C5A3C', 5) + r(694, 304, 112, 12, '#C41E3A', 6), 'whoosh');

  const doghouse = toy('doghouse',
    p('M910 402 L910 300 L1060 300 L1060 402 Z', '#7FB3E0') + p('M1030 300 L1060 300 L1060 402 L1030 402 Z', '#000', 'opacity=".08"') +
    p('M894 308 L985 236 L1076 308 Z', '#D9263D') + p('M898 304 L985 238 L1072 304 L1066 310 L985 248 L904 310 Z', '#FFFFFF') +
    p('M955 402 L955 352 Q955 324 985 324 Q1015 324 1015 352 L1015 402 Z', '#4A3A5A') +
    r(958, 304, 54, 16, '#FFF4D6', 4) + txt(985, 316, 'TOBI', 11, '#8C5A3C'), 'boing') +
    toy('dog', e(985, 396, 30, 12, '#C98B55') + c(985, 378, 18, '#C98B55') + e(968, 380, 7, 13, '#8C5A3C', 'transform="rotate(20 968 380)"') + e(1002, 380, 7, 13, '#8C5A3C', 'transform="rotate(-20 1002 380)"') +
      e(985, 387, 10, 7, '#F3E0C8') + c(985, 383, 3.5, '#333') + line('M975 374 Q979 377 983 374 M987 374 Q991 377 995 374', '#333', 2) + c(962, 400, 6, '#C98B55') + c(1008, 400, 6, '#C98B55'), 'woof') +
    slot('doghouse');

  const aurora = F.has('aurora') ? `<g class="aurora">
      ${p('M-20 120 Q160 40 340 110 Q520 170 700 80 Q880 10 1120 90 L1120 140 Q880 70 700 130 Q520 220 340 160 Q160 100 -20 170 Z', '#7CF29C', 'opacity=".45"')}
      ${p('M-20 70 Q200 10 400 60 Q600 110 800 40 Q960 0 1120 40 L1120 80 Q960 40 800 80 Q600 150 400 100 Q200 50 -20 110 Z', '#B58CF2', 'opacity=".35"')}
    </g>` : '';
  return r(0, -900, RW, 1230, F.has('aurora') ? '#8FB8E6' : '#BFE3F7') + aurora + c(1000, 70, 40, '#FFF6C9', 'opacity=".8"') +
    p('M0 236 Q160 176 330 220 Q520 166 700 214 Q880 170 1100 210 L1100 340 L0 340 Z', '#EAF4FA') + pines + fence +
    r(0, 322, RW, 1200, '#FFFFFF') + p('M0 330 Q90 318 180 330 Q280 318 380 330 Q480 318 580 330 Q680 318 780 330 Q880 318 980 330 Q1040 322 1100 330 L1100 340 L0 340 Z', '#FFFFFF') +
    e(300, 520, 380, 40, '#E8F3FA') + e(820, 456, 300, 26, '#EEF6FB') +
    bigTree + slot('pineTop') + hill + slot('snowman') + snowman + birdhouse + (F.has('reindeer') ? reindeer(640, 432) : '') + sled + doghouse +
    flakes(0, 0, RW, 560, 28, 91, true);
}

// ---------- SÓTÃO ----------
function sotao(F) {
  let planks = '';
  for (let x = 0; x < RW; x += 50) planks += r(x, -900, 3, 900 + FLOOR, '#DDBB90');
  const slopes = p('M0 -900 L280 -900 L280 0 L0 200 Z', '#A8784F') + p('M1100 -900 L820 -900 L820 0 L1100 200 Z', '#A8784F') +
    line('M0 140 L200 0 M0 70 L100 0', '#8C5F3C', 6) + line('M1100 140 L900 0 M1100 70 L1000 0', '#8C5F3C', 6) + r(0, 0, RW, 16, '#8C5F3C');

  const win = toy('window', c(550, 108, 62, '#F4E6D2') + c(550, 108, 54, '#FFFFFF') +
    `<g clip-path="url(#clipWin5)">${r(490, 50, 120, 120, '#9FC9EE')}${c(578, 84, 12, '#FFF6C9')}${p('M490 150 Q530 132 560 146 Q590 136 612 146 L612 172 L490 172 Z', '#FFFFFF')}${flakes(496, 54, 108, 120, 10, 55)}</g>` +
    r(546, 54, 8, 108, '#FFFFFF') + r(496, 104, 108, 8, '#FFFFFF') + r(478, 166, 144, 12, '#C99567', 5), 'wind');

  const bulb = toy('attic-lamp', r(299, 0, 2, 92, '#5A4A3A') + c(300, 104, 36, '#FFF3B0', 'class="lamp-light"') + r(292, 86, 16, 10, '#5A4A3A', 3) + c(300, 104, 12, '#FFF3B0'), 'click', 'lamp-on');

  const trunk = ctr('trunk',
    `<g class="so">${p('M70 330 L250 330 L262 248 L58 248 Z', '#8C5A3C')}${p('M80 322 L240 322 L250 258 L70 258 Z', '#A8703F')}${r(64, 270, 192, 7, '#C9A86A')}</g>` +
    r(72, 318, 176, 18, '#3E2A1E', 4) +
    inside(p('M90 330 Q110 300 140 322 Q160 300 190 320 Q210 306 230 330 Z', '#9B59B6') + c(214, 318, 10, '#F2C14E') + slot('trunk')) +
    r(60, 326, 200, 82, '#9C6B43', 8) + r(60, 340, 200, 8, '#C9A86A') + r(60, 388, 200, 8, '#C9A86A') + r(84, 326, 8, 82, '#C9A86A') + r(228, 326, 8, 82, '#C9A86A') +
    r(150, 346, 20, 24, '#C9A86A', 4) + c(160, 356, 3.5, '#3E2A1E') + r(158, 356, 4, 8, '#3E2A1E') +
    `<g class="sc">${p('M58 332 Q58 290 160 290 Q262 290 262 332 Z', '#8C5A3C')}${r(58, 314, 204, 8, '#C9A86A')}${r(84, 296, 8, 36, '#C9A86A')}${r(228, 296, 8, 36, '#C9A86A')}</g>`);

  const horse = `<g><animateTransform attributeName="transform" type="rotate" values="-4 385 404;4 385 404;-4 385 404" dur="2.6s" repeatCount="indefinite"/>
    ${toy('horse',
      line('M300 392 Q385 424 470 392', '#B9855A', 11) +
      line('M336 316 L322 398 M346 316 L352 404 M420 316 L418 404 M430 316 L446 398', '#F7F3EE', 11) +
      e(385, 300, 72, 30, '#F7F3EE') + c(360, 292, 5, '#D8D2CC') + c(392, 308, 4, '#D8D2CC') + c(410, 292, 5, '#D8D2CC') +
      p('M312 288 Q284 296 290 334 Q306 318 318 304 Z', '#D9263D') +
      p('M430 296 L452 228 L482 236 L462 306 Z', '#F7F3EE') + e(478, 226, 30, 17, '#F7F3EE', 'transform="rotate(20 478 226)"') +
      p('M448 232 Q440 260 438 290 L452 286 Q456 256 462 232 Z', '#D9263D') + p('M456 214 L462 196 L470 214 Z', '#F7F3EE') +
      c(482, 220, 3.5, '#333') + c(500, 236, 2.5, '#C9A8A0') + line('M462 236 L480 248', '#8C5A3C', 3) +
      r(358, 270, 56, 18, '#D9263D', 7) + r(358, 284, 56, 6, '#F2C14E', 3), 'neigh')}
    ${slot('rockingHorse')}</g>`;

  const boxes = toy('box1', r(690, 336, 170, 72, '#C9A06A', 5) + r(730, 356, 90, 28, '#FFF4D6', 3) + txt(775, 376, 'NATAL', 15, '#D9263D')) +
    ctr('ornbox',
      `<g class="so">${p('M708 298 L668 270 L676 262 L712 290 Z', '#C9A06A')}${p('M842 298 L882 270 L874 262 L838 290 Z', '#C9A06A')}</g>` +
      r(712, 290, 126, 14, '#5A3A2A', 3) +
      inside(c(730, 292, 10, '#D9263D') + c(752, 290, 10, '#F2C14E') + c(818, 292, 10, '#3E7CE0') + line('M760 296 Q780 280 800 296', '#FFD23F', 4) + slot('ornamentBox')) +
      r(708, 296, 134, 44, '#D8B07A', 5) + r(770, 296, 10, 44, '#F2E3C3') +
      `<g class="sc">${r(704, 286, 142, 14, '#C9A06A', 5)}${r(770, 286, 10, 14, '#F2E3C3')}</g>`);

  const telescope = toy('telescope',
    line('M660 300 L630 404 M660 300 L690 404 M660 300 L662 404', '#5A4A3A', 5) +
    `<g transform="rotate(-118 660 300)">${r(650, 288, 104, 24, '#3E7CE0', 11)}${r(732, 284, 18, 32, '#F2C14E', 5)}${r(642, 292, 14, 16, '#333', 4)}</g>`, 'sparkle') +
    slot('telescope');

  const mirror = toy('mirror', r(928, 370, 8, 34, '#B9855A') + r(960, 370, 8, 34, '#B9855A') + e(948, 270, 44, 92, '#C9A86A') + e(948, 270, 34, 82, '#CFE6F2') +
    p('M928 230 L946 210 L936 300 Z', '#FFFFFF', 'opacity=".5"'), 'sparkle');
  const nutcracker = toy('nutcracker',
    r(1030, 370, 10, 32, '#333') + r(1046, 370, 10, 32, '#333') + r(1026, 300, 34, 72, '#D9263D', 6) + r(1026, 330, 34, 8, '#F2C14E') +
    c(1043, 284, 15, '#FFDCC8') + r(1030, 250, 26, 24, '#333', 3) + r(1027, 270, 32, 6, '#F2C14E') + r(1036, 290, 14, 8, '#FFFFFF', 3) +
    c(1037, 282, 2, '#333') + c(1049, 282, 2, '#333') + r(1018, 306, 10, 40, '#D9263D', 5) + r(1058, 306, 10, 40, '#D9263D', 5), 'boing');

  // v5.11: a máquina de pinball, embaixo da janela (acende depois que ela acha a Charllotte do dia)
  const pinball = toy('pinball', `<g transform="translate(572 404)">${pinballCabSVG({ on: F.has('pinballOn') })}</g>`, 'beep');

  return base('#EBCFA8', planks, woodFloor('#C99567', '#B07F52')) + slopes +
    rug(560, 470, 320, 48, '#C96B5E', '#D98A7C', '20 10') + win + bulb + trunk + pinball + horse + boxes + telescope + slot('mirrorAttic') + mirror + nutcracker +
    (F.has('pumpkin') ? jackLantern(560, 452, F.has('pumpkinKey')) : '');
}

// ---------- novidades da casa ----------
function starPrints(pts) {
  return `<g class="trail starprints">${pts.map(([x, y], i) => `<g transform="translate(${x} ${y}) rotate(${i % 2 ? 12 : -12})">
    <ellipse rx="7" ry="6" fill="#FFE066" opacity=".9"/>${[[-7, -8], [-2, -11], [3, -11], [8, -8]].map(([dx, dy]) => `<circle cx="${dx}" cy="${dy}" r="2.6" fill="#FFE066"/>`).join('')}
    <circle r="12" fill="#FFF3A8" opacity=".35"/></g>`).join('')}</g>`;
}

function toyPiano(x, y) {
  const colors = ['#FF5C7A', '#FF9F43', '#FFD23F', '#7BD389', '#4FC3F7', '#5D8CF2', '#9B6BF2', '#FF6FA3'];
  const keys = colors.map((col, i) => `<rect class="pkey" data-note="${i}" x="${x + 10 + i * 15}" y="${y + 10}" width="13" height="28" rx="3" fill="${col}"/>`).join('');
  return `<g class="piano">${r(x, y, 140, 48, '#E74C5C', 10)}${r(x + 6, y + 6, 128, 36, '#FFF4E6', 6)}${keys}
    ${r(x + 14, y + 48, 8, 18, '#B03A48', 3)}${r(x + 118, y + 48, 8, 18, '#B03A48', 3)}${c(x + 70, y - 2, 6, '#F2C14E')}</g>`;
}

function reindeer(x, y) {
  return toy('reindeer', `<g transform="translate(${x} ${y})">
    ${r(-30, -48, 8, 48, '#7A4B2A', 4)}${r(-14, -48, 8, 48, '#8C5A3C', 4)}${r(16, -48, 8, 48, '#7A4B2A', 4)}${r(30, -48, 8, 48, '#8C5A3C', 4)}
    ${e(4, -58, 46, 24, '#A0663A')}${e(8, -50, 30, 12, '#C98B55', 'opacity=".5"')}${c(46, -64, 7, '#FFFFFF')}
    ${p('M-26 -66 L-48 -104 L-30 -112 L-12 -74 Z', '#A0663A')}
    <g transform="translate(-44 -112)">${e(0, 0, 20, 15, '#A0663A')}${e(-16, 6, 11, 8, '#C98B55')}${c(-24, 4, 4, '#4A2A1A')}
      ${c(-4, -4, 3, '#222')}${c(-3, -5, 1, '#fff')}${e(10, -10, 7, 4, '#8C5A3C', 'transform="rotate(-30 10 -10)"')}
      ${line('M-4 -14 Q-10 -34 -22 -42 M-12 -30 Q-22 -30 -28 -36 M2 -14 Q4 -36 16 -44 M8 -32 Q16 -32 20 -38', '#6B4226', 4)}</g>
    ${r(-36, -84, 22, 10, '#D9263D', 5)}${r(-28, -82, 8, 22, '#2FA35F', 3)}
  </g>`, 'jingle');
}

function jackLantern(x, y, withKey) {
  return `<g class="pumpkin-wrap">
    ${withKey ? `<g class="pumpkey" transform="translate(${x + 6} ${y - 78}) rotate(-60)"><circle r="26" fill="#FFB347" class="gkey-glow"/>
      <circle cx="-11" cy="0" r="8" fill="none" stroke="#E07400" stroke-width="5"/><rect x="-3" y="-3" width="26" height="6" rx="3" fill="#FF8C1A" stroke="#C25E00" stroke-width="1"/>
      <rect x="14" y="1" width="4" height="8" rx="1" fill="#C25E00"/><rect x="20" y="1" width="4" height="6" rx="1" fill="#C25E00"/></g>` : ''}
    ${toy('pumpkin', `${e(x - 26, y - 30, 26, 30, '#FF8C1A')}${e(x + 26, y - 30, 26, 30, '#FF8C1A')}${e(x, y - 32, 30, 33, '#FF9F2E')}
      ${line(`M${x - 14} ${y - 60} Q${x - 18} ${y - 32} ${x - 14} ${y - 2} M${x + 14} ${y - 60} Q${x + 18} ${y - 32} ${x + 14} ${y - 2}`, '#E07400', 2.5)}
      ${r(x - 4, y - 74, 9, 14, '#5B8C4A', 3)}
      ${p(`M${x - 26} ${y - 44} L${x - 14} ${y - 56} L${x - 8} ${y - 40} Z`, '#FFE066')}${p(`M${x + 26} ${y - 44} L${x + 14} ${y - 56} L${x + 8} ${y - 40} Z`, '#FFE066')}
      ${p(`M${x - 26} ${y - 26} Q${x} ${y - 4} ${x + 26} ${y - 26} L${x + 16} ${y - 24} L${x + 12} ${y - 18} L${x + 6} ${y - 24} L${x - 2} ${y - 16} L${x - 8} ${y - 24} L${x - 14} ${y - 18} Z`, '#FFE066')}`, 'boing')}
  </g>`;
}

// ---------- VILA DAS ABÓBORAS ----------
function smallPumpkin(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">${e(-12, -16, 14, 16, '#FF8C1A')}${e(12, -16, 14, 16, '#FF8C1A')}${e(0, -17, 16, 18, '#FF9F2E')}
    ${p('M-16 -30 Q-4 -66 22 -58 Q30 -56 28 -48 Q14 -52 8 -34 Z', '#D9263D')}${c(28, -50, 6, '#fff')}${r(-18, -34, 36, 8, '#fff', 4)}
    ${p('M-9 -18 L-5 -23 L-2 -17 Z', '#5A2A00')}${p('M9 -18 L5 -23 L2 -17 Z', '#5A2A00')}${p('M-8 -10 Q0 -4 8 -10 Q0 -7 -8 -10 Z', '#5A2A00')}</g>`;
}

function bat(x, y, s, col) {
  return toy(`bat${x}`, `<g transform="translate(${x} ${y}) scale(${s})"><g class="batwing">
    ${p('M0 0 Q-18 -16 -40 -6 Q-30 -2 -32 6 Q-22 0 -18 8 Q-10 0 0 4 Z', '#3A2E50')}${p('M0 0 Q18 -16 40 -6 Q30 -2 32 6 Q22 0 18 8 Q10 0 0 4 Z', '#3A2E50')}</g>
    ${e(0, 2, 9, 11, '#4A3A66')}${c(-3, -1, 2.4, '#FFE066')}${c(3, -1, 2.4, '#FFE066')}${p('M-5 -8 L-4 -15 L-1 -9 Z M5 -8 L4 -15 L1 -9 Z', '#4A3A66')}
    ${r(-8, 6, 16, 5, col, 2.5)}${r(4, 8, 4, 9, col, 2)}</g>`, 'squeak');
}

function vila(F = new Set()) {
  const D = vilaPracaDecor(KIT, F);
  const rnd = rng(613);
  let stars = '';
  for (let i = 0; i < 46; i++) stars += c(Math.round(rnd() * 1100), Math.round(rnd() * 230), (0.8 + rnd() * 1.8).toFixed(1), '#FFF6C9', `opacity="${(0.5 + rnd() * 0.5).toFixed(2)}"`);
  const house = (x, w, h, roof, wall) => `<g>${p(`M${x} 340 L${x + 4} ${340 - h} L${x + w - 2} ${340 - h + 6} L${x + w} 340 Z`, wall)}
    ${p(`M${x - 12} ${346 - h} L${x + w / 2 + 6} ${300 - h - roof} L${x + w + 12} ${352 - h} Z`, '#2A2140')}
    ${p(`M${x - 12} ${346 - h} L${x + w / 2 + 6} ${300 - h - roof} L${x + w + 12} ${352 - h} L${x + w + 4} ${356 - h} L${x + w / 2 + 6} ${312 - h - roof} L${x - 4} ${352 - h} Z`, '#F2F0FF')}
    ${r(x + 14, 360 - h, 18, 22, '#FFB347', 3)}${r(x + w - 34, 364 - h, 18, 22, '#FFB347', 3)}${p(`M${x + w / 2 - 12} 340 L${x + w / 2 - 12} 312 Q${x + w / 2} 300 ${x + w / 2 + 12} 312 L${x + w / 2 + 12} 340 Z`, '#3A2E2A')}</g>`;
  // v5.17: a árvore torta pode ter sido enfeitada por ela (state.vila.tree). Os enfeites ficam ATRÁS do esconderijo da árvore,
  // para nunca tampar a Charllotte; a estrela da 1ª aula vem no D.tree
  const vt = treeParts(F.vilaTree, 'vila');
  const tree = toy('crooked', vt.base + `<g class="tree-deco">${vt.deco}</g>` + slot('crookedTree'), 'jingle', 'lights-on');
  const cauldron = toy('cauldron', `${r(650, 418, 8, 22, '#2B2340', 3)}${r(742, 418, 8, 22, '#2B2340', 3)}${e(700, 396, 64, 42, '#2B2340')}
    ${e(700, 362, 62, 12, '#3A2E50')}${e(700, 362, 54, 8, '#7A4B3A')}${c(682, 360, 6, '#FFFFFF')}${c(712, 362, 6, '#FFFFFF')}${c(698, 358, 5, '#FFFFFF')}
    <g class="steam">${line('M684 344 Q674 324 688 306 Q700 290 690 272', '#FFFFFF', 5, 'opacity=".55"')}${line('M716 344 Q728 322 714 302 Q702 286 714 268', '#FFFFFF', 5, 'opacity=".45"')}</g>`, 'bubble');
  const bigPumpkin = ctr('bigPumpkin',
    `<g class="so"><g transform="rotate(-30 590 300)">${p('M500 316 Q520 250 580 256 Q610 260 606 286 Q590 270 572 276 Q586 300 578 316 Z', '#D9263D')}${c(606, 288, 9, '#fff')}${r(496, 310, 90, 14, '#fff', 7)}</g></g>` +
    e(535, 330, 40, 9, '#5A2A00') +
    inside(slot('pumpkinIn')) +
    e(480, 378, 46, 52, '#FF8C1A') + e(590, 378, 46, 52, '#FF8C1A') + e(535, 380, 54, 56, '#FF9F2E') +
    line('M512 332 Q500 380 512 432 M558 332 Q570 380 558 432', '#E07400', 4) +
    p('M494 366 L512 346 L522 372 Z', '#5A2A00') + p('M576 366 L558 346 L548 372 Z', '#5A2A00') +
    p('M494 396 Q535 430 576 396 L560 398 L554 408 L544 398 L535 410 L526 398 L516 408 L510 398 Z', '#5A2A00') +
    `<g class="sc">${p('M484 336 Q500 262 556 254 Q600 250 612 286 Q596 270 576 274 Q590 300 586 334 Z', '#D9263D')}${c(612, 288, 10, '#fff')}${r(478, 326, 116, 16, '#fff', 8)}</g>`);
  const lamp = toy('lamppost', `${r(1036, 220, 12, 190, '#FFFFFF', 4)}${[232, 260, 288, 316, 344, 372, 400].map((y) => p(`M1036 ${y} L1048 ${y - 10} L1048 ${y} L1036 ${y + 10} Z`, '#D9263D')).join('')}
    ${p('M1020 220 L1064 220 L1056 196 L1028 196 Z', '#3A2E50')}${c(1042, 208, 10, '#FFE066')}${c(1042, 208, 24, '#FFE066', 'opacity=".25"')}`, 'click');
  return r(0, -900, RW, 1240, '#2E2347') + stars + c(930, 92, 46, '#FFF3C4') + c(914, 80, 8, '#F0E2A8') + c(944, 104, 6, '#F0E2A8') +
    p('M0 252 Q150 192 300 232 Q470 172 640 222 Q820 182 1100 222 L1100 340 L0 340 Z', '#3B2E5A') +
    p('M120 214 Q150 200 180 210 M440 190 Q470 178 500 188 M860 196 Q890 186 920 194', 'none', 'stroke="#E8E6F5" stroke-width="6" stroke-linecap="round"') +
    house(110, 120, 120, 30, '#4A3A6E') + house(590, 80, 70, 20, '#3F315F') + house(810, 130, 150, 36, '#4A3A6E') + D.back +
    line('M230 236 Q420 280 590 262', '#1E1830', 2) + bulbsOnCurve([230, 236], [420, 280], [590, 262], 0.08, 4) +
    r(0, 330, RW, 1200, '#E6E3F4') + p('M0 334 Q120 322 240 334 Q360 322 480 334 Q600 322 720 334 Q840 322 960 334 Q1030 326 1100 334 L1100 346 L0 346 Z', '#E6E3F4') +
    p('M380 540 Q440 450 560 430 Q700 410 820 470 Q900 510 960 540 Z', '#D4CFEA') +
    // v5.18: a casinha da Vovó Yaga (yaga.js desenha aqui). Fica ATRÁS da árvore, do caldeirão, da abóbora, do Ossinho,
    // das chaves e da Charllotte: nunca tampa nada da caça
    '<g class="yaga-slot" data-yaga="7"></g>' +
    tree + D.tree + bat(250, 150, 0.9, '#2FA35F') + bat(760, 120, 0.75, '#D9263D') + bat(990, 170, 0.8, '#F2C14E') +
    smallPumpkin(90, 452, 1.1) + smallPumpkin(270, 470, 0.9) + smallPumpkin(990, 474, 1) +
    cauldron + bigPumpkin + lamp + D.lamp + slot('ossinho') + D.sky +
    `<g class="vorn-ok" data-vorn="7"></g>` +
    flakes(0, 0, RW, 560, 22, 77, true);
}

// ---------- casa inteira ----------
function outside() {
  const W = RW * ROOMS.length;
  return r(-3000, -2000, W + 6000, 5000, '#CFEAFB') + r(-3000, 560, W + 6000, 3000, '#FFFFFF');
}

// moldura de casinha de boneca (telhado vermelho em casa, cinza na praia)
function frame(i0, n, roof = '#C0392B', roofD = '#A93226', trim = '#F3E1CF', trimD = '#E2C8AF', bottom = '#D9B79A') {
  const X = i0 * RW;
  const W = RW * n;
  let s = r(X - 24, -900, W + 48, 882, roof) + r(X - 24, -60, W + 48, 42, roofD);
  for (let x = X - 24; x < X + W + 20; x += 30) s += c(x + 15, -26, 15, roof);
  s += r(X - 24, -18, W + 48, 22, trim) + r(X - 24, 0, W + 48, 4, trimD);
  s += r(X - 24, 540, W + 48, 18, trim) + r(X - 24, 556, W + 48, 26, bottom);
  for (let i = 0; i <= n; i++) {
    const x = X + i * RW;
    s += r(x - 8, -18, 16, 576, trim) + r(x + 4, -18, 4, 576, trimD);
  }
  return s;
}

export function lockedOverlay(i, title, sub, ready) {
  return `<g class="locked ${ready ? 'ready' : ''}" data-locked="${i}">
    ${r(0, -900, RW, 2400, '#2B2340', 0, 'opacity=".84"')}
    ${ready ? c(550, 230, 150, '#FFE66D', 'class="lockglow" opacity=".25"') : ''}
    <g transform="translate(550 230)"><g class="lockpad">
      ${p(ready ? 'M-34 -20 L-34 -46 Q-34 -84 0 -84 Q34 -84 34 -60' : 'M-34 -20 L-34 -46 Q-34 -84 0 -84 Q34 -84 34 -46 L34 -20', 'none', 'stroke="#F2C14E" stroke-width="14" stroke-linecap="round"')}
      ${r(-58, -22, 116, 96, '#F2C14E', 18)}${c(0, 18, 12, '#8C6A10')}${r(-5, 22, 10, 26, '#8C6A10', 4)}
    </g></g>
    ${txt(550, 380, title, 40, '#FFFFFF')}
    ${sub ? txt(550, 424, sub, 22, '#FFE3B3') : ''}
  </g>`;
}

// ---------- chave dourada escondida ----------
export function keySVG(x, y, rot = -20) {
  return `<g class="gkey" transform="translate(${x} ${y}) rotate(${rot})"><g class="gkey-in">
    <circle r="24" fill="#FFE66D" class="gkey-glow"/>
    <circle cx="-10" cy="0" r="7.5" fill="none" stroke="#E0A800" stroke-width="4.5"/>
    <rect x="-3" y="-2.5" width="23" height="5" rx="2.5" fill="#F2C14E" stroke="#C99400" stroke-width="1"/>
    <rect x="12" y="1" width="3.5" height="7" rx="1" fill="#E0A800"/><rect x="17" y="1" width="3.5" height="5" rx="1" fill="#E0A800"/>
    <circle cx="-12" cy="-3" r="2" fill="#FFF7C2"/>
  </g></g>`;
}

// lugares onde a chave do dia pode estar (ctr = dentro de um móvel que abre)
export const KEY_SPOTS = [
  { room: 0, x: 150, y: 240 }, { room: 0, x: 334, y: 306, rot: 30 }, { room: 0, x: 760, y: 172 }, { room: 0, x: 980, y: 392, rot: 0 },
  { room: 0, x: 568, y: 368, ctr: 'mailbox' }, { room: 0, x: 822, y: 430 },
  { room: 1, x: 80, y: 120, ctr: 'freezer' }, { room: 1, x: 112, y: 250, ctr: 'fridge' }, { room: 1, x: 300, y: 322, ctr: 'cabA' },
  { room: 1, x: 470, y: 330, ctr: 'cabS' }, { room: 1, x: 690, y: 324, ctr: 'cabB' }, { room: 1, x: 592, y: 80, ctr: 'cab1' },
  { room: 1, x: 715, y: 214 }, { room: 1, x: 1032, y: 358 },
  { room: 2, x: 465, y: 168, ctr: 'mirror' }, { room: 2, x: 320, y: 272, ctr: 'tub' }, { room: 2, x: 920, y: 230 },
  { room: 2, x: 1030, y: 318 }, { room: 2, x: 702, y: 396, rot: 0 }, { room: 2, x: 230, y: 440 },
  { room: 3, x: 1054, y: 338, ctr: 'chest' }, { room: 3, x: 486, y: 398, rot: 0 }, { room: 3, x: 140, y: 46 },
  { room: 3, x: 932, y: 398, rot: 0 }, { room: 3, x: 1000, y: 186 }, { room: 3, x: 84, y: 372, ctr: 'wardrobe' },
  { room: 5, x: 985, y: 226 }, { room: 5, x: 250, y: 352 }, { room: 5, x: 752, y: 282 }, { room: 5, x: 640, y: 338 }, { room: 5, x: 340, y: 204 },
  { room: 6, x: 200, y: 330, ctr: 'trunk' }, { room: 6, x: 800, y: 296, ctr: 'ornbox' }, { room: 6, x: 540, y: 160 },
  { room: 6, x: 1070, y: 398, rot: 0 }, { room: 6, x: 950, y: 394, rot: 0 },
  { room: 7, x: 270, y: 432 }, { room: 7, x: 720, y: 352 }, { room: 7, x: 990, y: 436 }, { room: 7, x: 175, y: 196 },
  { room: 4, x: 120, y: 330, ctr: 'cabinet' }, { room: 4, x: 400, y: 340, ctr: 'backpack' }, { room: 4, x: 220, y: 384, ctr: 'box' },
  { room: 4, x: 846, y: 104, rot: -10 }, { room: 4, x: 520, y: 404, rot: 0 }, { room: 4, x: 1010, y: 402, rot: 0 },
  // Casa de Praia (sempre no fim da lista: os índices salvos não mudam)
  ...BEACH_IN_KEYS, ...BEACH_OUT_KEYS, ...LUCIA_KEYS, ...SILVANA_KEYS, ...VILA_KEYS,
];

export const SCENE_CSS = `
.ctr{cursor:pointer}
.door{transition:transform .4s cubic-bezier(.34,1.5,.64,1);transform-box:fill-box}
.hl{transform-origin:0% 50%}.hr{transform-origin:100% 50%}
.ctr.open .door{transform:scaleX(.14)}
.so{opacity:0}.ctr.open .so{opacity:1}.ctr.open .sc{opacity:0}
.ctr:not(.open) .inside{visibility:hidden}
.toy{transform-box:fill-box;transform-origin:50% 100%;cursor:pointer}
.boing{animation:boing .55s ease}
@keyframes boing{0%{transform:scale(1,1)}30%{transform:scale(1.07,.92)}55%{transform:scale(.96,1.06)}78%{transform:scale(1.02,.98)}100%{transform:scale(1,1)}}
.bulb{transition:opacity .3s;opacity:.25}
.lights-on .bulb{opacity:1;animation:tw 1.1s ease-in-out infinite alternate}
@keyframes tw{from{opacity:1}to{opacity:.4}}
.lamp-light{opacity:0;transition:opacity .3s;pointer-events:none}
.lamp-on .lamp-light{opacity:.42}
.fanrot{transform-origin:0 0}
.spin .fanrot{animation:fanrot .45s linear infinite}
@keyframes fanrot{to{transform:rotate(360deg)}}
.night-veil{pointer-events:none;transition:opacity .8s}
.box-glow{opacity:0;transition:opacity .5s;pointer-events:none}
.soundbox.on .box-glow{opacity:.5;animation:kglow 1.6s ease-in-out infinite alternate}
.box-led{opacity:.25}.soundbox.on .box-led{opacity:1}
.sh-drop{animation:shDrop .62s linear infinite;opacity:0}
@keyframes shDrop{0%{transform:translateY(0);opacity:0}12%{opacity:.85}85%{opacity:.85}100%{transform:translateY(128px);opacity:0}}
.sh-foam{opacity:0;animation:shIn .8s ease 1.3s forwards}
@keyframes shIn{to{opacity:1}}
.sh-steam{opacity:0;animation:shSteam 3.2s ease-in-out infinite}
@keyframes shSteam{0%{transform:translateY(0);opacity:0}40%{opacity:.45}100%{transform:translateY(-46px);opacity:0}}
.tb-scrub{animation:tbScrub .14s ease-in-out infinite alternate}
@keyframes tbScrub{from{transform:translate(-3px,0)}to{transform:translate(3px,0)}}
.player{cursor:grab}
.obj{cursor:pointer}
.obj-in{transform-box:fill-box;transform-origin:50% 100%}
.obj-pop .obj-in{animation:objpop .5s cubic-bezier(.34,1.6,.64,1)}
@keyframes objpop{from{transform:scale(.1)}to{transform:scale(1)}}
.glowstar{animation:tw 1.2s ease-in-out infinite alternate;pointer-events:none}
.exit{cursor:pointer}
.landmark{cursor:pointer}
.landmark.pop{animation:boing .55s ease;transform-box:fill-box;transform-origin:50% 100%}
.screen-a .call-on{display:none}.calling .screen-a .call-on{display:inline}.calling .screen-a .call-off{display:none}
.tline{transform-box:fill-box;transform-origin:0 50%}
.typing .tline{animation:tline 1.6s steps(6) infinite}
@keyframes tline{from{transform:scaleX(0)}to{transform:scaleX(1)}}
.kid-medal{transform-box:fill-box;transform-origin:50% 0;animation:medsw 2.4s ease-in-out infinite alternate}
@keyframes medsw{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}
.flake{animation-name:fall;animation-timing-function:linear;animation-iteration-count:infinite}
@keyframes fall{from{transform:translateY(0)}to{transform:translateY(var(--fall,190px))}}
.flames{transform-box:fill-box;transform-origin:50% 100%;animation:flick .5s ease-in-out infinite alternate}
@keyframes flick{from{transform:scale(1,1)}to{transform:scale(1.06,.9)}}
.ch-inner{transform-box:fill-box;transform-origin:50% 100%}
.found .ch-inner{animation:hop .55s ease 3}
@keyframes hop{0%,100%{transform:translateY(0)}45%{transform:translateY(-14%)}}
.decoy.nope .ch-inner{animation:shake .5s ease}
@keyframes shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-7%)}40%{transform:translateX(7%)}60%{transform:translateX(-5%)}80%{transform:translateX(5%)}}
.mess{cursor:pointer;transform-box:fill-box;transform-origin:50% 50%}
.mess.poof{animation:poof .4s ease forwards;pointer-events:none}
@keyframes poof{to{transform:scale(1.5);opacity:0}}
.trail,.trail *{pointer-events:none}
.snow,.snow *{pointer-events:none}
.gkey{cursor:pointer}
.gkey-glow{animation:kglow 1.3s ease-in-out infinite alternate}
@keyframes kglow{from{opacity:.12}to{opacity:.45}}
.gkey-in{transform-box:fill-box;transform-origin:50% 50%}
.gkey.got .gkey-in{animation:kgot .7s ease forwards}
.gkey.got{pointer-events:none}
@keyframes kgot{40%{transform:translateY(-30px) scale(1.8)}100%{transform:translateY(-60px) scale(.4);opacity:0}}
.pkey{cursor:pointer}
.piano{cursor:pointer}
.pkey.hit{opacity:.6}
.aurora{animation:aurora 6s ease-in-out infinite alternate}
@keyframes aurora{from{opacity:.6;transform:translateX(-20px)}to{opacity:1;transform:translateX(20px)}}
.steam{animation:steam 2.4s ease-in-out infinite alternate}
@keyframes steam{from{opacity:.4;transform:translateY(4px)}to{opacity:.9;transform:translateY(-6px)}}
.batwing{transform-box:fill-box;transform-origin:50% 60%;animation:bat .35s ease-in-out infinite alternate}
@keyframes bat{from{transform:scaleY(1)}to{transform:scaleY(.4)}}
.pumpkey{cursor:pointer}
.pumpkey.got{animation:kgot .7s ease forwards;pointer-events:none}
.oss-in{transform-box:fill-box;transform-origin:50% 100%;animation:osssway 2.8s ease-in-out infinite alternate}
@keyframes osssway{from{transform:rotate(-2deg)}to{transform:rotate(2deg)}}
.oss-wave{transform-box:fill-box;transform-origin:0% 100%;animation:osswave .8s ease-in-out infinite alternate}
@keyframes osswave{from{transform:rotate(-8deg)}to{transform:rotate(8deg)}}
.ossinho{cursor:pointer}
.ossinho.boing .oss-in{animation:boing .55s ease}
.locked{cursor:pointer}
.lockpad{transform-box:fill-box;transform-origin:50% 0%}
.locked.ready .lockpad{animation:lockwig 1.2s ease-in-out infinite}
@keyframes lockwig{0%,60%,100%{transform:rotate(0)}70%{transform:rotate(-8deg)}80%{transform:rotate(8deg)}90%{transform:rotate(-4deg)}}
.lockglow{animation:kglow 1.2s ease-in-out infinite alternate}
.locked.opening{animation:unlock .8s ease forwards;pointer-events:none}
@keyframes unlock{to{opacity:0}}
`;

export function houseSVG(F = new Set()) {
  const defs = `<defs>
    <clipPath id="clipWin0"><rect x="72" y="72" width="166" height="166" rx="5"/></clipPath>
    <clipPath id="clipWin1"><rect x="398" y="40" width="132" height="96" rx="4"/></clipPath>
    <clipPath id="clipWin2"><path d="M620 118 L620 74 Q620 40 655 40 Q690 40 690 74 L690 118 Z"/></clipPath>
    <clipPath id="clipWin3"><rect x="882" y="62" width="110" height="124" rx="4"/></clipPath>
    <clipPath id="clipWin5"><circle cx="550" cy="108" r="54"/></clipPath>
    <clipPath id="clipWin4"><rect x="866" y="64" width="220" height="164"/></clipPath>
    <clipPath id="clipArt4"><rect x="262" y="48" width="248" height="184"/></clipPath>
    <clipPath id="clipScreenA"><rect x="794" y="236" width="76" height="50"/></clipPath>
    <clipPath id="clipChair842"><rect x="804" y="298" width="76" height="74" rx="22"/></clipPath>
    <clipPath id="clipChair1012"><rect x="974" y="298" width="76" height="74" rx="22"/></clipPath>
  </defs>`;
  const wrap = (s, i) => `<g data-room="${i}" transform="translate(${i * RW} 0)">${s}<g class="decor-layer" data-decor="${i}"></g><g class="keys" data-keys="${i}"></g><g class="messes" data-mess="${i}"></g><g class="trail" data-trail="${i}"></g><g class="lockslot" data-lockslot="${i}"></g></g>`;
  const home = [sala(F), cozinha(), banheiro(), quarto(F), escritorio(F), quintal(F), sotao(F)].map((s, i) => wrap(s, i)).join('');
  const vilaRoom = wrap(vila(F), 7) + vilaRooms(KIT, F).map((s, k) => wrap(s, 22 + k)).join('');
  const beach = [...beachInside(KIT, F), ...beachOutside(KIT, F)].map((s, k) => wrap(s, LOCATIONS.praia.first + k)).join('');
  const luciaHouse = luciaRooms(KIT, F).map((s, k) => wrap(s, LOCATIONS.lucia.first + k)).join('');
  const silvanaHouse = silvanaRooms(KIT, F).map((s, k) => wrap(s, LOCATIONS.silvana.first + k)).join('');
  const fabrica = fabricaRooms(KIT, F).map((s, k) => wrap(s, LOCATIONS.fabrica.first + k)).join('');
  const fabOff = F.fab && F.fab.phase === 'ferias' ? ' class="fb-off"' : '';
  return `<style>${SCENE_CSS}${CAT_CSS}${BEACH_IN_CSS}${BEACH_OUT_CSS}${LUCIA_CSS}${SILVANA_CSS}${VILA_CSS}${FABRICA_CSS}</style>${defs}${outside()}` +
    `<g data-loc="casa">${home}</g><g data-loc="vila">${vilaRoom}</g><g data-loc="praia">${beach}</g><g data-loc="lucia">${luciaHouse}</g><g data-loc="silvana">${silvanaHouse}</g><g data-loc="fabrica"${fabOff}>${fabrica}<g class="fb-runner-layer"></g></g><g id="cats"></g>` +
    `<g data-loc="casa">${frame(0, 7)}</g><g data-loc="vila">${[7, 22, 23].map((i) => `<g data-vframe="${i}">${frame(i, 1, '#4A3470', '#3A2858', '#F3E1CF', '#E2C8AF', '#B9A3D6')}</g>`).join('')}</g>` +
    `<g data-loc="praia">${frame(8, 6, '#8A929C', '#737B86', '#F4F1EC', '#E2DDD5', '#C9C2B6')}</g>` +
    `<g data-loc="lucia">${frame(14, 4, '#56657A', '#46536A', '#F4F1EC', '#E2DDD5', '#C9C2B6')}</g>` +
    `<g data-loc="silvana">${frame(18, 4, '#B8603A', '#9C4E2E', '#F6EEDF', '#E6D8C2', '#CDB99C')}</g>` +
    `<g data-loc="fabrica">${frame(24, 3, '#2F6FA8', '#255A8A', '#FFFFFF', '#DCEAF4', '#BFD6E6')}</g>`;
}

// kit de desenho para os cômodos que moram em outros arquivos (Casa de Praia)
export const KIT = { r, c, e, p, line, txt, slot, ctr, inside, door, toy, base, woodFloor, tileFloor, plant, rug, rng, starPath, sparkle, bulbs: bulbsOnCurve, RW, RH, FLOOR };

// ---------- pistas no chão ----------
const TRAIL_KINDS = ['boots', 'glitter', 'candy', 'snow', 'cookie'];
function trailItem(kind, x, y, rot, i) {
  switch (kind) {
    case 'boots':
      return `<g transform="translate(${x} ${y}) rotate(${rot})" opacity=".75">${e(i % 2 ? 5 : -5, 0, 6.5, 4, '#D9263D')}${c(i % 2 ? 13 : 3, -2, 2.8, '#D9263D')}</g>`;
    case 'glitter':
      return sparkle(x, y, 8, '#F2C14E') + sparkle(+x + 12, y - 7, 4, '#FFE66D');
    case 'candy':
      return `<g transform="translate(${x} ${y}) rotate(${rot})">${p('M-11 -5 L-6 0 L-11 5 Z', '#D9263D')}${p('M11 -5 L6 0 L11 5 Z', '#D9263D')}${c(0, 0, 6.5, '#FFFFFF')}${line('M-4 -4 L4 4 M-5 1 L1 5 M-1 -5 L5 -1', '#D9263D', 1.8)}</g>`;
    case 'snow':
      return snowflakeIcon(+x, +y, 8, '#FFFFFF', 2.6) + c(x, y, 2.2, '#9BD3F2');
    default:
      return c(x, y, 3.6, '#B87A3A') + c(+x + 7, +y + 2, 2.4, '#D99A55') + c(+x - 5, +y + 4, 2, '#B87A3A');
  }
}

export function trailSVG(day, targetX) {
  const kind = TRAIL_KINDS[day % TRAIL_KINDS.length];
  const rnd = rng(day * 97 + 13);
  const startX = targetX > RW / 2 ? 60 : RW - 60;
  const n = 7;
  let s = '';
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const x = startX + (targetX - startX) * t + (rnd() - 0.5) * 14;
    const y = 512 - t * 70 + (i % 2 ? 7 : -7);
    const rot = targetX > startX ? 0 : 180;
    s += trailItem(kind, x.toFixed(1), y.toFixed(1), rot + (rnd() - 0.5) * 30, i);
  }
  return s;
}

// ---------- bagunça (a Charllotte bagunça a casa de noite) ----------
const tp = (d) => line(d, '#FFFFFF', 8) + line(d, '#E6EEF5', 2, 'opacity=".8"');
export const MESS = [
  { id: 'tpTree', room: 0, x: 380, y: 230, svg: tp('M300 168 Q340 200 380 176 Q420 152 452 196') + tp('M278 268 Q330 306 382 276 Q440 246 482 296') + c(470, 300, 12, '#FFFFFF') + c(470, 300, 4, '#DDE9F0') },
  { id: 'books', room: 0, x: 950, y: 438, svg: `<g transform="rotate(-12 930 438)">${r(904, 428, 52, 14, '#3E7CE0', 3)}</g>${r(940, 440, 48, 12, '#F2C14E', 3)}<g transform="rotate(18 990 430)">${r(966, 422, 46, 13, '#D9263D', 3)}</g>` },
  { id: 'cushionFloor', room: 0, x: 1040, y: 452, svg: `<g transform="rotate(-18 1040 452)">${r(1010, 426, 62, 52, '#D9263D', 16)}${snowflakeIcon(1041, 452, 12)}</g>` },
  { id: 'candy', room: 0, x: 570, y: 484, svg: trailItem('candy', 540, 478, 20, 0) + trailItem('candy', 584, 492, -30, 1) + trailItem('candy', 612, 476, 60, 2) },
  { id: 'garland', room: 0, x: 220, y: 446, svg: line('M180 448 Q196 430 212 448 Q228 466 244 446 Q258 430 270 450 Q250 468 226 452 Q206 440 190 458', '#2FA35F', 7) + c(196, 440, 4, '#D9263D') + c(236, 458, 4, '#F2C14E') + c(262, 444, 4, '#D9263D') },
  { id: 'cereal', room: 1, x: 330, y: 460, svg: `<g transform="rotate(-70 300 452)">${r(280, 430, 36, 48, '#FFC93C', 4)}${r(280, 442, 36, 12, '#E74C3C')}</g>` + [[330, 470], [346, 458], [360, 474], [376, 462], [352, 486], [392, 478], [320, 488]].map(([x, y]) => c(x, y, 5, 'none', 'stroke="#F2B705" stroke-width="3.5"')).join('') },
  { id: 'banana', room: 1, x: 620, y: 452, svg: p('M600 452 Q620 430 642 448 Q624 444 612 458 Z', '#FFD43B') + p('M612 456 Q606 476 594 474 Q604 462 606 452 Z', '#F2C14E') + p('M628 450 Q648 464 646 476 Q636 466 624 456 Z', '#F2C14E') },
  { id: 'hands', room: 1, x: 760, y: 200, svg: [[740, 188], [784, 206]].map(([x, y]) => `<g opacity=".9">${e(x, y, 10, 12, '#FFFFFF')}${[-8, -3, 2, 7].map((dx) => e(x + dx, y - 15, 2.6, 6, '#FFFFFF')).join('')}${e(x + 11, y - 3, 2.6, 6, '#FFFFFF', `transform="rotate(50 ${x + 11} ${y - 3})"`)}</g>`).join('') },
  { id: 'pot', room: 1, x: 800, y: 476, svg: r(776, 462, 48, 30, '#9AA7B4', 6) + e(800, 462, 26, 6, '#B8C6D3') + `<g transform="rotate(-20 846 488)">${e(846, 488, 22, 6, '#B8C6D3')}${c(846, 484, 3, '#555')}</g>` },
  { id: 'tpFloor', room: 2, x: 660, y: 434, svg: tp('M560 426 Q590 446 620 428 Q650 412 680 434 Q710 452 742 432') + c(756, 428, 15, '#FFFFFF') + c(756, 428, 5, '#DDE9F0') },
  { id: 'ducks', room: 2, x: 452, y: 462, svg: [[410, 452, 1], [452, 474, 0.9], [500, 458, 1.1]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})">${e(0, 0, 12, 8, '#FFD43B')}${c(7, -11, 7, '#FFD43B')}${p('M13 -11 L20 -9 L13 -7 Z', '#FF8C42')}${c(9, -13, 1.5, '#333')}</g>`).join('') },
  { id: 'paste', room: 2, x: 860, y: 292, svg: line('M836 282 Q834 270 846 272 M874 272 Q886 270 884 282 M836 300 Q860 322 884 300', '#7FD6C4', 6) + line('M836 300 Q860 322 884 300', '#FFFFFF', 2) },
  { id: 'towelFloor', room: 2, x: 940, y: 452, svg: p('M900 462 Q904 432 940 438 Q976 430 982 458 Q960 474 930 470 Q910 472 900 462 Z', '#FFD166') + line('M912 452 Q940 446 970 456', '#F4A259', 4) },
  { id: 'clothes', room: 3, x: 520, y: 454, svg: `<g transform="rotate(-10 490 450)">${p('M466 436 L480 430 L500 430 L514 436 L522 452 L510 456 L508 472 L472 472 L470 456 L458 452 Z', '#5DADE2')}</g>` + `<g transform="rotate(14 566 462)">${p('M548 444 L584 444 L588 484 L572 484 L566 460 L560 484 L544 484 Z', '#9B59B6')}</g>` },
  { id: 'pillowFloor', room: 3, x: 360, y: 446, svg: `<g transform="rotate(12 360 446)">${r(318, 426, 84, 40, '#FFFFFF', 16)}${r(318, 452, 84, 14, '#E6E1F5', 7)}</g>` },
  { id: 'blocksFloor', room: 3, x: 740, y: 456, svg: `<g transform="rotate(-14 712 452)">${r(698, 438, 28, 28, '#E74C3C', 4)}</g>${r(732, 448, 28, 28, '#3E7CE0', 4)}<g transform="rotate(22 782 458)">${r(768, 444, 28, 28, '#F2C14E', 4)}</g>` },
  { id: 'sockLights', room: 3, x: 400, y: 104, svg: '<g transform="translate(150 22)">' + p('M244 66 L258 66 L258 98 Q258 108 268 108 L272 108 Q278 108 278 114 Q278 120 270 120 L254 120 Q244 120 244 108 Z', '#2FA35F') + r(242, 62, 18, 8, '#FFFFFF', 3) + '</g>' },
  { id: 'snowballs', room: 5, x: 606, y: 472, svg: c(590, 478, 14, '#FFFFFF', 'stroke="#D6E8F5" stroke-width="2"') + c(618, 480, 13, '#FFFFFF', 'stroke="#D6E8F5" stroke-width="2"') + c(604, 458, 12, '#FFFFFF', 'stroke="#D6E8F5" stroke-width="2"') },
  { id: 'scarf', room: 5, x: 790, y: 270, svg: p('M770 246 L812 246 L812 260 L800 260 L800 300 L786 300 L786 260 L770 260 Z', '#3E7CE0') + line('M788 300 v8 M794 300 v8 M798 300 v8', '#3E7CE0', 2) + r(770, 250, 42, 4, '#FFFFFF') },
  { id: 'mittens', room: 5, x: 210, y: 478, svg: `<g transform="rotate(-20 196 478)">${r(184, 462, 24, 32, '#D9263D', 10)}${e(184, 474, 6, 9, '#D9263D')}${r(184, 488, 24, 7, '#FFFFFF', 3)}</g><g transform="rotate(25 232 482)">${r(220, 466, 24, 32, '#D9263D', 10)}${e(246, 478, 6, 9, '#D9263D')}${r(220, 492, 24, 7, '#FFFFFF', 3)}</g>` },
  { id: 'baubles', room: 6, x: 606, y: 462, svg: [[580, 462, '#D9263D'], [606, 476, '#F2C14E'], [632, 458, '#3E7CE0'], [656, 474, '#FF6FA3']].map(([x, y, col]) => c(x, y, 10, col) + c(x - 3, y - 3, 3, '#fff', 'opacity=".7"')).join('') },
  { id: 'tinsel', room: 6, x: 330, y: 456, svg: line('M290 456 Q302 440 316 456 Q330 472 344 454 Q356 440 370 458', '#FFD23F', 8) + line('M290 456 Q302 440 316 456 Q330 472 344 454 Q356 440 370 458', '#FFF4B0', 2, 'stroke-dasharray="3 5"') },
  { id: 'papers', room: 4, x: 690, y: 474, svg: `<g transform="rotate(-14 668 470)">${r(650, 458, 38, 26, '#FFFFFF', 1, 'stroke="#DDD" stroke-width="1"')}${line('M656 466 L682 466 M656 472 L678 472', '#9AA7B4', 1.5)}</g>` +
    `<g transform="rotate(18 712 480)">${r(694, 468, 36, 24, '#FFFFFF', 1, 'stroke="#DDD" stroke-width="1"')}${line('M700 476 L724 476 M700 482 L718 482', '#9AA7B4', 1.5)}</g>` },
  { id: 'markers', room: 4, x: 420, y: 486, svg: [[396, 480, -20, '#2E5BD6'], [420, 492, 15, '#E0213B'], [446, 482, 50, '#1FA35A']].map(([x, y, a, col]) => `<g transform="rotate(${a} ${x} ${y})">${r(x - 14, y - 3, 22, 7, col, 3)}${r(x + 8, y - 2, 6, 5, '#FFFFFF', 2)}</g>`).join('') },
  { id: 'lightsBox', room: 6, x: 960, y: 452, svg: r(930, 440, 60, 36, '#C9A06A', 4) + line('M900 470 Q920 440 944 460 Q966 480 988 452 Q1004 432 1020 462', '#3F3A5A', 2.5) + [[920, 452, '#FF5C7A'], [948, 462, '#FFE66D'], [976, 466, '#5DADE2'], [1004, 446, '#7CF29C']].map(([x, y, col]) => e(x, y, 4, 6, col)).join('') },
  // Casa de Praia
  ...BEACH_IN_MESS, ...BEACH_OUT_MESS, ...LUCIA_MESS, ...SILVANA_MESS,
];

export function messSVG(item) {
  return `<g class="mess" data-mess-id="${item.id}">${item.svg}</g>`;
}
