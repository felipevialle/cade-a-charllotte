// Máquina de pinball do sótão (v5.11): o gabinete vermelho e creme, como o enfeite de árvore em forma de pinball.
// Desenho em 3/4, como o enfeite: a frente olha para nós, a lateral esquerda aparece, o tampo com a mesa sobe
// inclinado para o fundo e o letreiro fica em pé lá atrás.
// Origem (0,0) no chão, na frente. Ocupa x de -58 a 56 e y de -194 a 0 (os pés de trás pisam em y = -40).
// Também vira o enfeite especial do modo decorar (pinballOrnSVG).
const r = (x, y, w, h, f, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''} fill="${f}" ${extra}/>`;
const c = (cx, cy, rad, f, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${f}" ${extra}/>`;
const e = (cx, cy, rx, ry, f, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const p = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const poly = (pts, f, extra = '') => `<polygon points="${pts.map((q) => q.join(',')).join(' ')}" fill="${f}" ${extra}/>`;
const line = (d, col, w = 2, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

const RED = '#C8102E';
const RED_SIDE = '#A00C24';
const RED_TOP = '#DE3448';
const CREAM = '#F6E7C8';
const GOLD = '#E8B83A';
const CHROME = '#CBD2DA';

// ---- a caixa da mesa ----
// frente: x de FX0 a FX1, y de FY_TOP (tampo) a FY_BOT (onde nascem os pés)
const FX0 = -24, FX1 = 52, FY_TOP = -90, FY_BOT = -56;
const DX = -28, DY = -40; // profundidade: o fundo da mesa vai para cima e para a esquerda
const RISE = 8;           // o fundo do tampo é mais alto (mesa inclinada, como de verdade)
const FW = FX1 - FX0;     // 76
const DEEP = -(DY - RISE); // 48: o tampo vai de Y = 0 (frente) a Y = -48 (fundo)
const SK = -DX / DEEP;    // inclinação do tampo na tela
// ponto do tampo na tela: X de 0 a 76 (esquerda → direita), Y de 0 (frente) a -48 (fundo)
const P = (X, Y) => [+(FX0 + X + SK * Y).toFixed(1), FY_TOP + Y];
const TOP_M = `matrix(1 0 ${SK.toFixed(4)} 1 ${FX0} ${FY_TOP})`;
// lateral esquerda: s de 0 (frente) a 28 (fundo), h para cima (negativo)
const SIDE_M = `matrix(-1 ${(DY / -DX).toFixed(4)} 0 1 ${FX0} ${FY_BOT})`;

// ---- o letreiro (em pé no fundo do tampo) ----
const BX0 = -46, BX1 = 30, BY_TOP = -185, BY_BOT = -129;
const TX = -6, TY = -9; // espessura do letreiro

// lâmpadas: em cima do letreiro e dos lados da telinha (piscam quando a máquina está ligada)
const BULBS = [[-43, -189.5], [-27, -189.5], [-11, -189.5], [5, -189.5], [21, -189.5],
  [-42, -160], [26, -160], [-42, -148], [26, -148], [-42, -136], [26, -136]];

// a cena do letreiro: céu de Natal, casinha, árvore e o trenó passando (como no enfeite). Desenhada em 60 × 44.
function screen() {
  return r(-30, -174, 60, 44, '#1D2B5A', 3) +
    c(-20, -166, 1, '#FFF') + c(-6, -169, 0.8, '#FFF') + c(12, -167, 1, '#FFF') + c(24, -160, 0.8, '#FFF') + c(-25, -154, 0.8, '#FFF') + c(20, -168, 3.2, '#FFF3B0') +
    p('M-30 -140 Q-14 -146 0 -142 Q14 -147 30 -141 L30 -130 L-30 -130 Z', '#FFFFFF') +
    r(-22, -150, 16, 11, '#C8743C') + p('M-24 -150 L-14 -158 L-4 -150 Z', '#8C2A1E') + r(-17, -146, 4, 4, '#FFE27A') +
    p('M14 -138 L20 -152 L26 -138 Z', '#2FA35F') + c(20, -153, 1.4, '#FFE27A') +
    `<g transform="translate(-2 -160)">${p('M-8 0 L6 0 Q9 -4 6 -5 L-6 -5 Z', '#D9263D')}${line('M6 -3 L16 -6', '#C9A86A', 1)}${p('M16 -8 L22 -9 L21 -5 L16 -5 Z', '#8C5A3C')}</g>`;
}

export const PINBALL_CAB_CSS = `
.pb-cab .pb-lit{display:none}
.pb-cab.on .pb-lit{display:inline}
.pb-cab.on .pb-dark{display:none}
.pb-cab .pb-bulb{fill:#9C7A3C}
.pb-cab.on .pb-bulb{animation:pbBulb 1.1s steps(2,end) infinite}
.pb-cab.on .pb-bulb:nth-child(2n){animation-delay:-.55s}
@keyframes pbBulb{0%{fill:#FFE27A}50%{fill:#FF8A3C}100%{fill:#FFE27A}}
.pb-cab.on .pb-glowb{animation:pbGlow 2.4s ease-in-out infinite alternate}
@keyframes pbGlow{from{opacity:.25}to{opacity:.5}}
`;

// perna cromada com pezinho dourado
const leg = (x1, y1, x2, y2) => line(`M${x1} ${y1} L${x2} ${y2}`, '#9EA7B1', 5.4) + line(`M${x1} ${y1} L${x2} ${y2}`, CHROME, 3.6) +
  line(`M${x1 - 0.8} ${y1 + 2} L${x2 - 0.8} ${y2 - 3}`, '#FFFFFF', 0.9, 'opacity=".7"') + c(x2, y2 - 1.6, 2.6, GOLD) + e(x2, y2 + 0.4, 4, 1.4, '#B8862A');

// enfeite de bola (o bumper) em pé no tampo
const bumper = ([x, y], col, hi) => e(x, y, 4.2, 1.8, '#000', 'opacity=".18"') + r(x - 3, y - 3, 6, 3, '#F6F6F6', 1) +
  c(x, y - 6.2, 3.8, col) + c(x - 1.2, y - 7.4, 1.1, hi, 'opacity=".8"') + r(x - 1.3, y - 10.6, 2.6, 1.6, GOLD, 0.6) +
  `<g class="pb-lit">${c(x, y - 6.2, 5.6, '#FFF3B0', 'opacity=".35"')}</g>`;

function table() {
  // o tampo, desenhado "deitado" (X 0..76, Y 0..-48) e inclinado pela matriz
  const flat = `<g transform="${TOP_M}">` +
    r(0, -DEEP, FW, DEEP, '#CFE8F7') +
    p('M4 -40 Q14 -44 24 -40 Q30 -36 22 -34 Q10 -33 4 -36 Z', '#FFFFFF', 'opacity=".8"') + p('M44 -22 Q54 -26 62 -21 Q60 -17 50 -18 Z', '#FFFFFF', 'opacity=".8"') +
    r(67, -DEEP, 9, DEEP, '#B5D7EE') + line(`M67 -2 L67 -${DEEP - 4}`, '#FFFFFF', 0.9) + // corredor do lançador
    `${[20, 27, 34, 41, 48].map((X, i) => c(X, -35, 1.7, ['#D9263D', '#2FA35F', '#E8B83A', '#3E7CE0', '#D9263D'][i], 'opacity=".45"')).join('')}` +
    `<g class="pb-lit">${[20, 27, 34, 41, 48].map((X, i) => c(X, -35, 1.7, ['#FF4A5E', '#4BD27F', '#FFD84A', '#5C9BFF', '#FF4A5E'][i])).join('')}</g>` +
    p('M6 -11 L6 -22 L15 -10 Z', '#FFFFFF', `stroke="${RED}" stroke-width="1"`) + p('M61 -11 L61 -22 L52 -10 Z', '#FFFFFF', `stroke="${RED}" stroke-width="1"`) +
    line('M2 -20 L2 -9 L22 -6 M65 -20 L65 -9 L46 -6', '#FFFFFF', 1.2) +
    // flippers de bengala
    line('M22 -9.5 L33 -6', RED, 3.2) + line('M24.5 -8.7 L26 -8.2 M28.5 -7.4 L30 -6.9', '#FFFFFF', 3.2) +
    line('M46 -9.5 L35 -6', RED, 3.2) + line('M43.5 -8.7 L42 -8.2 M39.5 -7.4 L38 -6.9', '#FFFFFF', 3.2) +
    r(0, -4.5, FW, 4.5, RED) + r(8, -3.6, 50, 2.6, CREAM, 1) + // o avental da frente
    // vidro com reflexo
    r(0, -DEEP, FW, DEEP, '#FFFFFF', 0, 'opacity=".12"') +
    line('M14 -2 L30 -46', '#FFFFFF', 3, 'opacity=".28"') + line('M22 -2 L36 -40', '#FFFFFF', 1.4, 'opacity=".22"') +
    `<g class="pb-dark">${r(0, -DEEP, FW, DEEP, '#1D2B5A', 0, 'opacity=".22"')}</g>` +
    `</g>`;
  // o que fica em pé na mesa: chaminé, enfeites (bumpers), árvore, boneco de neve e a bolinha
  const [chx, chy] = P(7, -25);
  const chimney = r(chx - 3.4, chy - 9, 6.8, 9, '#B5452F', 0.8) + line(`M${chx - 3.4} ${chy - 5.5} L${chx + 3.4} ${chy - 5.5} M${chx} ${chy - 9} L${chx} ${chy - 5.5}`, '#8C2A1E', 0.6) +
    r(chx - 4.2, chy - 10.6, 8.4, 2.4, '#FFFFFF', 1.2);
  const [tx, ty] = P(40, -12);
  const tree = e(tx, ty, 6, 1.8, '#000', 'opacity=".15"') + r(tx - 1.2, ty - 3, 2.4, 3, '#8C5A3C') +
    p(`M${tx - 6.5} ${ty - 2.5} L${tx} ${ty - 15} L${tx + 6.5} ${ty - 2.5} Z`, '#2FA35F') + p(`M${tx - 4.5} ${ty - 8} L${tx} ${ty - 15} L${tx + 4.5} ${ty - 8} Z`, '#3DBB6E') +
    c(tx - 2.6, ty - 5, 0.9, '#FF4A5E') + c(tx + 2.4, ty - 7, 0.9, '#FFD84A') + c(tx - 0.6, ty - 10, 0.9, '#5C9BFF') +
    p(`M${tx} ${ty - 17.6} l0.8 1.7 1.8 0.2 -1.3 1.2 0.4 1.8 -1.7 -0.9 -1.7 0.9 0.4 -1.8 -1.3 -1.2 1.8 -0.2 Z`, GOLD);
  const [sx, sy] = P(58, -21);
  const snowman = e(sx, sy, 4, 1.5, '#000', 'opacity=".15"') + c(sx, sy - 3.4, 3.6, '#FFFFFF') + c(sx, sy - 8.6, 2.6, '#FFFFFF') +
    r(sx - 2, sy - 13.2, 4, 2.6, '#333', 0.4) + r(sx - 3, sy - 11, 6, 0.9, '#333') + p(`M${sx} ${sy - 8.6} l2.6 0.6 -2.6 0.5 Z`, '#F28C28') +
    r(sx - 2.4, sy - 6.6, 4.8, 1, RED, 0.5);
  const [bx, by] = P(72, -7);
  const ball = c(bx, by - 1.8, 1.9, '#E6EBF0') + c(bx - 0.6, by - 2.4, 0.6, '#FFFFFF');
  const standing = chimney +
    bumper(P(18, -31), '#D9263D', '#FFB3BC') + bumper(P(33, -26), '#3E7CE0', '#B8D3FF') + bumper(P(50, -30), '#E8B83A', '#FFF1B8') +
    tree + snowman + ball;
  // trilhos dourados nas laterais do tampo
  const [l0, l1, r0, r1] = [P(0, 0), P(0, -DEEP), P(FW, 0), P(FW, -DEEP)];
  const rails = line(`M${l0[0]} ${l0[1]} L${l1[0]} ${l1[1]}`, GOLD, 2.6) + line(`M${r0[0]} ${r0[1]} L${r1[0]} ${r1[1]}`, GOLD, 2.6);
  return flat + standing + rails;
}

export function pinballCabSVG({ on = false, still = false } = {}) {
  const shadow = poly([[FX0 - 3, 1.5], [FX1 + 3, 1.5], [FX1 + DX + 3, DY + 1], [FX0 + DX - 3, DY + 1]], '#000', 'opacity=".12"');
  const backLegs = leg(FX0 + DX + 4, FY_BOT + DY - 2, FX0 + DX + 1, DY) + leg(FX1 + DX - 4, FY_BOT + DY - 2, FX1 + DX - 1, DY);
  const frontLegs = leg(FX0 + 4, FY_BOT - 2, FX0 + 1, 0) + leg(FX1 - 4, FY_BOT - 2, FX1 - 1, 0);

  // lateral esquerda: vermelha, com árvores nevadas e friso dourado
  const side = poly([[FX0, FY_BOT], [FX0, FY_TOP], [FX0 + DX, FY_TOP + DY - RISE], [FX0 + DX, FY_BOT + DY]], RED_SIDE) +
    `<g transform="${SIDE_M}">` +
    p('M2 -3 L26 -3 L26 -6 Q20 -9 14 -6 Q8 -9 2 -6 Z', '#FFFFFF', 'opacity=".9"') +
    p('M5 -6 L9 -22 L13 -6 Z', '#2FA35F') + p('M6.5 -14 L9 -22 L11.5 -14 Z', '#FFFFFF', 'opacity=".85"') +
    p('M16 -6 L20.5 -25 L25 -6 Z', '#2FA35F') + p('M17.8 -16 L20.5 -25 L23.2 -16 Z', '#FFFFFF', 'opacity=".85"') +
    c(14, -26, 0.8, '#FFFFFF') + c(4, -28, 0.7, '#FFFFFF') + c(24, -32, 0.7, '#FFFFFF') +
    line('M0 -1.5 L28 -1.5', GOLD, 2.4) + line('M0 -32.6 L28 -40.6', GOLD, 2.4) +
    `</g>` + c(FX0 - 3.4, FY_TOP + 10, 1.9, CHROME, 'stroke="#8E97A1" stroke-width=".6"'); // botão do flipper

  // frente: painel vermelho, moldura creme, porta das fichas no meio
  const front = r(FX0, FY_TOP, FW, FY_BOT - FY_TOP, RED, 3) + r(FX0, FY_BOT - 3, FW, 3, GOLD, 1.5) +
    r(FX0 + 5, FY_TOP + 6, FW - 10, 23, CREAM, 3) +
    p('M-15 -65 L-10 -80 L-5 -65 Z', '#2FA35F') + c(-10, -81, 1.4, GOLD) + p('M33 -65 L38 -80 L43 -65 Z', '#2FA35F') + c(38, -81, 1.4, GOLD) +
    r(5, -84, 18, 21, '#5A2A1A', 2.5) + r(7.5, -81, 5, 7.5, '#3A1A10', 1) + r(15.5, -81, 5, 7.5, '#3A1A10', 1) +
    `<g class="pb-lit">${r(7.5, -81, 5, 7.5, '#FFB648', 1)}${r(15.5, -81, 5, 7.5, '#FFB648', 1)}</g>` + r(9, -70.5, 10, 5, '#C9A86A', 1.5) +
    r(FX0 - 1, FY_TOP - 2, FW + 2, 4, CHROME, 1.5) + // barra cromada da frente
    line(`M${FX1 - 6} -76 L${FX1 - 2} -70`, '#9EA7B1', 2.4) + c(FX1 - 1.6, -69.4, 2.8, CHROME, 'stroke="#8E97A1" stroke-width=".6"'); // o lançador

  // letreiro: lateral, topo e a frente com a telinha
  const box = poly([[BX0, BY_TOP], [BX0 + TX, BY_TOP + TY], [BX0 + TX, BY_BOT + TY], [BX0, BY_BOT]], RED_SIDE) +
    poly([[BX0, BY_TOP], [BX1, BY_TOP], [BX1 + TX, BY_TOP + TY], [BX0 + TX, BY_TOP + TY]], RED_TOP) +
    r(BX0, BY_TOP, BX1 - BX0, BY_BOT - BY_TOP, RED, 4) + r(BX0, BY_BOT - 3, BX1 - BX0, 3, GOLD, 1.5) +
    r(BX0 + 4, BY_TOP + 4, BX1 - BX0 - 8, 13, GOLD, 3) +
    `<text x="${(BX0 + BX1) / 2}" y="${BY_TOP + 13.5}" font-size="9" fill="${RED}" text-anchor="middle" font-family="Fredoka, Arial Rounded MT Bold, Arial, sans-serif" font-weight="700">PINBALL</text>` +
    `<g transform="translate(-8 -149) scale(1 .727) translate(0 152)">${screen()}</g>` +
    `<g class="pb-dark">${r(-38, -165, 60, 32, '#000', 3, 'opacity=".45"')}</g>` +
    `<g>${BULBS.map(([x, y]) => c(x, y, 2, '#9C7A3C', still ? 'style="fill:#FFE27A"' : 'class="pb-bulb"')).join('')}</g>`;

  const glow = still ? '' : `<g class="pb-lit">${e(-4, -140, 74, 66, '#FFE9A8', 'class="pb-glowb" opacity=".3"')}</g>`;
  return `<g class="pb-cab${on ? ' on' : ''}"><style>${PINBALL_CAB_CSS}</style>${glow}${shadow}${backLegs}${side}${frontLegs}${front}${table()}${box}</g>`;
}

// enfeite de árvore em forma de pinball (modo decorar): cabe na caixa -45..45; a argola fica no meio do topo do letreiro
export function pinballOrnSVG() {
  return line('M0 -40.4 L0 -36.6', GOLD, 2) + `<circle cx="0" cy="-42.8" r="2.4" fill="none" stroke="${GOLD}" stroke-width="1.4"/>` +
    `<g transform="translate(4.4 40) scale(.4)">${pinballCabSVG({ on: true, still: true })}</g>`;
}
