// Pinball de Natal do sótão (v5.11): a mesa fica em pé (celular em pé), vista de cima.
// A Charllotte se esconde atrás de um brinquedo da mesa: acertar acha, mirar na câmera fotografa.
// Elenco: Cereja e Amora (rebatedores), Jack (devolve a bolinha lá do céu estrelado), Ossinho (portal de abóbora),
// tio Lucas (locutor), tia Mari (caldeirão de poções), vó Silvana (torta que segura a bola), Márcio (alvo que se mexe),
// Jéssica (nina o Tomás quando ele chora) e o vô Camargo de fantasma no apagão, com o caranguejo da vela.
//
// Desempenho: a mesa parada é um SVG só; a cada quadro o <canvas> desenha só a bola, os flippers e as luzes.
// A física é feita à mão (círculos e segmentos, 600 passos por segundo), sem biblioteca.
import { CATS, catPortrait } from './cats.js';
import { ossinhoPortrait } from './ossinho.js';
import { charllotte } from './charllotte.js';
import { svPortrait, ghostFeetSVG, ghostSheetSVG } from './silvana.js';
import { adultSVG } from './lucia.js';
import { avatarPortrait } from './avatar.js';
import { treeParts } from './xmas.js';
import { bordoes } from './ontologia.js';

const r = (x, y, w, h, f, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''} fill="${f}" ${extra}/>`;
const c = (cx, cy, rad, f, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${f}" ${extra}/>`;
const e = (cx, cy, rx, ry, f, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const p = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const line = (d, col, w = 2, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const FONT = 'Fredoka, Arial Rounded MT Bold, Arial, sans-serif';
const T = (x, y, s, size, fill, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="middle" font-family="${FONT}" font-weight="700" ${extra}>${s}</text>`;
// bengala de doce (posts e guias): branco com listras vermelhas
const cane = (d, w = 6) => `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="${d}" fill="none" stroke="#D9263D" stroke-width="${w}" stroke-linecap="butt" stroke-dasharray="4 5"/>`;
// encaixa um <svg viewBox> pronto (retratos do jogo) numa caixa da mesa
const place = (svgStr, x, y, w, h, extra = '') => svgStr.replace('<svg ', `<svg x="${x}" y="${y}" width="${w}" height="${h}" ${extra} `);
const box = (vb, inner) => `<svg viewBox="${vb}" aria-hidden="true">${inner}</svg>`;
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (list) => list[Math.floor(Math.random() * list.length)];
const fmt = (n) => Math.round(n).toLocaleString('pt-BR');
// luz e sombra (v5.11, mesa "levemente 3D"): a luz vem do alto da mesa, à esquerda; as sombras caem para baixo e à direita
const SH = '#0A1238'; // cor das sombras (azul da noite)
const op = (o) => `opacity="${o}"`;
// bonequinho em pé: base dourada redonda e sombra no chão (o desenho vem por cima, com o pé na base)
const standee = (x, y, w) => e(x + w * 0.3, y + 4, w * 0.55, 5, SH, op(0.28)) +
  e(x, y + 1.6, w * 0.42, 4.6, '#8C6418') + e(x, y, w * 0.42, 4.2, 'url(#pbBase)') + e(x - w * 0.12, y - 1.2, w * 0.18, 1.3, '#FFF3C4', op(0.8));
// bengala com sombra no chão
const caneSh = (d, w = 6, dx = 3, dy = 5) => line(d, SH, w + 2, `${op(0.26)} transform="translate(${dx} ${dy})"`) + cane(d, w);

// ======================= a mesa (coordenadas lógicas) =======================
const W = 420; // largura da mesa
const H = 780; // altura da mesa
const GH = 150; // altura do letreiro (em cima da mesa)
const BR = 9; // raio da bolinha
const DT = 1 / 600; // passo da física
const VMAX = 2300;
const TAU = Math.PI * 2;
const ARC = { x: 210, y: 232, r: 196 };
const LANES = [115, 161, 207, 253, 299];
const LANE_Y = 128;
const FL_LEN = 66;
const FL_R1 = 10;
const FL_R2 = 5.5;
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
    ...[92, 138, 184, 230, 276, 322].map((x) => S(x, 112, x, 140, { r: 3, e: 0.5 })), // divisões das pistas N-A-T-A-L
    ...poly([[372, 246], [352, 254], [352, 292], [372, 300]], { tag: 'camera', e: 0.4 }),
    ...poly([[14, 292], [28, 298], [28, 330], [14, 336]], { tag: 'switch', e: 0.4 }),
    ...poly([[14, 368], [34, 376], [34, 428], [14, 436]], { tag: 'gift', e: 0.4 }),
    ...poly([[372, 470], [354, 476], [354, 516], [372, 522]], { tag: 'jessica', e: 0.4 }),
    ...poly([[190, 352], [222, 452], [158, 452], [190, 352]], { tag: 'tree', e: 0.45 }),
    // rebatedores (com a Cereja e a Amora)
    S(64, 566, 104, 654, { tag: 'slingL', kick: 360, e: 0.5 }), S(64, 566, 64, 626, { e: 0.3 }), S(64, 626, 104, 654, { e: 0.3 }),
    S(322, 566, 282, 654, { tag: 'slingR', kick: 360, e: 0.5 }), S(322, 566, 322, 626, { e: 0.3 }), S(322, 626, 282, 654, { e: 0.3 }),
    // guias que levam a bola para os flippers
    ...poly([[40, 556], [40, 640], [110, 684]], { r: 2.5, e: 0.3 }),
    ...poly([[346, 556], [346, 640], [276, 684]], { r: 2.5, e: 0.3 }),
    // bengalinhas que tampam os ralos laterais (ajuda para iniciantes)
    S(14, 540, 42, 558, { r: 3, e: 0.4, help: true }), S(372, 540, 344, 558, { r: 3, e: 0.4, help: true }),
  ];
  const plunger = S(372, PLUNGER_Y, 406, PLUNGER_Y, { e: 0.05, plunger: true });
  segs.push(plunger);
  return { segs, plunger };
}

const BUMPERS = [
  { x: 138, y: 222, r: 20, tag: 'b0', col: ['#FF8A9A', '#D9263D', '#8E0D24'] },
  { x: 242, y: 214, r: 20, tag: 'b1', col: ['#FFE9A0', '#F2B92C', '#A8760C'] },
  { x: 190, y: 282, r: 20, tag: 'b2', col: ['#A8D4FF', '#3E7CE0', '#1D3F8A'] },
];
const CIRCS = [
  ...BUMPERS.map((b) => ({ ...b, e: 0.6, kick: 420, kickMin: 5 })),
  { x: 312, y: 430, r: 18, tag: 'snow', e: 0.45 }, { x: 312, y: 403, r: 11, tag: 'snow', e: 0.45 },
];
const SINKS = [
  { x: 64, y: 250, r: 12, tag: 'chimney', hold: 1.0, eject: [230, -150] },
  { x: 316, y: 340, r: 12, tag: 'cauldron', hold: 1.3, eject: [-150, 120] },
  { x: 58, y: 516, r: 12, tag: 'pie', hold: 1.2, eject: [60, 70] },
  { x: 114, y: 478, r: 12, tag: 'portal', hold: 0.9, out: [318, 176], eject: [-150, 40] },
];
// onde a Charllotte espia (a âncora fica na beirada do esconderijo)
const SPOTS = {
  gift: { x: 26, y: 368, lamp: [24, 402], name: 'atrás do presente' },
  tree: { x: 232, y: 424, lamp: [190, 410], name: 'atrás da árvore' },
  snow: { x: 334, y: 412, lamp: [312, 420], name: 'atrás do boneco de neve' },
  chimney: { x: 64, y: 242, lamp: [64, 262], name: 'na chaminé' },
};
const SPOT_IDS = Object.keys(SPOTS);
const POTIONS = [
  { id: 'brilho', icon: '✨', en: 'Shine potion!', pt: 'Poção do Brilho: pontos em dobro!', tint: 'gold' },
  { id: 'voo', icon: '🪶', en: 'Flying potion!', pt: 'Poção do Voo: a bolinha fica levinha!', tint: 'sky' },
  { id: 'sereia', icon: '🧜', en: 'Mermaid potion!', pt: 'Poção da Sereia: se a bolinha cair, ela volta!', tint: 'sea' },
  { id: 'danca', icon: '💃', en: 'Dance potion!', pt: 'Poção da Dança: as bolas de Natal valem o triplo!', tint: 'pink' },
];
// ajuda que diminui sozinha conforme ela joga melhor
const HELP = [
  { g: 1040, jack: 1, save: 6, camera: 16 },
  { g: 900, jack: 2, save: 8, camera: 20 },
  { g: 760, jack: 3, save: 10, camera: 26 },
];

// ======================= rampa do trenó =======================
// Um trilho que passa POR CIMA da mesa: entra no meio (à direita do Márcio), sobe, cruza o alto,
// desce pela esquerda (sem tampar nenhum esconderijo da Charllotte) e solta a bolinha na pista do flipper esquerdo.
// A luz vem do alto da mesa, à esquerda: quanto mais alto o trilho, mais longe (para baixo e à direita) cai a sombra.
const RAMP_IN = { x: 272, y: 276, r: 14 }; // a boca da rampa
const RAMP_OUT = [53.5, 563]; // onde a bolinha volta para a mesa (pista do flipper esquerdo)
const RAMP_HMAX = 26; // altura máxima do trilho (em pontos da mesa)
const RAMP_V = 470; // velocidade do trenó (pontos por segundo)
const RAMP_SEGS = [
  [[272, 270], [276, 214], [262, 168], [214, 166]],
  [[214, 166], [186, 166], [162, 166], [134, 166]],
  [[134, 166], [104, 166], [96, 180], [96, 210]],
  [[96, 210], [96, 306], [96, 402], [96, 498]],
  [[96, 498], [96, 530], [78, 550], [54, 560]],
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
    pts.push({ x, y, h: RAMP_HMAX * smooth(0, 0.2, q) * (1 - smooth(0.82, 1, q)) });
  }
  pts.forEach((q, i) => {
    const a = pts[Math.max(0, i - 1)]; const b = pts[Math.min(pts.length - 1, i + 1)];
    q.ang = Math.atan2(b.y - a.y, b.x - a.x);
  });
  return { pts, len, step };
})();
// a sombra de um ponto que está na altura h (cai no chão para baixo e à direita)
const shadowOf = (x, y, h) => [x + 0.35 * h, y + 1.05 * h];

// ======================= desenhos =======================
const CAT = (id) => CATS.find((k) => k.id === id);
const portraitFor = {
  lucas: () => box('-62 -384 124 132', svPortrait('lucas')),
  mari: () => box('-62 -384 124 132', svPortrait('mari')),
  silvana: () => box('-62 -384 124 132', svPortrait('silvana')),
  camargo: () => box('-62 -384 124 132', svPortrait('camargo')),
  marcio: () => box('-62 -384 124 132', adultSVG('marcio')),
  jessica: () => box('-62 -384 124 132', adultSVG('jessica')),
  charllotte: () => box('-56 -176 112 120', charllotte({ body: false, arms: 'wave', mouth: 'open', eyes: 'happy' })),
  jack: () => catPortrait(CAT('jack')),
  ossinho: () => ossinhoPortrait().replace('viewBox="-130 -410 260 430"', 'viewBox="-80 -300 160 160"'),
  ghost: () => box('-72 -374 144 150', ghostSheetSVG()),
  tomas: () => box('-24 -24 48 48', babySVG()),
};

// O fantasma é o vô Camargo de lençol, com o MESMO desenho do susto na casa da vó (ghostFeetSVG/ghostSheetSVG de silvana.js):
// os óculos fininhos dele ficam por cima do lençol e as pernas com o chinelo aparecem embaixo.
// Coordenadas do desenho da família: chão em y = 0, topo em y = -362.
function babySVG() {
  return e(0, 8, 16, 13, '#BFE3F7') + c(0, -6, 11, '#FFDCC8') + p('M-11 -8 Q0 -22 11 -8 Q6 -14 0 -14 Q-6 -14 -11 -8 Z', '#E8C98E') +
    line('M-5 -6 Q-3 -8 -1 -6 M1 -6 Q3 -8 5 -6', '#5A3A2A', 1.4) + c(0, -1, 3, '#7FC8F8') + c(0, -1, 1.4, '#FFFFFF');
}
function crabSVG() {
  return `<svg viewBox="-24 -46 48 56" width="48" height="56" aria-hidden="true">
    ${e(4, 7, 19, 4.5, SH, op(0.3))}
    ${line('M-14 -2 L-22 4 M-12 2 L-20 8 M14 -2 L22 4 M12 2 L20 8', '#C9402D', 3)}
    ${c(-18, -12, 5, '#E8553D')}${c(18, -12, 5, '#E8553D')}
    ${e(0, -2, 16, 10, '#E8553D')}${c(-6, -12, 3.6, '#FFFFFF')}${c(6, -12, 3.6, '#FFFFFF')}${c(-6, -12, 1.8, '#222')}${c(6, -12, 1.8, '#222')}
    ${line('M-4 2 Q0 5 4 2', '#8E2A1E', 1.4)}
    ${r(-4, -30, 8, 18, '#FFF6E0', 2)}${line('M0 -30 L0 -33', '#333', 1.2)}
    <g class="pb-flame">${p('M0 -45 C5 -39 4 -34 0 -33 C-4 -34 -5 -39 0 -45 Z', '#FFB648')}${p('M0 -41 C2 -38 2 -35 0 -34.5 C-2 -35 -2 -38 0 -41 Z', '#FFF3B0')}</g>
  </svg>`;
}
function marcioSVG() {
  // bonequinho em pé com a plaquinha "DUVIDO!" (a base e a sombra vão junto quando ele anda)
  return `<svg viewBox="-28 -58 56 70" width="56" height="70" aria-hidden="true">
    ${e(9, 7, 19, 4.6, SH, op(0.3))}${e(0, 6.4, 17, 4.6, '#8C6418')}${e(0, 5, 17, 4.2, '#E8B83A')}
    <svg x="-22" y="-58" width="44" height="46" viewBox="-62 -384 124 132">${adultSVG('marcio')}</svg>
    ${r(-19, -5, 38, 14, '#8E0D24', 7)}${r(-19, -7, 38, 14, '#D9263D', 7, 'stroke="#FFFFFF" stroke-width="2"')}${T(0, 3, 'DUVIDO!', 8, '#FFFFFF')}
  </svg>`;
}
function ghostSpriteSVG() {
  // chão do desenho em y = 37 (escala .21): as pernas com o chinelo ficam no chão quando o lençol voa
  const at = 'translate(0 37) scale(.21)';
  return `<svg viewBox="-34 -44 68 84" width="68" height="84" aria-hidden="true">
    ${e(12, 37, 20, 4.5, SH, op(0.22))}
    <g transform="${at}">${ghostFeetSVG()}</g>
    <g class="pb-vovo"><svg x="-26" y="-42" width="52" height="56" viewBox="-62 -384 124 132">${svPortrait('camargo')}</svg>
      ${p('M-26 12 Q-10 2 6 12 Q18 4 26 12 L22 26 L-22 26 Z', '#FFFFFF', 'stroke="#CFCBE0" stroke-width="1"')}</g>
    <g class="pb-sheet"><g transform="${at}">${ghostSheetSVG()}</g></g>
  </svg>`;
}

function bumperSVG(b) {
  const id = `pbOrn${b.tag}`;
  return `<defs><radialGradient id="${id}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${b.col[0]}"/><stop offset=".55" stop-color="${b.col[1]}"/><stop offset="1" stop-color="${b.col[2]}"/></radialGradient></defs>` +
    e(b.x + 8, b.y + 12, b.r + 3, b.r * 0.85, SH, op(0.3)) +
    // a base de metal aparece embaixo da bola (é o que dá a altura)
    e(b.x, b.y + 6, b.r + 3, b.r * 0.9 + 2, '#5E6674') + e(b.x, b.y + 4.4, b.r + 3, b.r * 0.9 + 1.5, '#C9D0DA') +
    c(b.x, b.y, b.r + 1.5, '#FFFFFF') + c(b.x, b.y, b.r - 1.5, `url(#${id})`) +
    line(`M${b.x - b.r + 6} ${b.y + 2} Q${b.x} ${b.y + 9} ${b.x + b.r - 6} ${b.y + 2}`, '#FFFFFF', 2, 'opacity=".55"') +
    line(`M${b.x - b.r + 7} ${b.y - 6} Q${b.x} ${b.y + 1} ${b.x + b.r - 7} ${b.y - 6}`, '#FFE9A0', 1.6, 'opacity=".6"') +
    r(b.x - 6, b.y - b.r - 5, 12, 7, '#E8B83A', 2) + r(b.x - 6, b.y - b.r - 5, 12, 2.4, '#FFF1B8', 1.2) +
    `<circle cx="${b.x}" cy="${b.y - b.r - 8}" r="3.2" fill="none" stroke="#E8B83A" stroke-width="1.6"/>` +
    e(b.x - 7, b.y - 8, 5, 3, '#FFFFFF', 'opacity=".7" transform="rotate(-30 ' + (b.x - 7) + ' ' + (b.y - 8) + ')"') + c(b.x - 9, b.y - 10, 1.6, '#FFFFFF');
}

function slingSVG(left) {
  const pts = left ? [[64, 566], [64, 626], [104, 654]] : [[322, 566], [322, 626], [282, 654]];
  const d = `M${pts[0]} L${pts[1]} L${pts[2]} Z`;
  const cat = left ? CAT('cereja') : CAT('amora');
  const cx = left ? 78 : 308;
  const flip = left ? '' : ` transform="translate(${2 * cx} 0) scale(-1 1)"`;
  return p(d, SH, `${op(0.28)} transform="translate(6 9)" stroke="${SH}" stroke-width="4" stroke-linejoin="round"`) +
    p(d, '#7A0A1C', 'transform="translate(0 5)" stroke="#7A0A1C" stroke-width="3" stroke-linejoin="round"') + // a lateral (altura)
    p(d, '#F6E7C8', 'stroke="#C8102E" stroke-width="3" stroke-linejoin="round"') +
    line(`M${pts[0]} L${pts[2]}`, '#FFFFFF', 5) + line(`M${pts[0]} L${pts[2]}`, '#FF8A9A', 2) +
    e(cx + 6, 627, 14, 3.4, SH, op(0.25)) +
    `<g class="pb-cat" data-cat="${cat.id}"><g${flip}>${place(catPortrait(cat), cx - 17, 586, 34, 40)}</g></g>`;
}

function chimneySVG() {
  let bricks = '';
  for (let row = 0; row < 4; row++) {
    for (let i = 0; i < 3; i++) bricks += r(46 + i * 12 + (row % 2 ? 6 : 0), 250 + row * 10, 11, 9, row % 2 ? '#B23A2E' : '#C44A3A', 1.5);
  }
  return r(54, 250, 40, 52, SH, 6, op(0.28)) +
    `<g clip-path="url(#pbChim)">${r(46, 248, 36, 44, '#9E2E24')}${bricks}${r(46, 248, 36, 44, 'url(#pbSideShade)')}</g>` +
    r(42, 238, 44, 12, '#8E2A20', 3) + p('M42 240 Q50 232 58 238 Q66 231 74 238 Q82 233 86 240 L86 243 L42 243 Z', '#FFFFFF') +
    p('M44 239 Q50 234 56 238', 'none', 'stroke="#FFFFFF" stroke-width="1.4" opacity=".9"') +
    e(64, 247, 13, 4.6, '#2A1810') + e(64, 248.4, 10, 2.6, '#120A06');
}
function giftSVG() {
  return r(17, 372, 32, 76, SH, 5, op(0.26)) +
    r(10, 426, 30, 15, '#9E1426', 3) + r(21, 426, 9, 15, '#B8862A') + // a frente da caixa (altura)
    r(10, 364, 30, 66, '#D9263D', 4) + r(10, 393, 30, 10, '#F2C14E') + r(21, 364, 9, 66, '#F2C14E') +
    r(12, 366, 7, 58, '#FFFFFF', 3, op(0.14)) +
    p('M25 364 C14 352 10 360 20 366 Z', '#F2C14E') + p('M25 364 C36 352 40 360 30 366 Z', '#F2C14E') + c(25, 364, 3, '#E0A82E');
}
function snowmanSVG() {
  return e(326, 452, 25, 8, SH, op(0.26)) + e(331, 426, 9, 5, SH, op(0.16)) +
    c(312, 430, 18, 'url(#pbSnowBall)', 'stroke="#C9D9EE" stroke-width="1.2"') + c(312, 403, 11, 'url(#pbSnowBall)', 'stroke="#C9D9EE" stroke-width="1.2"') +
    c(308, 401, 1.6, '#333') + c(316, 401, 1.6, '#333') + p('M312 405 L322 407 L312 408 Z', '#FF8C1A') +
    r(300, 411, 24, 5, '#D9263D', 2.5) + r(316, 413, 5, 12, '#D9263D', 2) +
    c(312, 425, 1.8, '#333') + c(312, 433, 1.8, '#333') +
    e(310, 382, 11, 3, SH, op(0.25)) + r(304, 388, 16, 5, '#333', 1) + r(307, 378, 10, 11, '#333', 2) + r(307, 386, 10, 2.5, '#D9263D') + r(308, 379, 3, 8, '#FFFFFF', 1, op(0.18));
}
function cauldronSVG() {
  return standee(300, 319, 30) + `<svg x="284" y="286" width="32" height="34" viewBox="-62 -384 124 132">${svPortrait('mari')}</svg>` +
    e(324, 360, 24, 7, SH, op(0.3)) + p('M296 336 Q296 360 316 360 Q336 360 336 336 Z', '#2A2230') +
    p('M300 340 Q302 354 312 357', 'none', 'stroke="#6A5A80" stroke-width="2" stroke-linecap="round" opacity=".7"') +
    e(316, 336, 21, 6.5, '#3A3046') + e(316, 337, 16, 4.6, '#7CE07A') + c(310, 335, 2.4, '#C8FFC0') + c(321, 337, 1.8, '#C8FFC0') +
    c(316, 328, 2.6, '#9CF29A', 'opacity=".8"') + c(322, 322, 2, '#9CF29A', 'opacity=".6"');
}
function pieSVG() {
  return standee(34, 507, 30) + `<svg x="18" y="474" width="32" height="34" viewBox="-62 -384 124 132">${svPortrait('silvana')}</svg>` +
    e(65, 526, 21, 6, SH, op(0.28)) + e(58, 520, 19, 6.5, '#C9D9EE') + e(58, 518, 19, 6.5, '#FFFFFF', 'stroke="#D6E6F2" stroke-width="1"') +
    e(58, 515, 15, 5, '#E8B060') + e(58, 513.5, 13, 3.8, '#FFE066') +
    p('M47 512 Q50 504 54 511 Q57 503 61 511 Q65 504 69 512 Q66 516 58 516 Q50 516 47 512 Z', '#FFFDF2') +
    p('M48 514 Q49 521 50 523 Q51 519 52 515 Z', '#FFFDF2') + p('M66 514 Q67 520 68 521 Q69 518 69 514 Z', '#FFFDF2');
}
function pumpkinSVG(x, y, s = 1, face = true) {
  return `<g transform="translate(${x} ${y}) scale(${s})">${e(7, 6, 20, 5.5, SH, op(0.28))}` +
    e(-8, -6, 9, 12, '#E8761C') + e(8, -6, 9, 12, '#E8761C') + e(0, -6, 10, 13, '#F28C28') + e(-3, -12, 3, 5, '#FFC27A', op(0.5)) + r(-2, -22, 4, 7, '#4E7A2A', 1.5) +
    (face ? c(0, -6, 7.5, '#3A1E5A') + `<circle cx="0" cy="-6" r="5" fill="none" stroke="#B48CFF" stroke-width="1.6" stroke-dasharray="4 3"/>` + c(0, -6, 1.8, '#E6D6FF') : '') + '</g>';
}
function jessicaSVG() {
  return standee(339, 473, 32) + `<svg x="322" y="438" width="34" height="36" viewBox="-62 -384 124 132">${adultSVG('jessica')}</svg>` +
    r(359, 482, 19, 44, SH, 3, op(0.25)) + r(354, 512, 18, 10, '#B89A6A', 3) +
    r(354, 476, 18, 40, '#F6E7C8', 3, 'stroke="#C8102E" stroke-width="2"') + T(363, 500, '💤', 11, '#333') +
    // o Tomás no balancinho
    `<g transform="translate(330 536)">${e(8, 10, 17, 5, SH, op(0.25))}${line('M-14 -16 L-14 8 M14 -16 L14 8', '#C9A86A', 2.4)}${e(0, 4, 15, 7, '#FFFFFF', 'stroke="#B9D7EA" stroke-width="1.2"')}` +
    `<g transform="translate(0 -2) scale(.5)">${babySVG()}</g></g>`;
}
function cameraSVG() {
  return r(358, 262, 20, 40, SH, 4, op(0.28)) +
    r(352, 254, 20, 38, '#3A3F4A', 4) + r(352, 254, 6, 38, '#5A6170', 3, op(0.6)) + r(356, 248, 10, 8, '#3A3F4A', 2) +
    c(352, 273, 10, '#5A6170', 'stroke="#C9CED6" stroke-width="2"') +
    c(352, 273, 5.5, '#1E2B4A') + c(350, 271, 1.8, '#9FD3FF') + r(362, 258, 7, 5, '#FFF6C9', 1);
}
function switchSVG() {
  return r(18, 297, 14, 45, SH, 3, op(0.24)) +
    r(14, 292, 14, 44, '#F6E7C8', 3, 'stroke="#C9A86A" stroke-width="1.5"') + r(17, 306, 8, 16, '#E0D3B8', 2) + r(18, 308, 6, 6, '#FFFFFF', 1.5) +
    c(48, 318, 7, SH, op(0.22)) + c(44, 314, 7, '#FFE27A', 'stroke="#C9A86A" stroke-width="1.2"') + r(41, 320, 6, 5, '#B9B9B9', 1) + T(44, 340, 'LUZ', 8, '#FFF3D6', `stroke="${SH}" stroke-width="2" paint-order="stroke"`);
}

// o trenó visto de cima (bico para cima): estacionado na boca da rampa e, durante a volta, levando a bolinha
function sledInner(withBall) {
  return line('M-10 15 L-10 -8 Q-10 -17 -2.5 -17', '#E8B83A', 2.4) + line('M10 15 L10 -8 Q10 -17 2.5 -17', '#E8B83A', 2.4) +
    r(-8.5, -11, 17, 25, '#C8102E', 6, 'stroke="#7A0A1A" stroke-width="1.3"') + r(-6.5, -9, 5, 19, '#FFFFFF', 2.5, op(0.18)) +
    r(-7, 7, 14, 6, '#8E0D24', 3) + line('M-8 -5 L8 -5', '#E8B83A', 1.3) + c(-7.5, -10.5, 1.7, '#FFD84A') + c(7.5, -10.5, 1.7, '#FFD84A') +
    (withBall ? `<defs><radialGradient id="pbSledBall" cx=".36" cy=".3" r=".75"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".35" stop-color="#DDE3EA"/><stop offset=".8" stop-color="#7C8594"/><stop offset="1" stop-color="#3A404C"/></radialGradient></defs>` +
      c(0, -1, 7.4, 'url(#pbSledBall)') + c(-2.4, -3.6, 1.6, '#FFFFFF', op(0.9)) : '');
}
const sledSVG = () => `<svg viewBox="-15 -20 30 40" width="30" height="40" aria-hidden="true">${sledInner(true)}</svg>`;

// o trilho do trenó (fica por cima da mesa e do canvas: a bolinha do chão passa "por baixo")
function railSVG() {
  const P = RAMP.pts;
  const off = (q, d) => [q.x + Math.cos(q.ang + Math.PI / 2) * d, q.y + Math.sin(q.ang + Math.PI / 2) * d];
  const path = (arr) => 'M' + arr.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L');
  const L = path(P.map((q) => off(q, -6)));
  const R = path(P.map((q) => off(q, 6)));
  let posts = '';
  let ties = '';
  P.forEach((q, i) => {
    if (i % 4 === 0) {
      const a = off(q, -8); const b = off(q, 8);
      ties += `M${a[0].toFixed(1)} ${a[1].toFixed(1)} L${b[0].toFixed(1)} ${b[1].toFixed(1)} `;
    }
    if (i % 17 === 8 && q.h > 9) {
      const fy = q.y + 0.6 * q.h; // onde o poste encosta no chão
      posts += e(q.x + 1, fy + 1, 3.4, 1.6, SH, op(0.35)) + line(`M${q.x} ${q.y} L${q.x} ${fy}`, '#5E6674', 3) + line(`M${q.x - 0.6} ${q.y} L${q.x - 0.6} ${fy}`, '#C9D0DA', 1.1);
    }
  });
  const wire = (d) => `<path d="${d}" fill="none" stroke="#3E4552" stroke-width="3.4" stroke-linejoin="round"/>` +
    `<path d="${d}" fill="none" stroke="#D5DCE6" stroke-width="1.9" stroke-linejoin="round"/>` +
    `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width=".7" stroke-linejoin="round" transform="translate(-.4 -.6)" opacity=".9"/>`;
  // o portal de bengala na boca da rampa, com a plaquinha
  const arch = 'M258 279 Q257 254 272 252 Q287 254 286 279';
  return `<svg class="pb-rail" viewBox="0 0 ${W} ${H}" aria-hidden="true">
    ${posts}
    <path d="${ties}" fill="none" stroke="#5A3418" stroke-width="3" stroke-linecap="round"/>
    <path d="${ties}" fill="none" stroke="#A8703F" stroke-width="1.3" stroke-linecap="round" transform="translate(-.3 -.5)"/>
    ${wire(L)}${wire(R)}
    <g class="pb-sled-park" transform="translate(272 268) scale(.78)">${sledInner(false)}</g>
    ${cane(arch, 4.5)}
    ${r(257, 242, 30, 10, '#7A0A1C', 3)}${r(257, 241, 30, 9.5, '#D9263D', 3, 'stroke="#FFE27A" stroke-width=".8"')}${T(272, 248.6, 'TRENÓ', 6.6, '#FFF3D6')}
  </svg>`;
}
// a parte da rampa que fica no chão: a sombra do trilho e o "buraco" da boca
function rampFloorSVG() {
  const sh = 'M' + RAMP.pts.map((q) => shadowOf(q.x, q.y, q.h).map((v) => v.toFixed(1)).join(' ')).join(' L');
  return `<path d="${sh}" fill="none" stroke="${SH}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" opacity=".14"/>` +
    `<path d="${sh}" fill="none" stroke="${SH}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity=".12"/>` +
    line('M258 279 Q257 254 272 252 Q287 254 286 279', SH, 6, `${op(0.22)} transform="translate(3 6)"`) +
    e(272, 279, 13, 5, '#2A1810') + e(272, 280, 10, 3, '#0E0805');
}

// a Charllotte em cada esconderijo: o gorrinho espiando (dica) e ela inteira quando é achada
function elfSpotSVG(id) {
  const s = SPOTS[id];
  const peek = `<g class="pb-peek"><g class="pb-wig">${p('M-9 2 Q-8 -12 6 -17 Q3 -4 9 2 Z', '#D9263D')}${c(7, -18, 4.2, '#FFFFFF')}${r(-10, 0, 20, 4, '#FFFFFF', 2)}</g></g>`;
  const elf = `<g class="pb-elf"><g transform="scale(.24)">${charllotte({ body: false, arms: 'wave', mouth: 'open', eyes: 'happy' })}</g></g>`;
  return `<g class="pb-spot" data-spot="${id}" transform="translate(${s.x} ${s.y})">${peek}${elf}</g>`;
}

// a borda da mesa (paredes de fora)
const WALL_D = `M14 ${H} L14 232 A196 196 0 0 1 406 232 L406 ${H}`;
const FLOOR_D = `${WALL_D} Z`;
// poças de luz no chão (gradientes prontos, uma cor por gradiente)
const POOLS = { warm: '#FFD98A', white: '#FFF6DC', green: '#8CF08A', purple: '#C9A4FF', pink: '#FFB08A', red: '#FF7A8A', gold: '#FFE07A', blue: '#8EC2FF' };
const poolDefs = () => Object.entries(POOLS).map(([k, col]) => `<radialGradient id="pbPool_${k}"><stop offset="0" stop-color="${col}" stop-opacity=".62"/><stop offset=".45" stop-color="${col}" stop-opacity=".3"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient>`).join('');
const pool = (x, y, rad, k) => c(x, y, rad, `url(#pbPool_${k})`);
// relevo da neve
const mound = (x, y, w, h) => e(x + 3, y + 3, w, h, '#5F78AE', op(0.4)) + e(x, y, w, h, 'url(#pbDrift)') + e(x - w * 0.3, y - h * 0.35, w * 0.45, h * 0.3, '#FFFFFF', op(0.75));
const sparkle = (x, y, s) => `<path d="M0 -3 L.6 -.6 L3 0 L.6 .6 L0 3 L-.6 .6 L-3 0 L-.6 -.6 Z" fill="#FFFFFF" transform="translate(${x} ${y}) scale(${s})" opacity=".9"/>`;
// pegadinhas de gata na neve (a Cereja passou por aqui)
function pawTrail(x0, y0, x1, y1, n) {
  const ang = (Math.atan2(x1 - x0, -(y1 - y0)) * 180) / Math.PI;
  let s = '';
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const side = i % 2 ? 1 : -1;
    const x = x0 + (x1 - x0) * t + side * 4 * Math.cos((ang * Math.PI) / 180);
    const y = y0 + (y1 - y0) * t + side * 4 * Math.sin((ang * Math.PI) / 180);
    s += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang.toFixed(0)})"><ellipse cx="0" cy="2" rx="3.2" ry="2.7"/><circle cx="-3.2" cy="-2.2" r="1.25"/><circle cx="-1.1" cy="-3.9" r="1.25"/><circle cx="1.3" cy="-3.9" r="1.25"/><circle cx="3.3" cy="-2.2" r="1.25"/></g>`;
  }
  return `<g fill="#6F88BE" opacity=".55">${s}</g>`;
}
function starPath(cx, cy, R, r2) {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r2 : R;
    d += `${i ? 'L' : 'M'}${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)} `;
  }
  return `${d}Z`;
}
const STAR_INS = [193, 588]; // a estrela grande do meio (acende quando ela é achada)

