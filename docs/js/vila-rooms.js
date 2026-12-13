// Vila das Abóboras, os cômodos novos: 22 Oficina do Ossinho (dentro da casinha torta) e 23 Morro Caracol (na beira da ilha).
// A Praça (cômodo 7) continua no art.js; aqui ficam só os enfeites que as aulas do Ossinho vão deixando nela.
// K = kit de desenho do art.js. Coordenadas locais do cômodo (0..1100 x 0..540). FLOOR = 330. Este arquivo NÃO importa o art.js.

export const VR = { PRACA: 7, OFICINA: 22, MORRO: 23 };
// onde o Ossinho fica em cada cômodo da Vila (pés no chão, escala .5)
export const OSS_AT = { 7: [866, 452], 22: [806, 468], 23: [846, 476] };

const f1 = (v) => (Math.round(v * 10) / 10).toString();

// ---------- o escorregador em caracol do Morro ----------
// uma fita de gelo que dá voltas no morro, descendo do topo até a direita
export const SPIRAL = { cx: 380, yTop: 178, yBot: 448, r0: 24, r1: 192, turns: 2.25, squash: 0.2 };
export function spiralPt(t) {
  const S = SPIRAL;
  const a = t * S.turns * 2 * Math.PI;
  const rad = S.r0 + (S.r1 - S.r0) * t;
  const y = S.yTop + (S.yBot - S.yTop) * t;
  return { x: S.cx + rad * Math.sin(a), y: y + rad * S.squash * Math.cos(a), front: Math.cos(a) > -0.08 };
}
// depois da última volta a fita sai reta até o trenó
export const RUNOUT = { x0: SPIRAL.cx + SPIRAL.r1, y0: SPIRAL.yBot, x1: 716, y1: 486 };

function spiralRibbon(K) {
  const segs = [];
  let cur = [];
  for (let i = 0; i <= 400; i++) {
    const pt = spiralPt(i / 400);
    if (pt.front) cur.push(pt);
    else if (cur.length) { segs.push(cur); cur = []; }
  }
  if (cur.length) segs.push(cur);
  const d = segs.map((s) => s.map((pt, i) => `${i ? 'L' : 'M'}${f1(pt.x)} ${f1(pt.y)}`).join(' '));
  const run = `M${RUNOUT.x0} ${RUNOUT.y0} Q${RUNOUT.x0 + 60} ${RUNOUT.y0 + 4} ${RUNOUT.x1} ${RUNOUT.y1}`;
  return [...d, run].map((p) => K.line(p, '#6FA6D6', 30) + K.line(p, '#CDEEFF', 22) + K.line(p, '#FFFFFF', 4, 'opacity=".75"')).join('');
}

