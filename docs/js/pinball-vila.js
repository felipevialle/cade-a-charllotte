// Pinball da Vila das Abóboras: a segunda mesa da máquina do sótão. A mesa é o mapa da Vila visto de cima, de noite,
// flutuando nas nuvens. O motor (física, flippers, toque, mola, cartões) é o mesmo da mesa de Natal (pinball.js),
// copiado aqui para a mesa de Natal, que ela já conhece, nunca quebrar.
// Peças: abóboras da Praça (rebatedores), xilofone de ossinhos do Coreto (toca Jingle Bells), Morro Caracol (pista de gelo
// em caracol), casinha de pernas de galinha (3 batidas → palavras mágicas → porta aberta → bolinhas-biscoito), máquina de
// brinquedos da Oficina (prêmio surpresa), morceguinhos travessos (levam a bolinha para outro lugar), Lanterninha (devolve a
// bolinha que cai pela esquerda), casa do Ossinho (pedidos de 30 segundos) e a Noite de Natal (trenó + estrela do Jack).
// A Charllotte se esconde em 5 lugares: acertar acha, mirar na câmera fotografa.
// A Vovó Yaga só aparece se ela já conheceu a vovó na Praça (yaga = 'met'); sem a Baba Yaga (Área dos pais), a casinha
// vira a abóbora gigante. O Ossinho narra com a roupa que ela escolheu no cabideiro.
import { CATS, catPortrait } from './cats.js';
import { ossinhoSVG, OSSINHO_LINES } from './ossinho.js';
import { charllotte } from './charllotte.js';
import { avatarPortrait } from './avatar.js';
import { yagaSVG, yagaFace, hutSVG, HUT, YAGA_CSS, cookieSVG } from './yaga-art.js';
import { MAGIC_WORDS } from './yaga.js';
import { OF_TOYS, ofToySVG } from './vila-rooms.js';
import { sleighSVG, jackStarSVG, starD } from './natal-art.js';
import { playXylo, freqOf } from './audio.js';
import { bordoes, nomeDe } from './ontologia.js';