function tableSVG({ tree, look }) {
  const t = treeParts(tree);
  let sparkles = '';
  for (let i = 0; i < 34; i++) sparkles += sparkle(26 + ((i * 137) % 344), 150 + ((i * 263) % 610), 0.5 + (i % 3) * 0.3);
  // veio da madeira da borda
  let grain = '';
  for (let i = 0; i < 9; i++) grain += line(`M${3 + i * 1.3} 0 Q${6 + (i % 3)} ${H / 2} ${3 + i * 1.2} ${H}`, '#3E1E0C', 0.7, op(0.35)) + line(`M${408 + i * 1.3} 0 Q${410 + (i % 3)} ${H / 2} ${408 + i * 1.2} ${H}`, '#3E1E0C', 0.7, op(0.35));
  // lâmpadas da guirlanda (o canvas faz elas piscarem em sequência)
  const gArc = `M${ARC.x - 184 * Math.cos(0.17)} ${ARC.y - 184 * Math.sin(0.17)} A184 184 0 0 1 ${ARC.x + 184 * Math.cos(0.17)} ${ARC.y - 184 * Math.sin(0.17)}`;
  let garland = line(gArc, SH, 6, `${op(0.25)} transform="translate(3 5)"`) + line(gArc, '#1E7A45', 5) + line(gArc, '#3DBB6E', 2, `${op(0.7)} transform="translate(-.6 -.8)"`);
  BULB_PTS.forEach(([x, y], i) => { garland += c(x + 1.5, y + 2.5, 3.4, SH, op(0.3)) + c(x, y, 3.4, ['#D9263D', '#F2C14E', '#3E7CE0', '#7CCF7A'][i % 4], 'stroke="#FFFFFF" stroke-width="1"') + c(x - 1, y - 1.2, 1, '#FFFFFF', op(0.8)); });
  const lanes = LANES.map((x, i) => c(x + 2, LANE_Y + 3, 12.5, SH, op(0.3)) + c(x, LANE_Y, 12.5, '#4A2E0E') + c(x, LANE_Y, 10.5, 'url(#pbIns)') +
    `<path d="M${x - 7.5} ${LANE_Y - 3} A8.5 8.5 0 0 1 ${x + 3} ${LANE_Y - 8.4}" stroke="#FFFFFF" stroke-width="1.6" fill="none" opacity=".5" stroke-linecap="round"/>` +
    T(x, LANE_Y + 4.5, 'NATAL'[i], 13, '#FFF3D6', `stroke="#4A2E0E" stroke-width="2" paint-order="stroke"`)).join('');
  const posts = [92, 138, 184, 230, 276, 322].map((x) => caneSh(`M${x} 112 L${x} 140`, 6)).join('');
  const av = look ? standee(70, 769, 40) + `<svg x="46" y="690" width="48" height="82" viewBox="-80 -262 160 272">${avatarPortrait(look)}</svg>` : '';
  const [sx, sy] = STAR_INS;
  return `<svg class="pb-art" viewBox="0 0 ${W} ${H}" aria-hidden="true">
    <defs>
      <linearGradient id="pbSnow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#859FD0"/><stop offset=".45" stop-color="#ABC2E8"/><stop offset="1" stop-color="#92ACDA"/></linearGradient>
      <linearGradient id="pbLane" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4E5D80"/><stop offset=".5" stop-color="#7F90B4"/><stop offset="1" stop-color="#56668A"/></linearGradient>
      <linearGradient id="pbWood" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7A4420"/><stop offset="1" stop-color="#4E2812"/></linearGradient>
      <linearGradient id="pbDrift" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#C8D9F2"/></linearGradient>
      <linearGradient id="pbSideShade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".16"/><stop offset=".5" stop-color="#FFFFFF" stop-opacity="0"/><stop offset="1" stop-color="#000000" stop-opacity=".3"/></linearGradient>
      <linearGradient id="pbBase" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE08A"/><stop offset="1" stop-color="#C9952E"/></linearGradient>
      <radialGradient id="pbSnowBall" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".6" stop-color="#F2F6FC"/><stop offset="1" stop-color="#BCCDE6"/></radialGradient>
      <radialGradient id="pbIns" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#C98A2A"/><stop offset="1" stop-color="#5E3A0E"/></radialGradient>
      <radialGradient id="pbStarIns" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#FFF6C9" stop-opacity=".95"/><stop offset="1" stop-color="#C9952E" stop-opacity=".75"/></radialGradient>
      <radialGradient id="pbVig" cx=".5" cy=".46" r=".72"><stop offset=".4" stop-color="${SH}" stop-opacity="0"/><stop offset="1" stop-color="${SH}" stop-opacity=".72"/></radialGradient>
      ${poolDefs()}
      <clipPath id="pbChim"><rect x="46" y="248" width="36" height="44"/></clipPath>
      <clipPath id="pbFloor"><path d="${FLOOR_D}"/></clipPath>
    </defs>
    ${r(0, 0, W, H, 'url(#pbWood)')}${grain}
    ${p(FLOOR_D, 'url(#pbSnow)')}
    ${r(372, 232, 34, H - 232, 'url(#pbLane)')}
    <g clip-path="url(#pbFloor)">
      ${p('M14 446 Q27 474 21 500 Q28 522 14 540 Z', 'url(#pbDrift)')}${p('M14 446 Q27 474 21 500 Q28 522 14 540', 'none', `stroke="#6F88BE" stroke-width="2" opacity=".35" transform="translate(2 2)"`)}
      ${p(`M14 694 Q34 716 28 748 Q36 770 46 ${H} L14 ${H} Z`, 'url(#pbDrift)')}${p(`M372 694 Q352 716 358 748 Q350 770 340 ${H} L372 ${H} Z`, 'url(#pbDrift)')}
      ${mound(34, 214, 13, 4.5)}${mound(176, 463, 22, 7)}${mound(210, 467, 17, 6)}${mound(150, 612, 16, 5)}${mound(252, 640, 14, 4.5)}${mound(296, 456, 12, 4)}
      ${pawTrail(288, 560, 247, 462, 8)}
      ${sparkles}
      ${r(0, 0, W, H, 'url(#pbVig)')}
      ${line(WALL_D, SH, 16, `${op(0.24)} transform="translate(6 8)"`)}${line('M372 240 L372 780', SH, 12, `${op(0.22)} transform="translate(5 7)"`)}
      ${BULB_PTS.map(([x, y], i) => (i % 2 ? '' : pool(x, y + 10, 46, 'warm'))).join('')}
      ${pool(138, 222, 44, 'red')}${pool(242, 214, 44, 'gold')}${pool(190, 282, 44, 'blue')}
      ${pool(190, 420, 92, 'warm')}${pool(193, 712, 170, 'pink')}
      ${pool(40, 400, 44, 'white')}${pool(64, 236, 42, 'white')}${pool(330, 414, 44, 'white')}${pool(236, 418, 40, 'white')}
      ${pool(316, 338, 40, 'green')}${pool(114, 478, 34, 'purple')}${pool(318, 176, 26, 'purple')}${pool(58, 516, 30, 'warm')}${pool(44, 314, 24, 'gold')}
      ${pool(272, 270, 34, 'warm')}
    </g>
    ${T(389, 700, '⬇', 16, '#C9D6EA')}
    ${p(starPath(sx + 3, sy + 5, 24, 10), SH, op(0.25))}${p(starPath(sx, sy, 24, 10), 'url(#pbStarIns)', 'stroke="#8C6418" stroke-width="1.6" stroke-linejoin="round"')}
    ${p(starPath(sx - 1.5, sy - 2, 13, 5.5), '#FFFFFF', op(0.35))}
    ${T(194.2, 521.4, 'CADÊ A', 15, SH, op(0.35))}${T(194.2, 539.4, 'CHARLLOTTE?', 15, SH, op(0.35))}
    ${T(193, 520, 'CADÊ A', 15, '#F2F7FF')}${T(193, 538, 'CHARLLOTTE?', 15, '#F2F7FF')}
    ${line('M120 540 L150 520 M266 540 L236 520', '#F2F7FF', 3, 'opacity=".55"')}
    ${av}
    ${pumpkinSVG(318, 182, 0.6, false)}${`<circle cx="318" cy="176" r="10" fill="none" stroke="#B48CFF" stroke-width="2" stroke-dasharray="4 3" opacity=".9"/>`}
    ${garland}${lanes}
    ${line(WALL_D, '#5A0816', 9)}${line(WALL_D, '#C8102E', 5.5)}${line(WALL_D, '#FF8A9A', 1.4, `${op(0.75)} transform="translate(-1.3 -1.3)"`)}
    ${line('M372 240 L372 780', '#5A0816', 8)}${line('M372 240 L372 780', '#C8102E', 5)}${line('M372 240 L372 780', '#FF8A9A', 1.3, `${op(0.7)} transform="translate(-1.2 0)"`)}
    ${line('M406 218 L372 240', SH, 5, `${op(0.25)} transform="translate(3 5)"`)}${line('M406 218 L372 240', '#E8B83A', 4)}
    ${caneSh('M26 165 L62 206', 7)}${posts}
    ${caneSh('M40 556 L40 640 L110 684', 6)}${caneSh('M346 556 L346 640 L276 684', 6)}
    <g class="pb-post">${caneSh('M14 540 L42 558', 6)}${caneSh('M372 540 L344 558', 6)}</g>
    ${rampFloorSVG()}
    ${chimneySVG()}${switchSVG()}${giftSVG()}
    ${p('M200 368 L240 472 L168 472 Z', SH, op(0.22))}
    <svg x="146" y="334" width="88" height="140" viewBox="250 0 260 415">${t.base}${t.deco}${t.top}${t.pot}</svg>
    ${snowmanSVG()}${cauldronSVG()}${pieSVG()}
    ${pumpkinSVG(114, 484, 1, true)}${standee(147, 490, 30)}${place(ossinhoPortrait(), 132, 442, 30, 50)}
    ${jessicaSVG()}${cameraSVG()}
    ${BUMPERS.map(bumperSVG).join('')}
    ${slingSVG(true)}${slingSVG(false)}
    ${SPOT_IDS.map(elfSpotSVG).join('')}
  </svg>`;
}