// ---------- brinquedos que a máquina da Oficina faz (assustadoramente fofos) ----------
export const OF_TOYS = [
  { id: 'cobrinha', name: 'Cobrinha de mola', icon: '🐍' },
  { id: 'aranha', name: 'Aranha de gorro', icon: '🕷️' },
  { id: 'morcego', name: 'Morceguinho de pano', icon: '🦇' },
  { id: 'abobora', name: 'Abóbora de corda', icon: '🎃' },
  { id: 'fantasma', name: 'Fantasminha de meia', icon: '👻' },
  { id: 'trem', name: 'Trenzinho de abóbora', icon: '🚂' },
];
// cada brinquedo cabe em ~44 x 44, com a base em (0,0)
export function ofToySVG(K, id) {
  const { r, c, e, p, line } = K;
  switch (id) {
    case 'cobrinha':
      return r(-18, -22, 36, 22, '#7B4FC0', 4) + r(-18, -22, 36, 5, '#9B6FE0', 2) + line('M0 -22 Q-10 -28 0 -32 Q10 -36 0 -40', '#2FA35F', 6) +
        e(0, -46, 10, 8, '#3FC46F') + c(-4, -48, 2.4, '#fff') + c(4, -48, 2.4, '#fff') + c(-4, -48, 1.2, '#222') + c(4, -48, 1.2, '#222') + line('M0 -40 L0 -36 M-2 -34 L0 -36 L2 -34', '#D9263D', 1.6);
    case 'aranha':
      return [-1, 1].map((s) => [0, 1, 2, 3].map((k) => line(`M${s * 8} ${-10 - k * 3} Q${s * (18 + k * 2)} ${-20 - k * 4} ${s * (22 + k)} ${-2 - k * 2}`, '#2B2340', 3)).join('')).join('') +
        e(0, -12, 13, 11, '#3A3150') + c(-4, -14, 3, '#fff') + c(4, -14, 3, '#fff') + c(-4, -14, 1.4, '#222') + c(4, -14, 1.4, '#222') +
        p('M-10 -20 Q0 -40 14 -30 Q8 -26 10 -20 Z', '#D9263D') + c(15, -30, 3.4, '#fff') + r(-12, -22, 22, 5, '#fff', 2.5);
    case 'morcego':
      return p('M0 -14 Q-12 -30 -26 -20 Q-20 -16 -22 -10 Q-14 -14 -10 -8 Q-6 -12 0 -10 Z', '#4A3A66') + p('M0 -14 Q12 -30 26 -20 Q20 -16 22 -10 Q14 -14 10 -8 Q6 -12 0 -10 Z', '#4A3A66') +
        e(0, -14, 9, 11, '#5A4A78') + c(-3, -17, 2.2, '#FFE066') + c(3, -17, 2.2, '#FFE066') + r(-8, -8, 16, 5, '#D9263D', 2.5) + r(3, -6, 4, 8, '#D9263D', 2) + r(-6, -2, 12, 2, '#3A2E50', 1);
    case 'abobora':
      return e(-8, -14, 10, 13, '#FF8C1A') + e(8, -14, 10, 13, '#FF8C1A') + e(0, -15, 11, 14, '#FF9F2E') + r(-2, -32, 4, 6, '#2FA35F', 1) +
        p('M-7 -17 L-3 -21 L-1 -15 Z M7 -17 L3 -21 L1 -15 Z', '#5A2A00') + p('M-6 -9 Q0 -4 6 -9 Q0 -7 -6 -9 Z', '#5A2A00') + line('M18 -16 L26 -16 M26 -20 L26 -12', '#C9A06A', 3) + c(26, -20, 3, '#F2C14E') + c(26, -12, 3, '#F2C14E');
    case 'fantasma':
      return p('M-14 0 L-14 -24 Q-14 -40 0 -40 Q14 -40 14 -24 L14 0 L9 -5 L4 0 L0 -5 L-4 0 L-9 -5 Z', '#F7F4EE') + r(-14, -12, 28, 4, '#D9263D') +
        c(-5, -26, 2.4, '#3A3150') + c(5, -26, 2.4, '#3A3150') + e(0, -19, 3, 2.4, '#3A3150') + p(K.starPath(10, -34, 6, 2.6), '#F2C14E');
    default:
      return r(-22, -18, 26, 14, '#FF8C1A', 4) + r(-18, -28, 12, 10, '#E07400', 2) + r(-20, -32, 16, 4, '#2B2340', 2) + r(6, -14, 16, 10, '#B58CF2', 3) + line('M4 -10 L8 -10', '#5A4A3A', 2) +
        c(-16, -2, 5, '#2B2340') + c(-2, -2, 5, '#2B2340') + c(10, -2, 4, '#2B2340') + c(18, -2, 4, '#2B2340') + c(-14, -36, 3, '#E6E3F4', 'opacity=".8"') + c(-10, -42, 4, '#E6E3F4', 'opacity=".6"');
  }
}
// a prateleira de brinquedos (até 6; os que ela fez com a máquina)
export function ofShelfToys(K, list = []) {
  const ids = OF_TOYS.map((t) => t.id).filter((id) => list.includes(id));
  return ids.map((id, i) => `<g transform="translate(${326 + i * 42} 196) scale(.82)">${ofToySVG(K, id)}</g>`).join('');
}