const r = (x, y, w, h, f, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''} fill="${f}" ${extra}/>`;
const c = (cx, cy, rad, f, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${f}" ${extra}/>`;
const e = (cx, cy, rx, ry, f, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const p = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const line = (d, col, w = 2, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const FONT = 'Fredoka, Arial Rounded MT Bold, Arial, sans-serif';
const T = (x, y, s, size, fill, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="middle" font-family="${FONT}" font-weight="700" ${extra}>${s}</text>`;
const place = (svgStr, x, y, w, h, extra = '') => svgStr.replace('<svg ', `<svg x="${x}" y="${y}" width="${w}" height="${h}" ${extra} `);
const box = (vb, inner) => `<svg viewBox="${vb}" aria-hidden="true">${inner}</svg>`;
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (list) => list[Math.floor(Math.random() * list.length)];
const fmt = (n) => Math.round(n).toLocaleString('pt-BR');
// a luz vem do alto da mesa, à esquerda: as sombras caem para baixo e à direita (roxo da noite)
const SH = '#160E2E';
const op = (o) => `opacity="${o}"`;
const standee = (x, y, w) => e(x + w * 0.3, y + 4, w * 0.55, 5, SH, op(0.28)) +
  e(x, y + 1.6, w * 0.42, 4.6, '#8C6418') + e(x, y, w * 0.42, 4.2, 'url(#pvBase)') + e(x - w * 0.12, y - 1.2, w * 0.18, 1.3, '#FFF3C4', op(0.8));
// bengala de abóbora (postes e guias): branca com listras laranja
const cane = (d, w = 6) => `<path d="${d}" fill="none" stroke="#FFF4E0" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="${d}" fill="none" stroke="#FF8C1A" stroke-width="${w}" stroke-linecap="butt" stroke-dasharray="4 5"/>`;
const caneSh = (d, w = 6, dx = 3, dy = 5) => line(d, SH, w + 2, `${op(0.26)} transform="translate(${dx} ${dy})"`) + cane(d, w);

// ======================= a mesa (coordenadas lógicas; o mesmo tamanho da mesa de Natal) =======================
const W = 420;
const H = 780;
const GH = 150;
const BR = 9;
const DT = 1 / 600;
const VMAX = 2300;
const TAU = Math.PI * 2;
const ARC = { x: 210, y: 232, r: 196 };
const LANES = [115, 161, 207, 253, 299];
const LANE_Y = 128;
const FL_REST = 0.5;
const FL_UP = -0.45;
const PLUNGER_Y = 752;

const S = (ax, ay, bx, by, o = {}) => ({ a: [ax, ay], b: [bx, by], e: 0.45, r: 0, ...o });
const poly = (pts, o = {}) => pts.slice(1).map((q, i) => S(pts[i][0], pts[i][1], q[0], q[1], o));
function arcPts(n) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const a = Math.PI + (Math.PI * i) / n;
    pts.push([ARC.x + ARC.r * Math.cos(a), ARC.y + ARC.r * Math.sin(a)]);
  }
  return pts;
}
const gateN = (() => { const dx = 372 - 406; const dy = 240 - 218; const L = Math.hypot(dx, dy); return [dy / L, -dx / L].map((v) => -v); })();

function buildSegs() {
  const segs = [
    ...poly([[14, 820], ...arcPts(30), [406, 820]], { e: 0.4 }),
    S(372, 240, 372, 820, { r: 2, e: 0.3 }), // parede da canaleta da mola
    S(406, 218, 372, 240, { oneWay: gateN, e: 0.3, r: 1 }), // portinha: só deixa a bola sair da canaleta
    S(26, 165, 62, 206, { r: 3, e: 0.5 }), // bengala que desvia a bola lá em cima
    ...[92, 138, 184, 230, 276, 322].map((x) => S(x, 112, x, 140, { r: 3, e: 0.5 })), // divisões do xilofone do Coreto
    ...poly([[14, 292], [30, 298], [30, 334], [14, 340]], { tag: 'janela', e: 0.4 }), // janela da Oficina
    ...poly([[14, 452], [32, 458], [32, 494], [14, 500]], { tag: 'camera', e: 0.4 }),
    ...poly([[48, 398], [71, 382], [94, 398], [94, 432], [48, 432], [48, 398]], { tag: 'hut', e: 0.45 }), // casinha (ou abóbora gigante)
    ...poly([[190, 352], [222, 452], [158, 452], [190, 352]], { tag: 'tree', e: 0.45 }), // árvore torta
    // rebatedores (com os morceguinhos de cachecol)
    S(64, 566, 104, 654, { tag: 'slingL', kick: 360, e: 0.5 }), S(64, 566, 64, 626, { e: 0.3 }), S(64, 626, 104, 654, { e: 0.3 }),
    S(322, 566, 282, 654, { tag: 'slingR', kick: 360, e: 0.5 }), S(322, 566, 322, 626, { e: 0.3 }), S(322, 626, 282, 654, { e: 0.3 }),
    // guias que levam a bola para os flippers
    ...poly([[40, 556], [40, 640], [110, 684]], { r: 2.5, e: 0.3 }),
    ...poly([[346, 556], [346, 640], [276, 684]], { r: 2.5, e: 0.3 }),
    // à direita, a bengalinha que tampa o ralo (ajuda); à esquerda quem ajuda é a Lanterninha
    S(372, 540, 344, 558, { r: 3, e: 0.4, help: true }),
  ];
  const plunger = S(372, PLUNGER_Y, 406, PLUNGER_Y, { e: 0.05, plunger: true });
  segs.push(plunger);
  return { segs, plunger };
}

const BUMPERS = [
  { x: 138, y: 222, r: 20, tag: 'b0' },
  { x: 242, y: 214, r: 20, tag: 'b1' },
  { x: 190, y: 282, r: 20, tag: 'b2' },
];
const MORRO = { x: 320, y: 232, r: 26 };
const PUMPKIN = { x: 318, y: 452, r: 18 };
const CIRCS = [
  ...BUMPERS.map((b) => ({ ...b, e: 0.6, kick: 420, kickMin: 5 })),
  { ...MORRO, tag: 'morro', e: 0.45 },
  { ...PUMPKIN, tag: 'pumpkin', e: 0.45 },
];
const SINKS = [
  { x: 64, y: 250, r: 12, tag: 'oficina', hold: 1.2, eject: [230, -150] }, // máquina de brinquedos da Oficina
  { x: 118, y: 488, r: 12, tag: 'oss', hold: 1.1, eject: [90, -320] }, // porta da casa do Ossinho (pedidos)
];
const DOOR = { x: 71, y: 447, r: 12, tag: 'door', hold: 1.8, eject: [60, 200] }; // a porta da casinha, quando abre
// onde a Charllotte espia (a âncora fica na beirada do esconderijo)
const SPOTS = {
  hut: { x: 44, y: 374, lamp: [71, 404] },
  pumpkin: { x: 318, y: 436, lamp: [318, 452] },
  morro: { x: 320, y: 218, lamp: [320, 232] },
  janela: { x: 34, y: 314, lamp: [22, 316] },
  tree: { x: 228, y: 424, lamp: [190, 410] },
};
const SPOT_IDS = Object.keys(SPOTS);
const HELP = [
  { g: 1040, jack: 1, save: 6, camera: 16, lant: 22, pedido: 30 },
  { g: 900, jack: 2, save: 8, camera: 20, lant: 15, pedido: 36 },
  { g: 760, jack: 3, save: 10, camera: 26, lant: 9, pedido: 42 },
];
const STAR_INS = [193, 588];
const JSTAR = [210, 66]; // a estrela do Jack, no alto da mesa (acende na Noite de Natal)
const LANT = { x: 27, y0: 626, y1: 664, tail: [24, 748] }; // a Lanterninha, no ralo da esquerda
const OSS_LAMPS = Array.from({ length: 7 }, (_, i) => [91 + i * 9, 514]);
const KNOCK_LAMPS = [[55, 446], [71, 451], [87, 446]];

// ======================= pista de gelo do Morro Caracol =======================
// Um trilho por cima da mesa: a boca fica embaixo do Morro; a pista sobe pela frente, dá a volta no Morro em caracol
// (esquerda, alto, direita), desce colada na parede da direita e solta a bolinha na pista do flipper direito.
const RAMP_IN = { x: 346, y: 300, r: 14 };
const RAMP_OUT = [333, 566];
const RAMP_HMAX = 28;
const RAMP_V = 500;
const RAMP_SEGS = [
  [[346, 300], [326, 298], [292, 290], [278, 262]],
  [[278, 262], [266, 236], [274, 202], [298, 190]],
  [[298, 190], [320, 180], [352, 182], [365, 206]],
  [[365, 206], [377, 228], [370, 262], [370, 300]],
  [[370, 300], [370, 380], [372, 460], [372, 500]],
  [[372, 500], [372, 530], [356, 552], [333, 564]],
];
function smooth(a, b, x) { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
const RAMP = (() => {
  const raw = [];
  RAMP_SEGS.forEach(([a, b, k, d], si) => {
    for (let i = si ? 1 : 0; i <= 40; i++) {
      const t = i / 40; const u = 1 - t;
      raw.push([u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * k[0] + t * t * t * d[0],
        u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * k[1] + t * t * t * d[1]]);
    }
  });
  const acc = [0];
  for (let i = 1; i < raw.length; i++) acc.push(acc[i - 1] + Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1]));
  const len = acc[acc.length - 1];
  const step = 4;
  const pts = [];
  let j = 0;
  for (let s = 0; s <= len + 0.01; s += step) {
    while (j < acc.length - 2 && acc[j + 1] < s) j++;
    const f = Math.min(1, (s - acc[j]) / ((acc[j + 1] - acc[j]) || 1));
    const x = raw[j][0] + (raw[j + 1][0] - raw[j][0]) * f;
    const y = raw[j][1] + (raw[j + 1][1] - raw[j][1]) * f;
    const q = s / len;
    pts.push({ x, y, h: RAMP_HMAX * smooth(0, 0.16, q) * (1 - smooth(0.84, 1, q)) });
  }
  pts.forEach((q, i) => {
    const a = pts[Math.max(0, i - 1)]; const b = pts[Math.min(pts.length - 1, i + 1)];
    q.ang = Math.atan2(b.y - a.y, b.x - a.x);
  });
  return { pts, len, step };
})();
const shadowOf = (x, y, h) => [x + 0.35 * h, y + 1.05 * h];

// ======================= pedidos do Ossinho (30 s cada; os cumpridos ficam salvos) =======================
// Quando ela cumpre todos, a casa do Ossinho acende a Noite de Natal. Depois da Noite de Natal, os pedidos recomeçam.
const MISSIONS = [
  { id: 'xilo', icon: '🦴', goal: 3, ask: 'Toque 3 notas no xilofone de ossinhos lá em cima!' },
  { id: 'morro', icon: '⛰️', goal: 1, ask: 'Escorregue na pista de gelo do Morro Caracol!' },
  { id: 'casinha', icon: '🚪', goal: 3, ask: { met: 'Bata 3 vezes na casinha da Vovó Yaga!', hut: 'Bata 3 vezes na casinha de pernas de galinha!', off: 'Bata 3 vezes na abóbora gigante!' } },
  { id: 'oficina', icon: '🛠️', goal: 1, ask: 'Leve a bolinha até a máquina de brinquedos da minha Oficina!' },
  { id: 'abobora', icon: '🎃', goal: 8, ask: 'Acerte as abóboras da Praça 8 vezes!' },
  { id: 'morcego', icon: '🦇', goal: 1, ask: 'Olha um morceguinho! Deixe ele pegar carona com a bolinha!' },
  { id: 'acha', icon: '🔍', goal: 1, ask: 'Ache a Charllotte escondida na mesa!' },
];
const MISSION_IDS = MISSIONS.map((m) => m.id);

// Jingle Bells nos ossinhos (domínio público): cada nota nova do xilofone toca o pedaço seguinte, sempre em ordem.
// [nota, duração em colcheias]. O 5º pedaço é o fim da música (todos os ossinhos acesos).
const BEAT = 0.26;
const JINGLE = [
  [['E5', 1], ['E5', 1], ['E5', 2]],
  [['E5', 1], ['E5', 1], ['E5', 2]],
  [['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5]],
  [['E5', 4]],
  [['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5], ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5], ['E5', 1], ['D5', 1], ['D5', 1], ['E5', 1], ['D5', 2], ['G5', 2]],
];
function playChunk(i) {
  let t = 0;
  (JINGLE[i] || JINGLE[0]).forEach(([n, d]) => { playXylo(freqOf(n), t, d * BEAT * 0.9); t += d * BEAT; });
}
// cada ossinho do xilofone tem uma cor (como o xilofone do Coreto)
const BONE_COLS = ['#E0213B', '#FF8C1A', '#FFD23F', '#3FB56A', '#3E7CE0'];

// ======================= desenhos =======================
const CAT = (id) => CATS.find((k) => k.id === id);
const KIT = { r, c, e, p, line, starPath: (cx, cy, R, ri) => starD(cx, cy, R, ri) };

// morceguinho de cachecol (base em 0,0; ~52 de largura): nos rebatedores e voando pela mesa
function miniBat(col, flap = false) {
  const wing = `${p('M-3 -14 Q-13 -27 -27 -19 Q-21 -16 -23 -11 Q-15 -15 -12 -9 Q-8 -14 -3 -11 Z', '#3A2E50')}${p('M3 -14 Q13 -27 27 -19 Q21 -16 23 -11 Q15 -15 12 -9 Q8 -14 3 -11 Z', '#3A2E50')}`;
  return `<g class="${flap ? 'pv-flap' : 'pv-wing'}">${wing}</g>` +
    e(0, -12, 8, 10, '#4A3A66') + p('M-6 -19 L-5 -26 L-1 -21 Z M6 -19 L5 -26 L1 -21 Z', '#4A3A66') + p('M-5 -20 L-4.5 -24 L-2 -21 Z M5 -20 L4.5 -24 L2 -21 Z', '#F4A6B8') +
    c(-3, -14, 2.5, '#FFE066') + c(3, -14, 2.5, '#FFE066') + c(-2.5, -13.6, 1.1, '#2B2340') + c(3.5, -13.6, 1.1, '#2B2340') +
    p('M-3 -9 Q0 -6 3 -9 Z', '#D9263D') + p('M-1.6 -9 L-1 -7.4 L-.4 -9 Z M.4 -9 L1 -7.4 L1.6 -9 Z', '#FFFFFF') + r(-8, -5, 16, 4, col, 2) + r(3, -4, 4, 7, col, 2);
}
// a Lanterninha (cobrinha da Vila) de cabeça para cima, com a pontinha do rabo acesa (abóbora)
function lantHeadSVG() {
  return e(0, 2, 15, 12, '#FF9F2E') + c(-5, -3, 4.6, '#FFFFFF') + c(5, -3, 4.6, '#FFFFFF') + c(-4.4, -2.6, 2.3, '#2B2340') + c(5.6, -2.6, 2.3, '#2B2340') +
    c(-3.6, -3.8, 0.9, '#FFFFFF') + c(6.4, -3.8, 0.9, '#FFFFFF') + line('M-5 7 Q0 10 5 7', '#5A2A00', 1.6) + e(-9, 4, 3, 2, '#FF8FA3', op(0.6)) + e(9, 4, 3, 2, '#FF8FA3', op(0.6));
}
// o Ossinho (com a roupa que ela escolheu no cabideiro): o desenho inteiro tem os pés em (0,0)
const ossBody = (look) => ossinhoSVG(look || undefined);
function makePortraits(o) {
  const look = o.ossLook;
  return {
    charllotte: () => box('-56 -176 112 120', charllotte({ body: false, arms: 'wave', mouth: 'open', eyes: 'happy' })),
    jack: () => catPortrait(CAT('jack')),
    ossinho: () => `<svg viewBox="-80 -300 160 160" aria-hidden="true">${ossBody(look)}</svg>`,
    yaga: () => yagaFace('happy'),
    lanterninha: () => box('-20 -16 40 32', lantHeadSVG()),
    morcego: () => box('-30 -30 60 40', miniBat('#E0213B')),
    eu: () => (o.look ? box('-70 -262 140 140', avatarPortrait(o.look, { wave: false })) : box('-56 -176 112 120', charllotte({ body: false, arms: 'wave', mouth: 'open', eyes: 'happy' }))),
    biscoito: () => box('-14 -14 28 28', cookieSVG(0, 0, 12)),
  };
}

function pumpkinBumper(b) {
  const { x, y } = b;
  const R = b.r;
  return e(x + 7, y + 11, R + 3, R * 0.85, SH, op(0.3)) +
    e(x, y + 6, R + 3, R * 0.9 + 2, '#4A3A6E') + e(x, y + 4.4, R + 3, R * 0.9 + 1.5, '#C9C2DE') +
    c(x, y, R + 1.5, '#FFF4E0') + c(x, y, R - 1.5, 'url(#pvPump)') +
    line(`M${x - 8} ${y - 15} Q${x - 15} ${y} ${x - 8} ${y + 15}`, '#C25E00', 1.5, op(0.55)) + line(`M${x + 8} ${y - 15} Q${x + 15} ${y} ${x + 8} ${y + 15}`, '#C25E00', 1.5, op(0.55)) +
    p(`M${x - 9} ${y - 4} L${x - 4} ${y - 10} L${x - 2} ${y - 2} Z M${x + 9} ${y - 4} L${x + 4} ${y - 10} L${x + 2} ${y - 2} Z`, '#5A2A00') +
    p(`M${x - 9} ${y + 3} Q${x} ${y + 13} ${x + 9} ${y + 3} Q${x} ${y + 8} ${x - 9} ${y + 3} Z`, '#5A2A00') +
    r(x - 2.5, y - R - 3, 5, 7, '#2FA35F', 2) + p(`M${x + 2} ${y - R - 1} Q${x + 9} ${y - R - 7} ${x + 11} ${y - R}`, 'none', 'stroke="#3FC46F" stroke-width="1.6" stroke-linecap="round"') +
    e(x - 7, y - 9, 4, 2.4, '#FFFFFF', `opacity=".6" transform="rotate(-30 ${x - 7} ${y - 9})"`);
}

function slingSVG(left) {
  const pts = left ? [[64, 566], [64, 626], [104, 654]] : [[322, 566], [322, 626], [282, 654]];
  const d = `M${pts[0]} L${pts[1]} L${pts[2]} Z`;
  const cx = left ? 78 : 308;
  return p(d, SH, `${op(0.28)} transform="translate(6 9)" stroke="${SH}" stroke-width="4" stroke-linejoin="round"`) +
    p(d, '#3A2466', 'transform="translate(0 5)" stroke="#3A2466" stroke-width="3" stroke-linejoin="round"') +
    p(d, '#E6D8F5', 'stroke="#7B4FC0" stroke-width="3" stroke-linejoin="round"') +
    line(`M${pts[0]} L${pts[2]}`, '#FFFFFF', 5) + line(`M${pts[0]} L${pts[2]}`, '#FF8C1A', 2) +
    e(cx + 6, 627, 13, 3.2, SH, op(0.25)) +
    `<g class="pv-batsling" data-side="${left ? 'L' : 'R'}"><g transform="translate(${cx} 624)">${miniBat(left ? '#3FB56A' : '#E0213B')}</g></g>`;
}

// máquina de brinquedos da Oficina (vista de cima; a bolinha entra pelo funil) e a janela na parede
function oficinaSVG() {
  return r(52, 252, 40, 52, SH, 6, op(0.28)) +
    r(44, 248, 40, 46, '#7B4FC0', 6) + r(44, 248, 12, 46, '#9B6FE0', 5, op(0.6)) + r(44, 286, 40, 8, '#5B3B8C', 3) +
    c(78, 270, 8, '#F2C14E', 'stroke="#C99400" stroke-width="2" stroke-dasharray="3 2.4"') + c(78, 270, 3, '#C99400') +
    c(52, 280, 5.5, '#D4CFEA', 'stroke="#8E84B0" stroke-width="1.6" stroke-dasharray="2.4 2"') +
    r(58, 280, 14, 8, '#2B2340', 2) + r(60, 282, 10, 4, '#FFE066', 1, 'class="pv-blink"') +
    e(64, 250, 16, 7, '#4A3A66') + e(64, 249, 14, 5.6, '#F2C14E') + e(64, 250, 10.5, 4.4, '#2A1E40') + e(64, 251, 8, 3, '#120A20') +
    r(76, 236, 8, 14, '#5E4B76', 2) + e(80, 236, 5, 2, '#F2F0FF') + c(83, 229, 3, '#E6E3F4', op(0.6)) + c(86, 222, 4, '#E6E3F4', op(0.45)) +
    r(38, 222, 52, 12, '#2A1E40', 4) + r(38, 221, 52, 11, '#5B3B8C', 4, 'stroke="#FF8C1A" stroke-width="1"') + T(64, 230, 'OFICINA', 7.6, '#FFE9B0');
}
function janelaSVG() {
  return r(18, 297, 16, 46, SH, 3, op(0.24)) +
    r(14, 292, 16, 48, '#5B3B8C', 3) + r(16, 296, 12, 40, '#FFD27A', 2) + c(22, 312, 12, '#FFE9A8', op(0.35)) +
    line('M22 296 L22 336 M16 316 L28 316', '#B5722E', 1.8) + r(14, 336, 18, 5, '#FFF4E0', 2) +
    c(18, 334, 2.2, '#E0213B') + c(23, 333, 2.2, '#F2C14E') + c(28, 334, 2.2, '#E0213B');
}
function cameraSVG() {
  // virada para dentro da mesa (fica na parede da esquerda)
  return r(18, 462, 20, 40, SH, 4, op(0.28)) +
    r(14, 456, 20, 38, '#3A3F4A', 4) + r(28, 456, 6, 38, '#5A6170', 3, op(0.6)) + r(18, 450, 10, 8, '#3A3F4A', 2) +
    c(34, 475, 10, '#5A6170', 'stroke="#C9CED6" stroke-width="2"') + c(34, 475, 5.5, '#1E2B4A') + c(32, 473, 1.8, '#9FD3FF') + r(16, 460, 7, 5, '#FFF6C9', 1);
}
// a árvore torta da Praça (com luzinhas e estrela)
function treeSVG() {
  const lights = [[176, 432, '#FFD23F'], [198, 418, '#E0213B'], [182, 400, '#3E7CE0'], [204, 390, '#FFD23F'], [188, 378, '#3FB56A'], [200, 444, '#E0213B']];
  return p('M200 368 L240 472 L168 472 Z', SH, op(0.22)) +
    e(190, 458, 34, 8, '#FFFFFF') + e(184, 455, 18, 4, '#FFFFFF', op(0.9)) +
    line('M192 458 Q182 430 196 410 Q210 390 192 372 Q184 364 190 354', '#3A2E2A', 9) +
    line('M192 458 Q182 430 196 410 Q210 390 192 372 Q184 364 190 354', '#5A4636', 3.6, 'transform="translate(-1.6 -.6)"') +
    line('M194 414 Q214 412 222 398 Q226 392 220 388', '#3A2E2A', 5) + line('M188 432 Q168 430 162 418 Q160 410 166 408', '#3A2E2A', 5) +
    line('M196 390 Q176 388 172 376 Q170 368 176 366', '#3A2E2A', 4) + line('M194 376 Q208 370 212 360', '#3A2E2A', 3.4) +
    c(166, 408, 4, '#7CF29C') + c(220, 388, 4, '#7CF29C') + c(176, 366, 3.4, '#7CF29C') + c(212, 360, 3, '#7CF29C') +
    line('M164 418 Q190 428 220 398', '#FFF4E0', 1, op(0.55)) + line('M172 376 Q190 386 210 362', '#FFF4E0', 1, op(0.55)) +
    lights.map(([x, y, col]) => c(x, y, 4.6, col, op(0.3)) + c(x, y, 2.4, col)).join('') +
    p(starD(190, 350, 10, 4.2), '#FFD23F', 'stroke="#F2A900" stroke-width="1.6" stroke-linejoin="round"');
}
// a abóbora grandona da direita (a Charllotte se esconde DENTRO dela)
function pumpkinSVG() {
  const { x, y } = PUMPKIN;
  return e(x + 9, y + 18, 26, 7, SH, op(0.28)) +
    e(x - 12, y + 2, 13, 17, '#E8761C') + e(x + 12, y + 2, 13, 17, '#E8761C') + e(x, y + 2, 15, 19, '#FF8C1A') + e(x - 4, y - 6, 4, 7, '#FFC27A', op(0.5)) +
    p(`M${x - 10} ${y} L${x - 4} ${y - 7} L${x - 2} ${y + 1} Z M${x + 10} ${y} L${x + 4} ${y - 7} L${x + 2} ${y + 1} Z`, '#5A2A00') +
    p(`M${x - 10} ${y + 7} Q${x} ${y + 19} ${x + 10} ${y + 7} Q${x} ${y + 13} ${x - 10} ${y + 7} Z`, '#5A2A00') +
    c(x, y + 4, 22, '#FFB347', 'class="pv-pglow" opacity=".18"') +
    // a tampa (com o cabinho), um pouquinho aberta
    p(`M${x - 13} ${y - 13} Q${x} ${y - 22} ${x + 13} ${y - 13} Q${x} ${y - 9} ${x - 13} ${y - 13} Z`, '#D9681A') + r(x - 2, y - 26, 4, 8, '#2FA35F', 1.5);
}
// a casa do Ossinho na Praça: a porta redonda é o buraco dos pedidos
function ossHouseSVG() {
  return r(104, 470, 40, 30, SH, 3, op(0.26)) +
    p('M98 500 L100 462 L138 465 L140 500 Z', '#4A3A6E') + p('M138 465 L140 500 L132 500 L131 466 Z', '#3A2B5C', op(0.7)) +
    p('M92 466 L119 438 L146 468 Z', '#2A2140') + p('M92 466 L119 438 L146 468 L140 470 L119 446 L98 469 Z', '#F2F0FF') +
    r(132, 440, 7, 14, '#5E4B76', 1.5) + e(135.5, 440, 4.4, 1.8, '#F2F0FF') + c(137, 433, 2.6, '#E6E3F4', op(0.6)) +
    r(102, 472, 7, 8, '#FFB347', 1.5) + r(128, 472, 7, 8, '#FFB347', 1.5) +
    e(118, 490, 12, 9, '#2A1E40') + e(118, 491, 9.5, 6.5, '#120A20') + p('M106 490 Q118 476 130 490', 'none', 'stroke="#FF8C1A" stroke-width="2"') +
    T(119, 460, '🦴', 7, '#FFFFFF');
}
// o Ossinho em pé do lado da casa dele (com a roupa escolhida); fica numa camada de cima para poder dançar
function ossStandeeSVG(look) {
  return standee(150, 498, 30) + `<g class="pv-oss"><svg x="133" y="446" width="34" height="52" viewBox="-130 -410 260 430">${ossBody(look)}</svg></g>`;
}
// o Morro Caracol visto de cima (a pista de gelo passa por cima, no trilho)
function morroSVG() {
  const { x, y } = MORRO;
  return e(x + 8, y + 14, 54, 44, SH, op(0.22)) +
    e(x, y + 4, 52, 46, '#8E84B0') + e(x, y + 2, 50, 44, '#B8B0D8') + e(x - 2, y, 40, 35, '#D4CFEA') + e(x - 3, y - 2, 27, 24, '#EDEAF8') +
    e(x - 4, y - 4, 14, 12, '#FFFFFF') + line(`M${x - 30} ${y + 18} Q${x - 10} ${y + 30} ${x + 22} ${y + 22}`, '#FFFFFF', 2, op(0.5)) +
    line(`M${x} ${y - 6} L${x} ${y - 20}`, '#5A3E2E', 1.8) + p(`M${x} ${y - 20} L${x + 9} ${y - 17} L${x} ${y - 14} Z`, '#FF8C1A') +
    [[x - 34, y - 4], [x + 30, y - 10], [x + 24, y + 26], [x - 22, y + 30]].map(([a, b]) => line(`M${a} ${b + 6} L${a} ${b - 4}`, '#3A2E2A', 2) + p(`M${a - 5} ${b + 2} L${a} ${b - 9} L${a + 5} ${b + 2} Z`, '#2FA35F')).join('');
}
// a Lanterninha deitada no ralo da esquerda (a cabeça para cima, o rabinho aceso embaixo)
function lantSVG() {
  const d = 'M27 676 Q16 690 27 704 Q38 718 26 732 Q18 742 24 748';
  return line(d, SH, 12, `${op(0.25)} transform="translate(3 4)"`) + line(d, '#FF8C1A', 11) + line(d, '#2B2340', 11, 'stroke-dasharray="5 11" stroke-linecap="butt"') +
    e(24, 750, 7, 6, '#FF8C1A') + e(24, 750, 4.6, 5, '#FF9F2E') + p('M21 748 L23 745 L24 749 Z M27 748 L25 745 L24 749 Z', '#FFE066') + r(23, 742, 2.4, 3, '#2FA35F') +
    `<g transform="translate(27 668) scale(.8)">${lantHeadSVG()}</g>` + line('M27 657 L27 652 M27 652 L24 649 M27 652 L30 649', '#D9263D', 1.4);
}
function portalSVG() {
  return `<g transform="translate(336 736)">${c(0, 0, 24, '#8E5CD8', op(0.35))}<g class="pv-swirl">${c(0, 0, 18, 'none', 'stroke="#FF8C1A" stroke-width="4.5" stroke-dasharray="24 11"')}${c(0, 0, 11, 'none', 'stroke="#FFD23F" stroke-width="3.6" stroke-dasharray="13 7"')}</g>${c(0, 0, 4.5, '#FFF4C2')}</g>`;
}
// o xilofone de ossinhos do Coreto: um ossinho colorido atravessado em cada pista
function boneBar(x, y, col) {
  return r(x - 13, y - 3, 26, 6, col, 3) + c(x - 13, y - 3.4, 3.6, col) + c(x - 13, y + 3.4, 3.6, col) + c(x + 13, y - 3.4, 3.6, col) + c(x + 13, y + 3.4, 3.6, col) +
    r(x - 12, y - 2.4, 24, 1.6, '#FFFFFF', 0.8, op(0.5));
}
function coretoSVG() {
  let s = e(209, 136, 126, 20, SH, op(0.25)) + e(207, 132, 124, 18, '#8C5A3C') + e(207, 130, 120, 15, '#B07A50') +
    line('M88 116 Q148 96 207 112 Q266 96 326 116', '#E0213B', 2.2) + line('M88 116 Q148 96 207 112 Q266 96 326 116', '#FFFFFF', 0.8, 'stroke-dasharray="2 4"');
  s += [[88, 116], [148, 102], [207, 112], [266, 102], [326, 116]].map(([x, y]) => p(`M${x - 5} ${y} L${x + 5} ${y} L${x} ${y + 8} Z`, '#FFD23F')).join('');
  s += LANES.map((x, i) => c(x + 2, LANE_Y + 3, 12.5, SH, op(0.3)) + c(x, LANE_Y, 12.5, '#3A2414') + c(x, LANE_Y, 10.5, 'url(#pvIns)') + boneBar(x, LANE_Y, BONE_COLS[i])).join('');
  s += T(207, 94, '♪ CORETO ♫', 10.5, '#FFE9B0', `stroke="${SH}" stroke-width="2.4" paint-order="stroke"`);
  return s;
}
// a mesa parada (um SVG só)
const WALL_D = `M14 ${H} L14 232 A196 196 0 0 1 406 232 L406 ${H}`;
const FLOOR_D = `${WALL_D} Z`;
const POOLS = { warm: '#FFD98A', white: '#FFF6DC', orange: '#FFA54A', purple: '#C9A4FF', blue: '#9ED4F7', gold: '#FFE07A', pink: '#FFB0C8' };
const poolDefs = () => Object.entries(POOLS).map(([k, col]) => `<radialGradient id="pvPool_${k}"><stop offset="0" stop-color="${col}" stop-opacity=".6"/><stop offset=".45" stop-color="${col}" stop-opacity=".28"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient>`).join('');
const pool = (x, y, rad, k) => c(x, y, rad, `url(#pvPool_${k})`);
const ISLAND = 'M22 312 Q16 166 108 96 Q208 34 312 96 Q376 150 368 312 L368 556 Q342 600 288 614 Q200 634 112 614 Q48 600 22 556 Z';
function cloud(x, y, s, col) {
  return `<g transform="translate(${x} ${y}) scale(${s})">${e(0, 0, 46, 15, col)}${e(-28, 5, 30, 11, col)}${e(30, 3, 34, 12, col)}${e(6, -9, 28, 12, col)}</g>`;
}
function trail(a, b, k) {
  let s = '';
  for (let i = 1; i < 9; i++) {
    const t = i / 9; const u = 1 - t;
    const x = u * u * a[0] + 2 * u * t * k[0] + t * t * b[0];
    const y = u * u * a[1] + 2 * u * t * k[1] + t * t * b[1];
    s += p(starD(+x.toFixed(1), +y.toFixed(1), 2.6, 1.1), '#B9A9E0', op(0.75));
  }
  return s;
}

function tableSVG({ look, ossLook }) {
  let stars = '';
  for (let i = 0; i < 60; i++) stars += c(18 + ((i * 137) % 352), 40 + ((i * 263) % 720), i % 4 ? 0.8 : 1.4, '#FFF6C9', `opacity="${0.4 + (i % 3) * 0.2}"`);
  let sparkles = '';
  for (let i = 0; i < 26; i++) sparkles += p(starD(30 + ((i * 89) % 330), 150 + ((i * 211) % 440), 2.2, 0.8), '#FFFFFF', op(0.7));
  let grain = '';
  for (let i = 0; i < 9; i++) grain += line(`M${3 + i * 1.3} 0 Q${6 + (i % 3)} ${H / 2} ${3 + i * 1.2} ${H}`, '#1A0F2E', 0.7, op(0.35)) + line(`M${408 + i * 1.3} 0 Q${410 + (i % 3)} ${H / 2} ${408 + i * 1.2} ${H}`, '#1A0F2E', 0.7, op(0.35));
  const clouds = [[40, 640, 0.9], [150, 676, 1.1], [270, 650, 1.0], [356, 690, 0.8], [96, 738, 1.0], [230, 742, 1.2], [20, 220, 0.5], [380, 150, 0.5]]
    .map(([x, y, s], i) => cloud(x, y, s, i % 2 ? '#6E5E9E' : '#8A7CB8')).join('');
  const av = look ? standee(70, 769, 40) + `<svg x="46" y="690" width="48" height="82" viewBox="-80 -262 160 272">${avatarPortrait(look)}</svg>` : '';
  const [sx, sy] = STAR_INS;
  return `<svg class="pb-art" viewBox="0 0 ${W} ${H}" aria-hidden="true">
    <defs>
      <linearGradient id="pvNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1C1436"/><stop offset=".6" stop-color="#2E2252"/><stop offset="1" stop-color="#3E2F6A"/></linearGradient>
      <linearGradient id="pvIsland" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9E5F7"/><stop offset=".55" stop-color="#DCD5F0"/><stop offset="1" stop-color="#CBC2E6"/></linearGradient>
      <linearGradient id="pvLane" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3A2B5C"/><stop offset=".5" stop-color="#6A5A96"/><stop offset="1" stop-color="#3E2F66"/></linearGradient>
      <linearGradient id="pvWood" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5A3E86"/><stop offset="1" stop-color="#2E2050"/></linearGradient>
      <linearGradient id="pvBase" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE08A"/><stop offset="1" stop-color="#C9952E"/></linearGradient>
      <radialGradient id="pvPump" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#FFC27A"/><stop offset=".55" stop-color="#FF8C1A"/><stop offset="1" stop-color="#B8500A"/></radialGradient>
      <radialGradient id="pvIns" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#C98A2A"/><stop offset="1" stop-color="#5E3A0E"/></radialGradient>
      <radialGradient id="pvStarIns" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#FFF6C9" stop-opacity=".95"/><stop offset="1" stop-color="#C9952E" stop-opacity=".75"/></radialGradient>
      <radialGradient id="pvVig" cx=".5" cy=".46" r=".72"><stop offset=".45" stop-color="${SH}" stop-opacity="0"/><stop offset="1" stop-color="${SH}" stop-opacity=".6"/></radialGradient>
      ${poolDefs()}
      <clipPath id="pvFloor"><path d="${FLOOR_D}"/></clipPath>
    </defs>
    ${r(0, 0, W, H, 'url(#pvWood)')}${grain}
    ${p(FLOOR_D, 'url(#pvNight)')}
    <g clip-path="url(#pvFloor)">
      ${stars}
      ${c(388, 92, 18, '#FFF3C4')}${c(381, 87, 4, '#F0E2A8')}
      ${p(ISLAND, '#3A2B5C', 'transform="translate(0 12)"')}${p(ISLAND, '#5E4B8C', 'transform="translate(0 6)"')}${p(ISLAND, 'url(#pvIsland)')}
      ${trail([84, 262], [150, 180], [100, 196])}${trail([204, 300], [100, 400], [150, 360])}${trail([206, 312], [130, 470], [200, 420])}${trail([262, 160], [298, 232], [290, 170])}
      ${sparkles}
      ${clouds}
      ${r(0, 0, W, H, 'url(#pvVig)')}
      ${line(WALL_D, SH, 16, `${op(0.24)} transform="translate(6 8)"`)}${line('M372 240 L372 780', SH, 12, `${op(0.22)} transform="translate(5 7)"`)}
      ${BUMPERS.map((b) => pool(b.x, b.y, 44, 'orange')).join('')}
      ${pool(190, 420, 84, 'warm')}${pool(193, 712, 160, 'pink')}${pool(64, 250, 40, 'warm')}${pool(22, 316, 34, 'warm')}
      ${pool(71, 410, 52, 'warm')}${pool(118, 484, 42, 'warm')}${pool(318, 452, 46, 'orange')}${pool(320, 232, 62, 'blue')}
      ${pool(207, 128, 90, 'gold')}${pool(24, 476, 30, 'white')}${pool(26, 716, 34, 'orange')}${pool(346, 300, 30, 'blue')}${pool(JSTAR[0], JSTAR[1], 40, 'gold')}
    </g>
    ${r(372, 232, 34, H - 232, 'url(#pvLane)')}
    ${T(389, 700, '⬇', 16, '#C9C2DE')}
    <g opacity=".42">${jackStarSVG(JSTAR[0], JSTAR[1], 16)}</g>
    ${p(starD(sx + 3, sy + 5, 24, 10), SH, op(0.25))}${p(starD(sx, sy, 24, 10), 'url(#pvStarIns)', 'stroke="#8C6418" stroke-width="1.6" stroke-linejoin="round"')}
    ${p(starD(sx - 1.5, sy - 2, 13, 5.5), '#FFFFFF', op(0.35))}
    ${T(194.2, 521.4, 'CADÊ A', 15, SH, op(0.35))}${T(194.2, 539.4, 'CHARLLOTTE?', 15, SH, op(0.35))}
    ${T(193, 520, 'CADÊ A', 15, '#5B3B8C')}${T(193, 538, 'CHARLLOTTE?', 15, '#5B3B8C')}
    ${line('M120 540 L150 520 M266 540 L236 520', '#7B4FC0', 3, 'opacity=".45"')}
    ${portalSVG()}${av}
    ${coretoSVG()}
    ${line(WALL_D, '#1E1236', 9)}${line(WALL_D, '#FF8C1A', 5.5)}${line(WALL_D, '#FFC27A', 1.4, `${op(0.75)} transform="translate(-1.3 -1.3)"`)}
    ${line('M372 240 L372 780', '#1E1236', 8)}${line('M372 240 L372 780', '#FF8C1A', 5)}${line('M372 240 L372 780', '#FFC27A', 1.3, `${op(0.7)} transform="translate(-1.2 0)"`)}
    ${line('M406 218 L372 240', SH, 5, `${op(0.25)} transform="translate(3 5)"`)}${line('M406 218 L372 240', '#F2C14E', 4)}
    ${caneSh('M26 165 L62 206', 7)}${[92, 138, 184, 230, 276, 322].map((x) => caneSh(`M${x} 112 L${x} 140`, 6)).join('')}
    ${caneSh('M40 556 L40 640 L110 684', 6)}${caneSh('M346 556 L346 640 L276 684', 6)}
    <g class="pb-post">${caneSh('M372 540 L344 558', 6)}</g>
    ${rampFloorSVG()}
    ${morroSVG()}${oficinaSVG()}${janelaSVG()}${cameraSVG()}${lantSVG()}
    ${treeSVG()}${pumpkinSVG()}${ossHouseSVG()}
    ${OSS_LAMPS.map(([x, y]) => c(x, y, 3.6, '#3A2414') + c(x, y, 2.6, '#8C6418')).join('')}
    ${KNOCK_LAMPS.map(([x, y]) => c(x, y, 3.6, '#3A2414') + c(x, y, 2.6, '#8C6418')).join('')}
    ${BUMPERS.map(pumpkinBumper).join('')}
    ${slingSVG(true)}${slingSVG(false)}
  </svg>`;
}

// a pista de gelo (fica por cima da mesa e do canvas: a bolinha do chão passa por baixo)
function railSVG() {
  const P = RAMP.pts;
  const off = (q, d) => [q.x + Math.cos(q.ang + Math.PI / 2) * d, q.y + Math.sin(q.ang + Math.PI / 2) * d];
  const path = (arr) => 'M' + arr.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L');
  const L = path(P.map((q) => off(q, -6)));
  const R = path(P.map((q) => off(q, 6)));
  const mid = path(P.map((q) => [q.x, q.y]));
  let posts = '';
  P.forEach((q, i) => {
    if (i % 15 === 7 && q.h > 9) {
      const fy = q.y + 0.6 * q.h;
      posts += e(q.x + 1, fy + 1, 3.4, 1.6, SH, op(0.35)) + line(`M${q.x} ${q.y} L${q.x} ${fy}`, '#8E84B0', 3) + line(`M${q.x - 0.6} ${q.y} L${q.x - 0.6} ${fy}`, '#F2F0FF', 1.1);
    }
  });
  const wire = (d) => `<path d="${d}" fill="none" stroke="#5E7FB0" stroke-width="3.4" stroke-linejoin="round"/>` +
    `<path d="${d}" fill="none" stroke="#DDF1FF" stroke-width="1.9" stroke-linejoin="round"/>` +
    `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width=".7" stroke-linejoin="round" transform="translate(-.4 -.6)" opacity=".9"/>`;
  const arch = 'M332 306 Q332 282 346 280 Q360 282 360 306';
  return `<svg class="pb-rail" viewBox="0 0 ${W} ${H}" aria-hidden="true">
    ${posts}
    <path d="${mid}" fill="none" stroke="#BFE6FF" stroke-width="10" stroke-linejoin="round" opacity=".45"/>
    <path d="${mid}" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linejoin="round" opacity=".55" stroke-dasharray="2 9"/>
    ${wire(L)}${wire(R)}
    ${line(arch, '#5E7FB0', 6)}${line(arch, '#DDF1FF', 3.6)}${line(arch, '#FFFFFF', 1.2, 'stroke-dasharray="3 4"')}
    ${r(326, 270, 40, 11, '#2A4A7A', 3)}${r(326, 269, 40, 10.5, '#5E9AD8', 3, 'stroke="#DDF1FF" stroke-width=".8"')}${T(346, 277, 'MORRO', 7, '#FFFFFF')}
  </svg>`;
}
function rampFloorSVG() {
  const sh = 'M' + RAMP.pts.map((q) => shadowOf(q.x, q.y, q.h).map((v) => v.toFixed(1)).join(' ')).join(' L');
  return `<path d="${sh}" fill="none" stroke="${SH}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" opacity=".13"/>` +
    line('M332 306 Q332 282 346 280 Q360 282 360 306', SH, 6, `${op(0.22)} transform="translate(3 6)"`) +
    e(346, 304, 13, 5, '#1A2A48') + e(346, 305, 10, 3, '#0A1228');
}

// a Charllotte em cada esconderijo (camada de cima de tudo: nada tampa a Charllotte)
function elfSpotSVG(id) {
  const s = SPOTS[id];
  const peek = `<g class="pb-peek"><g class="pb-wig">${p('M-9 2 Q-8 -12 6 -17 Q3 -4 9 2 Z', '#D9263D')}${c(7, -18, 4.2, '#FFFFFF')}${r(-10, 0, 20, 4, '#FFFFFF', 2)}</g></g>`;
  const elf = `<g class="pb-elf"><g transform="scale(.24)">${charllotte({ body: false, arms: 'wave', mouth: 'open', eyes: 'happy' })}</g></g>`;
  return `<g class="pb-spot" data-spot="${id}" transform="translate(${s.x} ${s.y})">${peek}${elf}</g>`;
}

// camada dos bonecos que mexem (casinha ou abóbora gigante, e o Ossinho na frente da casa dele)
function objsSVG({ ossLook, yaga }) {
  let hutG;
  if (yaga === 'off') {
    // a abóbora gigante (no lugar da casinha, quando a Baba Yaga está descansando)
    hutG = `<g class="pv-big"><g transform="translate(71 436)">${e(10, 4, 34, 7, SH, op(0.28))}` +
      e(-17, -24, 17, 24, '#E8761C') + e(17, -24, 17, 24, '#E8761C') + e(0, -25, 20, 27, '#FF8C1A') + e(-6, -36, 5, 10, '#FFC27A', op(0.5)) +
      p('M-13 -30 L-5 -40 L-2 -28 Z M13 -30 L5 -40 L2 -28 Z', '#5A2A00') + p('M-14 -16 Q0 -2 14 -16 Q0 -10 -14 -16 Z', '#5A2A00') +
      c(0, -16, 3.4, '#FFE066', 'class="pv-door-light" opacity="0"') +
      `<g class="pv-lid">${p('M-18 -48 Q0 -60 18 -48 Q0 -43 -18 -48 Z', '#D9681A')}${r(-3, -64, 6, 12, '#2FA35F', 2)}${line('M3 -60 Q12 -68 16 -58', '#3FC46F', 2)}</g></g></g>`;
  } else {
    // a casinha de pernas de galinha (o desenho da Praça, pequenininho), com os pés na frente da porta
    const k = 0.42;
    hutG = `<g transform="translate(${(71 - HUT.x * k).toFixed(2)} ${(436 - HUT.y * k).toFixed(2)}) scale(${k})">${hutSVG({ front: false, met: true })}</g>`;
  }
  return `<svg class="pv-objs" viewBox="0 0 ${W} ${H}" aria-hidden="true">${hutG}${ossStandeeSVG(ossLook)}</svg>`;
}

// o pilão voador da Vovó Yaga (ela vai dentro, com o biscoito de mel), visto de lado
function pilaoSVG() {
  return `<svg viewBox="-60 -100 120 112" width="84" height="78" aria-hidden="true">
    <defs><clipPath id="pvPilClip"><rect x="-60" y="-100" width="120" height="84"/></clipPath></defs>
    ${e(0, 10, 34, 5, SH, op(0.25))}
    ${line('M-30 -70 L26 6', '#8C5A3C', 6)}${e(-31, -72, 6, 4, '#B07A50')}
    <g clip-path="url(#pvPilClip)"><g transform="translate(0 32) scale(.38)">${yagaSVG('happy')}</g></g>
    ${p('M-36 -18 Q-34 10 0 12 Q34 10 36 -18 Z', '#94603F')}${p('M-36 -18 Q-34 10 0 12 Q-10 6 -14 -18 Z', '#86553A')}
    ${e(0, -18, 36, 7, '#B07A50')}${e(0, -18, 30, 4.6, '#6E4329')}
    ${line('M-30 -6 Q0 2 30 -6', '#6E4329', 1.6, op(0.6))}${cookieSVG(24, -4, 6)}
    ${[[-48, -6], [-54, 4], [-44, 10]].map(([x, y]) => c(x, y, 3, '#FFF6C9', op(0.7))).join('')}
  </svg>`;
}
const ballSVG = () => '<svg viewBox="-10 -10 20 20" width="18" height="18" aria-hidden="true"><defs><radialGradient id="pvRideBall" cx=".36" cy=".3" r=".75"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".35" stop-color="#DDE3EA"/><stop offset=".8" stop-color="#7C8594"/><stop offset="1" stop-color="#3A404C"/></radialGradient></defs><circle r="9" fill="url(#pvRideBall)"/><circle cx="-2.6" cy="-3.4" r="2" fill="#fff" opacity=".9"/></svg>';

function glassSVG(ossLook) {
  let stars = '';
  for (let i = 0; i < 40; i++) stars += c(12 + ((i * 83) % 396), 12 + ((i * 47) % 128), i % 5 ? 0.9 : 1.6, '#FFF6C9', `opacity="${0.4 + (i % 3) * 0.2}"`);
  const bulbs = Array.from({ length: 13 }, (_, i) => c(110 + i * 16.6, 9, 6, 'url(#pvBulbGlow)') + c(110 + i * 16.6, 9, 2.4, i % 2 ? '#FFE27A' : '#FF8A3C') + c(109.3 + i * 16.6, 8.2, 0.8, '#FFFFFF', op(0.9))).join('');
  const pumpkins = [[104, 140], [150, 143], [260, 143], [306, 140]].map(([x, y]) => `${e(x - 5, y - 4, 6, 5, '#E8761C')}${e(x + 5, y - 4, 6, 5, '#E8761C')}${e(x, y - 4, 6.5, 6, '#FF8C1A')}${r(x - 1, y - 12, 2, 3.4, '#2FA35F')}`).join('');
  return `<svg viewBox="0 0 ${W} ${GH}" aria-hidden="true">
    <defs>
      <linearGradient id="pvSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140E2C"/><stop offset="1" stop-color="#3A2B5C"/></linearGradient>
      <linearGradient id="pvCab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7B4FC0"/><stop offset="1" stop-color="#3A2466"/></linearGradient>
      <linearGradient id="pvFrame" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE0B0"/><stop offset=".35" stop-color="#FF8C1A"/><stop offset="1" stop-color="#8A3E00"/></linearGradient>
      <radialGradient id="pvGlassVig" cx=".5" cy=".45" r=".7"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient>
      <radialGradient id="pvBulbGlow"><stop offset="0" stop-color="#FFE27A" stop-opacity=".8"/><stop offset="1" stop-color="#FFB648" stop-opacity="0"/></radialGradient>
      <radialGradient id="pvJackGlow"><stop offset="0" stop-color="#FFF1A8" stop-opacity=".45"/><stop offset="1" stop-color="#FFF1A8" stop-opacity="0"/></radialGradient>
    </defs>
    ${r(0, 0, W, GH, 'url(#pvCab)')}${line(`M4 2 L${W - 4} 2`, '#C9A4FF', 1.4, op(0.6))}
    ${r(5, 3, W - 10, GH - 2, 'url(#pvFrame)', 13)}
    ${r(9, 7, W - 18, GH - 9, 'url(#pvSky)', 10)}${stars}
    ${c(48, 90, 50, 'url(#pvJackGlow)')}
    ${r(9, 7, W - 18, GH - 9, 'url(#pvGlassVig)', 10)}
    ${bulbs}${pumpkins}
    ${T(211.5, 34, 'VILA DAS ABÓBORAS', 19, '#1A0F2E', op(0.6))}${T(210, 32, 'VILA DAS ABÓBORAS', 19, '#FF9F2E', 'stroke="#3A1E5A" stroke-width="3" paint-order="stroke"')}
    ${e(52, 130, 34, 6, '#000', op(0.25))}${e(48, 124, 34, 9, '#C9C2E6')}${e(48, 122, 34, 8, '#E8E4F8')}${e(30, 119, 16, 9, '#F4F2FF')}${e(66, 118, 18, 10, '#F4F2FF')}${e(26, 115, 7, 3, '#FFFFFF')}
    ${place(catPortrait(CAT('jack')), 20, 52, 58, 68)}
    <svg x="340" y="44" width="72" height="104" viewBox="-130 -410 260 430">${ossBody(ossLook)}</svg>
    ${p(`M150 7 L182 7 L112 ${GH - 2} L80 ${GH - 2} Z`, '#FFFFFF', op(0.05))}${p(`M196 7 L204 7 L134 ${GH - 2} L126 ${GH - 2} Z`, '#FFFFFF', op(0.05))}
  </svg>`;
}

// enfeite da árvore (modo decorar) e figurinha da escolha de mesa: a mesa da Vila em miniatura (cabe na caixa -45..45)
export function pinVilaOrnSVG() {
  const G = '#C99400';
  const pk = (x, y) => e(x - 2.4, y, 3, 2.6, '#E8761C') + e(x + 2.4, y, 3, 2.6, '#E8761C') + e(x, y, 3.2, 3, '#FF8C1A') + r(x - 0.6, y - 4.4, 1.2, 2, '#2FA35F');
  return line('M0 -41 L0 -37.4', G, 2) + `<circle cx="0" cy="-43.2" r="2.4" fill="none" stroke="${G}" stroke-width="1.4"/>` +
    p('M-24 40 L-24 -13 A24 24 0 0 1 24 -13 L24 40 Z', '#3A2B5C', 'stroke="#FF8C1A" stroke-width="3" stroke-linejoin="round"') +
    p('M-20 34 L-20 -11 A20 20 0 0 1 20 -11 L20 34 Z', '#241B3A') +
    e(0, 0, 17, 22, '#E6E3F4') + e(-6, 26, 9, 4, '#8A7CB8') + e(7, 28, 10, 4, '#6E5E9E') +
    p(starD(0, -27, 3.4, 1.4), '#FFD23F') + pk(-8, -13) + pk(8, -15) + pk(0, -4) +
    // a casinha de pernas de galinha e o Morro Caracol
    line('M-13 15 L-14 19 M-9 15 L-8 19', '#F2A93B', 1.2) + r(-16, 8, 10, 7, '#94603F', 1) + p('M-17 9 L-11 4 L-5 9 Z', '#C9A06A') + r(-14, 10, 2.4, 2.4, '#FFD27A') +
    p('M6 16 L12 4 L18 16 Z', '#F2F0FF') + line('M8 14 Q14 12 10 9 Q8 7 14 6', '#9ED4F7', 1.2) +
    line('M-15 33 L-5 36', '#F7F4EE', 3) + line('M15 33 L5 36', '#F7F4EE', 3) + c(0, 30, 1.8, '#D4DAE4');
}

const CSS = `
body.pb-open #rotate{display:none!important}
.trip.pinball.pv{background:#1A1030;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.pv .pb-stage{position:absolute;left:0;top:0;transform-origin:0 0;overflow:hidden;background:radial-gradient(circle at 50% 35%,#4A3478,#140C26)}
.pv .pb-world{position:absolute;left:0;top:0;width:${W}px;height:${H + GH}px;transform-origin:0 0;border-radius:18px;box-shadow:0 0 0 3px #2E2050,0 0 0 7px #FF8C1A,0 0 0 9px #8A3E00,0 16px 34px rgba(0,0,0,.6)}
.pv .pb-glass{position:absolute;left:0;top:0;width:${W}px;height:${GH}px;overflow:hidden;border-radius:16px 16px 0 0}
.pv .pb-glass>svg{position:absolute;inset:0;width:100%;height:100%}
.pv .pb-glass::after{content:'';position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 -6px 10px rgba(0,0,0,.35)}
.pv .pb-score{position:absolute;left:96px;right:96px;top:44px;height:34px;background:#120A20;border:2px solid #FF8C1A;border-radius:7px;color:#FF9A2E;font:700 25px/30px 'Courier New',monospace;text-align:center;letter-spacing:2px;text-shadow:0 0 6px #FF7A00;box-shadow:inset 0 3px 8px rgba(0,0,0,.9),0 1px 0 rgba(255,255,255,.35),0 0 12px rgba(255,140,40,.25)}
.pv .pb-info{position:absolute;left:100px;right:100px;top:80px;display:flex;justify-content:space-between;align-items:center;font:600 12px ${FONT};color:#FFE9B0}
.pv .pb-pot{background:#5B3B8C;border-radius:10px;padding:0 6px}
.pv .pb-pot:empty{display:none}
.pv .pb-stars{position:absolute;left:10px;top:128px;width:78px;text-align:center;font-size:12px;letter-spacing:1px}
.pv .pb-say{position:absolute;left:88px;right:84px;top:97px;height:48px;background:#FFF8EA;border-radius:12px;display:flex;align-items:center;gap:6px;padding:3px 8px 3px 4px;font:600 12.5px/1.15 ${FONT};color:#3A2418;opacity:0;transition:opacity .2s;box-shadow:0 2px 0 rgba(0,0,0,.25)}
.pv .pb-say.on{opacity:1}
.pv .pb-who{width:40px;height:40px;flex:0 0 40px;border-radius:50%;overflow:hidden;background:#EBDDFB}
.pv .pb-who svg{width:100%;height:100%;display:block}
.pv .pb-table{position:absolute;left:0;top:${GH}px;width:${W}px;height:${H}px;overflow:hidden;border-radius:0 0 16px 16px;will-change:transform}
.pv .pb-table>svg,.pv .pb-table>canvas{position:absolute;left:0;top:0;width:${W}px;height:${H}px}
.pv .pb-table::after{content:'';position:absolute;inset:0;pointer-events:none;border-radius:inherit;box-shadow:inset 8px 10px 20px rgba(0,0,0,.42),inset -4px -4px 12px rgba(0,0,0,.3);background:linear-gradient(116deg,rgba(255,255,255,0) 30%,rgba(255,255,255,.07) 37%,rgba(255,255,255,0) 44%,rgba(255,255,255,0) 63%,rgba(255,255,255,.05) 66%,rgba(255,255,255,0) 69%)}
.pv .pb-rail,.pv .pv-objs,.pv .pv-spots{pointer-events:none}
.pv.pb-help0 .pb-post,.pv .pb-help0 .pb-post{display:none}
.pv .pb-spr{position:absolute;left:0;top:0;pointer-events:none;will-change:transform}
.pv .pb-spr.hide{display:none}
.pv .pb-spot .pb-peek,.pv .pb-spot .pb-elf{display:none}
.pv .pb-spot.peek .pb-peek{display:inline}
.pv .pb-spot.show .pb-elf{display:inline}
.pv .pb-wig{animation:pbWig 1.4s ease-in-out infinite}
@keyframes pbWig{0%,70%,100%{transform:rotate(0)}80%{transform:rotate(-14deg)}90%{transform:rotate(10deg)}}
.pv .pb-elf>g{animation:pbPop .45s cubic-bezier(.3,1.6,.5,1)}
@keyframes pbPop{from{transform:translateY(20px) scale(.05)}}
.pv .pv-jstar{opacity:0;transition:opacity .8s}
.pv .pv-jstar.on{opacity:1}
.pv .pv-batsling{transform-box:fill-box;transform-origin:50% 100%}
.pv .pv-batsling.swat{animation:pvSwat .34s ease-out}
@keyframes pvSwat{40%{transform:translateY(-7px) scale(1.12)}}
.pv .pv-flap{transform-box:fill-box;transform-origin:50% 60%;animation:pvFlap .22s ease-in-out infinite alternate}
@keyframes pvFlap{from{transform:scaleY(1)}to{transform:scaleY(.35)}}
.pv .pv-swirl{transform-box:fill-box;transform-origin:50% 50%;animation:pvSpin 3s linear infinite}
@keyframes pvSpin{to{transform:rotate(360deg)}}
.pv .pv-oss{transform-box:fill-box;transform-origin:50% 100%}
.pv .pv-oss.dance{animation:pvDance .36s ease-in-out infinite alternate}
@keyframes pvDance{from{transform:rotate(-9deg) translateY(0)}to{transform:rotate(9deg) translateY(-4px)}}
.pv .pv-lid{transform-box:fill-box;transform-origin:20% 100%;transition:transform .5s cubic-bezier(.3,1.6,.5,1)}
.pv .pv-big.open .pv-lid{transform:translate(-6px,-14px) rotate(-30deg)}
.pv .pv-big.open .pv-door-light{opacity:1}
.pv .pv-big.boing>g{animation:pvBoing .45s ease}
.pv .pv-big.dance>g{animation:pvWig .42s ease-in-out infinite alternate}
@keyframes pvBoing{30%{transform:translate(71px,436px) scale(1.1,.9) translate(-71px,-436px)}60%{transform:translate(71px,436px) scale(.95,1.06) translate(-71px,-436px)}}
@keyframes pvWig{from{transform:translate(71px,436px) rotate(-5deg) translate(-71px,-436px)}to{transform:translate(71px,436px) rotate(5deg) translate(-71px,-436px)}}
.pv .pv-blink{animation:pvBlink 1.2s steps(2) infinite}
@keyframes pvBlink{50%{opacity:.3}}
.pv .pb-flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}
.pv .pb-flash.go{animation:pbFlash .5s ease-out}
@keyframes pbFlash{0%{opacity:.95}100%{opacity:0}}
.pv .pb-zone{position:absolute;top:0;bottom:0;width:50%}
.pv .pb-zone.l{left:0}.pv .pb-zone.r{right:0}
.pv .pb-btn{position:absolute;width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,248,234,.92);font-size:21px;box-shadow:0 3px 0 rgba(0,0,0,.3);z-index:3;padding:0}
.pv .pb-btn.on{background:#FFB347}
.pv .pb-launch{position:absolute;z-index:3;border:0;border-radius:18px;background:#FF8C1A;color:#fff;font:700 16px ${FONT};padding:10px 12px;box-shadow:0 4px 0 #8A3E00;white-space:nowrap;text-shadow:0 1px 0 rgba(0,0,0,.25)}
.pv .pb-launch.pulse{animation:pbPulse 1s ease-in-out infinite}
.pv .pb-launch.hidden{display:none}
@keyframes pbPulse{50%{transform:scale(1.1)}}
.pv .pb-menu{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(16,8,30,.55);z-index:6;padding:16px}
.pv .pb-menu.hidden{display:none}
.pv .pb-card{background:#FFF8EA;border-radius:22px;padding:16px 16px 14px;width:min(340px,100%);text-align:center;box-shadow:0 8px 30px rgba(0,0,0,.45);font-family:${FONT};color:#3A2418}
.pv .pb-card h2{margin:4px 0 6px;font-size:22px;color:#7B4FC0}
.pv .pb-card p{margin:6px 0;font-size:15px;line-height:1.3}
.pv .pb-card .pb-face{width:86px;height:86px;margin:0 auto;border-radius:50%;overflow:hidden;background:#EBDDFB}
.pv .pb-card .pb-face svg{width:100%;height:100%;display:block}
.pv .pb-card .big-btn{margin:8px 0 0}
.pv .pb-card .pb-row{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
.pv .pb-card .pb-row .big-btn{width:auto;flex:1 1 120px}
.pv .pv-peds{display:flex;justify-content:center;gap:3px;font-size:19px;margin:2px 0 4px}
.pv .pv-peds span{width:28px;height:28px;border-radius:9px;background:#EDE4F8;display:flex;align-items:center;justify-content:center}
.pv .pv-peds span.ok{background:#FFE0A8;box-shadow:inset 0 0 0 2px #FF8C1A}
.pv .pv-peds span:not(.ok){filter:grayscale(1);opacity:.45}
.pv .pb-car{display:flex;align-items:center;gap:2px;margin:0 -8px}
.pv .pb-view{flex:1;min-width:0;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}
.pv .pb-track{display:flex;transition:transform .32s ease}
.pv .pb-slide{flex:0 0 100%;padding:0 4px;box-sizing:border-box}
.pv .pb-arw{flex:0 0 36px;height:36px;border-radius:50%;border:0;padding:0;background:#EBDDFB;color:#7B4FC0;font-size:15px;box-shadow:0 2px 0 rgba(0,0,0,.18)}
.pv .pb-arw.off{visibility:hidden}
.pv .pb-dots{display:flex;justify-content:center;gap:2px;margin:6px 0 0}
.pv .pb-dot{width:24px;height:24px;border:0;padding:0;border-radius:50%;background:radial-gradient(circle,#D9C8EE 0 4.5px,transparent 5px)}
.pv .pb-dot.on{background:radial-gradient(circle,#7B4FC0 0 6px,transparent 6.5px)}
@media (prefers-reduced-motion:reduce){.pv .pb-track{transition:none}}
.pv .pb-coins{font-size:22px;letter-spacing:2px}
`;

// ======================= o minijogo =======================
// opts: play, speak, nome, look (avatar), ossLook (state.vila.look), yaga ('met' | 'hut' | 'off'), data (state.pinVila),
// helpStart / oneStart (o que ela já tem na mesa de Natal), persist, fichas(), useFicha(), onGameEnd(resumo), isTouch, relock()
export function openPinballVila(opts) {
  const {
    play = () => {}, speak = null, nome = 'você', look = null, ossLook = null, yaga = 'hut', data = {}, persist = () => {},
    helpStart = 2, oneStart = false, fichas = () => 0, useFicha = () => false, onGameEnd = () => {}, isTouch = true, relock = () => {},
  } = opts;
  const portraitFor = makePortraits({ ossLook, look });
  const YAGA = nomeDe('yaga') || 'Vovó Yaga';
  const hutName = yaga === 'off' ? 'a abóbora gigante' : 'a casinha';
  const spotName = {
    hut: yaga === 'off' ? 'atrás da abóbora gigante' : 'atrás da casinha de pernas de galinha',
    pumpkin: 'dentro da abóbora', morro: 'no alto do Morro Caracol', janela: 'na janela da Oficina', tree: 'atrás da árvore torta',
  };
  const partyName = yaga === 'met' ? 'Voo do pilão' : 'Chuva de biscoitos';
  if (!data.done || typeof data.done !== 'object') data.done = {};
  return new Promise((resolve) => {
    const el = document.createElement('div');
    el.className = 'trip pinball pv';
    el.innerHTML = `<style>${CSS}${YAGA_CSS}</style>
      <div class="pb-stage">
        <div class="pb-world">
          <div class="pb-glass">${glassSVG(ossLook)}
            <div class="pb-score">0</div>
            <div class="pb-info"><span class="pb-ball">BOLA 1/3</span><span class="pb-pot"></span><span class="pb-fich"></span></div>
            <div class="pb-stars"></div>
            <div class="pb-say"><span class="pb-who"></span><span class="pb-txt"></span></div>
          </div>
          <div class="pb-table">
            ${tableSVG({ look, ossLook })}
            <canvas class="pb-fx"></canvas>
            ${objsSVG({ ossLook, yaga })}
            ${railSVG()}
            <div class="pb-spr pv-rider hide">${ballSVG()}</div>
            <div class="pb-spr pv-bat hide"><svg viewBox="-30 -30 60 40" width="60" height="40" aria-hidden="true">${miniBat('#7B4FC0', true)}</svg></div>
            <div class="pb-spr pv-pilao hide">${pilaoSVG()}</div>
            <div class="pb-spr pv-sleigh hide">${sleighSVG().replace('<svg ', '<svg width="200" height="74" ')}</div>
            <svg class="pv-spots" viewBox="0 0 ${W} ${H}" aria-hidden="true"><g class="pv-jstar">${jackStarSVG(JSTAR[0], JSTAR[1], 16)}</g>${SPOT_IDS.map(elfSpotSVG).join('')}</svg>
            <div class="pb-flash"></div>
          </div>
        </div>
        <div class="pb-zone l"></div><div class="pb-zone r"></div>
        <button class="pb-launch hidden">⬇️ Puxe e solte!</button>
        <button class="pb-btn pb-close" aria-label="Sair">✖️</button>
        <button class="pb-btn pb-rot" aria-label="Virar a mesa">🔄</button>
        <button class="pb-btn pb-one" aria-label="Um dedo só">👆</button>
        <div class="pb-menu"><div class="pb-card"></div></div>
      </div>`;
    document.getElementById('app').appendChild(el);
    document.body.classList.add('pb-open');
    const $ = (s) => el.querySelector(s);
    const stage = $('.pb-stage');
    const world = $('.pb-world');
    const table = $('.pb-table');
    const canvas = $('.pb-fx');
    const ctx = canvas.getContext('2d');
    const menu = $('.pb-menu');
    const card = $('.pb-card');
    const launchBtn = $('.pb-launch');
    const spr = { rider: $('.pv-rider'), bat: $('.pv-bat'), pilao: $('.pv-pilao'), sleigh: $('.pv-sleigh') };
    const spotEl = Object.fromEntries(SPOT_IDS.map((id) => [id, el.querySelector(`.pb-spot[data-spot="${id}"]`)]));
    const batEl = { L: el.querySelector('.pv-batsling[data-side="L"]'), R: el.querySelector('.pv-batsling[data-side="R"]') };
    const hutEl = el.querySelector('.yhut') || el.querySelector('.pv-big');
    const ossEl = el.querySelector('.pv-oss');
    const jstarEl = el.querySelector('.pv-jstar');
    // a Vovó Yaga só aparece na porta se ela já conheceu a vovó na Praça
    if (yaga === 'met') { const wi = el.querySelector('.yh-wi'); if (wi) wi.innerHTML = yagaSVG('happy'); }

    // ---------- celular em pé ----------
    try { if (screen.orientation && screen.orientation.lock) screen.orientation.lock('portrait').catch(() => {}); } catch { /* */ }
    const typeNow = () => { try { return (screen.orientation && screen.orientation.type) || ''; } catch { return ''; } };
    let rotPref = !isTouch ? 0 : typeNow() === 'landscape-secondary' ? 90 : -90;
    let scale = 1;
    let lite = false;
    let curRot = 0;
    function layout() {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const land = vw > vh;
      const rot = land ? rotPref : 0;
      curRot = rot;
      const sw = rot ? vh : vw;
      const sh = rot ? vw : vh;
      stage.style.width = `${sw}px`;
      stage.style.height = `${sh}px`;
      stage.style.transform = rot === -90 ? `translate(0px, ${vh}px) rotate(-90deg)` : rot === 90 ? `translate(${vw}px, 0px) rotate(90deg)` : 'none';
      const s = Math.min((sw - 12) / W, (sh - 12) / (H + GH));
      scale = s;
      const left = (sw - W * s) / 2;
      const top = (sh - (H + GH) * s) / 2;
      world.style.transform = `translate(${left}px, ${top}px) scale(${s})`;
      const dpr = lite ? 1 : Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * s * dpr);
      canvas.height = Math.round(H * s * dpr);
      ctx.setTransform(s * dpr, 0, 0, s * dpr, 0, 0);
      const bx = Math.max(4, left - 22);
      $('.pb-close').style.left = `${bx}px`;
      $('.pb-close').style.top = `${Math.max(4, top - 10)}px`;
      $('.pb-rot').style.right = `${bx}px`;
      $('.pb-rot').style.top = `${Math.max(4, top - 10)}px`;
      $('.pb-one').style.right = `${bx + 50}px`;
      $('.pb-one').style.top = `${Math.max(4, top - 10)}px`;
      $('.pb-rot').style.display = land && isTouch ? '' : 'none';
      launchBtn.style.right = `${Math.max(6, sw - (left + 412 * s))}px`;
      launchBtn.style.bottom = `${Math.max(6, sh - (top + (GH + H - 4) * s))}px`;
    }

    // ---------- estado da partida ----------
    const { segs, plunger } = buildSegs();
    let help = Math.max(0, Math.min(2, data.help == null ? (helpStart == null ? 2 : helpStart) : data.help));
    let one = data.one == null ? !!oneStart : !!data.one;
    let mode = 'menu';
    let paused = false;
    let tNow = 0;
    let balls = [];
    let ballNo = 1;
    let score = 0;
    let shownScore = -1;
    let jackStars = 0;
    let saveUntil = 0;
    const lanes = [false, false, false, false, false];
    let lanesResetAt = 0;
    const elf = { spot: null, state: 'hidden', camUntil: 0, since: 0 };
    const hut = { knocks: 0, state: 'closed', until: 0 }; // closed | turning | open | busy
    let party = null; // { kind: 'pilao' | 'final', t, chim: {...}, spawned }
    let mission = null; // { m, n, until }
    let missionCool = 0;
    const lant = { lit: true, at: 0 };
    let bat = null;
    let batNext = 30;
    let night = null; // { t } a Noite de Natal escurece a mesa por uns segundos
    let jackLit = (data.finais || 0) > 0;
    let ossChat = 40;
    const fl = {
      L: { px: 118, py: 692, side: 1, a: FL_REST, w: 0, up: false, len: 66, r1: 10, r2: 5.5 },
      R: { px: 268, py: 692, side: -1, a: FL_REST, w: 0, up: false, len: 66, r1: 10, r2: 5.5 },
      U: { px: 348, py: 360, side: -1, a: FL_REST, w: 0, up: false, len: 44, r1: 8, r2: 5 }, // o pequeno perto do Morro (vai junto com o da direita)
    };
    const press = { L: new Set(), R: new Set() };
    let charging = 0;
    let pull = 0;
    let readySince = 0;
    let lastHit = {};
    let rings = [];
    let pops = [];
    let sparks = [];
    let wrongSide = 0;
    let stats = null;
    let rideBall = null;
    let rampCombo = 0;
    let rampLast = -99;
    let flashT = 0;
    const newStats = () => ({ found: 0, photos: 0, jingles: 0, pilao: 0, cookies: 0, ramps: 0, pedidos: 0, finais: 0, bats: 0, lant: 0, lifeT: 0, lost: 0, ballStart: 0 });
    const G = () => HELP[help].g;
    const allDone = () => MISSION_IDS.every((id) => data.done[id]);

    // ---------- falas no letreiro ----------
    const who = $('.pb-who');
    const txt = $('.pb-txt');
    const sayBox = $('.pb-say');
    let sayUntil = 0;
    let sayPri = 0;
    let sayTimer = 0;
    const portraits = {};
    function portrait(id) {
      if (portraits[id]) return portraits[id];
      let s = '';
      if (portraitFor[id]) s = portraitFor[id]();
      else if (id.startsWith('toy:')) s = box('-30 -50 60 56', ofToySVG(KIT, id.slice(4)));
      portraits[id] = s;
      return s;
    }
    function say(id, text, pri = 1, ms = 3400) {
      const t = performance.now();
      if (pri < sayPri && t < sayUntil) return;
      who.innerHTML = portrait(id);
      txt.textContent = text;
      sayBox.classList.add('on');
      sayPri = pri;
      sayUntil = t + ms;
      clearTimeout(sayTimer);
      sayTimer = setTimeout(() => { sayBox.classList.remove('on'); sayPri = 0; }, ms);
    }
    const OSS = [...bordoes('ossinho'), ...OSSINHO_LINES];
    const LANT_LINES = bordoes('lanterninha').length ? bordoes('lanterninha') : ['Sss! Eu devolvo a bolinha!'];
    const BAT_LINES = bordoes('morcegos').length ? bordoes('morcegos') : ['Hihihi! Peguei a bolinha!'];

    const buzz = (ms) => { try { if (navigator.vibrate) navigator.vibrate(ms); } catch { /* */ } };
    let lastBuzz = 0;
    const softBuzz = (ms) => { const t = performance.now(); if (t - lastBuzz > 90) { lastBuzz = t; buzz(ms); } };

    function addScore(n, x, y) {
      score += n;
      if (x != null) pops.push({ x, y, t: 0, s: `+${fmt(n)}` });
    }

    // ---------- HUD ----------
    function hud() {
      if (score !== shownScore) { shownScore = score; $('.pb-score').textContent = fmt(score); }
      $('.pb-ball').textContent = `BOLA ${Math.min(ballNo, 3)}/3`;
      const f = fichas();
      $('.pb-fich').textContent = f === Infinity ? '🪙 ∞' : `🪙 ${f}`;
      $('.pb-stars').textContent = '⭐'.repeat(jackStars);
      $('.pb-pot').textContent = mission ? `${mission.m.icon} ${mission.n}/${mission.m.goal} · ${Math.max(0, Math.ceil(mission.until - tNow))}s`
        : party && party.kind === 'pilao' ? `🍪 ${Object.values(party.chim).filter(Boolean).length}/3` : '';
      $('.pb-one').classList.toggle('on', one);
      table.classList.toggle('pb-help0', help === 0);
    }

    // ---------- bolas ----------
    const newBall = (x, y, vx = 0, vy = 0) => ({ x, y, vx, vy, cap: null, ins: {}, still: 0, ign: null, dead: false, ride: null, carry: null });
    function ballToLane(auto = false) {
      balls.push(newBall(389, PLUNGER_Y - BR - 1));
      mode = 'ready';
      readySince = tNow;
      launchBtn.classList.toggle('hidden', auto);
      launchBtn.classList.toggle('pulse', !data.tut2);
      if (auto) setTimeout(() => launch(0.55), 650);
    }
    function launch(power) {
      const g = Math.sqrt(G() / 1100);
      let any = false;
      balls.forEach((b) => {
        if (!b.cap && !b.ride && !b.carry && b.x > 372 && b.y > 690) { b.y = PLUNGER_Y - BR - 1; b.vy = -(1250 + power * 450) * g; b.vx = 0; any = true; }
      });
      pull = 0;
      plunger.a[1] = plunger.b[1] = PLUNGER_Y;
      if (!any) return;
      play('whoosh');
      buzz(15);
      launchBtn.classList.add('hidden');
      if (mode === 'ready') {
        mode = 'play';
        saveUntil = tNow + HELP[help].save;
        stats.ballStart = tNow;
      }
      if (!data.tut2) { data.tut2 = true; persist(); }
    }

    // ---------- a Charllotte na mesa ----------
    function hideElf(first = false) {
      const opts2 = SPOT_IDS.filter((s) => s !== elf.spot);
      elf.spot = pick(opts2);
      elf.state = 'hidden';
      elf.since = tNow;
      SPOT_IDS.forEach((s) => { spotEl[s].classList.toggle('peek', s === elf.spot); spotEl[s].classList.remove('show'); });
      if (!first) say('charllotte', pick(['Hihi! Me escondi de novo na Vila! Procure o meu gorrinho! 🎅', 'Cadê a Charllotte? 🙈', 'Psiu... estou escondida na Vila! 🤫']), 1);
    }
    function elfHit(spot, x, y) {
      if (elf.state === 'hidden' && spot === elf.spot) {
        elf.state = 'shown';
        elf.camUntil = tNow + HELP[help].camera;
        spotEl[spot].classList.remove('peek');
        spotEl[spot].classList.add('show');
        stats.found++;
        addScore(2000, x, y);
        play('found');
        buzz([30, 40, 30]);
        flashT = tNow + 0.45;
        shake(1);
        const line2 = `Achou! Eu estava ${spotName[spot]}! Agora mire na câmera 📸`;
        say('charllotte', line2, 3, 4200);
        if (speak) speak(line2);
        burst(x, y, 14);
        progress('acha');
        return true;
      }
      if (elf.state === 'shown' && spot === elf.spot) {
        if (once('noTouch', 6)) say('charllotte', bordoes('charllotte')[0] || 'Psiu! Não pode me tocar! ✨', 2);
        addScore(50, x, y);
        return true;
      }
      if (elf.state === 'hidden' && once('wrong', 5)) say('charllotte', pick(['Hihi, aqui não! 😜', 'Quase! Procure o meu gorrinho vermelho! 🎅', 'Frio, frio! ❄️']), 1);
      return false;
    }
    function photo(x, y) {
      elf.state = 'photo';
      stats.photos++;
      addScore(5000, x, y);
      play('shutter');
      buzz(60);
      shake(2);
      const f = $('.pb-flash');
      f.classList.remove('go');
      void f.offsetWidth;
      f.classList.add('go');
      say('ossinho', pick(['Que foto linda! Vou pendurar na minha Oficina! 📸✨', 'CLICK! Foto de campeã! 📸', 'Uau! Que fotógrafa! 📸🦴']), 3);
      setTimeout(() => { if (mode !== 'over' && mode !== 'menu') hideElf(); }, 1500);
    }

    // ---------- pedidos do Ossinho ----------
    const askOf = (m) => (typeof m.ask === 'string' ? m.ask : m.ask[yaga] || m.ask.hut);
    function giveMission(id = null) {
      const notDone = MISSIONS.filter((m) => !data.done[m.id]);
      const list = notDone.filter((m) => m.id !== 'acha' || elf.state === 'hidden');
      const m = id ? MISSIONS.find((x) => x.id === id) : pick(list.length ? list : notDone.length ? notDone : MISSIONS);
      if (!m) return;
      mission = { m, n: 0, until: tNow + HELP[help].pedido };
      play('bones');
      say('ossinho', `Pedido do Ossinho: ${askOf(m)} ⏳`, 3, 4800);
      if (m.id === 'morcego' && !bat) batSpawn();
    }
    function progress(id, k = 1) {
      if (!mission || mission.m.id !== id) return;
      mission.n += k;
      if (mission.n < mission.m.goal) { if (mission.m.goal > 1) play('coin'); return; }
      const m = mission.m;
      mission = null;
      missionCool = tNow + 3;
      stats.pedidos++;
      data.done[m.id] = true;
      data.pedidos = (data.pedidos || 0) + 1;
      persist();
      addScore(5000, 118, 470);
      play('reward');
      buzz([30, 40, 30]);
      burst(118, 470, 16);
      if (allDone()) say('ossinho', 'Você fez TODOS os meus pedidos! Jogue a bolinha na minha casa: é hora da NOITE DE NATAL! 🎄', 3, 5200);
      else say('ossinho', pick(['Pedido cumprido! Obrigado, amiga! 🦴✨', 'Conseguiu! Meus ossinhos estão até dançando! 💃', 'Uhuu! Pedido feito! Plim-plom! 🎶']), 3, 3200);
    }

    // ---------- a casinha (ou a abóbora gigante) ----------
    const hutCls = (k, on) => { if (hutEl) hutEl.classList.toggle(k, on); };
    function hutBoing() { if (!hutEl) return; hutEl.classList.remove('boing'); void hutEl.getBoundingClientRect(); hutEl.classList.add('boing'); }
    function knock(b) {
      progress('casinha');
      if (hut.state === 'open') { hutCapture(b); return; }
      if (hut.state !== 'closed' || party) { addScore(100, 71, 380); play('pop'); return; }
      hut.knocks++;
      addScore(250, 71, 376);
      play('click');
      hutBoing();
      if (hut.knocks < 3) {
        if (once('knock', 3)) say('ossinho', hut.knocks === 1 ? 'Toc! Bata mais 2 vezes! 🚪' : 'Toc, toc! Só mais uma! 🚪', 1, 2000);
        return;
      }
      hut.knocks = 0;
      hut.state = 'turning';
      if (yaga === 'off') {
        say('ossinho', 'Toc, toc, toc! A abóbora gigante vai abrir a tampa! 🎃', 3, 3200);
        setTimeout(openHut, 900);
        return;
      }
      // ela fala as palavras mágicas e a casinha vira de frente
      say('eu', MAGIC_WORDS, 3, 4200);
      if (speak) speak(MAGIC_WORDS);
      play('magic');
      setTimeout(() => { hutCls('turning', true); }, 600);
      setTimeout(() => { hutCls('front', true); }, 1050);
      setTimeout(() => { hutCls('turning', false); openHut(); }, 1550);
    }
    function openHut() {
      if (closed || mode === 'over' || mode === 'menu') { hut.state = 'closed'; return; }
      hut.state = 'open';
      hut.until = tNow + 25;
      hutCls('open', true);
      play('open');
      if (yaga === 'met') say('yaga', `Oi, ${nome}! Que bom que você veio! Jogue a bolinha na porta! 🍪`, 3, 3800);
      else say('ossinho', yaga === 'off' ? 'A tampa abriu! Jogue a bolinha dentro da abóbora! 🎃' : 'A casinha virou e abriu a porta! Jogue a bolinha nela! 🚪', 3, 3600);
    }
    function closeHut(quiet = false) {
      hut.state = 'closed';
      hut.knocks = 0;
      hutCls('open', false);
      hutCls('dance', false);
      if (hutEl && hutEl.classList.contains('front')) {
        hutCls('turning', true);
        setTimeout(() => hutCls('front', false), 450);
        setTimeout(() => hutCls('turning', false), 900);
      }
      if (!quiet) say('ossinho', `${hutName === 'a casinha' ? 'A casinha cansou e virou de costas' : 'A abóbora fechou a tampa'}. Bata mais 3 vezes! 🚪`, 1);
    }
    function hutCapture(b) {
      hut.state = 'busy';
      b.cap = { s: DOOR, t: DOOR.hold };
      b.x = DOOR.x; b.y = DOOR.y; b.vx = 0; b.vy = 0;
      addScore(3000, 71, 440);
      startPilao();
    }

    // ---------- Voo do pilão / chuva de biscoitos (multibola) ----------
    function startPilao() {
      party = { kind: 'pilao', t: tNow, chim: { oficina: false, oss: false, morro: false }, spawned: false, fly: yaga === 'met' ? 0 : -1 };
      stats.pilao++;
      saveUntil = tNow + 12;
      play('jingle');
      buzz([40, 50, 40]);
      shake(2);
      if (yaga === 'met') {
        say('yaga', 'Vamos voar de pilão e levar os biscoitos de mel para a Vila? Segura firme! 🍪', 3, 4600);
        spr.pilao.classList.remove('hide');
      } else {
        hutCls('dance', true);
        say('ossinho', yaga === 'off' ? 'A abóbora gigante está cheia de biscoito de mel! Choveu biscoito! 🍪' : 'A casinha está dançando! Choveu biscoito de mel! 🍪', 3, 4200);
      }
      setTimeout(() => { if (party && party.kind === 'pilao' && mode === 'play') say('ossinho', 'Leve os biscoitos para a Oficina, para a minha casa e para o alto do Morro! 🍪', 2, 4200); }, 4800);
    }
    function spawnCookies() {
      // com a Vovó Yaga, quem solta os biscoitos é o pilão voando (em rules)
      if (!party || party.spawned || yaga === 'met') return;
      party.spawned = true;
      // saem pela porta (ou pela tampa da abóbora), pulando
      balls.push(newBall(DOOR.x - 6, DOOR.y, -40, 240), newBall(DOOR.x + 8, DOOR.y, 120, 200));
    }
    function cookieTo(where, x, y) {
      if (!party || party.kind !== 'pilao' || party.chim[where]) return false;
      party.chim[where] = true;
      stats.cookies++;
      addScore(3000, x, y - 14);
      play('nham');
      burst(x, y, 10);
      const n = Object.values(party.chim).filter(Boolean).length;
      if (n >= 3) {
        addScore(10000, 193, 520);
        play('reward');
        shake(2);
        say(yaga === 'met' ? 'yaga' : 'ossinho', 'Todos os biscoitos entregues! A Vila inteira está cheirando a mel! 🍯✨', 3, 4200);
      } else {
        say(yaga === 'met' ? 'yaga' : 'ossinho', pick(['Biscoito entregue! Nham! 🍪', 'Mais um biscoito de mel na Vila! 🍪', 'Hummm, que cheirinho! 🍪']), 2, 2400);
      }
      return true;
    }
    function endParty() {
      if (!party) return;
      const k = party.kind;
      party = null;
      spr.pilao.classList.add('hide');
      spr.sleigh.classList.add('hide');
      if (k === 'pilao') closeHut(true);
    }

    // ---------- Noite de Natal (a grande final) ----------
    function startFinal(b) {
      party = { kind: 'final', t: tNow, spawned: false };
      night = { t: tNow };
      b.cap = { s: SINKS[1], t: 3.6 };
      stats.finais++;
      data.finais = (data.finais || 0) + 1;
      data.done = {};
      persist();
      addScore(25000, 193, 470);
      play('santa');
      setTimeout(() => play('jingle'), 900);
      buzz([60, 60, 60]);
      flashT = tNow + 1.2;
      spr.sleigh.classList.remove('hide');
      say('ossinho', 'Você fez todos os meus pedidos! Olha lá no céu: é a NOITE DE NATAL! 🎄', 3, 4800);
      setTimeout(() => {
        if (closed || !party || party.kind !== 'final') return;
        jackLit = true;
        jstarEl.classList.add('on');
        play('star');
        say('jack', 'Prrr... acendi a minha estrela lá do céu estrelado para você! Feliz Natal! ⭐', 3, 4800);
      }, 2800);
    }
    function dropStars() {
      if (!party || party.spawned) return;
      party.spawned = true;
      saveUntil = tNow + 12;
      balls.push(newBall(130, 78, 30, 40), newBall(290, 78, -30, 40));
      say('ossinho', 'Chuva de estrelas do Papai Noel! ⭐⭐⭐', 2, 3400);
    }

    // ---------- morceguinhos travessos ----------
    const BAT_DROPS = () => {
      const free = LANES.map((x, i) => [x, i]).filter(([, i]) => !lanes[i]);
      return free.length && Math.random() < 0.7 ? [pick(free)[0], 82] : pick([[190, 176], [96, 340], [250, 330]]);
    };
    function batSpawn() {
      bat = { x: -30, y: 190, t: 0, life: mission && mission.m.id === 'morcego' ? 30 : 16, carry: null, drop: null, phase: 'fly', seed: rand(0, 6), fx: -30, fy: 190 };
      spr.bat.classList.remove('hide');
      say('morcego', pick(['Hihihi! Os morceguinhos querem brincar! 🦇', 'Morceguinho na mesa! Ele adora levar a bolinha para passear! 🦇']), 1, 3000);
      play('squeak');
    }
    function batGrab(b) {
      bat.carry = b;
      bat.phase = 'carry';
      bat.drop = BAT_DROPS();
      b.carry = bat;
      b.vx = 0; b.vy = 0;
      stats.bats++;
      addScore(750, b.x, b.y - 12);
      play('squeak');
      say('morcego', pick(BAT_LINES), 2, 2600);
      progress('morcego');
    }
    function batRelease() {
      const b = bat.carry;
      if (b) { b.carry = null; b.x = bat.x; b.y = bat.y + 8; b.vx = rand(-50, 50); b.vy = 80; b.ign = null; }
      bat.carry = null;
      bat.phase = 'leave';
      play('pop');
    }
    function batTick(dt) {
      if (!bat) return;
      bat.t += dt;
      const goal = (() => {
        if (bat.phase === 'carry') return bat.drop;
        if (bat.phase === 'leave') return [-50, 110];
        return [205 + 95 * Math.sin(bat.t * 0.7 + bat.seed), 250 + 70 * Math.sin(bat.t * 1.3 + bat.seed)];
      })();
      const sp = bat.phase === 'fly' ? (bat.t < 1.5 ? 220 : 400) : 210;
      const dx = goal[0] - bat.x; const dy = goal[1] - bat.y;
      const d = Math.hypot(dx, dy);
      const st = Math.min(d, sp * dt);
      if (d > 0.5) { bat.x += (dx / d) * st; bat.y += (dy / d) * st; }
      if (bat.phase === 'carry' && d < 4) { batRelease(); return; } // solta e, no próximo quadro, voa embora
      if (bat.phase === 'fly' && bat.t > bat.life) bat.phase = 'leave';
      if (bat.phase === 'leave' && d < 6) {
        bat = null;
        spr.bat.classList.add('hide');
        batNext = tNow + rand(35, 55);
        return;
      }
      spr.bat.style.transform = `translate(${(bat.x - 30).toFixed(1)}px, ${(bat.y - 30).toFixed(1)}px) scaleX(${dx < 0 ? -1 : 1})`;
    }

    // ---------- toques nas coisas da mesa ----------
    const once = (k, sec) => { if ((lastHit[`say:${k}`] || -99) + sec > tNow) return false; lastHit[`say:${k}`] = tNow; return true; };
    function onHit(tag, force, b) {
      if ((lastHit[tag] || -9) > tNow - 0.09) return;
      lastHit[tag] = tNow;
      const bx = b.x;
      const by = b.y;
      if (tag[0] === 'b' && tag.length === 2) {
        const bm = BUMPERS[+tag[1]];
        rings.push({ x: bm.x, y: bm.y, r: bm.r, t: 0 });
        addScore(100, bm.x, bm.y - 26);
        play(tag === 'b1' ? 'boing' : 'pop');
        softBuzz(8);
        if (force > 220) shake(1);
        progress('abobora');
        return;
      }
      if (tag === 'slingL' || tag === 'slingR') {
        if (force < 60) return;
        const k = batEl[tag === 'slingL' ? 'L' : 'R'];
        if (k) { k.classList.remove('swat'); void k.getBoundingClientRect(); k.classList.add('swat'); }
        addScore(30);
        if (once(tag, 2.5)) play('squeak'); else play('pop');
        softBuzz(6);
        return;
      }
      if (force < 40) return;
      if (tag === 'camera') {
        if (elf.state === 'shown') photo(bx, by);
        else { addScore(50, bx, by); play('click'); if (once('cam', 8) && elf.state === 'hidden') say('ossinho', 'Primeiro ache a Charllotte, depois a foto! 📸', 1); }
        return;
      }
      if (tag === 'hut') {
        if (elf.spot === 'hut' && elf.state === 'hidden') { elfHit('hut', bx, by); return; }
        knock(b);
        return;
      }
      if (tag === 'morro') {
        if (elfHit('morro', bx, by)) return;
        addScore(150, bx, by);
        play('cold');
        return;
      }
      if (SPOTS[tag]) {
        if (elfHit(tag, bx, by)) return;
        addScore(100, bx, by);
        play(tag === 'pumpkin' ? 'pop' : 'click');
      }
    }
    function onSink(s, b) {
      if (s.tag === 'oficina') {
        if (cookieTo('oficina', s.x, s.y)) return;
        progress('oficina');
        prize(s);
      } else if (s.tag === 'oss') {
        if (cookieTo('oss', s.x, s.y)) return;
        if (!party && allDone()) { startFinal(b); return; }
        addScore(500, s.x, s.y - 16);
        if (!party && !mission && tNow > missionCool) giveMission();
        else if (mission) { play('bones'); say('ossinho', `Lembra do meu pedido? ${askOf(mission.m)}`, 1, 3000); } else play('bones');
      }
    }
    // a máquina de brinquedos da Oficina dá um prêmio surpresa
    function prize(s) {
      play('magic');
      const opts2 = ['toy', 'toy', 'points'];
      if (jackStars < 3) opts2.push('star');
      if (!lant.lit) opts2.push('lant', 'lant');
      if (lanes.some((on) => !on)) opts2.push('note');
      const kind = pick(opts2);
      if (kind === 'toy') {
        const t = pick(OF_TOYS.filter((x) => x.id !== 'fantasma'));
        addScore(1500, s.x, s.y - 16);
        say(`toy:${t.id}`, `A máquina da Oficina fez um brinquedo: ${t.name}! ${t.icon}`, 2, 3400);
      } else if (kind === 'star') {
        jackStars++;
        addScore(500, s.x, s.y - 16);
        play('star');
        say('jack', 'A máquina fez uma estrelinha para mim! Agora eu pego mais uma bolinha! ⭐', 2, 3600);
      } else if (kind === 'lant') {
        lant.lit = true;
        addScore(500, s.x, s.y - 16);
        say('lanterninha', 'Sss! A máquina acendeu o meu rabinho! Eu devolvo a bolinha da esquerda! 🎃', 2, 3600);
      } else if (kind === 'note') {
        addScore(500, s.x, s.y - 16);
        say('ossinho', 'A máquina tocou uma nota no xilofone! 🦴🎶', 2, 2800);
        onLane(lanes.indexOf(false), true);
      } else {
        addScore(2500, s.x, s.y - 16);
        say('ossinho', 'Surpresa! A máquina soltou um monte de pontos! ✨', 2, 2800);
      }
    }
    function onRelease(s) {
      if (s.tag === 'door') {
        if (party && party.kind === 'pilao') spawnCookies();
        else closeHut(true);
      }
      if (s.tag === 'oss' && party && party.kind === 'final') dropStars();
    }

    // ---------- pista de gelo do Morro Caracol ----------
    const rq = { x: 0, y: 0, h: 0, ang: 0 };
    function rampAt(d) {
      const P = RAMP.pts;
      const f = Math.max(0, Math.min(P.length - 1.001, d / RAMP.step));
      const i = Math.floor(f); const k = f - i;
      const a = P[i]; const b = P[i + 1];
      rq.x = a.x + (b.x - a.x) * k; rq.y = a.y + (b.y - a.y) * k; rq.h = a.h + (b.h - a.h) * k;
      rq.ang = a.ang;
      return rq;
    }
    function rideStart(b) {
      b.ride = { d: 0 };
      b.vx = 0; b.vy = 0;
      rideBall = b;
      spr.rider.classList.remove('hide');
      rampCombo = tNow - rampLast < 8 ? Math.min(3, rampCombo + 1) : 1;
      stats.ramps++;
      play('whoosh');
      buzz(20);
      say('ossinho', [null, pick(['Uiii! Pela pista de gelo do Morro Caracol! ⛰️', 'Lá vai a bolinha escorregando em caracol! 🌀', 'Segura que o gelo é liso! ❄️']),
        'Escorregada dupla! ⛰️⛰️', 'ESCORREGADA TRIPLA! Meus ossinhos ficaram tontos! 🌀🌀🌀'][rampCombo], 2, 2600);
    }
    function rideEnd(b) {
      b.ride = null;
      b.x = RAMP_OUT[0]; b.y = RAMP_OUT[1];
      b.vx = 0; b.vy = 260;
      rideBall = null;
      rampLast = tNow;
      spr.rider.classList.add('hide');
      addScore(2000 * rampCombo, 320, 540);
      play('cold');
      shake(1);
      burst(RAMP_OUT[0], RAMP_OUT[1] - 8, 8);
      progress('morro');
      if (cookieTo('morro', RAMP_OUT[0], RAMP_OUT[1])) return;
      // o escorregador toca a próxima nota do xilofone
      const i = lanes.indexOf(false);
      if (i >= 0) onLane(i, true);
    }
    function rideCancel() {
      rideBall = null;
      spr.rider.classList.add('hide');
    }
    const reduceMotion = (() => { try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; } })();
    let shakeT = -9;
    const SHAKE = [[0, 0], [-2, 1.4], [2, -1], [-1.4, 0.8], [1, -0.5], [0, 0]];
    function shake(n = 1) {
      if (n > 1) flashT = tNow + 0.45;
      if (lite || reduceMotion || tNow - shakeT < 0.3 || !table.animate) return;
      shakeT = tNow;
      try { table.animate(SHAKE.map(([x, y]) => ({ transform: `translate(${x * n}px, ${y * n}px)` })), { duration: 240 + n * 40 }); } catch { /* */ }
    }

    // ---------- xilofone de ossinhos (Jingle Bells, sempre na ordem) ----------
    function onLane(i, quiet = false) {
      if (i < 0) return;
      progress('xilo');
      if (lanes[i] || lanesResetAt) {
        addScore(50);
        playXylo(freqOf(pick(['C5', 'E5', 'G5'])), 0, 0.3);
        return;
      }
      lanes[i] = true;
      const lit = lanes.filter(Boolean).length;
      addScore(100, LANES[i], LANE_Y - 18);
      playChunk(lit - 1);
      if (lit < 5) {
        if (!quiet && lit === 1 && once('xilo', 20)) say('ossinho', 'Plim! Cada ossinho aceso toca um pedacinho de Jingle Bells! 🦴🎶', 1, 3000);
        return;
      }
      stats.jingles++;
      lanesResetAt = tNow + 3.2;
      addScore(2500, 207, 160);
      buzz([40, 50, 40]);
      shake(2);
      if (ossEl) ossEl.classList.add('dance');
      say('ossinho', 'JINGLE BONES! Jingle Bones! Plim-plom, plim-plom! 🦴🎶💃', 3, 4000);
      burst(207, 128, 20);
    }

    // ---------- física ----------
    function bounce(b, nx, ny, s, svx = 0, svy = 0) {
      const rvx = b.vx - svx;
      const rvy = b.vy - svy;
      const vn = rvx * nx + rvy * ny;
      if (vn >= 0) return 0;
      const k = 1 + (s.e == null ? 0.45 : s.e);
      b.vx = rvx - k * vn * nx + svx;
      b.vy = rvy - k * vn * ny + svy;
      if (s.kick && -vn > (s.kickMin == null ? 50 : s.kickMin)) { b.vx += nx * s.kick; b.vy += ny * s.kick; }
      return -vn;
    }
    function segHit(b, s) {
      const ax = s.a[0]; const ay = s.a[1];
      const dx = s.b[0] - ax; const dy = s.b[1] - ay;
      const L2 = dx * dx + dy * dy;
      let t = ((b.x - ax) * dx + (b.y - ay) * dy) / L2;
      t = t < 0 ? 0 : t > 1 ? 1 : t;
      const qx = ax + dx * t; const qy = ay + dy * t;
      let nx = b.x - qx; let ny = b.y - qy;
      const rr = BR + s.r;
      const d2 = nx * nx + ny * ny;
      if (d2 >= rr * rr) return -1;
      const d = Math.sqrt(d2) || 0.0001;
      nx /= d; ny /= d;
      if (s.oneWay && nx * s.oneWay[0] + ny * s.oneWay[1] <= 0) return -1;
      b.x = qx + nx * rr;
      b.y = qy + ny * rr;
      return bounce(b, nx, ny, s, s.svx || 0, s.svy || 0);
    }
    function circHit(b, o) {
      const dx = b.x - o.x; const dy = b.y - o.y;
      const rr = BR + o.r;
      const d2 = dx * dx + dy * dy;
      if (d2 >= rr * rr) return -1;
      const d = Math.sqrt(d2) || 0.0001;
      const nx = dx / d; const ny = dy / d;
      b.x = o.x + nx * rr;
      b.y = o.y + ny * rr;
      return bounce(b, nx, ny, o);
    }
    function flipHit(b, f) {
      const dirx = f.side * Math.cos(f.a); const diry = Math.sin(f.a);
      const tx = f.px + dirx * f.len; const ty = f.py + diry * f.len;
      const dx = tx - f.px; const dy = ty - f.py;
      let t = ((b.x - f.px) * dx + (b.y - f.py) * dy) / (f.len * f.len);
      t = t < 0 ? 0 : t > 1 ? 1 : t;
      const qx = f.px + dx * t; const qy = f.py + dy * t;
      const rad = f.r1 + (f.r2 - f.r1) * t;
      let nx = b.x - qx; let ny = b.y - qy;
      const rr = BR + rad;
      const d2 = nx * nx + ny * ny;
      if (d2 >= rr * rr) return;
      const d = Math.sqrt(d2) || 0.0001;
      nx /= d; ny /= d;
      b.x = qx + nx * rr;
      b.y = qy + ny * rr;
      const cx = qx + nx * rad - f.px; const cy = qy + ny * rad - f.py;
      const w = f.w;
      const svx = f.side > 0 ? -w * cy : w * cy;
      const svy = f.side > 0 ? w * cx : -w * cx;
      bounce(b, nx, ny, { e: 0.22 }, svx, svy);
    }

    const batC = { x: 0, y: 0, r: 16 };
    function step(dt) {
      tNow += dt;
      fl.U.up = fl.R.up;
      ['L', 'R', 'U'].forEach((k) => {
        const f = fl[k];
        const target = f.up ? FL_UP : FL_REST;
        const prev = f.a;
        if (f.a > target) f.a = Math.max(target, f.a - 24 * dt);
        else if (f.a < target) f.a = Math.min(target, f.a + 15 * dt);
        f.w = (f.a - prev) / dt;
      });
      const g = G();
      for (const b of balls) {
        if (b.dead) continue;
        if (b.ride) {
          b.ride.d += RAMP_V * dt;
          if (b.ride.d >= RAMP.len) rideEnd(b);
          else { const q = rampAt(b.ride.d); b.x = q.x; b.y = q.y; }
          continue;
        }
        if (b.carry) { b.x = b.carry.x; b.y = b.carry.y + 8; continue; }
        if (b.cap) {
          b.cap.t -= dt;
          if (b.cap.t <= 0) {
            const s = b.cap.s;
            b.cap = null;
            const [ox, oy] = s.out || [s.x, s.y];
            b.x = ox; b.y = oy;
            b.vx = s.eject[0] + rand(-40, 40);
            b.vy = s.eject[1] + rand(-30, 30);
            b.ign = { s, until: tNow + 0.6 };
            onRelease(s);
          }
          continue;
        }
        b.vy += g * dt;
        const sp2 = b.vx * b.vx + b.vy * b.vy;
        if (sp2 > VMAX * VMAX) { const k = VMAX / Math.sqrt(sp2); b.vx *= k; b.vy *= k; }
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        for (let i = 0; i < segs.length; i++) {
          const s = segs[i];
          if (s.help && help === 0) continue;
          const f = segHit(b, s);
          if (f > 0 && s.tag) { onHit(s.tag, f, b); if (b.cap) break; }
        }
        if (b.cap) continue;
        for (let i = 0; i < CIRCS.length; i++) {
          const o = CIRCS[i];
          const f = circHit(b, o);
          if (f > 0 && o.tag) onHit(o.tag, f, b);
        }
        flipHit(b, fl.L);
        flipHit(b, fl.R);
        flipHit(b, fl.U);
        // morceguinho: se encostar na bolinha, leva ela para passear
        if (bat && bat.phase === 'fly' && !bat.carry && bat.t > 1) {
          batC.x = bat.x; batC.y = bat.y;
          const dx = b.x - batC.x; const dy = b.y - batC.y;
          if (dx * dx + dy * dy < (BR + batC.r) * (BR + batC.r)) { batGrab(b); continue; }
        }
        // a Lanterninha devolve a bolinha que cai pelo ralo da esquerda
        if (lant.lit && b.x < 40 && b.y > LANT.y0 && b.y < LANT.y1 && b.vy > 0) {
          lant.lit = false;
          lant.at = tNow + HELP[help].lant;
          b.vy = -(1150 + rand(0, 120)) * Math.sqrt(g / 1100);
          b.vx = rand(10, 50);
          stats.lant++;
          addScore(500, 40, 640);
          play('boing');
          buzz(25);
          rings.push({ x: LANT.tail[0], y: LANT.tail[1], r: 10, t: 0 });
          say('lanterninha', pick(LANT_LINES), 2, 2600);
        }
        // boca da pista de gelo (só entra subindo, e se a pista estiver livre)
        if (!rideBall && b.vy < -150) {
          const dx = b.x - RAMP_IN.x; const dy = b.y - RAMP_IN.y;
          if (dx * dx + dy * dy < RAMP_IN.r * RAMP_IN.r) { rideStart(b); continue; }
        }
        for (let i = 0; i < SINKS.length; i++) {
          const s = SINKS[i];
          if (b.ign && b.ign.s === s && b.ign.until > tNow) continue;
          const dx = b.x - s.x; const dy = b.y - s.y;
          if (dx * dx + dy * dy < s.r * s.r) {
            b.cap = { s, t: party && party.kind === 'pilao' ? 0.6 : s.hold };
            b.x = s.x; b.y = s.y; b.vx = 0; b.vy = 0;
            onSink(s, b);
            break;
          }
        }
        if (b.cap) continue;
        if (b.y < LANE_Y + 16 && b.y > LANE_Y - 16) {
          for (let i = 0; i < LANES.length; i++) {
            const inside = Math.abs(b.x - LANES[i]) < 12;
            if (inside && !b.ins[i]) { b.ins[i] = true; onLane(i); } else if (!inside) b.ins[i] = false;
          }
        } else b.ins = {};
        if (b.y > H + 24) b.dead = true;
      }
      for (let i = 0; i < balls.length; i++) {
        for (let j = i + 1; j < balls.length; j++) {
          const a = balls[i]; const b = balls[j];
          if (a.cap || b.cap || a.dead || b.dead || a.ride || b.ride || a.carry || b.carry) continue;
          const dx = b.x - a.x; const dy = b.y - a.y;
          const d2 = dx * dx + dy * dy;
          if (d2 >= 4 * BR * BR || d2 === 0) continue;
          const d = Math.sqrt(d2); const nx = dx / d; const ny = dy / d;
          const push = (2 * BR - d) / 2;
          a.x -= nx * push; a.y -= ny * push; b.x += nx * push; b.y += ny * push;
          const vn = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
          if (vn < 0) { const k = vn * 0.95; a.vx += nx * k; a.vy += ny * k; b.vx -= nx * k; b.vy -= ny * k; }
        }
      }
    }

    // ---------- a cada quadro: regras e tempos ----------
    function rules(dt) {
      if (balls.some((b) => b.dead)) {
        balls = balls.filter((b) => !b.dead);
        if (!balls.length && mode === 'play') ballLost();
      }
      // multibola acabou (sobrou uma bolinha só)
      if (party && party.spawned && balls.length <= 1) endParty();
      balls.forEach((b) => {
        if (b.cap || b.ride || b.carry || (b.x > 372 && b.y > 690)) { b.still = 0; return; }
        if (Math.abs(b.vx) + Math.abs(b.vy) < 30) b.still += dt; else b.still = 0;
        if (b.still > 2.6) {
          b.still = 0;
          b.vx = rand(-160, 160);
          b.vy = -460;
          if (once('stuck', 10)) say('ossinho', 'Opa! Deixa que eu dou um empurrãozinho com o meu ossinho! 🦴', 2);
        }
      });
      if (mode === 'play' && balls.length && balls.every((b) => b.x > 372 && b.y > 700 && Math.abs(b.vy) < 40)) {
        if (launchBtn.classList.contains('hidden')) { launchBtn.classList.remove('hidden'); readySince = tNow; }
      }
      if (!launchBtn.classList.contains('hidden') && tNow - readySince > 12) launch(0.5);
      if (elf.state === 'shown' && tNow > elf.camUntil) hideElf();
      // xilofone: depois da música inteira, os ossinhos apagam
      if (lanesResetAt && tNow > lanesResetAt) { lanesResetAt = 0; lanes.fill(false); if (ossEl) ossEl.classList.remove('dance'); }
      // a porta da casinha fecha sozinha se ninguém entrar
      if (hut.state === 'open' && tNow > hut.until) closeHut(false);
      // pedido do Ossinho: o tempo acabou
      if (mission && tNow > mission.until) {
        mission = null;
        missionCool = tNow + 4;
        say('ossinho', 'Ih, o tempo do pedido acabou! Depois eu peço de novo. 😉', 1, 3000);
      }
      // Lanterninha: o rabinho acende de novo
      if (!lant.lit && tNow > lant.at) { lant.lit = true; play('sparkle'); }
      // morceguinhos
      if (!bat && mode === 'play' && tNow > batNext && !party) batSpawn();
      batTick(dt);
      // o Ossinho conversa de vez em quando
      if (mode === 'play' && tNow > ossChat) { ossChat = tNow + rand(40, 60); say('ossinho', pick(OSS), 0, 3600); }
      // voo do pilão: a Vovó Yaga atravessa a mesa lá em cima e solta os biscoitos
      if (party && party.kind === 'pilao' && party.fly >= 0) {
        party.fly += dt;
        const k = party.fly / 3.8;
        const x = -70 + k * 560;
        const y = 64 + Math.sin(k * 6) * 8;
        spr.pilao.style.transform = `translate(${(x - 42).toFixed(1)}px, ${(y - 60).toFixed(1)}px)`;
        if (!party.spawned && x > 150) {
          party.spawned = true;
          balls.push(newBall(150, 96, 40, 60));
          setTimeout(() => { if (party && party.kind === 'pilao' && mode === 'play') balls.push(newBall(270, 96, -40, 60)); }, 450);
        }
        if (k > 1) { party.fly = -1; spr.pilao.classList.add('hide'); }
      }
      // Noite de Natal: o trenó do Papai Noel atravessa o céu da mesa
      if (party && party.kind === 'final') {
        const k = (tNow - party.t) / 5.5;
        if (k <= 1) spr.sleigh.style.transform = `translate(${(-210 + k * 640).toFixed(1)}px, ${(50 - Math.sin(k * Math.PI) * 26).toFixed(1)}px)`;
        else spr.sleigh.classList.add('hide');
      }
      if (night && tNow - night.t > 8) night = null;
      rings.forEach((q) => { q.t += dt; });
      rings = rings.filter((q) => q.t < 0.35);
      pops.forEach((q) => { q.t += dt; });
      pops = pops.filter((q) => q.t < 0.9);
      sparks.forEach((q) => { q.t += dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 300 * dt; });
      sparks = sparks.filter((q) => q.t < 0.7);
      if (charging) {
        pull = Math.min(1, (performance.now() - charging) / 900);
        plunger.a[1] = plunger.b[1] = PLUNGER_Y + pull * 22;
      }
    }

    function ballLost() {
      const life = tNow - stats.ballStart;
      if (tNow < saveUntil) {
        say('jack', 'Prrr... essa eu peguei! Toma a bolinha de volta! ⭐', 2);
        jackSave();
        return;
      }
      if (jackStars > 0) {
        jackStars--;
        say('jack', 'O Jack pegou a bolinha lá do céu estrelado e devolveu! ⭐', 3, 3800);
        jackSave();
        return;
      }
      stats.lifeT += life;
      stats.lost++;
      ballNo++;
      if (ballNo > 3) { gameOver(); return; }
      play('cold');
      say('ossinho', ballNo === 3 ? `Última bolinha! Capricha, ${nome}! 🦴` : `Bola ${ballNo}! Vai, ${nome}! 🎃`, 2);
      hideElf();
      if (hut.state === 'open') closeHut(true);
      ballToLane(false);
    }
    function jackSave() {
      play('star');
      buzz(30);
      for (let i = 0; i < 12; i++) sparks.push({ x: 193 + rand(-30, 30), y: H - 20, vx: rand(-80, 80), vy: rand(-380, -200), t: 0, star: true });
      setTimeout(() => { if (mode === 'play') { balls.push(newBall(389, PLUNGER_Y - BR - 1)); launch(0.5); } }, 700);
    }
    function burst(x, y, n = 10) {
      if (lite) n = Math.ceil(n / 2);
      for (let i = 0; i < n; i++) {
        const a = rand(0, TAU); const v = rand(80, 260);
        sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 80, t: 0 });
      }
    }

    // ---------- desenho do canvas ----------
    const glow = (() => {
      const k = document.createElement('canvas');
      k.width = k.height = 64;
      const x = k.getContext('2d');
      const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, 'rgba(255,240,160,1)'); g.addColorStop(0.4, 'rgba(255,190,80,.7)'); g.addColorStop(1, 'rgba(255,150,40,0)');
      x.fillStyle = g; x.fillRect(0, 0, 64, 64);
      return k;
    })();
    const TINTS = { none: ['#FFFFFF', '#E3E8EF', '#8C95A3', '#343A46'], star: ['#FFF8D6', '#F7D774', '#B8862A', '#5E3E08'] };
    const ballSprites = {};
    function ballSprite(tint) {
      if (ballSprites[tint]) return ballSprites[tint];
      const k = document.createElement('canvas');
      const sz = 48;
      k.width = k.height = sz;
      const x = k.getContext('2d');
      if (tint === 'cookie') {
        // biscoito de mel com glacê (como o da Vovó Yaga)
        x.fillStyle = '#D99A55'; x.beginPath(); x.arc(24, 24, 23, 0, TAU); x.fill();
        x.strokeStyle = '#B87333'; x.lineWidth = 4; x.beginPath(); x.arc(24, 24, 21, 0, TAU); x.stroke();
        x.strokeStyle = '#FFF8E6'; x.lineWidth = 3.4; x.setLineDash([5, 4]); x.beginPath(); x.arc(24, 24, 14, 0, TAU); x.stroke(); x.setLineDash([]);
        x.fillStyle = '#8C5A3C'; x.beginPath(); x.arc(18, 19, 3, 0, TAU); x.arc(31, 28, 3, 0, TAU); x.fill();
        x.fillStyle = 'rgba(255,255,255,.5)'; x.beginPath(); x.ellipse(16, 13, 5, 3, -0.5, 0, TAU); x.fill();
      } else {
        const [c0, c1, c2, c3] = TINTS[tint] || TINTS.none;
        const g = x.createRadialGradient(sz * 0.38, sz * 0.32, 1, sz / 2, sz / 2, sz / 2);
        g.addColorStop(0, c0); g.addColorStop(0.28, c1); g.addColorStop(0.72, c2); g.addColorStop(1, c3);
        x.fillStyle = g;
        x.beginPath(); x.arc(sz / 2, sz / 2, sz / 2 - 1, 0, TAU); x.fill();
        x.save();
        x.globalCompositeOperation = 'source-atop';
        const w = x.createLinearGradient(0, sz * 0.58, 0, sz);
        w.addColorStop(0, 'rgba(255,190,140,0)'); w.addColorStop(1, 'rgba(255,170,90,.55)');
        x.fillStyle = w; x.fillRect(0, sz * 0.5, sz, sz * 0.5);
        x.restore();
        x.fillStyle = 'rgba(255,255,255,.95)';
        x.beginPath(); x.ellipse(sz * 0.36, sz * 0.3, sz * 0.11, sz * 0.08, -0.5, 0, TAU); x.fill();
      }
      ballSprites[tint] = k;
      return k;
    }
    const shadowSpr = (() => {
      const k = document.createElement('canvas');
      k.width = k.height = 48;
      const x = k.getContext('2d');
      const g = x.createRadialGradient(24, 24, 0, 24, 24, 24);
      g.addColorStop(0, 'rgba(14,6,40,.55)'); g.addColorStop(0.55, 'rgba(14,6,40,.28)'); g.addColorStop(1, 'rgba(14,6,40,0)');
      x.fillStyle = g; x.fillRect(0, 0, 48, 48);
      return k;
    })();
    const dot = (x, y, rad) => ctx.drawImage(glow, x - rad, y - rad, rad * 2, rad * 2);

    // os flippers são ossinhos (como os do Ossinho): o desenho de cada tamanho é feito uma vez só
    const bonePaths = {};
    function bonePath(f) {
      const key = `${f.len}:${f.r1}:${f.r2}`;
      if (bonePaths[key]) return bonePaths[key];
      const q = new Path2D();
      q.arc(0, 0, f.r1, Math.PI / 2, Math.PI * 1.5);
      q.lineTo(f.len, -f.r2);
      q.arc(f.len, 0, f.r2, -Math.PI / 2, Math.PI / 2);
      q.closePath();
      const k = new Path2D();
      k.addPath(q);
      [[-f.r1 * 0.35, -f.r1 * 0.72, f.r1 * 0.62], [-f.r1 * 0.35, f.r1 * 0.72, f.r1 * 0.62], [f.len + f.r2 * 0.3, -f.r2 * 0.78, f.r2 * 0.78], [f.len + f.r2 * 0.3, f.r2 * 0.78, f.r2 * 0.78]].forEach(([x, y, rr]) => {
        const o = new Path2D();
        o.arc(x, y, rr, 0, TAU);
        k.addPath(o);
      });
      bonePaths[key] = { body: q, knobs: k };
      return bonePaths[key];
    }
    function drawFlipper(f) {
      const rot = f.side > 0 ? f.a : Math.PI - f.a;
      const P = bonePath(f);
      ctx.save();
      ctx.translate(f.px + 4, f.py + 6);
      ctx.rotate(rot);
      ctx.fillStyle = 'rgba(14,6,40,.32)';
      ctx.fill(P.knobs);
      ctx.restore();
      ctx.save();
      ctx.translate(f.px, f.py);
      ctx.rotate(rot);
      ctx.fillStyle = '#F7F4EE';
      ctx.fill(P.knobs);
      ctx.save();
      ctx.clip(P.knobs);
      const g = ctx.createLinearGradient(0, -12, 0, 12);
      g.addColorStop(0, 'rgba(255,255,255,.7)'); g.addColorStop(0.5, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(120,100,80,.35)');
      ctx.fillStyle = g;
      ctx.fillRect(-14, -14, f.len + 24, 28);
      ctx.restore();
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = '#B9AFA0';
      ctx.stroke(P.knobs);
      ctx.fillStyle = '#C25E00';
      ctx.beginPath(); ctx.arc(0.5, 0.8, 3.6, 0, TAU); ctx.fill();
      ctx.fillStyle = '#FF9F2E';
      ctx.beginPath(); ctx.arc(0, 0, 3, 0, TAU); ctx.fill();
      ctx.restore();
    }
    function drawRide() {
      if (!rideBall || !rideBall.ride) return;
      const q = rampAt(rideBall.ride.d);
      const [sx, sy] = shadowOf(q.x, q.y, q.h);
      const s = 1 + q.h / 40;
      ctx.drawImage(shadowSpr, sx - 11 * s, sy - 9 * s, 22 * s, 18 * s);
      const k = 1 + q.h / 85;
      spr.rider.style.transform = `translate(${(q.x - 9).toFixed(1)}px, ${(q.y - 9).toFixed(1)}px) scale(${k.toFixed(3)})`;
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      const blink = Math.floor(tNow * 4) % 2 === 0;
      balls.forEach((b) => {
        if (b.ride) return;
        if (b.carry) { ctx.drawImage(shadowSpr, b.x + 10 - 10, b.y + 26 - 10, 20, 20); return; }
        const s = b.cap ? 0.7 : 1;
        ctx.drawImage(shadowSpr, b.x + 4 - 13 * s, b.y + 6 - 13 * s, 26 * s, 26 * s);
      });
      drawRide();
      // a Noite de Natal: a mesa escurece e as luzes ficam mais bonitas
      if (night) {
        const k = (tNow - night.t) / 8;
        const a = Math.min(1, k * 5) * Math.min(1, (1 - k) * 4) * 0.62;
        if (a > 0) { ctx.fillStyle = `rgba(10,8,40,${a.toFixed(3)})`; ctx.fillRect(0, 0, W, H); }
      }
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      if (flashT > tNow) {
        BUMPERS.forEach((bm) => dot(bm.x, bm.y, 34));
        LANES.forEach((x) => dot(x, LANE_Y, 16));
      }
      lanes.forEach((on, i) => { if (on) dot(LANES[i], LANE_Y, lanesResetAt && blink ? 28 : 22); });
      if (elf.state === 'shown') {
        dot(STAR_INS[0], STAR_INS[1], blink ? 48 : 40);
        if (blink) dot(30, 475, 30);
      }
      // boca da pista de gelo: luzinhas chamando
      if (!rideBall) { const k2 = Math.floor(tNow * 3) % 2; dot(k2 ? 334 : 358, 296, 11); }
      // batidas na casinha e a porta aberta
      KNOCK_LAMPS.forEach(([x, y], i) => { if (i < hut.knocks) dot(x, y, 12); });
      if (hut.state === 'open') dot(DOOR.x, DOOR.y - 8, blink ? 30 : 22);
      // casa do Ossinho: os pedidos cumpridos e o chamado para o próximo
      OSS_LAMPS.forEach(([x, y], i) => { if (data.done[MISSION_IDS[i]]) dot(x, y, 10); });
      if (!party && allDone()) dot(118, 488, blink ? 40 : 30);
      else if (!mission && !party && Math.floor(tNow * 1.5) % 3 === 0) dot(118, 488, 18);
      if (mission && blink) dot(118, 488, 22);
      // voo do pilão: as três chaminés que esperam biscoito
      if (party && party.kind === 'pilao' && blink) {
        if (!party.chim.oficina) dot(64, 250, 26);
        if (!party.chim.oss) dot(118, 488, 26);
        if (!party.chim.morro) dot(RAMP_IN.x, RAMP_IN.y, 26);
      }
      // a Lanterninha com o rabinho aceso
      if (lant.lit) dot(LANT.tail[0], LANT.tail[1], 14 + Math.sin(tNow * 5) * 3);
      // a estrela do Jack
      if (jackLit) dot(JSTAR[0], JSTAR[1], 26 + Math.sin(tNow * 3) * 4);
      // dica: o lugar onde ela está brilha de leve depois de um tempo
      if (elf.state === 'hidden' && tNow - elf.since > [40, 30, 18][help] && Math.floor(tNow * 2) % 2 === 0) {
        const L = SPOTS[elf.spot].lamp;
        dot(L[0], L[1], 26);
      }
      rings.forEach((q) => {
        ctx.globalAlpha = 1 - q.t / 0.35;
        dot(q.x, q.y, q.r + 10 + q.t * 50);
      });
      ctx.restore();
      if (elf.state === 'shown') {
        ctx.save();
        ctx.font = `${blink ? 22 : 18}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('📸', 58, 482);
        ctx.restore();
      }
      drawFlipper(fl.L);
      drawFlipper(fl.R);
      drawFlipper(fl.U);
      const py = PLUNGER_Y + pull * 22;
      ctx.fillStyle = plungerGrad;
      ctx.fillRect(383, py + 4, 12, H - py);
      ctx.strokeStyle = '#6E7684';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let y = py + 6; y < H; y += 5) { ctx.moveTo(381, y); ctx.lineTo(397, y + 2.5); }
      ctx.stroke();
      ctx.fillStyle = 'rgba(14,6,40,.3)';
      ctx.fillRect(379, py + 4, 26, 5);
      ctx.fillStyle = '#FF8C1A';
      ctx.fillRect(376, py, 26, 7);
      ctx.fillStyle = 'rgba(255,255,255,.45)';
      ctx.fillRect(377, py + 0.8, 24, 1.6);
      const tint = party ? (party.kind === 'pilao' ? 'cookie' : 'star') : 'none';
      balls.forEach((b) => {
        if (b.ride) return;
        const s = b.cap ? 0.7 : 1;
        ctx.globalAlpha = b.cap ? 0.6 : 1;
        ctx.drawImage(ballSprite(tint), b.x - BR * s, b.y - BR * s, BR * 2 * s, BR * 2 * s);
        ctx.globalAlpha = 1;
      });
      sparks.forEach((q) => {
        ctx.globalAlpha = 1 - q.t / 0.7;
        if (q.star) { ctx.font = '14px sans-serif'; ctx.fillText('⭐', q.x, q.y); } else dot(q.x, q.y, 6);
      });
      ctx.globalAlpha = 1;
      ctx.font = `700 15px ${FONT}`;
      ctx.textAlign = 'center';
      pops.forEach((q) => {
        ctx.globalAlpha = 1 - q.t / 0.9;
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#3A1E5A';
        ctx.strokeText(q.s, q.x, q.y - q.t * 30);
        ctx.fillStyle = '#FFB347';
        ctx.fillText(q.s, q.x, q.y - q.t * 30);
      });
      ctx.globalAlpha = 1;
    }
    const plungerGrad = (() => {
      const g = ctx.createLinearGradient(383, 0, 395, 0);
      g.addColorStop(0, '#8C95A3'); g.addColorStop(0.4, '#F2F5F9'); g.addColorStop(1, '#6E7684');
      return g;
    })();

    // ---------- laço principal ----------
    let raf = 0;
    let last = 0;
    let acc = 0;
    let hudT = 0;
    let perfSum = 0;
    let perfN = 0;
    let slowWins = 0;
    function frame(ts) {
      if (closed) return;
      raf = requestAnimationFrame(frame);
      const raw = Math.max(0, (ts - (last || ts)) / 1000);
      const dt = Math.min(0.034, raw);
      last = ts;
      if (!paused && mode === 'play' && !lite && raw < 0.25) {
        perfSum += raw; perfN++;
        if (perfSum > 3) {
          slowWins = perfSum / perfN > 1 / 42 ? slowWins + 1 : 0;
          perfSum = 0; perfN = 0;
          if (slowWins >= 2) { lite = true; layout(); }
        }
      }
      if (!paused && (mode === 'play' || mode === 'ready')) {
        acc += dt;
        let n = 0;
        while (acc >= DT && n < 40) { step(DT); acc -= DT; n++; }
        if (n >= 40) acc = 0;
        rules(dt);
      }
      draw();
      hudT += dt;
      if (hudT > 0.12) { hudT = 0; hud(); }
    }

    // ---------- toques ----------
    function setFlip(side, on) {
      const wasUp = fl[side].up;
      fl[side].up = on;
      if (on && !wasUp) { play('click'); softBuzz(10); }
    }
    function syncFlips() {
      const l = press.L.size > 0;
      const rr = press.R.size > 0;
      if (one) { setFlip('L', l || rr); setFlip('R', l || rr); } else { setFlip('L', l); setFlip('R', rr); }
    }
    function checkSide(side) {
      if (one || mode !== 'play') return;
      const low = balls.filter((b) => !b.cap && !b.ride && !b.carry && b.y > 600 && b.vy > 0);
      if (!low.length) return;
      const near = low.reduce((a, b) => (b.y > a.y ? b : a));
      const ballSide = near.x < 193 ? 'L' : 'R';
      if (ballSide !== side && press[ballSide].size === 0) wrongSide++;
      if (wrongSide >= 6) {
        one = true;
        data.one = true;
        persist();
        say('charllotte', 'Dica: agora qualquer toque mexe os DOIS flippers! 👆', 3, 4200);
      }
    }
    ['l', 'r'].forEach((s) => {
      const z = $(`.pb-zone.${s}`);
      const side = s === 'l' ? 'L' : 'R';
      z.addEventListener('pointerdown', (ev) => {
        ev.preventDefault();
        try { z.setPointerCapture(ev.pointerId); } catch { /* */ }
        press[side].add(ev.pointerId);
        checkSide(side);
        syncFlips();
      });
      const up = (ev) => { press[side].delete(ev.pointerId); syncFlips(); };
      z.addEventListener('pointerup', up);
      z.addEventListener('pointercancel', up);
      z.addEventListener('lostpointercapture', up);
    });
    launchBtn.addEventListener('pointerdown', (ev) => { ev.preventDefault(); ev.stopPropagation(); charging = performance.now(); play('tap'); });
    const release = () => { if (!charging) return; const pw = Math.min(1, (performance.now() - charging) / 900); charging = 0; launch(pw); };
    launchBtn.addEventListener('pointerup', release);
    launchBtn.addEventListener('pointercancel', release);
    launchBtn.addEventListener('pointerleave', release);
    const KEYS_L = ['ArrowLeft', 'KeyZ', 'ShiftLeft'];
    const KEYS_R = ['ArrowRight', 'Slash', 'ShiftRight', 'KeyM'];
    const onKey = (ev, down) => {
      if (KEYS_L.includes(ev.code)) { if (down) press.L.add('k'); else press.L.delete('k'); syncFlips(); ev.preventDefault(); }
      if (KEYS_R.includes(ev.code)) { if (down) press.R.add('k'); else press.R.delete('k'); syncFlips(); ev.preventDefault(); }
      if (ev.code === 'Space' || ev.code === 'ArrowDown') {
        ev.preventDefault();
        if (down && !charging && !ev.repeat) charging = performance.now();
        if (!down) release();
      }
    };
    const kd = (ev) => onKey(ev, true);
    const ku = (ev) => onKey(ev, false);
    window.addEventListener('keydown', kd);
    window.addEventListener('keyup', ku);

    $('.pb-one').addEventListener('click', () => {
      one = !one;
      data.one = one;
      persist();
      play('tap');
      say('charllotte', one ? 'Um dedo só: qualquer toque mexe os flippers! 👆' : 'Agora cada lado mexe o seu flipper! 👈👉', 2);
      hud();
    });
    $('.pb-rot').addEventListener('click', () => {
      play('tap');
      rotPref = rotPref === -90 ? 90 : rotPref === 90 ? 0 : -90;
      layout();
    });
    $('.pb-close').addEventListener('click', () => {
      play('tap');
      if (mode === 'play' || mode === 'ready') { paused = true; showPause(true); return; }
      close();
    });
    const onResize = () => setTimeout(layout, 120);
    window.addEventListener('resize', onResize);
    if (screen.orientation) screen.orientation.addEventListener('change', onResize);
    const onVis = () => { if (document.hidden && (mode === 'play' || mode === 'ready')) { paused = true; showPause(false); } };
    document.addEventListener('visibilitychange', onVis);

    // ---------- telas (começo, como joga, pausa, fim) ----------
    const face = (id) => `<div class="pb-face">${portrait(id)}</div>`;
    function showCard(html, binds = {}) {
      card.innerHTML = html;
      menu.classList.remove('hidden');
      Object.entries(binds).forEach(([sel, fn]) => { const b = card.querySelector(sel); if (b) b.addEventListener('click', () => { play('tap'); fn(); }); });
    }
    const hideCard = () => menu.classList.add('hidden');
    const coins = () => { const f = fichas(); return f === Infinity ? '∞' : f > 0 ? '🪙'.repeat(Math.min(f, 6)) : '—'; };
    const pedRow = () => `<div class="pv-peds">${MISSIONS.map((m) => `<span class="${data.done[m.id] ? 'ok' : ''}">${m.icon}</span>`).join('')}</div>`;
    function showStart() {
      mode = 'menu';
      const f = fichas();
      const rec = data.best ? `<p>🏆 Recorde: <b>${fmt(data.best)}</b></p>` : '';
      if (f <= 0) {
        showCard(`${face('charllotte')}<h2>As fichas acabaram!</h2><p>Por hoje chega de pinball. Amanhã, depois de me achar, você ganha mais 3 fichas! 🪙</p>${rec}
          <button class="big-btn grey pb-x">⬅️ Sair</button>`, { '.pb-x': close });
        return;
      }
      const peds = allDone() ? '<p>🎄 A <b>Noite de Natal</b> está pronta! Jogue a bolinha na casa do Ossinho!</p>' : `<p>Pedidos do Ossinho:</p>${pedRow()}`;
      showCard(`${face('charllotte')}<h2>🎃 Pinball da Vila</h2><p>Fichas de hoje:</p><div class="pb-coins">${coins()}</div>${peds}${rec}
        <button class="big-btn pb-go">▶️ Jogar (usa 1 ficha)</button>
        <div class="pb-row"><button class="big-btn blue pb-how">❓ Como joga</button><button class="big-btn grey pb-x">⬅️ Sair</button></div>`,
      { '.pb-go': () => (data.tut ? startGame() : tutorial(startGame, true)), '.pb-how': () => tutorial(showStart, false), '.pb-x': close });
    }
    const hutTut = yaga === 'met' ? ['yaga', `Sou eu, a ${YAGA}! Bata 3 vezes na minha casinha de pernas de galinha! Ela vira de frente e abre a porta. Jogue a bolinha lá dentro para o ${partyName}! 🍪`]
      : yaga === 'off' ? ['ossinho', 'Bata 3 vezes na abóbora gigante! Ela abre a tampa. Jogue a bolinha lá dentro para a Chuva de biscoitos! 🍪']
        : ['ossinho', 'Bata 3 vezes na casinha de pernas de galinha! Ela vira de frente e abre a porta. Jogue a bolinha lá dentro para a Chuva de biscoitos! 🍪'];
    const TUT = [
      ['charllotte', 'Toque do lado ESQUERDO da tela para o flipper da esquerda, e do lado DIREITO para os da direita (o pequenininho perto do Morro vai junto)! 👈👉 Para lançar, segure o botão laranja "Puxe e solte" e solte!'],
      ['charllotte', `Eu me escondo na Vila: ${yaga === 'off' ? 'atrás da abóbora gigante, dentro da outra abóbora' : 'atrás da casinha, dentro da abóbora'}, no alto do Morro, na janela da Oficina ou atrás da árvore torta. Procure o meu gorrinho, acerte onde eu estiver e depois mire na câmera 📸!`],
      ['ossinho', 'Jogue a bolinha na porta da minha casa para ganhar um pedido! Cumpra TODOS os meus pedidos para ver a Noite de Natal! 🎄'],
      hutTut,
      ['jack', 'Os ossinhos lá em cima tocam Jingle Bells, o Morro tem uma pista de gelo e a Lanterninha devolve a bolinha da esquerda. E se ela cair, eu pego lá do céu estrelado! ⭐'],
    ];
    function tutorial(done, first) {
      let i = 0;
      showCard(`<div class="pb-car">
          <button class="pb-arw prev" aria-label="Dica anterior">◀</button>
          <div class="pb-view"><div class="pb-track">${TUT.map(([id, text]) => `<div class="pb-slide">${face(id)}<p>${text}</p></div>`).join('')}</div></div>
          <button class="pb-arw next" aria-label="Próxima dica">▶</button>
        </div>
        <div class="pb-dots">${TUT.map((_, k) => `<button class="pb-dot" aria-label="Dica ${k + 1}"></button>`).join('')}</div>
        <button class="big-btn pb-done">${first ? 'Vamos jogar! 🎉' : 'Entendi! 👍'}</button>`,
      { '.pb-done': () => { data.tut = true; persist(); done(); } });
      const track = card.querySelector('.pb-track');
      const prev = card.querySelector('.pb-arw.prev');
      const next = card.querySelector('.pb-arw.next');
      const dots = [...card.querySelectorAll('.pb-dot')];
      function go(k, quiet) {
        k = Math.max(0, Math.min(TUT.length - 1, k));
        if (k === i && !quiet) return;
        i = k;
        track.style.transform = `translateX(${-100 * i}%)`;
        prev.classList.toggle('off', i === 0);
        next.classList.toggle('off', i === TUT.length - 1);
        dots.forEach((d, n) => d.classList.toggle('on', n === i));
        if (!quiet) play('tap');
        const [id, text] = TUT[i];
        if (speak && id === 'charllotte') speak(text);
      }
      prev.addEventListener('click', () => go(i - 1));
      next.addEventListener('click', () => go(i + 1));
      dots.forEach((d, n) => d.addEventListener('click', () => go(n)));
      const view = card.querySelector('.pb-view');
      let sx = null;
      let sy = 0;
      view.addEventListener('pointerdown', (ev) => { sx = ev.clientX; sy = ev.clientY; });
      view.addEventListener('pointerup', (ev) => {
        if (sx == null) return;
        const a = (curRot * Math.PI) / 180;
        const dx = (ev.clientX - sx) * Math.cos(a) + (ev.clientY - sy) * Math.sin(a);
        sx = null;
        if (Math.abs(dx) > 36) go(i + (dx < 0 ? 1 : -1));
      });
      view.addEventListener('pointercancel', () => { sx = null; });
      go(0, true);
    }
    function showPause(fromBtn) {
      showCard(`${face('charllotte')}<h2>⏸️ Pausado</h2><p>${fromBtn ? 'Quer mesmo sair? A ficha desta partida já foi usada.' : 'Pausinha! Eu fico aqui escondidinha esperando você. 🤫'}</p>
        <div class="pb-row"><button class="big-btn pb-cont">▶️ Continuar</button>${fromBtn ? '<button class="big-btn grey pb-x">Sair</button>' : ''}</div>`,
      { '.pb-cont': () => { paused = false; last = 0; hideCard(); }, '.pb-x': () => { endGame(true); close(); } });
    }
    function resetHut() {
      hut.knocks = 0;
      hut.state = 'closed';
      ['open', 'front', 'turning', 'dance', 'boing'].forEach((k) => hutCls(k, false));
    }
    function startGame() {
      if (!useFicha()) { showStart(); return; }
      hideCard();
      stats = newStats();
      balls = [];
      ballNo = 1;
      score = 0;
      lanes.fill(false);
      lanesResetAt = 0;
      jackStars = HELP[help].jack;
      wrongSide = 0;
      tNow = 0;
      lastHit = {};
      rideCancel();
      rampCombo = 0;
      rampLast = -99;
      flashT = 0;
      party = null;
      night = null;
      mission = null;
      missionCool = 0;
      lant.lit = true;
      bat = null;
      batNext = rand(26, 38);
      ossChat = rand(35, 50);
      spr.bat.classList.add('hide');
      spr.pilao.classList.add('hide');
      spr.sleigh.classList.add('hide');
      if (ossEl) ossEl.classList.remove('dance');
      resetHut();
      jackLit = (data.finais || 0) > 0;
      jstarEl.classList.toggle('on', jackLit);
      paused = false;
      last = 0;
      hideElf(true);
      say('ossinho', allDone() ? `A Noite de Natal está pronta! Jogue a bolinha na minha casa! Vai, ${nome}! 🎄` : `Bem-vinda ao PINBALL DA VILA DAS ABÓBORAS! Vai, ${nome}! 🎃`, 3, 3800);
      ballToLane(false);
      hud();
    }
    let ended = false;
    function endGame(quit) {
      if (ended || !stats) return null;
      ended = true;
      const best = Math.max(data.best || 0, score);
      const record = score > (data.best || 0) && score > 0;
      data.best = best;
      if (!quit) data.plays = (data.plays || 0) + 1;
      data.fotos = (data.fotos || 0) + stats.photos;
      data.jingles = (data.jingles || 0) + stats.jingles;
      data.pilao = (data.pilao || 0) + stats.pilao;
      const avg = stats.lost ? stats.lifeT / stats.lost : 60;
      if (!quit) {
        if (avg < 25 && help < 2) help++;
        else if ((avg > 70 || score > 60000) && help > 0) help--;
        data.help = help;
      }
      persist();
      const sum = { score, record, best, quit, ...stats };
      onGameEnd(sum);
      return sum;
    }
    function gameOver() {
      mode = 'over';
      balls = [];
      rideCancel();
      endParty();
      launchBtn.classList.add('hidden');
      const sum = endGame(false);
      play('reward');
      const lines = [];
      if (sum.finais) lines.push('🎄 NOITE DE NATAL!');
      if (sum.found) lines.push(`🧝 Achou a Charllotte ${sum.found}x`);
      if (sum.photos) lines.push(`📸 ${sum.photos} foto${sum.photos > 1 ? 's' : ''}`);
      if (sum.pedidos) lines.push(`📜 ${sum.pedidos} pedido${sum.pedidos > 1 ? 's' : ''} do Ossinho`);
      if (sum.pilao) lines.push(`🍪 ${partyName}${sum.pilao > 1 ? ` ${sum.pilao}x` : ''}`);
      if (sum.jingles) lines.push(`🦴 Jingle Bones ${sum.jingles}x`);
      if (sum.ramps) lines.push(`⛰️ ${sum.ramps} escorregada${sum.ramps > 1 ? 's' : ''}`);
      const f = fichas();
      setTimeout(() => {
        if (closed) return;
        showCard(`${face('charllotte')}<h2>${sum.record ? '🏆 Novo recorde!' : '🎉 Fim de partida!'}</h2>
          <p style="font-size:26px;font-weight:700;color:#7B4FC0">${fmt(sum.score)}</p>
          ${lines.length ? `<p>${lines.join('<br>')}</p>` : '<p>Que partida! Na próxima, procure o meu gorrinho na Vila! 🎅</p>'}
          ${allDone() ? '' : pedRow()}
          <div class="pb-row">${f > 0 ? `<button class="big-btn pb-again">🔁 De novo (${f === Infinity ? '∞' : f} 🪙)</button>` : ''}<button class="big-btn grey pb-x">⬅️ Sair</button></div>
          ${f <= 0 ? '<p>As fichas de hoje acabaram. Amanhã tem mais! 🪙</p>' : ''}`,
        { '.pb-again': () => { ended = false; startGame(); }, '.pb-x': close });
      }, 900);
    }

    let closed = false;
    function close() {
      if (closed) return;
      closed = true;
      if (mode === 'play' || mode === 'ready') endGame(true);
      cancelAnimationFrame(raf);
      clearTimeout(sayTimer);
      window.removeEventListener('keydown', kd);
      window.removeEventListener('keyup', ku);
      window.removeEventListener('resize', onResize);
      if (screen.orientation) screen.orientation.removeEventListener('change', onResize);
      document.removeEventListener('visibilitychange', onVis);
      document.body.classList.remove('pb-open');
      relock();
      el.classList.add('bye');
      setTimeout(() => el.remove(), 380);
      resolve({ best: data.best || 0 });
    }

    layout();
    hud();
    jstarEl.classList.toggle('on', jackLit);
    showStart();
    raf = requestAnimationFrame(frame);
    // depuração (?debug): window.__dbg.pinVila
    if (window.__dbg) {
      window.__dbg.pinVila = {
        get balls() { return balls; }, get mode() { return mode; }, get score() { return score; }, get help() { return help; },
        get mission() { return mission; }, get party() { return party; }, get bat() { return bat; }, get rideBall() { return rideBall; },
        elf, fl, lanes, hut, lant, data, RAMP, startGame, step, rules, draw, launch, close, gameOver, giveMission, progress, onLane,
        get lite() { return lite; }, set lite(v) { lite = !!v; layout(); },
        knock3() { const b = balls[0] || newBall(71, 460); for (let i = 0; i < 3; i++) { lastHit.hut = -9; knock(b); } },
        enterDoor() { const b = newBall(71, 460); balls.push(b); if (mode === 'ready') mode = 'play'; hutCapture(b); return b; },
        spawnBat() { if (!bat) batSpawn(); return bat; },
        shootRamp() { const b = newBall(RAMP_IN.x, RAMP_IN.y + 30, 0, -700); balls.push(b); if (mode === 'ready') mode = 'play'; return b; },
        doneAll() { MISSION_IDS.forEach((id) => { data.done[id] = true; }); persist(); },
        enterOss() { const b = newBall(118, 470, 0, 200); balls.push(b); if (mode === 'ready') mode = 'play'; return b; },
      };
    }
  });
}