function glassSVG() {
  let stars = '';
  for (let i = 0; i < 34; i++) stars += c(12 + ((i * 83) % 396), 12 + ((i * 47) % 128), i % 5 ? 0.9 : 1.6, '#FFFFFF', `opacity="${0.4 + (i % 3) * 0.2}"`);
  const bulbs = Array.from({ length: 13 }, (_, i) => c(110 + i * 16.6, 9, 6, 'url(#pbBulbGlow)') + c(110 + i * 16.6, 9, 2.4, i % 2 ? '#FFE27A' : '#FF8A3C') + c(109.3 + i * 16.6, 8.2, 0.8, '#FFFFFF', op(0.9))).join('');
  return `<svg viewBox="0 0 ${W} ${GH}" aria-hidden="true">
    <defs>
      <linearGradient id="pbNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#101A44"/><stop offset="1" stop-color="#2E3F86"/></linearGradient>
      <linearGradient id="pbCab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D21A36"/><stop offset="1" stop-color="#8E0D24"/></linearGradient>
      <linearGradient id="pbFrame" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF1B8"/><stop offset=".35" stop-color="#E8B83A"/><stop offset="1" stop-color="#7A5210"/></linearGradient>
      <radialGradient id="pbGlassVig" cx=".5" cy=".45" r=".7"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient>
      <radialGradient id="pbBulbGlow"><stop offset="0" stop-color="#FFE27A" stop-opacity=".8"/><stop offset="1" stop-color="#FFB648" stop-opacity="0"/></radialGradient>
      <radialGradient id="pbJackGlow"><stop offset="0" stop-color="#FFF1A8" stop-opacity=".45"/><stop offset="1" stop-color="#FFF1A8" stop-opacity="0"/></radialGradient>
    </defs>
    ${r(0, 0, W, GH, 'url(#pbCab)')}${line(`M4 2 L${W - 4} 2`, '#FF8A9A', 1.4, op(0.6))}
    ${r(5, 3, W - 10, GH - 2, 'url(#pbFrame)', 13)}
    ${r(9, 7, W - 18, GH - 9, 'url(#pbNight)', 10)}${stars}
    ${c(48, 90, 50, 'url(#pbJackGlow)')}
    ${r(9, 7, W - 18, GH - 9, 'url(#pbGlassVig)', 10)}
    ${bulbs}
    ${T(211.5, 34, 'CADÊ A CHARLLOTTE?', 19, '#3A0612', op(0.6))}${T(210, 32, 'CADÊ A CHARLLOTTE?', 19, '#FFD54A', 'stroke="#8E0D24" stroke-width="3" paint-order="stroke"')}
    ${e(52, 130, 34, 6, '#000', op(0.25))}${e(48, 124, 34, 9, '#C9D3F0')}${e(48, 122, 34, 8, '#E8EEFF')}${e(30, 119, 16, 9, '#F4F7FF')}${e(66, 118, 18, 10, '#F4F7FF')}${e(26, 115, 7, 3, '#FFFFFF')}
    ${place(catPortrait(CAT('jack')), 20, 52, 58, 68)}
    ${place(box('-62 -384 124 132', svPortrait('lucas')), 344, 50, 66, 70)}
    ${r(345, 106, 7, 16, '#000', 3, op(0.25))}${r(342, 104, 7, 16, '#4A4F5A', 3)}${c(345.5, 103, 5.5, '#6A707C')}${c(344, 101.5, 1.6, '#C9CED6')}
    ${p(`M150 7 L182 7 L112 ${GH - 2} L80 ${GH - 2} Z`, '#FFFFFF', op(0.05))}${p(`M196 7 L204 7 L134 ${GH - 2} L126 ${GH - 2} Z`, '#FFFFFF', op(0.05))}
  </svg>`;
}