// ---------- 22 · Oficina do Ossinho ----------
function oficina(K, F) {
  const { r, c, e, p, line, txt, slot, ctr, inside, toy } = K;
  const L = F.vilaL || new Set();
  let planks = '';
  for (let x = 40; x < 1100; x += 74) planks += line(`M${x} 14 L${x + (x % 3 ? 6 : -5)} 330`, '#3F2B63', 3, 'opacity=".75"') + c(x + 4, 60, 2, '#2B1E45') + c(x + 2, 280, 2, '#2B1E45');
  const deco = planks +
    // viga torta do teto
    p('M0 26 L1100 40 L1100 58 L0 46 Z', '#3A2820') + p('M0 46 L1100 58 L1100 62 L0 50 Z', '#2A1C16') +
    // janela redonda e torta, com a lua lá fora
    c(170, 150, 72, '#3A2E2A') + c(170, 150, 62, '#1E1834') + c(196, 126, 18, '#FFF3C4') + c(190, 122, 4, '#F0E2A8') + c(200, 132, 3, '#F0E2A8') +
    c(134, 120, 2, '#FFF6C9') + c(150, 186, 1.6, '#FFF6C9') + c(214, 176, 2, '#FFF6C9') + c(126, 168, 1.4, '#FFF6C9') +
    `<g transform="rotate(8 170 150)">${r(166, 84, 8, 132, '#3A2E2A', 3)}${r(104, 146, 132, 8, '#3A2E2A', 3)}</g>` +
    r(92, 214, 158, 12, '#5A3E2E', 4) + r(96, 224, 150, 4, '#3A2820', 2) +
    // prateleira de brinquedos (os que ela fez aparecem em cima)
    r(296, 196, 268, 12, '#6B4A36', 4) + p('M310 208 L326 208 L310 230 Z', '#4A3428') + p('M534 208 L550 208 L550 230 Z', '#4A3428') +
    `<g class="of-toys">${ofShelfToys(K, F.vilaToys || [])}</g>` +
    // diploma do Ossinho (última aula)
    (L.has('abraco') ? `${r(600, 86, 84, 64, '#C9A06A', 4)}${r(606, 92, 72, 52, '#FFF8E6', 2)}${txt(642, 112, 'DIPLOMA', 11, '#8C5A3C')}${txt(642, 128, 'de Natal', 10, '#D9263D')}${c(642, 138, 4, '#F2C14E')}` : '') +
    // chaminé e lareira de pedra, torta
    p('M892 214 L1032 214 L1008 14 L918 14 Z', '#5E4B76') + [[930, 60], [976, 92], [944, 140], [992, 170], [922, 190]].map(([x, y]) => e(x, y, 14, 8, '#6E5A86')).join('');
  const floor = K.woodFloor('#6B4A36', '#3E2A1E');
  const fireplace = toy('ofFire', p('M864 476 L872 226 L1052 226 L1060 476 Z', '#6E5A86') +
    [[884, 260], [930, 250], [1000, 256], [1040, 272], [880, 330], [1046, 340], [884, 410], [1044, 420]].map(([x, y]) => e(x, y, 16, 10, '#5E4B76')).join('') +
    p('M902 476 L902 342 Q962 290 1022 342 L1022 476 Z', '#1E1430') +
    `<g class="flames">${p('M922 470 Q930 402 954 430 Q960 380 972 420 Q992 392 1000 470 Z', '#FF8C1A')}${p('M938 470 Q946 424 962 444 Q970 414 982 470 Z', '#FFD23F')}</g>` +
    r(916, 462, 92, 12, '#5A3E2E', 5) + r(930, 452, 70, 10, '#7A5236', 5) +
    r(848, 212, 228, 18, '#3A2820', 5) + r(852, 228, 220, 5, '#2A1C16', 2), 'crackle');
  const stockings = L.has('meia') ? [[892, '#D9263D'], [952, '#2FA35F'], [1012, '#FF8C1A']].map(([x, col]) =>
    line(`M${x} 232 L${x} 244`, '#C9A06A', 2) + p(`M${x - 9} 244 L${x + 7} 244 L${x + 7} 274 Q${x + 7} 284 ${x + 17} 284 Q${x + 23} 284 ${x + 23} 291 Q${x + 23} 298 ${x + 15} 298 L${x - 1} 298 Q${x - 9} 298 ${x - 9} 288 Z`, col) +
    r(x - 11, 240, 20, 8, '#FFFFFF', 3)).join('') : '';
  const plate = L.has('biscoito') ? e(990, 210, 26, 6, '#FFFFFF') + e(990, 208, 20, 4, '#F4F8FB') + c(980, 204, 6, '#D99A55') + c(994, 203, 6, '#C98B45') +
    r(1018, 184, 14, 24, '#FFFFFF', 3, 'stroke="#D6E4EE" stroke-width="1.5"') + p('M926 208 L944 196 L948 208 Z', '#FF8C1A') + line('M944 196 L950 190', '#2FA35F', 2) : '';
  // lampião de abóbora pendurado (ela pode se pendurar nele!)
  const lamp = toy('ofLamp', line('M560 0 L560 64', '#3A2E2A', 3) + r(548, 60, 24, 8, '#3A2E50', 2) +
    e(546, 88, 14, 18, '#FF8C1A') + e(574, 88, 14, 18, '#FF8C1A') + e(560, 88, 16, 20, '#FF9F2E') +
    p('M550 84 L555 78 L558 86 Z M570 84 L565 78 L562 86 Z', '#FFE066') + p('M550 94 Q560 102 570 94 Q560 98 550 94 Z', '#FFE066') +
    c(560, 90, 60, '#FFD23F', 'class="lamp-light" opacity=".3"'), 'click', 'lamp-on');
  // bancada com a máquina de brinquedos
  const bench = r(240, 350, 340, 18, '#7A5236', 4) + r(250, 368, 320, 26, '#5A3E2E') + r(256, 394, 18, 82, '#4A3428', 3) + r(546, 394, 18, 82, '#4A3428', 3) +
    r(262, 440, 296, 10, '#4A3428', 3) +
    // ferramentas e potes de tinta
    r(262, 336, 26, 16, '#D9263D', 3) + e(275, 336, 13, 3, '#F05A6E') + r(294, 340, 22, 12, '#2FA35F', 3) + e(305, 340, 11, 3, '#3FC46F') +
    line('M330 346 L372 330', '#8C5A3C', 5) + r(366, 322, 22, 12, '#9AA7B4', 3) +
    `<g transform="translate(410 350) scale(.9)">${ofToySVG(K, 'cobrinha')}</g>`;
  const machine = toy('toymaker', r(448, 262, 106, 90, '#7B4FC0', 10) + r(456, 270, 90, 74, '#9B6FE0', 7) + p('M470 262 L462 226 L540 226 L532 262 Z', '#F2C14E') + e(501, 226, 39, 7, '#C99400') +
    c(501, 300, 18, '#2B2340') + c(501, 300, 12, '#FFE066', 'class="tm-eye"') + c(496, 295, 3, '#fff') +
    r(554, 292, 16, 8, '#3A2E2A', 2) + `<g class="tm-crank">${line('M570 296 L586 280', '#3A2E2A', 5)}${c(588, 278, 6, '#D9263D')}</g>` +
    p('M448 330 L420 344 L420 352 L448 344 Z', '#C9A06A') +
    [[468, 252, '#FF5C7A'], [490, 248, '#7CF29C'], [512, 250, '#5DADE2'], [532, 254, '#FFE066']].map(([x, y, col]) => c(x, y, 4, col, 'class="bulb"')).join(''), 'magic', 'lights-on');
  // caixote de brinquedos debaixo da bancada (abre)
  const crate = ctr('ofCrate', r(298, 412, 120, 64, '#8C5A3C', 4) + r(298, 430, 120, 4, '#6B4228') + r(298, 452, 120, 4, '#6B4228') +
    inside(slot('ofCrate')) +
    `<g class="door hl">${r(294, 400, 128, 16, '#A87048', 4)}${txt(358, 413, 'BRINQUEDOS', 10, '#5A3E2E')}</g>`);
  // púlpito com o caderno do Ossinho ("O que eu aprendi do Natal")
  const podium = toy('caderno', r(648, 384, 88, 92, '#5A3E2E', 6) + r(656, 392, 72, 76, '#6B4A36', 4) +
    e(692, 418, 14, 16, '#FF8C1A') + p('M686 414 L690 410 L692 416 Z M698 414 L694 410 L692 416 Z', '#5A2A00') + p('M684 424 Q692 430 700 424 Z', '#5A2A00') +
    p('M640 384 L744 384 L734 362 L650 362 Z', '#7A5236') +
    p('M652 364 Q672 352 692 360 L692 380 Q672 372 652 382 Z', '#FFF8E6') + p('M692 360 Q712 352 732 364 L732 382 Q712 372 692 380 Z', '#FFF3D6') +
    line('M660 366 L684 362 M660 372 L680 369 M700 366 L724 368 M700 372 L720 374', '#C9A06A', 1.4) + p(K.starPath(712, 360, 5, 2.2), '#F2C14E'), 'page');
  // v5.17: o cabideiro com as roupas do Ossinho (tocar abre o guarda-roupa dele)
  const closet = toy('ossCloset', e(100, 478, 36, 7, '#2A1C16', 'opacity=".5"') + line('M100 470 L74 480 M100 470 L126 480 M100 470 L100 482', '#4A3428', 6) +
    r(96, 262, 8, 212, '#6B4A36', 4) + c(100, 258, 8, '#C9A06A') + line('M100 280 L74 270 M100 280 L126 270 M100 318 L80 312 M100 318 L120 312', '#8C5A3C', 4) +
    // gorro de Noel (esquerda) e gorro de elfo (direita)
    p('M56 300 Q62 262 84 266 Q92 268 92 284 L92 300 Z', '#D9263D') + r(52, 296, 44, 10, '#fff', 5) + c(84, 266, 6, '#fff') +
    p('M110 300 Q112 268 130 262 Q146 258 150 276 Q140 268 134 272 L136 300 Z', '#2FA35F') + p('M106 304 L106 294 L140 294 L140 304 L133 299 L127 305 L120 299 L113 305 Z', '#D9263D') + c(150, 278, 4.5, '#F2C14E') +
    // cachecol listrado pendurado
    p('M78 314 L90 314 L94 376 L82 376 Z', '#FF8C1A') + line('M80 330 L91 330 M81 346 L92 346 M82 362 L93 362', '#2B2340', 5) + line('M83 376 L83 384 M88 376 L88 386 M93 376 L93 384', '#FF8C1A', 2) +
    // gravata-borboleta
    p('M120 316 L108 309 L108 323 Z M120 316 L132 309 L132 323 Z', '#D9263D') + r(116, 312, 8, 8, '#A9182C', 2) + c(112, 313, 1.6, '#fff') + c(128, 313, 1.6, '#fff'), 'click');
  const rug = e(620, 506, 230, 30, '#6B2E4A') + e(620, 506, 200, 22, '#8C3E5E') + [-150, -75, 0, 75, 150].map((dx) => e(620 + dx, 506, 9, 6, '#FF8C1A')).join('');
  return K.base('#4A3470', deco, floor) + rug +
    slot('ofShelf') + closet +
    fireplace + stockings + plate +
    bench + machine + crate +
    slot('ofPodium') + podium +
    slot('ossinho') +
    lamp + slot('ofLamp') +
    `<g class="vorn-ok" data-vorn="${VR.OFICINA}"></g>`;
}

// ---------- 23 · Morro Caracol ----------
function morro(K, F) {
  const { r, c, e, p, line, txt, slot, toy } = K;
  const L = F.vilaL || new Set();
  const rnd = K.rng(2323);
  let stars = '';
  for (let i = 0; i < 52; i++) stars += c(Math.round(rnd() * 1100), Math.round(rnd() * 240), (0.8 + rnd() * 1.8).toFixed(1), '#FFF6C9', `opacity="${(0.5 + rnd() * 0.5).toFixed(2)}"`);
  // mar de nuvens lá embaixo (a ilha flutua!) e ilhotas
  const clouds = [[60, 300, 120], [250, 316, 140], [470, 306, 120], [700, 318, 150], [930, 304, 130], [1080, 314, 110]]
    .map(([x, y, w]) => e(x, y, w, 26, '#5B4C86') + e(x + 30, y - 12, w * 0.55, 18, '#6E5E9E')).join('');
  const islets = [[820, 214, 1], [990, 248, 0.7]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})">${p('M-40 0 L40 0 Q30 30 0 44 Q-30 30 -40 0 Z', '#4A3A6E')}${p('M-40 0 L40 0 L36 -6 L-36 -6 Z', '#E6E3F4')}${e(-10, -14, 9, 10, '#FF8C1A')}${e(4, -14, 9, 10, '#FF9F2E')}${r(-4, -26, 3, 5, '#2FA35F')}</g>`).join('');
  // cerquinha torta na beira da ilha, com lanternas de abóbora
  let fence = line('M0 318 Q275 330 550 318 Q825 306 1100 320', '#C9A06A', 3);
  [40, 170, 300, 650, 790, 930, 1060].forEach((x, i) => {
    fence += `<g transform="rotate(${i % 2 ? 6 : -5} ${x} 340)">${r(x - 5, 300, 10, 44, '#5A3E2E', 3)}</g>`;
    if (i % 2 === 0) fence += e(x, 296, 9, 8, '#FF8C1A') + p(`M${x - 4} 295 L${x - 2} 292 L${x} 296 Z M${x + 4} 295 L${x + 2} 292 L${x} 296 Z`, '#FFE066') + c(x, 296, 18, '#FFD23F', 'opacity=".18"');
  });
  const ground = r(0, 330, 1100, 1200, '#E6E3F4') + p('M0 334 Q120 322 240 334 Q360 322 480 334 Q600 322 720 334 Q840 322 960 334 Q1030 326 1100 334 L1100 346 L0 346 Z', '#E6E3F4') +
    p('M0 540 Q180 470 380 500 Q600 530 760 486 Q920 446 1100 500 L1100 540 Z', '#D4CFEA');
  // o morro em caracol
  const hill = p('M156 480 Q252 330 342 182 Q380 130 418 182 Q508 330 604 480 Z', '#D4CFEA') + p('M342 182 Q380 130 418 182 Q398 172 380 176 Q362 172 342 182 Z', '#F2F0FF') +
    p('M418 182 Q508 330 604 480 L560 480 Q480 330 404 196 Z', '#C2BCE0', 'opacity=".7"');
  const flag = line('M380 150 L380 104', '#5A3E2E', 4) + p('M380 104 L410 112 L380 122 Z', '#FF8C1A') + p(K.starPath(394, 113, 4, 1.8), '#FFE066') + e(380, 152, 18, 5, '#F2F0FF');
  const ribbon = spiralRibbon(K);
  // trenó de abóbora no fim do escorregador
  const sledBack = p('M666 472 Q664 452 690 452 L748 452 Q770 452 770 470 Z', '#E07400');
  const sledFront = toy('moSled', p('M660 474 L774 474 Q780 490 762 494 L670 494 Q654 492 660 474 Z', '#FF8C1A') + line('M666 486 L764 486', '#E07400', 3) +
    p('M690 474 L694 466 L700 476 Z M720 474 L724 466 L730 476 Z', '#5A2A00') + line('M650 504 L780 504 Q800 504 796 488', '#3A2E2A', 5) + line('M676 494 L676 504 M756 494 L756 504', '#3A2E2A', 4), 'whoosh');
  // placa "Morro Caracol"
  const sign = toy('moSign', r(894, 386, 12, 100, '#5A3E2E', 4) + `<g transform="rotate(-6 900 410)">${r(846, 390, 112, 40, '#8C5A3C', 6)}${r(852, 396, 100, 28, '#A87048', 4)}${txt(902, 415, 'Morro Caracol', 14, '#3A2820')}</g>` +
    e(950, 386, 10, 9, '#FF8C1A') + r(948, 374, 3, 5, '#2FA35F'), 'click');
  // montinho de neve (dá para se enterrar!)
  const pileBack = e(146, 486, 74, 34, '#F2F0FF');
  const pileFront = p('M70 492 Q90 470 120 484 Q146 470 172 484 Q204 470 222 492 Q222 512 146 514 Q70 512 70 492 Z', '#FFFFFF') + e(146, 512, 72, 7, '#D4CFEA');
  // boneco de neve (aula 7), com o cachecol laranja e preto do Ossinho
  const snowman = L.has('neve') ? toy('moSnowman', c(990, 466, 30, '#FFFFFF') + c(990, 420, 22, '#FFFFFF') + c(990, 386, 16, '#FFFFFF') +
    c(984, 382, 2.4, '#2B2340') + c(996, 382, 2.4, '#2B2340') + p('M990 388 L1004 391 L990 393 Z', '#FF8C1A') +
    p('M970 400 L1010 400 L1012 410 L968 410 Z', '#FF8C1A') + r(978, 400, 6, 10, '#2B2340') + r(994, 400, 6, 10, '#2B2340') + p('M1000 408 L1012 432 L1004 434 L994 410 Z', '#FF8C1A') +
    p('M974 376 Q984 350 1004 358 Q1012 362 1008 370 Q1000 364 994 368 L1006 374 Z', '#D9263D') + c(1009, 370, 4, '#fff') + r(972, 372, 36, 7, '#fff', 3.5) +
    line('M966 420 L944 404 M1014 420 L1036 406', '#5A3E2E', 4) + c(990, 424, 2.4, '#2B2340') + c(990, 440, 2.4, '#2B2340'), 'pop') : '';
  return r(0, -900, 1100, 1240, '#2E2347') + stars + c(170, 104, 50, '#FFF3C4') + c(152, 90, 9, '#F0E2A8') + c(186, 122, 7, '#F0E2A8') + c(176, 84, 4, '#F0E2A8') +
    clouds + islets + fence + ground + hill + ribbon + flag + slot('moTop') +
    pileBack + slot('moPile') + pileFront +
    sledBack + slot('moSled') + sledFront +
    slot('ossinho') + slot('moSign') + sign + snowman +
    `<g class="vorn-ok" data-vorn="${VR.MORRO}"></g>` +
    `<g class="snow">${[...Array(18)].map((_, i) => `<circle class="flake" cx="${(i * 61 + 23) % 1100}" cy="-12" r="${(1.8 + (i % 3)).toFixed(1)}" fill="#fff" style="--fall:560px;animation-duration:${7 + (i % 5)}s;animation-delay:${-i * 0.7}s"/>`).join('')}</g>`;
}