// lâmpadas da guirlanda em volta do arco
const BULB_PTS = Array.from({ length: 17 }, (_, i) => {
  const a = Math.PI + 0.17 + ((Math.PI - 0.34) * i) / 16;
  return [ARC.x + 184 * Math.cos(a), ARC.y + 184 * Math.sin(a)];
});

const CSS = `
body.pb-open #rotate{display:none!important}
.trip.pinball{background:#2A170F;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.pb-stage{position:absolute;left:0;top:0;transform-origin:0 0;overflow:hidden;background:radial-gradient(circle at 50% 35%,#6B3A26,#24130C)}
.pb-world{position:absolute;left:0;top:0;width:${W}px;height:${H + GH}px;transform-origin:0 0;border-radius:18px;box-shadow:0 0 0 3px #4E2812,0 0 0 7px #E8B83A,0 0 0 9px #8C6418,0 16px 34px rgba(0,0,0,.6)}
.pb-glass{position:absolute;left:0;top:0;width:${W}px;height:${GH}px;overflow:hidden;border-radius:16px 16px 0 0}
.pb-glass>svg{position:absolute;inset:0;width:100%;height:100%}
.pb-glass::after{content:'';position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 -6px 10px rgba(0,0,0,.35)}
.pb-score{position:absolute;left:96px;right:96px;top:44px;height:34px;background:#1B0E08;border:2px solid #E8B83A;border-radius:7px;color:#FF9A2E;font:700 25px/30px 'Courier New',monospace;text-align:center;letter-spacing:2px;text-shadow:0 0 6px #FF7A00;box-shadow:inset 0 3px 8px rgba(0,0,0,.9),0 1px 0 rgba(255,255,255,.35),0 0 12px rgba(255,140,40,.25)}
.pb-info{position:absolute;left:100px;right:100px;top:80px;display:flex;justify-content:space-between;align-items:center;font:600 12px ${FONT};color:#FFE9B0}
.pb-pot{background:#3A2A6A;border-radius:10px;padding:0 6px}
.pb-pot:empty{display:none}
.pb-stars{position:absolute;left:10px;top:128px;width:78px;text-align:center;font-size:12px;letter-spacing:1px}
.pb-say{position:absolute;left:88px;right:84px;top:97px;height:48px;background:#FFF8EA;border-radius:12px;display:flex;align-items:center;gap:6px;padding:3px 8px 3px 4px;font:600 12.5px/1.15 ${FONT};color:#3A2418;opacity:0;transition:opacity .2s;box-shadow:0 2px 0 rgba(0,0,0,.25)}
.pb-say.on{opacity:1}
.pb-who{width:40px;height:40px;flex:0 0 40px;border-radius:50%;overflow:hidden;background:#FFE7B8}
.pb-who svg{width:100%;height:100%;display:block}
.pb-table{position:absolute;left:0;top:${GH}px;width:${W}px;height:${H}px;overflow:hidden;border-radius:0 0 16px 16px;will-change:transform}
.pb-table>svg,.pb-table>canvas{position:absolute;left:0;top:0;width:${W}px;height:${H}px}
.pb-table::after{content:'';position:absolute;inset:0;pointer-events:none;border-radius:inherit;box-shadow:inset 8px 10px 20px rgba(0,0,0,.42),inset -4px -4px 12px rgba(0,0,0,.3);background:linear-gradient(116deg,rgba(255,255,255,0) 30%,rgba(255,255,255,.07) 37%,rgba(255,255,255,0) 44%,rgba(255,255,255,0) 63%,rgba(255,255,255,.05) 66%,rgba(255,255,255,0) 69%)}
.pb-rail{pointer-events:none;transition:opacity .4s}
.pb-table.blk .pb-rail{opacity:.2}
.pb-table.ride .pb-sled-park{display:none}
.pb-sled{transform-origin:15px 20px}
.pb-help0 .pb-post{display:none}
.pb-spr{position:absolute;left:0;top:0;pointer-events:none;will-change:transform}
.pb-spr.hide{display:none}
.pb-spr.dim{opacity:.25}
.pb-marcio.hit svg{animation:pbWob .5s}
@keyframes pbWob{25%{transform:rotate(-12deg)}75%{transform:rotate(10deg)}}
.pb-ghost .pb-vovo{display:none}
.pb-ghost.reveal .pb-vovo{display:inline}
.pb-ghost.reveal .pb-sheet{animation:pbSheet 1s ease-out forwards}
@keyframes pbSheet{to{transform:translate(30px,-60px) rotate(40deg);opacity:0}}
.pb-ghost>svg{animation:pbFloat 1.6s ease-in-out infinite alternate}
@keyframes pbFloat{from{transform:translateY(-4px)}to{transform:translateY(4px)}}
.pb-flame{transform-box:fill-box;transform-origin:50% 100%;animation:pbFlame .25s ease-in-out infinite alternate}
@keyframes pbFlame{from{transform:scale(1,1)}to{transform:scale(.85,1.15)}}
.pb-spot .pb-peek,.pb-spot .pb-elf{display:none}
.pb-spot.peek .pb-peek{display:inline}
.pb-spot.show .pb-elf{display:inline}
.pb-wig{animation:pbWig 1.4s ease-in-out infinite}
@keyframes pbWig{0%,70%,100%{transform:rotate(0)}80%{transform:rotate(-14deg)}90%{transform:rotate(10deg)}}
.pb-elf>g{animation:pbPop .45s cubic-bezier(.3,1.6,.5,1)}
@keyframes pbPop{from{transform:translateY(20px) scale(.05)}}
.pb-cat{transform-box:fill-box;transform-origin:50% 100%}
.pb-cat.swat{animation:pbSwat .32s ease-out}
@keyframes pbSwat{40%{transform:translateY(-7px) rotate(-8deg)}}
.pb-flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}
.pb-flash.go{animation:pbFlash .5s ease-out}
@keyframes pbFlash{0%{opacity:.95}100%{opacity:0}}
.pb-zone{position:absolute;top:0;bottom:0;width:50%}
.pb-zone.l{left:0}.pb-zone.r{right:0}
.pb-btn{position:absolute;width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,248,234,.92);font-size:21px;box-shadow:0 3px 0 rgba(0,0,0,.3);z-index:3;padding:0}
.pb-btn.on{background:#FFD54A}
.pb-launch{position:absolute;z-index:3;border:0;border-radius:18px;background:#E0213B;color:#fff;font:700 16px ${FONT};padding:10px 12px;box-shadow:0 4px 0 #8E0D24;white-space:nowrap}
.pb-launch.pulse{animation:pbPulse 1s ease-in-out infinite}
.pb-launch.hidden{display:none}
@keyframes pbPulse{50%{transform:scale(1.1)}}
.pb-menu{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(20,10,6,.55);z-index:6;padding:16px}
.pb-menu.hidden{display:none}
.pb-card{background:#FFF8EA;border-radius:22px;padding:16px 16px 14px;width:min(340px,100%);text-align:center;box-shadow:0 8px 30px rgba(0,0,0,.45);font-family:${FONT};color:#3A2418}
.pb-card h2{margin:4px 0 6px;font-size:22px;color:#C8102E}
.pb-card p{margin:6px 0;font-size:15px;line-height:1.3}
.pb-card .pb-face{width:86px;height:86px;margin:0 auto;border-radius:50%;overflow:hidden;background:#FFE7B8}
.pb-card .pb-face svg{width:100%;height:100%;display:block}
.pb-card .big-btn{margin:8px 0 0}
.pb-card .pb-row{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
.pb-card .pb-row .big-btn{width:auto;flex:1 1 120px}
.pb-car{display:flex;align-items:center;gap:2px;margin:0 -8px}
.pb-view{flex:1;min-width:0;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}
.pb-track{display:flex;transition:transform .32s ease}
.pb-slide{flex:0 0 100%;padding:0 4px;box-sizing:border-box}
.pb-arw{flex:0 0 36px;height:36px;border-radius:50%;border:0;padding:0;background:#FFE7B8;color:#C8102E;font-size:15px;box-shadow:0 2px 0 rgba(0,0,0,.18)}
.pb-arw.off{visibility:hidden}
.pb-dots{display:flex;justify-content:center;gap:2px;margin:6px 0 0}
.pb-dot{width:24px;height:24px;border:0;padding:0;border-radius:50%;background:radial-gradient(circle,#E3CFA8 0 4.5px,transparent 5px)}
.pb-dot.on{background:radial-gradient(circle,#C8102E 0 6px,transparent 6.5px)}
@media (prefers-reduced-motion:reduce){.pb-track{transition:none}}
.pb-coins{font-size:22px;letter-spacing:2px}
`;