export function vilaRooms(K, F) {
  return [oficina(K, F), morro(K, F)];
}

// ---------- enfeites que as aulas deixam na Praça (cômodo 7) ----------
// back: atrás da árvore (guirlandas nas portas); tree: depois da árvore torta (estrela, presentes); lamp: sininhos no poste; sky: luzinhas da última aula
export function vilaPracaDecor(K, F) {
  const { r, c, e, p, line } = K;
  const L = F.vilaL || new Set();
  const wreath = (x) => c(x, 318, 9, 'none', 'stroke="#2FA35F" stroke-width="6"') + [0, 1, 2, 3, 4, 5].map((k) => c(x + Math.cos(k) * 9, 318 + Math.sin(k) * 9, 2, k % 2 ? '#D9263D' : '#F2C14E')).join('') +
    p(`M${x - 6} 326 L${x} 322 L${x + 6} 326 L${x + 4} 332 L${x} 328 L${x - 4} 332 Z`, '#D9263D');
  const back = L.has('guirlanda') ? [170, 630, 875].map(wreath).join('') : '';
  const star = L.has('estrela') ? `<g class="vp-star">${c(382, 80, 30, '#FFE066', 'opacity=".25" class="glowstar"')}${p(K.starPath(382, 80, 20, 9), '#FFD23F')}${p(K.starPath(382, 80, 11, 5), '#FFF4B0')}</g>` : '';
  const gift = (x, y, w, col, rib) => r(x - w / 2, y - w * 0.8, w, w * 0.8, col, 3) + r(x - 3, y - w * 0.8, 6, w * 0.8, rib) + r(x - w / 2, y - w * 0.5, w, 5, rib) +
    e(x - 6, y - w * 0.8 - 3, 7, 4, rib) + e(x + 6, y - w * 0.8 - 3, 7, 4, rib);
  const gifts = L.has('presente') ? gift(336, 446, 34, '#7B4FC0', '#F2C14E') + gift(446, 450, 40, '#D9263D', '#FFFFFF') + gift(372, 458, 26, '#2FA35F', '#FF8C1A') : '';
  const bells = L.has('sino') ? `<g class="toy" data-toy="vilaBells" data-sfx="jingle">${line('M1026 226 L1042 236 L1058 226', '#D9263D', 4)}` +
    [1030, 1054].map((x) => p(`M${x - 10} 258 Q${x - 10} 238 ${x} 236 Q${x + 10} 238 ${x + 10} 258 Z`, '#F2C14E') + e(x, 258, 11, 3, '#C99400') + c(x, 262, 3, '#C99400')).join('') + '</g>' : '';
  const sky = L.has('abraco') ? `<g class="lights-on">${line('M0 40 Q550 150 1100 40', '#1E1830', 2)}${K.bulbs([0, 40], [550, 150], [1100, 40], 0.05)}</g>` +
    `<g class="vp-bigstar">${c(550, 36, 26, '#FFF4B0', 'opacity=".22" class="glowstar"')}${p(K.starPath(550, 36, 14, 6), '#FFF4B0')}</g>` : '';
  return { back, tree: star + gifts, lamp: bells, sky };
}

export const VILA_CSS = `
.tm-crank{transform-box:fill-box;transform-origin:0% 100%}
.making .tm-crank{animation:fanrot .5s linear infinite}
.making .tm-eye{animation:tw .25s ease-in-out infinite alternate}
.making{animation:tmShake .18s ease-in-out infinite alternate}
@keyframes tmShake{from{transform:translateX(-2px)}to{transform:translateX(2px)}}
.vorn{cursor:pointer}
.vorn-in{transform-box:fill-box;transform-origin:50% 50%;animation:vornBob 1.6s ease-in-out infinite alternate}
@keyframes vornBob{from{transform:translateY(0) rotate(-6deg)}to{transform:translateY(-5px) rotate(6deg)}}
.vorn.got .vorn-in{animation:kgot .7s ease forwards}
.vorn.got{pointer-events:none}
.lant{pointer-events:auto;cursor:pointer}
.lant-body{animation:lantWig .6s ease-in-out infinite alternate}
@keyframes lantWig{from{transform:skewX(-4deg)}to{transform:skewX(4deg)}}
.lant-glow{animation:kglow 1.1s ease-in-out infinite alternate}
.lant.bright .lant-glow{animation:kglow .35s ease-in-out infinite alternate}
.vp-star{transform-box:fill-box;transform-origin:50% 50%}
`;