// ======================= o minijogo =======================
// opts: play, speak, nome, look, tree, data (state.pinball), persist, fichas(), useFicha(), onGameEnd(resumo), isTouch, relock()
export function openPinball(opts) {
  const {
    play = () => {}, speak = null, nome = 'você', look = null, tree = null, data = {}, persist = () => {},
    fichas = () => 0, useFicha = () => false, onGameEnd = () => {}, isTouch = true, relock = () => {},
  } = opts;
  return new Promise((resolve) => {
    const el = document.createElement('div');
    el.className = 'trip pinball';
    el.innerHTML = `<style>${CSS}</style>
      <div class="pb-stage">
        <div class="pb-world">
          <div class="pb-glass">${glassSVG()}
            <div class="pb-score">0</div>
            <div class="pb-info"><span class="pb-ball">BOLA 1/3</span><span class="pb-pot"></span><span class="pb-fich"></span></div>
            <div class="pb-stars"></div>
            <div class="pb-say"><span class="pb-who"></span><span class="pb-txt"></span></div>
          </div>
          <div class="pb-table">
            ${tableSVG({ tree, look })}
            <canvas class="pb-fx"></canvas>
            ${railSVG()}
            <div class="pb-spr pb-sled hide">${sledSVG()}</div>
            <div class="pb-spr pb-marcio">${marcioSVG()}</div>
            <div class="pb-spr pb-crab hide">${crabSVG()}</div>
            <div class="pb-spr pb-ghost hide">${ghostSpriteSVG()}</div>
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
    const spr = { marcio: $('.pb-marcio'), crab: $('.pb-crab'), ghost: $('.pb-ghost'), sled: $('.pb-sled') };
    const spotEl = Object.fromEntries(SPOT_IDS.map((id) => [id, el.querySelector(`.pb-spot[data-spot="${id}"]`)]));
    const catEl = { L: el.querySelector('.pb-cat[data-cat="cereja"]'), R: el.querySelector('.pb-cat[data-cat="amora"]') };

    // ---------- celular em pé ----------
    try { if (screen.orientation && screen.orientation.lock) screen.orientation.lock('portrait').catch(() => {}); } catch { /* */ }
    const typeNow = () => { try { return (screen.orientation && screen.orientation.type) || ''; } catch { return ''; } };
    let rotPref = !isTouch ? 0 : typeNow() === 'landscape-secondary' ? 90 : -90;
    let scale = 1;
    let lite = false; // celular lento: o jogo desliga os brilhos sozinho (sem avisar)
    let curRot = 0; // quanto a mesa está girada agora (0, -90 ou 90)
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
      // botões: cantos de cima e a mola embaixo à direita (no tamanho do dedo, fora da escala da mesa)
      const bx = Math.max(4, left - 22);
      $('.pb-close').style.left = `${bx}px`;
      $('.pb-close').style.top = `${Math.max(4, top - 10)}px`;
      $('.pb-rot').style.right = `${bx}px`;
      $('.pb-rot').style.top = `${Math.max(4, top - 10)}px`;
      $('.pb-one').style.right = `${bx + 50}px`;
      $('.pb-one').style.top = `${Math.max(4, top - 10)}px`;
      $('.pb-rot').style.display = land && isTouch ? '' : 'none';
      // embaixo à direita, em cima da mola (abaixo do flipper direito)
      launchBtn.style.right = `${Math.max(6, sw - (left + 412 * s))}px`;
      launchBtn.style.bottom = `${Math.max(6, sh - (top + (GH + H - 4) * s))}px`;
    }

    // ---------- estado da partida ----------
    const { segs, plunger } = buildSegs();
    let help = Math.max(0, Math.min(2, data.help == null ? 2 : data.help));
    let one = !!data.one;
    let mode = 'menu'; // menu | ready | play | over
    let paused = false;
    let tNow = 0; // relógio do jogo (s)
    let balls = [];
    let ballNo = 1;
    let score = 0;
    let shownScore = -1;
    let jackStars = 0;
    let saveUntil = 0;
    let potion = null;
    const lanes = [false, false, false, false, false];
    const elf = { spot: null, state: 'hidden', camUntil: 0, since: 0 };
    const marcio = { x: 190, dir: 1, hit: 0, taunt: 20 };
    const tomas = { next: 40, until: 0 };
    let blackout = null; // { until, ghost, crab, ghostAt, revealed, cool }
    let blackoutCool = 0;
    const fl = { L: { px: 118, py: 692, side: 1, a: FL_REST, w: 0, up: false }, R: { px: 268, py: 692, side: -1, a: FL_REST, w: 0, up: false } };
    const press = { L: new Set(), R: new Set() };
    let charging = 0; // quando começou a puxar a mola (0 = não está puxando)
    let pull = 0;
    let readySince = 0;
    let lastHit = {};
    let rings = [];
    let pops = [];
    let sparks = [];
    let wrongSide = 0;
    let stats = null;
    let sledBall = null; // a bolinha que está no trenó (um trenó só)
    let rampCombo = 0;
    let rampLast = -99;
    let flashT = 0; // todas as lâmpadas piscam juntas até este instante
    const newStats = () => ({ found: 0, photos: 0, nevascas: 0, ghosts: 0, calm: 0, potions: 0, portals: 0, marcio: 0, ramps: 0, lifeT: 0, lost: 0, ballStart: 0 });
    const G = () => HELP[help].g * (potion && potion.id === 'voo' ? 0.6 : 1);

    // ---------- falas no letreiro ----------
    const who = $('.pb-who');
    const txt = $('.pb-txt');
    const sayBox = $('.pb-say');
    let sayUntil = 0;
    let sayPri = 0;
    let sayTimer = 0;
    const portraits = {};
    function say(id, text, pri = 1, ms = 3400) {
      const t = performance.now();
      if (pri < sayPri && t < sayUntil) return;
      if (!portraits[id]) portraits[id] = portraitFor[id] ? portraitFor[id]() : '';
      who.innerHTML = portraits[id];
      txt.textContent = text;
      sayBox.classList.add('on');
      sayPri = pri;
      sayUntil = t + ms;
      clearTimeout(sayTimer);
      sayTimer = setTimeout(() => { sayBox.classList.remove('on'); sayPri = 0; }, ms);
    }
    const LUCAS = bordoes('lucas');
    const BIRICUTICO = LUCAS[0] || 'Calma aí que vou pegar um biricutico! 😄';
    const MARINHA = LUCAS[1] || 'Só mais 5 minutos de Marinha! ⏳';

    const buzz = (ms) => { try { if (navigator.vibrate) navigator.vibrate(ms); } catch { /* */ } };
    let lastBuzz = 0;
    const softBuzz = (ms) => { const t = performance.now(); if (t - lastBuzz > 90) { lastBuzz = t; buzz(ms); } };

    function addScore(n, x, y) {
      const mult = potion && potion.id === 'brilho' ? 2 : 1;
      const v = n * mult;
      score += v;
      if (x != null) pops.push({ x, y, t: 0, s: `+${fmt(v)}` });
    }

    // ---------- HUD ----------
    function hud() {
      if (score !== shownScore) { shownScore = score; $('.pb-score').textContent = fmt(score); }
      $('.pb-ball').textContent = `BOLA ${Math.min(ballNo, 3)}/3`;
      const f = fichas();
      $('.pb-fich').textContent = f === Infinity ? '🪙 ∞' : `🪙 ${f}`;
      $('.pb-stars').textContent = '⭐'.repeat(jackStars);
      $('.pb-pot').textContent = potion ? `${potion.icon} ${Math.ceil(potion.until - tNow)}s` : '';
      $('.pb-one').classList.toggle('on', one);
      table.classList.toggle('pb-help0', help === 0);
    }

    // ---------- bolas ----------
    const newBall = (x, y, vx = 0, vy = 0) => ({ x, y, vx, vy, cap: null, ins: {}, still: 0, ign: null, dead: false });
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
        if (!b.cap && b.x > 372 && b.y > 690) { b.y = PLUNGER_Y - BR - 1; b.vy = -(1250 + power * 450) * g; b.vx = 0; any = true; }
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
      if (!first) say('charllotte', pick(['Hihi! Me escondi de novo! Procure o meu gorrinho! 🎅', 'Cadê a Charllotte? 🙈', 'Psiu... estou escondida na mesa! 🤫']), 1);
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
        const line2 = `Achou! Eu estava ${SPOTS[spot].name}! Agora mire na câmera 📸`;
        say('charllotte', line2, 3, 4200);
        if (speak) speak(line2);
        burst(x, y, 14);
        return;
      }
      if (elf.state === 'shown' && spot === elf.spot) {
        if (once('noTouch', 6)) say('charllotte', bordoes('charllotte')[0] || 'Psiu! Não pode me tocar! ✨', 2);
        addScore(50, x, y);
        return;
      }
      addScore(100, x, y);
      if (elf.state === 'hidden' && once('wrong', 5)) say('charllotte', pick(['Hihi, aqui não! 😜', 'Quase! Procure o meu gorrinho vermelho! 🎅', 'Frio, frio! ❄️']), 1);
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
      say('lucas', pick(['Que foto linda! Pode emoldurar! 📸✨', 'CLICK! Foto de campeã! 📸', 'Olha o passarinho... CLICK! 📸']), 3);
      setTimeout(() => { if (mode !== 'over' && mode !== 'menu') hideElf(); }, 1500);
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
        addScore(potion && potion.id === 'danca' ? 300 : 100, bm.x, bm.y - 26);
        play(tag === 'b1' ? 'boing' : 'pop');
        softBuzz(8);
        if (force > 220) shake(1);
        return;
      }
      if (tag === 'slingL' || tag === 'slingR') {
        if (force < 60) return;
        const k = catEl[tag === 'slingL' ? 'L' : 'R'];
        if (k) { k.classList.remove('swat'); void k.getBoundingClientRect(); k.classList.add('swat'); }
        addScore(30);
        if (once(tag, 2.5)) play('meow'); else play('pop');
        softBuzz(6);
        return;
      }
      if (force < 40 && !['marcio', 'ghost', 'crab'].includes(tag)) return;
      if (tag === 'camera') {
        if (elf.state === 'shown') photo(bx, by);
        else { addScore(50, bx, by); play('click'); if (once('cam', 8) && elf.state === 'hidden') say('lucas', 'Primeiro ache a Charllotte, depois a foto! 📸', 1); }
        return;
      }
      if (SPOTS[tag]) { elfHit(tag, bx, by); return; }
      if (tag === 'switch') { startBlackout(); return; }
      if (tag === 'jessica') {
        if (tomas.until > tNow) {
          tomas.until = 0;
          tomas.next = tNow + rand(45, 70);
          stats.calm++;
          addScore(1500, bx, by);
          play('reward');
          say('jessica', 'Shhh... o Tomás dormiu! Obrigada pela ajuda! 💤', 2);
        } else { addScore(100, bx, by); play('click'); }
        return;
      }
      if (tag === 'marcio') {
        marcio.hit = tNow + 0.6;
        spr.marcio.classList.remove('hit');
        void spr.marcio.offsetWidth;
        spr.marcio.classList.add('hit');
        stats.marcio++;
        addScore(750, bx, by);
        play('boing');
        if (once('marcio', 3)) say('marcio', pick(['Ai! Tá bom, tá bom... mas o jantar eu não pago! 😜', 'Acertou?! Foi sorte! 😏', 'Duvido acertar de novo! 😏', 'Ei! Isso não vale! 😂']), 2);
        return;
      }
      if (tag === 'ghost') { revealGhost(bx, by); return; }
      if (tag === 'crab') { addScore(200, bx, by); play('click'); if (once('crab', 6)) say('lucas', 'Cuidado com o caranguejo da vela! 🦀🕯️', 1); }
    }

    function onSink(s, b) {
      if (s.tag === 'chimney') {
        if (elf.spot === 'chimney' && elf.state !== 'photo') elfHit('chimney', s.x, s.y);
        else { addScore(500, s.x, s.y - 16); play('gift'); say('lucas', 'Ho ho ho! Presente entregue pela chaminé! 🎁', 1); }
      } else if (s.tag === 'cauldron') {
        const pt = pick(POTIONS);
        potion = { ...pt, until: tNow + 20 };
        stats.potions++;
        addScore(500, s.x, s.y - 16);
        play('magic');
        say('mari', `Abracadabra! ${pt.en} ${pt.pt} ${pt.icon}`, 2, 4200);
      } else if (s.tag === 'pie') {
        addScore(300, s.x, s.y - 16);
        play('nham');
        say('silvana', pick(['Prova a minha torta, meu amor! 🥧', 'Ih, o merengue derreteu de novo! 😅', 'A torta segurou a bolinha! 🍋', 'Dessa vez a torta deu certo! 🥧✨']), 1);
      } else if (s.tag === 'portal') {
        stats.portals++;
        addScore(400, s.x, s.y - 16);
        play('bones');
        say('ossinho', 'Ho ho ho! Pelo portal de abóbora! 🎃', 1);
      }
    }
    function onRelease(s) {
      if (s.tag === 'portal') { play('magic'); rings.push({ x: s.out[0], y: s.out[1], r: 12, t: 0, col: 'purple' }); }
    }

    // ---------- rampa do trenó ----------
    const rq = { x: 0, y: 0, h: 0, ang: 0 };
    function rampAt(d) {
      const P = RAMP.pts;
      const f = Math.max(0, Math.min(P.length - 1.001, d / RAMP.step));
      const i = Math.floor(f); const k = f - i;
      const a = P[i]; const b = P[i + 1];
      rq.x = a.x + (b.x - a.x) * k; rq.y = a.y + (b.y - a.y) * k; rq.h = a.h + (b.h - a.h) * k;
      rq.ang = a.ang + (((b.ang - a.ang + Math.PI * 3) % TAU) - Math.PI) * k;
      return rq;
    }
    function rideStart(b) {
      b.ride = { d: 0 };
      b.vx = 0; b.vy = 0;
      sledBall = b;
      table.classList.add('ride');
      spr.sled.classList.remove('hide');
      rampCombo = tNow - rampLast < 8 ? Math.min(3, rampCombo + 1) : 1;
      stats.ramps++;
      play('jingle');
      buzz(20);
      say('lucas', [null, pick(['Lá vai o trenó do Papai Noel! Ho ho ho! 🛷', 'Segura firme no trenó! 🛷✨', 'Trenó expresso do Polo Norte! 🛷']),
        'Trenó duplo! Que pilota! 🛷🛷', 'TRENÓ TRIPLO! A rena ficou tonta! 🛷🛷🛷'][rampCombo], 2, 2600);
    }
    function rideEnd(b) {
      b.ride = null;
      b.x = RAMP_OUT[0]; b.y = RAMP_OUT[1];
      b.vx = 0; b.vy = 260;
      sledBall = null;
      rampLast = tNow;
      table.classList.remove('ride');
      spr.sled.classList.add('hide');
      addScore(1500 * rampCombo, 92, 540);
      play('pop');
      shake(1);
      burst(RAMP_OUT[0], RAMP_OUT[1] - 8, 8);
      // o trenó traz a próxima letra do N-A-T-A-L
      const i = lanes.indexOf(false);
      if (i >= 0) {
        say('lucas', `Ho ho ho! O trenó trouxe a letra ${'NATAL'[i]}! 🎁`, 1, 2400);
        onLane(i);
      }
    }
    function rideCancel() {
      sledBall = null;
      table.classList.remove('ride');
      spr.sled.classList.add('hide');
    }
    // tremidinha da mesa e lâmpadas piscando nas pancadas fortes
    const reduceMotion = (() => { try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; } })();
    let shakeT = -9;
    const SHAKE = [[0, 0], [-2, 1.4], [2, -1], [-1.4, 0.8], [1, -0.5], [0, 0]];
    function shake(n = 1) {
      if (n > 1) flashT = tNow + 0.45;
      if (lite || reduceMotion || tNow - shakeT < 0.3 || !table.animate) return;
      shakeT = tNow;
      try { table.animate(SHAKE.map(([x, y]) => ({ transform: `translate(${x * n}px, ${y * n}px)` })), { duration: 240 + n * 40 }); } catch { /* */ }
    }

    function onLane(i) {
      if (lanes[i]) { addScore(50); return; }
      lanes[i] = true;
      addScore(100, LANES[i], LANE_Y - 18);
      play('coin');
      if (lanes.every(Boolean)) {
        lanes.fill(false);
        // nevasca já caindo (mais de uma bolinha na mesa): só bônus, sem bolinhas extras
        if (balls.length > 1) {
          addScore(2500, 207, 170);
          play('star');
          say('lucas', 'N-A-T-A-L de novo, no meio da nevasca! Bônus de neve! ⭐', 2, 2600);
          burst(207, 128, 14);
          return;
        }
        stats.nevascas++;
        addScore(1000, 207, 170);
        play('jingle');
        buzz([40, 50, 40]);
        shake(2);
        say('lucas', 'N-A-T-A-L! Olha a NEVASCA DE BOLINHAS! ❄️❄️❄️', 3, 4000);
        for (let k = 0; k < 2; k++) setTimeout(() => { if (mode === 'play') balls.push(newBall(150 + k * 110, 70, k ? -120 : 120, 40)); }, 500 + k * 700);
        burst(207, 128, 22);
      }
    }

    // ---------- apagão: o vô Camargo de fantasma e o caranguejo da vela ----------
    function startBlackout() {
      if (blackout || tNow < blackoutCool) { addScore(100); play('click'); return; }
      blackout = { until: tNow + 18, ghostAt: tNow + 1.6, revealed: 0, gx: 190, gy: 250, cx: 40, cdir: 1, on: false };
      addScore(300);
      play('locked');
      say('lucas', 'Ih! Acabou a luz! Calma aí que vou pegar um biricutico... digo, uma vela! 🕯️', 3, 4200);
      spr.crab.classList.remove('hide');
      spr.marcio.classList.add('dim');
      table.classList.add('blk');
    }
    function revealGhost(x, y) {
      if (!blackout || blackout.revealed) return;
      blackout.revealed = tNow;
      blackout.until = Math.min(blackout.until, tNow + 3.5);
      stats.ghosts++;
      addScore(3000, x, y);
      play('laugh');
      buzz([20, 30, 20]);
      shake(2);
      spr.ghost.classList.add('reveal');
      say('camargo', 'Hahaha! Te assustei? Era o vovô! 😂', 3, 3600);
    }
    function endBlackout() {
      if (!blackout) return;
      if (!blackout.revealed && blackout.on) say('ghost', 'Buuu... (psiu: era o vô Camargo de lençol! Hihi) 👻', 1);
      else say('lucas', 'Voltou a luz! 💡', 1);
      blackout = null;
      blackoutCool = tNow + 25;
      spr.crab.classList.add('hide');
      spr.ghost.classList.add('hide');
      spr.ghost.classList.remove('reveal');
      spr.marcio.classList.remove('dim');
      table.classList.remove('blk');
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
      const tx = f.px + dirx * FL_LEN; const ty = f.py + diry * FL_LEN;
      const dx = tx - f.px; const dy = ty - f.py;
      let t = ((b.x - f.px) * dx + (b.y - f.py) * dy) / (FL_LEN * FL_LEN);
      t = t < 0 ? 0 : t > 1 ? 1 : t;
      const qx = f.px + dx * t; const qy = f.py + dy * t;
      const rad = FL_R1 + (FL_R2 - FL_R1) * t;
      let nx = b.x - qx; let ny = b.y - qy;
      const rr = BR + rad;
      const d2 = nx * nx + ny * ny;
      if (d2 >= rr * rr) return;
      const d = Math.sqrt(d2) || 0.0001;
      nx /= d; ny /= d;
      b.x = qx + nx * rr;
      b.y = qy + ny * rr;
      // velocidade da superfície do flipper no ponto de contato
      const cx = qx + nx * rad - f.px; const cy = qy + ny * rad - f.py;
      const w = f.w;
      const svx = f.side > 0 ? -w * cy : w * cy;
      const svy = f.side > 0 ? w * cx : -w * cx;
      bounce(b, nx, ny, { e: 0.22 }, svx, svy);
    }

    const mSeg = S(0, 328, 34, 328, { r: 6, e: 0.5, tag: 'marcio', svx: 0 });
    const ghostC = { x: 0, y: 0, r: 18, e: 0.5 };
    const crabC = { x: 0, y: 546, r: 11, e: 0.5 };
    function step(dt) {
      tNow += dt;
      // flippers
      ['L', 'R'].forEach((k) => {
        const f = fl[k];
        const target = f.up ? FL_UP : FL_REST;
        const prev = f.a;
        if (f.a > target) f.a = Math.max(target, f.a - 24 * dt);
        else if (f.a < target) f.a = Math.min(target, f.a + 15 * dt);
        f.w = (f.a - prev) / dt;
      });
      // quem se mexe na mesa
      mSeg.a[0] = marcio.x - 17; mSeg.b[0] = marcio.x + 17; mSeg.svx = marcio.dir * 50;
      const g = G();
      for (const b of balls) {
        if (b.dead) continue;
        // no trenó: anda pelo trilho, fora da física
        if (b.ride) {
          b.ride.d += RAMP_V * dt;
          if (b.ride.d >= RAMP.len) rideEnd(b);
          else { const q = rampAt(b.ride.d); b.x = q.x; b.y = q.y; }
          continue;
        }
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
          if (f > 0 && s.tag) onHit(s.tag, f, b);
        }
        const fm = segHit(b, mSeg);
        if (fm > 20 && !blackout) onHit('marcio', fm, b);
        for (let i = 0; i < CIRCS.length; i++) {
          const o = CIRCS[i];
          const f = circHit(b, o);
          if (f > 0 && o.tag) onHit(o.tag, f, b);
        }
        if (blackout) {
          ghostC.x = blackout.gx; ghostC.y = blackout.gy; crabC.x = blackout.cx;
          if (blackout.on && !blackout.revealed && circHit(b, ghostC) > 0) onHit('ghost', 100, b);
          if (circHit(b, crabC) > 0) onHit('crab', 100, b);
        }
        flipHit(b, fl.L);
        flipHit(b, fl.R);
        // boca da rampa do trenó (só entra subindo, e se o trenó estiver livre)
        if (!sledBall && b.vy < -150) {
          const dx = b.x - RAMP_IN.x; const dy = b.y - RAMP_IN.y;
          if (dx * dx + dy * dy < RAMP_IN.r * RAMP_IN.r) { rideStart(b); continue; }
        }
        // buracos (chaminé, caldeirão, torta e portal)
        for (let i = 0; i < SINKS.length; i++) {
          const s = SINKS[i];
          if (b.ign && b.ign.s === s && b.ign.until > tNow) continue;
          const dx = b.x - s.x; const dy = b.y - s.y;
          if (dx * dx + dy * dy < s.r * s.r) {
            b.cap = { s, t: s.hold };
            b.x = s.x; b.y = s.y; b.vx = 0; b.vy = 0;
            onSink(s, b);
            break;
          }
        }
        if (b.cap) continue;
        // pistas N-A-T-A-L
        if (b.y < LANE_Y + 16 && b.y > LANE_Y - 16) {
          for (let i = 0; i < LANES.length; i++) {
            const inside = Math.abs(b.x - LANES[i]) < 12;
            if (inside && !b.ins[i]) { b.ins[i] = true; onLane(i); } else if (!inside) b.ins[i] = false;
          }
        } else b.ins = {};
        if (b.y > H + 24) b.dead = true;
      }
      // bolinha com bolinha (nevasca)
      for (let i = 0; i < balls.length; i++) {
        for (let j = i + 1; j < balls.length; j++) {
          const a = balls[i]; const b = balls[j];
          if (a.cap || b.cap || a.dead || b.dead || a.ride || b.ride) continue;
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
      // bolinhas que caíram
      if (balls.some((b) => b.dead)) {
        balls = balls.filter((b) => !b.dead);
        if (!balls.length && mode === 'play') ballLost();
      }
      // parada por muito tempo: o tio Lucas vai pegar um biricutico
      balls.forEach((b) => {
        if (b.cap || b.ride || (b.x > 372 && b.y > 690)) { b.still = 0; return; }
        if (Math.abs(b.vx) + Math.abs(b.vy) < 30) b.still += dt; else b.still = 0;
        if (b.still > 2.6) {
          b.still = 0;
          b.vx = rand(-160, 160);
          b.vy = -460;
          if (once('stuck', 10)) say('lucas', BIRICUTICO, 2);
        }
      });
      // a bola caiu de volta na mola: puxe de novo
      if (mode === 'play' && balls.length && balls.every((b) => b.x > 372 && b.y > 700 && Math.abs(b.vy) < 40)) {
        if (launchBtn.classList.contains('hidden')) { launchBtn.classList.remove('hidden'); readySince = tNow; }
      }
      if (!launchBtn.classList.contains('hidden') && tNow - readySince > 12) launch(0.5);
      // Charllotte: a câmera fica acesa por um tempinho; depois ela se esconde de novo
      if (elf.state === 'shown' && tNow > elf.camUntil) hideElf();
      // Márcio vai e volta
      marcio.x += marcio.dir * 50 * dt;
      if (marcio.x > 272) marcio.dir = -1;
      if (marcio.x < 135) marcio.dir = 1; // não passa por baixo do trilho do trenó
      if (mode === 'play' && tNow > marcio.taunt) { marcio.taunt = tNow + rand(28, 45); if (!blackout) say('marcio', pick(['Duvido você me acertar! 😏', 'Aposto que não me acerta! 😜', 'Tô aqui, ó! 😏']), 0); }
      // Tomás chora de vez em quando: a Jéssica nina
      if (mode === 'play' && !blackout && !tomas.until && tNow > tomas.next) {
        tomas.until = tNow + 18;
        play('cryFar');
        say('tomas', 'Buááá! O Tomás acordou! Acerte a Jéssica para ninar! 😭', 2, 4200);
      }
      if (tomas.until && tNow > tomas.until) { tomas.until = 0; tomas.next = tNow + rand(45, 70); say('jessica', 'Ufa, o Tomás dormiu sozinho! 💤', 0); }
      // apagão
      if (blackout) {
        if (!blackout.on && tNow > blackout.ghostAt) {
          blackout.on = true;
          spr.ghost.classList.remove('hide');
          play('scare');
          say('ghost', 'Buuuuuu! 👻', 2, 2400);
          blackout.hintAt = tNow + 2.6;
        }
        // a pista (a mesma da casa da vó): óculos e chinelo... é o vô!
        if (blackout.hintAt && tNow > blackout.hintAt && !blackout.revealed) {
          blackout.hintAt = 0;
          say('charllotte', 'Ué... esse fantasma usa óculos? E chinelo? 🤔 Acerte ele com a bolinha!', 2, 4200);
        }
        const k = tNow * 0.9;
        if (!blackout.revealed) { blackout.gx = 190 + 115 * Math.sin(k); blackout.gy = 250 + 70 * Math.sin(k * 1.9); } else blackout.gy -= 40 * dt;
        blackout.cx += blackout.cdir * 55 * dt;
        if (blackout.cx > 336) blackout.cdir = -1;
        if (blackout.cx < 50) blackout.cdir = 1;
        if (tNow > blackout.until) endBlackout();
      }
      if (potion && tNow > potion.until) potion = null;
      rings.forEach((g) => { g.t += dt; });
      rings = rings.filter((g) => g.t < 0.35);
      pops.forEach((q) => { q.t += dt; });
      pops = pops.filter((q) => q.t < 0.9);
      sparks.forEach((q) => { q.t += dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 300 * dt; });
      sparks = sparks.filter((q) => q.t < 0.7);
      // mola
      if (charging) {
        pull = Math.min(1, (performance.now() - charging) / 900);
        plunger.a[1] = plunger.b[1] = PLUNGER_Y + pull * 22;
      }
      // sprites (só transform: não redesenha a mesa)
      spr.marcio.style.transform = `translate(${(marcio.x - 28).toFixed(1)}px, ${328 - 51}px)`;
      if (blackout) {
        spr.crab.style.transform = `translate(${(blackout.cx - 24).toFixed(1)}px, ${546 - 42}px) scaleX(${blackout.cdir})`;
        spr.ghost.style.transform = `translate(${(blackout.gx - 34).toFixed(1)}px, ${(blackout.gy - 44).toFixed(1)}px)`;
      }
    }

    function ballLost() {
      const life = tNow - stats.ballStart;
      if (tNow < saveUntil || (potion && potion.id === 'sereia')) {
        say('jack', 'Prrr... essa eu peguei! Toma a bolinha de volta! ⭐', 2);
        jackSave(true);
        return;
      }
      if (jackStars > 0) {
        jackStars--;
        say('jack', 'O Jack pegou a bolinha lá do céu estrelado e devolveu! ⭐', 3, 3800);
        jackSave(false);
        return;
      }
      stats.lifeT += life;
      stats.lost++;
      ballNo++;
      lanes.fill(false);
      if (ballNo > 3) { gameOver(); return; }
      play('cold');
      say('lucas', ballNo === 3 ? `Última bolinha! ${MARINHA}` : `Bola ${ballNo}! Vai, ${nome}! 🎤`, 2);
      hideElf();
      ballToLane(false);
    }
    function jackSave() {
      play('star');
      buzz(30);
      for (let i = 0; i < 12; i++) sparks.push({ x: 193 + rand(-30, 30), y: H - 20, vx: rand(-80, 80), vy: rand(-380, -200), t: 0, star: true });
      setTimeout(() => { if (mode === 'play') { mode = 'play'; balls.push(newBall(389, PLUNGER_Y - BR - 1)); launch(0.5); } }, 700);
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
      g.addColorStop(0, 'rgba(255,240,150,1)'); g.addColorStop(0.4, 'rgba(255,210,80,.7)'); g.addColorStop(1, 'rgba(255,190,40,0)');
      x.fillStyle = g; x.fillRect(0, 0, 64, 64);
      return k;
    })();
    const hole = (() => {
      const k = document.createElement('canvas');
      k.width = k.height = 64;
      const x = k.getContext('2d');
      const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.55, 'rgba(0,0,0,.85)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = g; x.fillRect(0, 0, 64, 64);
      return k;
    })();
    // bolinha cromada: reflexo do céu em cima, faixa escura no meio e o brilho quente das luzes da mesa embaixo
    const TINTS = {
      none: ['#FFFFFF', '#E3E8EF', '#8C95A3', '#343A46'], gold: ['#FFF8D6', '#F7D774', '#B8862A', '#5E3E08'],
      sky: ['#FFFFFF', '#CFE6FF', '#5C8FD8', '#1D3F8A'], sea: ['#EFFFFB', '#A8EDE2', '#2FA898', '#0E5C52'], pink: ['#FFF0F7', '#FFC2DF', '#D9549A', '#7A1A4E'],
    };
    const ballSprites = {};
    function ballSprite(tint) {
      if (ballSprites[tint]) return ballSprites[tint];
      const k = document.createElement('canvas');
      const sz = 48;
      k.width = k.height = sz;
      const x = k.getContext('2d');
      const [c0, c1, c2, c3] = TINTS[tint];
      const g = x.createRadialGradient(sz * 0.38, sz * 0.32, 1, sz / 2, sz / 2, sz / 2);
      g.addColorStop(0, c0); g.addColorStop(0.28, c1); g.addColorStop(0.72, c2); g.addColorStop(1, c3);
      x.fillStyle = g;
      x.beginPath(); x.arc(sz / 2, sz / 2, sz / 2 - 1, 0, TAU); x.fill();
      x.save();
      x.globalCompositeOperation = 'source-atop';
      const w = x.createLinearGradient(0, sz * 0.58, 0, sz);
      w.addColorStop(0, 'rgba(255,214,150,0)'); w.addColorStop(1, 'rgba(255,200,120,.6)');
      x.fillStyle = w; x.fillRect(0, sz * 0.5, sz, sz * 0.5);
      x.restore();
      x.fillStyle = 'rgba(255,255,255,.95)';
      x.beginPath(); x.ellipse(sz * 0.36, sz * 0.3, sz * 0.11, sz * 0.08, -0.5, 0, TAU); x.fill();
      ballSprites[tint] = k;
      return k;
    }
    // sombra macia (bolinha e trenó)
    const shadowSpr = (() => {
      const k = document.createElement('canvas');
      k.width = k.height = 48;
      const x = k.getContext('2d');
      const g = x.createRadialGradient(24, 24, 0, 24, 24, 24);
      g.addColorStop(0, 'rgba(6,10,40,.55)'); g.addColorStop(0.55, 'rgba(6,10,40,.28)'); g.addColorStop(1, 'rgba(6,10,40,0)');
      x.fillStyle = g; x.fillRect(0, 0, 48, 48);
      return k;
    })();
    const dot = (x, y, rad) => ctx.drawImage(glow, x - rad, y - rad, rad * 2, rad * 2);

    // o desenho do flipper (bengala de doce), feito uma vez só
    const FL_PATH = (() => {
      const q = new Path2D();
      q.arc(0, 0, FL_R1, Math.PI / 2, Math.PI * 1.5);
      q.lineTo(FL_LEN, -FL_R2);
      q.arc(FL_LEN, 0, FL_R2, -Math.PI / 2, Math.PI / 2);
      q.closePath();
      return q;
    })();
    const FL_SHINE = (() => {
      const g = ctx.createLinearGradient(0, -12, 0, 12);
      g.addColorStop(0, 'rgba(255,255,255,.45)'); g.addColorStop(0.45, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(60,0,10,.28)');
      return g;
    })();
    function drawFlipper(f) {
      const rot = f.side > 0 ? f.a : Math.PI - f.a;
      // sombra no chão
      ctx.save();
      ctx.translate(f.px + 4, f.py + 6);
      ctx.rotate(rot);
      ctx.fillStyle = 'rgba(8,14,48,.32)';
      ctx.fill(FL_PATH);
      ctx.restore();
      ctx.save();
      ctx.translate(f.px, f.py);
      ctx.rotate(rot);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill(FL_PATH);
      ctx.save();
      ctx.clip(FL_PATH);
      ctx.strokeStyle = '#D9263D';
      ctx.lineWidth = 5;
      ctx.beginPath();
      for (let x = -6; x < FL_LEN + 10; x += 12) { ctx.moveTo(x, -12); ctx.lineTo(x + 8, 12); }
      ctx.stroke();
      ctx.fillStyle = FL_SHINE;
      ctx.fillRect(-12, -12, FL_LEN + 20, 24);
      ctx.restore();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#8E0D24';
      ctx.stroke(FL_PATH);
      ctx.fillStyle = '#B8862A';
      ctx.beginPath(); ctx.arc(0.5, 0.8, 3.8, 0, TAU); ctx.fill();
      ctx.fillStyle = '#FFE08A';
      ctx.beginPath(); ctx.arc(0, 0, 3.2, 0, TAU); ctx.fill();
      ctx.restore();
    }

    // o trenó na rampa: sombra no chão (no canvas) e o trenó por cima de tudo (sprite)
    function drawRide() {
      if (!sledBall || !sledBall.ride) return;
      const q = rampAt(sledBall.ride.d);
      const [sx, sy] = shadowOf(q.x, q.y, q.h);
      const s = 1 + q.h / 40;
      ctx.drawImage(shadowSpr, sx - 15 * s, sy - 12 * s, 30 * s, 24 * s);
      const k = 1 + q.h / 85;
      spr.sled.style.transform = `translate(${(q.x - 15).toFixed(1)}px, ${(q.y - 20).toFixed(1)}px) rotate(${((q.ang * 180) / Math.PI + 90).toFixed(1)}deg) scale(${k.toFixed(3)})`;
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      const blink = Math.floor(tNow * 4) % 2 === 0;
      // sombras das bolinhas no chão (antes de tudo)
      balls.forEach((b) => {
        if (b.ride || (b.cap && b.cap.s.tag === 'portal')) return;
        const s = b.cap ? 0.7 : 1;
        ctx.drawImage(shadowSpr, b.x + 4 - 13 * s, b.y + 6 - 13 * s, 26 * s, 26 * s);
      });
      drawRide();
      // apagão: tudo escuro, menos em volta das bolinhas, da vela e do fantasma
      if (blackout) {
        ctx.save();
        ctx.fillStyle = 'rgba(8,10,32,.88)';
        ctx.fillRect(0, 0, W, H);
        ctx.globalCompositeOperation = 'destination-out';
        balls.forEach((b) => { if (!b.cap) ctx.drawImage(hole, b.x - 70, b.y - 70, 140, 140); });
        const fk = 1 + Math.sin(tNow * 23) * 0.04;
        ctx.drawImage(hole, blackout.cx - 110 * fk, 520 - 110 * fk, 220 * fk, 220 * fk);
        if (blackout.on) ctx.drawImage(hole, blackout.gx - 45, blackout.gy - 45, 90, 90);
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.35;
        dot(blackout.cx, 506, 60 * fk);
        ctx.restore();
      }
      // lâmpadas
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      if (flashT > tNow) {
        // pancada forte: todas as lâmpadas piscam juntas
        BULB_PTS.forEach(([x, y]) => dot(x, y, 14));
        BUMPERS.forEach((bm) => dot(bm.x, bm.y, 34));
      } else if (!lite) {
        const chase = Math.floor(tNow * 9);
        [chase % BULB_PTS.length, (chase + 8) % BULB_PTS.length].forEach((i) => dot(BULB_PTS[i][0], BULB_PTS[i][1], 12));
      }
      lanes.forEach((on, i) => { if (on) dot(LANES[i], LANE_Y, 22); });
      // a estrela grande do meio acende quando ela é achada
      if (elf.state === 'shown') dot(STAR_INS[0], STAR_INS[1], blink ? 48 : 40);
      if (elf.state === 'shown' && blink) dot(345, 273, 30);
      // luzinhas da boca da rampa (piscam chamando para o trenó)
      if (!sledBall && !blackout) { const k2 = Math.floor(tNow * 3) % 2; dot(k2 ? 257 : 287, 268, 11); }
      if (tomas.until > tNow && blink) dot(363, 496, 24);
      if (!blackout && tNow > blackoutCool && Math.floor(tNow * 1.5) % 4 === 0) dot(44, 314, 16);
      // dica: o lugar onde ela está brilha de leve depois de um tempo (mais cedo para quem está começando)
      if (elf.state === 'hidden' && tNow - elf.since > [40, 30, 18][help] && Math.floor(tNow * 2) % 2 === 0) {
        const L = SPOTS[elf.spot].lamp;
        dot(L[0], L[1], 26);
      }
      rings.forEach((g) => {
        ctx.globalAlpha = 1 - g.t / 0.35;
        dot(g.x, g.y, g.r + 10 + g.t * 50);
      });
      ctx.restore();
      if (elf.state === 'shown') {
        ctx.save();
        ctx.font = `${blink ? 22 : 18}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('📸', 326, 280);
        ctx.restore();
      }
      drawFlipper(fl.L);
      drawFlipper(fl.R);
      // mola (cromada)
      const py = PLUNGER_Y + pull * 22;
      ctx.fillStyle = plungerGrad;
      ctx.fillRect(383, py + 4, 12, H - py);
      ctx.strokeStyle = '#6E7684';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let y = py + 6; y < H; y += 5) { ctx.moveTo(381, y); ctx.lineTo(397, y + 2.5); }
      ctx.stroke();
      ctx.fillStyle = 'rgba(8,14,48,.3)';
      ctx.fillRect(379, py + 4, 26, 5);
      ctx.fillStyle = '#D9263D';
      ctx.fillRect(376, py, 26, 7);
      ctx.fillStyle = 'rgba(255,255,255,.45)';
      ctx.fillRect(377, py + 0.8, 24, 1.6);
      // bolinhas
      const tint = potion ? potion.tint : 'none';
      balls.forEach((b) => {
        if (b.ride || (b.cap && b.cap.s.tag === 'portal')) return;
        const s = b.cap ? 0.7 : 1;
        ctx.globalAlpha = b.cap ? 0.6 : 1;
        ctx.drawImage(ballSprite(tint), b.x - BR * s, b.y - BR * s, BR * 2 * s, BR * 2 * s);
        ctx.globalAlpha = 1;
      });
      // estrelinhas e pontos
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
        ctx.strokeStyle = '#5A1020';
        ctx.strokeText(q.s, q.x, q.y - q.t * 30);
        ctx.fillStyle = '#FFD54A';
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
    // celular lento? mede o tempo dos quadros durante a partida; se ficar abaixo de ~42 quadros por segundo
    // duas vezes seguidas (3 s cada), liga o modo leve: canvas mais simples, sem tremer e com menos brilhos
    let perfSum = 0;
    let perfN = 0;
    let slowWins = 0;
    function frame(ts) {
      if (closed) return; // trava: depois de sair, a mesa para mesmo se sobrar um quadro na fila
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
    // ela apertou o lado errado várias vezes? então liga o "um dedo só"
    function checkSide(side) {
      if (one || mode !== 'play') return;
      const low = balls.filter((b) => !b.cap && !b.ride && b.y > 600 && b.vy > 0);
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
    // teclado (para testar no computador)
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
      say('charllotte', one ? 'Um dedo só: qualquer toque mexe os dois flippers! 👆' : 'Agora cada lado mexe o seu flipper! 👈👉', 2);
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
    const face = (id) => `<div class="pb-face">${portraitFor[id]()}</div>`;
    function showCard(html, binds = {}) {
      card.innerHTML = html;
      menu.classList.remove('hidden');
      Object.entries(binds).forEach(([sel, fn]) => { const b = card.querySelector(sel); if (b) b.addEventListener('click', () => { play('tap'); fn(); }); });
    }
    const hideCard = () => menu.classList.add('hidden');
    const coins = () => { const f = fichas(); return f === Infinity ? '∞' : f > 0 ? '🪙'.repeat(Math.min(f, 6)) : '—'; };
    function showStart() {
      mode = 'menu';
      const f = fichas();
      const rec = data.best ? `<p>🏆 Recorde: <b>${fmt(data.best)}</b></p>` : '';
      if (f <= 0) {
        showCard(`${face('charllotte')}<h2>As fichas acabaram!</h2><p>Por hoje chega de pinball. Amanhã, depois de me achar, você ganha mais 3 fichas! 🪙</p>${rec}
          <button class="big-btn grey pb-x">⬅️ Sair</button>`, { '.pb-x': close });
        return;
      }
      showCard(`${face('charllotte')}<h2>🎰 Pinball de Natal</h2><p>Fichas de hoje:</p><div class="pb-coins">${coins()}</div>${rec}
        <button class="big-btn pb-go">▶️ Jogar (usa 1 ficha)</button>
        <div class="pb-row"><button class="big-btn blue pb-how">❓ Como joga</button><button class="big-btn grey pb-x">⬅️ Sair</button></div>`,
      { '.pb-go': () => (data.tut ? startGame() : tutorial(startGame, true)), '.pb-how': () => tutorial(showStart, false), '.pb-x': close });
    }
    // "Como joga" em carrossel: um cartão só, ela passa as dicas no ritmo dela (arrastando, nas setas ou nas bolinhas)
    // e pode começar a jogar desde a primeira dica
    const TUT = [
      ['charllotte', 'Toque do lado ESQUERDO da tela para o flipper da esquerda, e do lado DIREITO para o da direita! 👈👉 Para lançar a bolinha, segure o botão vermelho "Puxe e solte" e solte!'],
      ['charllotte', 'Eu vou me esconder na mesa! Procure o meu gorrinho vermelho, acerte onde eu estiver e depois mire na câmera 📸!'],
      ['jack', 'E se a bolinha cair, eu pego lá do céu estrelado e devolvo! ⭐'],
      ['charllotte', 'Acenda as letras N-A-T-A-L para soltar a nevasca de bolinhas! A rampa do trenó 🛷 traz uma letra de presente. E se a luz apagar... cuidado com o fantasma! 👻'],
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
      // arrastar para o lado: com o celular deitado a mesa fica girada, então o "lado" é o do cartão, não o da tela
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
    function startGame() {
      if (!useFicha()) { showStart(); return; }
      hideCard();
      stats = newStats();
      balls = [];
      ballNo = 1;
      score = 0;
      potion = null;
      lanes.fill(false);
      jackStars = HELP[help].jack;
      wrongSide = 0;
      tNow = 0;
      lastHit = {};
      rideCancel();
      rampCombo = 0;
      rampLast = -99;
      flashT = 0;
      marcio.taunt = 22;
      tomas.next = rand(35, 55);
      tomas.until = 0;
      endBlackout();
      blackoutCool = 12;
      paused = false;
      last = 0;
      hideElf(true);
      say('lucas', `Senhoras e senhores... começa o PINBALL DE NATAL! Vai, ${nome}! 🎤`, 3, 3600);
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
      data.nevascas = (data.nevascas || 0) + stats.nevascas;
      data.fantasmas = (data.fantasmas || 0) + stats.ghosts;
      // ajuda automática: perde a bola muito rápido → mais ajuda; joga muito bem → menos ajuda
      const avg = stats.lost ? stats.lifeT / stats.lost : 60;
      if (!quit) {
        if (avg < 25 && help < 2) help++;
        else if ((avg > 70 || score > 40000) && help > 0) help--;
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
      launchBtn.classList.add('hidden');
      endBlackout();
      const sum = endGame(false);
      play('reward');
      const lines = [];
      if (sum.found) lines.push(`🧝 Achou a Charllotte ${sum.found}x`);
      if (sum.photos) lines.push(`📸 ${sum.photos} foto${sum.photos > 1 ? 's' : ''}`);
      if (sum.nevascas) lines.push(`❄️ ${sum.nevascas} nevasca${sum.nevascas > 1 ? 's' : ''}`);
      if (sum.ramps) lines.push(`🛷 ${sum.ramps} volta${sum.ramps > 1 ? 's' : ''} de trenó`);
      if (sum.ghosts) lines.push('👻 Achou o vovô fantasma');
      if (sum.calm) lines.push(`💤 Ninou o Tomás ${sum.calm}x`);
      const f = fichas();
      setTimeout(() => {
        showCard(`${face('charllotte')}<h2>${sum.record ? '🏆 Novo recorde!' : '🎉 Fim de partida!'}</h2>
          <p style="font-size:26px;font-weight:700;color:#C8102E">${fmt(sum.score)}</p>
          ${lines.length ? `<p>${lines.join('<br>')}</p>` : '<p>Que partida! Na próxima, procure o meu gorrinho na mesa! 🎅</p>'}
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
    spr.marcio.style.transform = `translate(${marcio.x - 28}px, ${328 - 51}px)`;
    showStart();
    raf = requestAnimationFrame(frame);
    // depuração (?debug): window.__dbg.pinball
    if (window.__dbg) window.__dbg.pinball = { get balls() { return balls; }, get mode() { return mode; }, get score() { return score; }, elf, fl, lanes, tomas, marcio, onLane, gameOver, startBlackout, startGame, step, rules, draw, launch, close, get help() { return help; },
      get lite() { return lite; }, set lite(v) { lite = !!v; layout(); }, RAMP, get sledBall() { return sledBall; },
      // joga uma bolinha na boca da rampa (para testar o trenó)
      shootRamp() { const b = newBall(RAMP_IN.x, RAMP_IN.y + 30, 0, -700); balls.push(b); if (mode === 'ready') mode = 'play'; return b; } };
  });
}