// esconderijos novos da Vila (Oficina e Morro). Aparecem nos dias 21, 23 e 24 (se a Vila já abriu) e na aventura sem fim.
export const VILA_MORE_HIDEOUTS = [
  { room: 22, slot: 'ofCrate', ctr: 'ofCrate', x: 358, y: 470, s: 0.3, pose: { arms: 'up', legs: 'none', mouth: 'open' },
    letter: 'Fui na oficina do Ossinho e me escondi dentro de um caixote cheio de brinquedos! 🧸',
    riddle: 'Estou numa caixa de madeira debaixo de uma mesa de trabalho, no meio de brinquedos meio assustadores e muito fofos!',
    caption: 'No caixote de brinquedos do Ossinho', found: 'Buuu! Achou! Eu estava brincando com a aranha de gorro!' },
  { room: 22, slot: 'ofShelf', x: 548, y: 196, s: 0.22, pose: { arms: 'down', legs: 'dangle', eyes: 'happy' },
    letter: 'Sentei numa prateleira lá no alto, junto com os brinquedos que o Ossinho faz! 🎃',
    riddle: 'Estou sentadinha numa tábua presa na parede, ao lado de uma fileira de brinquedos. Pareço um deles!',
    caption: 'Na prateleira de brinquedos', found: 'Achou! Achou que eu era um brinquedo, né?' },
  { room: 22, slot: 'ofPodium', x: 712, y: 400, s: 0.28, pose: { arms: 'edge', legs: 'none', eyes: 'happy' },
    letter: 'Fui espiar o caderno do Ossinho! Ele anota tudo o que aprende sobre o Natal. 📖',
    riddle: 'Estou atrás de um livro grande aberto em cima de um móvel de madeira com uma abóbora desenhada na frente.',
    caption: 'Espiando o caderno do Ossinho', found: 'Achou! Psiu, não conta que eu li o caderno dele!' },
  { room: 22, slot: 'ofLamp', x: 560, y: 160, s: 0.26, pose: { arms: 'up', legs: 'dangle', mouth: 'open' },
    letter: 'Me pendurei num lampião de abóbora lá no teto da oficina! Upa! 🎃',
    riddle: 'Estou balançando lá no alto, pendurada numa luz laranja que tem cara de abóbora!',
    caption: 'Pendurada no lampião de abóbora', found: 'Achou! Que vista daqui de cima!' },
  { room: 23, slot: 'moTop', x: 364, y: 160, s: 0.2, pose: { arms: 'wave', eyes: 'happy', mouth: 'open' },
    letter: 'Subi lá no topinho do Morro Caracol, pertinho da bandeira! ⛰️',
    riddle: 'Estou lá no pontinho mais alto de um morro de neve todo enrolado, ao lado de uma bandeirinha laranja.',
    caption: 'No topo do Morro Caracol', found: 'Achou! Daqui eu vejo a Vila inteira!' },
  { room: 23, slot: 'moSled', x: 716, y: 478, s: 0.3, pose: { arms: 'up', legs: 'front', mouth: 'open' },
    letter: 'Desci o escorregador de gelo e parei sentada num trenó de abóbora! Iuhuuu! 🛷',
    riddle: 'Estou sentada numa coisa laranja que escorrega no gelo, lá no fim de uma fita azul que dá voltas no morro.',
    caption: 'No trenó de abóbora', found: 'Achou! Vamos descer de novo?' },
  { room: 23, slot: 'moSign', x: 962, y: 432, s: 0.28, pose: { arms: 'edge', legs: 'none', eyes: 'happy' },
    letter: 'Me escondi atrás de uma placa de madeira lá no Morro Caracol! 🪧',
    riddle: 'Estou atrás de uma placa torta que diz o nome do morro, com uma abobrinha em cima.',
    caption: 'Atrás da placa do Morro', found: 'Achou! Você sabe ler o que está escrito na placa?' },
  { room: 23, slot: 'moPile', x: 146, y: 500, s: 0.3, pose: { arms: 'up', legs: 'none', mouth: 'open' },
    letter: 'Pulei num montinho de neve fofinha e fiquei atolada! Só aparece a minha cabeça! ❄️',
    riddle: 'Estou enterrada numa montanhinha branca e gelada, perto do morro enrolado. Só a cabeça ficou para fora!',
    caption: 'Atolada no montinho de neve', found: 'Achou! Brrr, que geladinho!' },
];

// lugares da chave dourada do dia nos cômodos novos (entram no fim do KEY_SPOTS: os índices salvos não mudam)
export const VILA_KEYS = [
  { room: 22, x: 160, y: 210 }, { room: 22, x: 520, y: 342, rot: 0 }, { room: 22, x: 358, y: 456, ctr: 'ofCrate' }, { room: 22, x: 1046, y: 206 }, { room: 22, x: 820, y: 512, rot: 0 },
  { room: 23, x: 470, y: 300 }, { room: 23, x: 900, y: 374, rot: 0 }, { room: 23, x: 1046, y: 330, rot: 0 }, { room: 23, x: 260, y: 506, rot: 0 },
];

// enfeites que os morceguinhos travessos escondem (lugares possíveis por cômodo)
export const VORN_SPOTS = {
  7: [[96, 404], [300, 300], [640, 470], [760, 300], [1000, 330], [470, 500]],
  22: [[120, 300], [440, 500], [640, 330], [840, 300], [1000, 500], [236, 250]],
  23: [[60, 470], [520, 300], [610, 506], [860, 330], [1060, 470], [300, 250]],
};
export function vornSVG(K, kind, x, y) {
  const { c, e, p, r } = K;
  const art = kind === 0 ? c(0, 0, 13, '#D9263D') + r(-4, -17, 8, 6, '#F2C14E', 2) + c(-4, -4, 4, '#fff', 'opacity=".6"')
    : kind === 1 ? p(K.starPath(0, 0, 15, 7), '#F2C14E') + p(K.starPath(0, 0, 8, 3.6), '#FFF4B0')
      : p('M-11 8 Q-11 -10 0 -12 Q11 -10 11 8 Z', '#2FA35F') + e(0, 8, 12, 3, '#1F7A45') + c(0, 11, 3, '#F2C14E') + c(0, -13, 3, '#D9263D');
  return `<g class="vorn" data-vorn-k="${kind}" transform="translate(${x} ${y})"><g class="vorn-in">${c(0, 0, 24, '#FFE066', 'opacity=".25" class="gkey-glow"')}${art}</g><circle r="30" fill="#fff" fill-opacity="0"/></g>`;
}
