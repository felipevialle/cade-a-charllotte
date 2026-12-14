// Bruxa Baba Yaga (v5.18): os desenhos. Tudo original, feito em SVG para o jogo.
// - a Vovó Yaga: vovó de lenço florido, nariz comprido com verruga, xale verde e avental (origem entre os pés, altura ~308);
// - a casinha de pernas de galinha, que mora no fundo da Praça (origem no chão, entre os pés);
// - a cerca de abóboras acesas (no lugar das caveiras da lenda) e o enfeite da casinha para a árvore.
// Fica de fora de propósito: dentes de ferro, perna de osso, caveiras, forno, caldeirão e gato preto.

const r = (x, y, w, h, f, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''} fill="${f}" ${extra}/>`;
const c = (cx, cy, rad, f, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${f}" ${extra}/>`;
const e = (cx, cy, rx, ry, f, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const p = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const ln = (d, col, w = 2, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const n1 = (v) => Math.round(v * 10) / 10;
// florzinha de 5 pétalas (o lenço, o avental e as janelas da casinha)
export function flower(x, y, s, petal = '#FFFFFF', mid = '#FFD23F') {
  let out = '';
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    out += c(n1(x + Math.cos(a) * s * 0.62), n1(y + Math.sin(a) * s * 0.62), n1(s * 0.5), petal);
  }
  return out + c(x, y, n1(s * 0.38), mid);
}

// ======================= A VOVÓ YAGA =======================
const SK = '#F4CDAA';
const SKD = '#DDA27E';
const RED = '#D9263D';
const REDD = '#A9182C';
const INK = '#2B2340';

function yagaArms(mood) {
  const sleeve = (d) => ln(d, '#8E6CC0', 17) + ln(d, '#7C5BB0', 17, 'opacity=".25"');
  if (mood === 'shy') {
    // mãozinhas juntinhas na frente (um pouco envergonhada)
    return sleeve('M-44 -168 Q-40 -142 -10 -136') + sleeve('M44 -168 Q40 -142 10 -136') + c(-7, -136, 9.5, SK) + c(7, -136, 9.5, SK) + ln('M-2 -142 L-2 -131', SKD, 1.4);
  }
  if (mood === 'happy') {
    // um braço dando tchauzinho e o outro segurando um biscoito de mel
    return sleeve('M-44 -168 Q-74 -186 -72 -228') + c(-72, -236, 10.5, SK) + ln('M-78 -244 L-80 -252 M-71 -246 L-71 -255 M-64 -244 L-61 -252', SK, 4) +
      sleeve('M44 -168 Q64 -142 54 -116') + c(52, -110, 10, SK) + cookieSVG(58, -100, 12);
  }
  // falando: as mãos abertas do lado
  return sleeve('M-44 -168 Q-64 -150 -64 -122') + c(-64, -115, 10, SK) + sleeve('M44 -168 Q64 -150 64 -122') + c(64, -115, 10, SK);
}

// biscoito de mel com glacê
export function cookieSVG(x, y, rad) {
  return c(x, y, rad, '#D99A55') + c(x, y, rad, 'none', `stroke="#B87333" stroke-width="${n1(rad * 0.16)}"`) +
    c(x, y, n1(rad * 0.66), 'none', `stroke="#FFF8E6" stroke-width="${n1(rad * 0.14)}" stroke-dasharray="${n1(rad * 0.28)} ${n1(rad * 0.24)}"`) +
    c(n1(x - rad * 0.28), n1(y - rad * 0.2), n1(rad * 0.13), '#8C5A3C') + c(n1(x + rad * 0.3), n1(y + rad * 0.12), n1(rad * 0.13), '#8C5A3C');
}

function yagaFaceParts(mood) {
  let s = '';
  // olhos e sobrancelhas (bem branquinhas e cheias)
  const browD = (x) => (mood === 'shy'
    ? (x < 0 ? `M${x - 10} -250 L${x + 8} -257` : `M${x - 8} -257 L${x + 10} -250`)
    : `M${x - 10} -252 Q${x} -260 ${x + 10} -252`);
  const brow = (x) => ln(browD(x), '#A79DB8', 8) + ln(browD(x), '#F7F5FA', 5.4);
  [-17, 17].forEach((x) => {
    s += brow(x);
    if (mood === 'happy') s += ln(`M${x - 7} -238 Q${x} -247 ${x + 7} -238`, INK, 2.8);
    else if (mood === 'shy') s += e(x, -240, 5.4, 6.4, '#FFFFFF') + c(x + 2.4, -240.5, 3.4, INK) + c(x + 3.4, -242, 1.1, '#FFFFFF');
    else s += e(x, -240, 4.8, 5.8, INK) + c(x + 1.7, -242.2, 1.7, '#FFFFFF');
    // pés-de-galinha de vovó sorridente
    const o = x < 0 ? -1 : 1;
    if (mood !== 'shy') s += ln(`M${x + o * 10} -241 l${o * 5} -3 M${x + o * 10} -237 l${o * 5} 2`, SKD, 1.4);
  });
  // bochechas rosadas
  s += e(-28, -214, 9, 6, '#FF8FA3', 'opacity=".5"') + e(28, -214, 9, 6, '#FF8FA3', 'opacity=".5"');
  // boca (com um dentinho só: nada de dentes de ferro)
  if (mood === 'shy') s += e(0, -189, 4.2, 5, '#9C2A3A');
  else if (mood === 'happy') s += p('M-15 -194 Q0 -176 15 -194 Q0 -187 -15 -194 Z', '#9C2A3A') + r(-5.5, -193, 5.5, 4.4, '#FFFFFF', 1.2) + e(1, -183.5, 5, 2.4, '#FF8FA0');
  else s += p('M-13 -193 Q0 -180 13 -193 Q0 -188 -13 -193 Z', '#9C2A3A') + r(-5, -192.4, 5, 4, '#FFFFFF', 1.2);
  s += ln('M-21 -198 Q-23 -191 -19 -186', SKD, 1.6) + ln('M21 -198 Q23 -191 19 -186', SKD, 1.6);
  // o nariz comprido (de bruxa clássica, mas fofinho), com a pontinha de batata virada para o lado e a verruga
  s += p('M-5 -251 Q-9 -235 -4 -221 Q0 -211 5 -206 Q14 -199 18 -207 Q20 -215 10 -219 Q3 -232 5 -251 Z', '#EBAE88', 'stroke="#C98C72" stroke-width="1.4" stroke-linejoin="round"') +
    e(-2, -233, 1.8, 7, '#FFFFFF', 'opacity=".4"') + c(10, -219.5, 3.4, '#A86A50') + c(9.2, -220.6, 1.1, '#C98C72');
  return s;
}

function yagaHead(mood) {
  // lenço (a parte de trás), os tufinhos de cabelo branco, o rosto, a borda do lenço com as flores e o nó embaixo do queixo
  let s = p('M-60 -226 Q-64 -306 0 -310 Q64 -306 60 -226 Q62 -196 42 -184 L-42 -184 Q-62 -196 -60 -226 Z', RED);
  s += c(-45, -214, 9, '#E4E0EA') + c(-41, -200, 8, '#D6D1DE') + c(45, -214, 9, '#E4E0EA') + c(41, -200, 8, '#D6D1DE');
  s += e(0, -233, 46, 50, SK) + p('M24 -276 Q46 -262 46 -233 Q46 -206 30 -190 Q40 -226 24 -276 Z', '#E8B998', 'opacity=".4"');
  s += yagaFaceParts(mood);
  s += p('M-54 -230 Q-52 -296 0 -298 Q52 -296 54 -230 Q46 -267 0 -269 Q-46 -267 -54 -230 Z', RED);
  s += ln('M-50 -234 Q-44 -265 0 -267 Q44 -265 50 -234', '#FFF4E0', 2.6, 'stroke-dasharray="1 5.5"');
  s += p('M-54 -232 Q-58 -196 -12 -180 L-8 -188 Q-47 -200 -47 -232 Z', RED) + p('M54 -232 Q58 -196 12 -180 L8 -188 Q47 -200 47 -232 Z', RED);
  s += flower(-31, -281, 5.4) + flower(0, -289, 6) + flower(31, -281, 5.4) + flower(-16, -303, 4) + flower(17, -303, 4) + flower(-53, -210, 4.2) + flower(53, -210, 4.2);
  s += p('M-4 -177 L-22 -156 L-8 -158 Z', RED) + p('M4 -177 L21 -158 L8 -160 Z', RED) + c(0, -180, 8.5, REDD) + flower(-13, -163, 3) + flower(13, -164, 3);
  return s;
}

// mood: 'talk' (falando), 'happy' (feliz, dando tchau com um biscoito), 'shy' (com vergonha, olhando de ladinho)
export function yagaSVG(mood = 'talk') {
  let s = e(0, 2, 62, 8, '#000', 'opacity=".12"');
  // botinhas
  s += e(-20, -6, 17, 8, '#5A3A26') + e(20, -6, 17, 8, '#5A3A26') + e(-26, -9, 6, 2.6, '#7A5236') + e(14, -9, 6, 2.6, '#7A5236');
  // saia comprida de retalhos
  s += p('M-62 -10 Q-64 -80 -42 -134 L42 -134 Q64 -80 62 -10 Q0 4 -62 -10 Z', '#6B4FA0') + p('M-62 -10 Q0 4 62 -10 L61 -24 Q0 -10 -61 -24 Z', '#4E3780');
  s += `<g transform="rotate(-8 -44 -62)">${r(-54, -72, 20, 20, '#E08A3C', 3)}${r(-54, -72, 20, 20, 'none', 3, 'stroke="#FFF4E0" stroke-width="1.4" stroke-dasharray="3 3"')}</g>`;
  s += c(48, -48, 10, '#3FA36B') + c(48, -48, 10, 'none', 'stroke="#FFF4E0" stroke-width="1.4" stroke-dasharray="3 3"');
  // avental com florzinhas e um biscoito no bolso
  s += p('M-32 -128 L32 -128 Q38 -70 34 -22 Q0 -14 -34 -22 Q-38 -70 -32 -128 Z', '#FFF4E0');
  s += [-22, -11, 0, 11, 22].map((x) => flower(x, -26, 4, RED, '#FFD23F')).join('');
  s += cookieSVG(-4, -76, 7.5) + r(-15, -74, 30, 22, '#F2E2C4', 5) + ln('M-12 -70 L12 -70', '#E0C9A0', 1.4);
  // blusa e o xale verde com franjinha dourada
  s += p('M-44 -128 Q-50 -168 -30 -182 L30 -182 Q50 -168 44 -128 Z', '#8E6CC0');
  s += p('M-55 -176 Q0 -198 55 -176 L42 -140 Q0 -112 -42 -140 Z', '#2E7D5B') + ln('M-42 -140 Q0 -112 42 -140', '#F2C14E', 2.4);
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const x = (1 - t) * (1 - t) * -42 + 2 * (1 - t) * t * 0 + t * t * 42;
    const y = (1 - t) * (1 - t) * -140 + 2 * (1 - t) * t * -112 + t * t * -140;
    s += ln(`M${n1(x)} ${n1(y)} l0 6`, '#F2C14E', 2);
  }
  s += yagaArms(mood);
  s += yagaHead(mood);
  return `<g class="yg-fig">${s}</g>`;
}
export const yagaPortrait = (mood = 'talk') => `<svg viewBox="-94 -318 188 334" aria-hidden="true">${yagaSVG(mood)}</svg>`;
// só a carinha (no balão de fala do voo)
export const yagaFace = (mood = 'happy') => `<svg viewBox="-68 -318 136 150" aria-hidden="true">${yagaHead(mood)}</svg>`;

// ======================= A CASINHA DE PERNAS DE GALINHA =======================
// Mora no fundo da Praça (cômodo 7), atrás da árvore torta, do caldeirão e da abóbora gigante: assim ela nunca
// tampa a Charllotte, a chave do dia nem a bagunça (que ficam em camadas por cima). x/y = pés no chão; s = escala.
export const HUT = { x: 742, y: 340, s: 0.74, step: 50 };

const LOG_A = '#94603F';
const LOG_B = '#86553A';
function logs() {
  let s = '';
  for (let i = 0; i < 6; i++) {
    const y = -154 + i * 14;
    s += r(-60, y, 120, 14, i % 2 ? LOG_B : LOG_A, 7) + ln(`M${-48 + (i % 3) * 8} ${y + 9} L${-28 + (i % 3) * 8} ${y + 9} M${18 - (i % 2) * 10} ${y + 5} L${40 - (i % 2) * 10} ${y + 5}`, '#6E4329', 1.4, 'opacity=".55"');
    [-62, 62].forEach((x) => { s += c(x, y + 7, 7.5, '#B07A50') + c(x, y + 7, 4, 'none', 'stroke="#7A4A30" stroke-width="1.4"'); });
  }
  return s;
}
function feathers() {
  return p('M-70 -76 Q-77 -60 -63 -54 Q-55 -44 -44 -53 Q-36 -42 -24 -51 Q-14 -40 -2 -50 Q10 -40 20 -51 Q32 -42 42 -53 Q55 -44 63 -54 Q77 -60 70 -76 Z', '#FFF4E0') +
    p('M-62 -76 Q-66 -66 -54 -62 Q-46 -55 -36 -61 Q-26 -54 -16 -60 Q-6 -52 4 -59 Q14 -52 24 -60 Q34 -54 44 -61 Q54 -56 60 -64 Q66 -70 62 -76 Z', '#F0DCC0') +
    [[-46, -60], [-10, -56], [28, -58], [54, -62], [-28, -66], [10, -68]].map(([x, y]) => c(x, y, 2.2, '#C9A06A', 'opacity=".8"')).join('');
}
function roof(chimX) {
  const slope = (x) => -206 + Math.abs(x) * (58 / 76);
  const cy = n1(slope(chimX));
  return p('M-77 -148 L0 -207 L77 -148 Q0 -139 -77 -148 Z', '#C9A06A') + p('M-77 -148 Q0 -139 77 -148 L73 -143 Q0 -134 -73 -143 Z', '#8C6A3C') +
    ln('M-58 -150 L-22 -180 M-38 -147 L-6 -174 M-16 -145 L10 -168 M8 -145 L26 -164 M30 -147 L44 -162 M52 -150 L58 -158', '#A88048', 1.6) +
    r(chimX - 7, cy - 22, 14, 26, '#6E5A86', 2) + r(chimX - 10, cy - 27, 20, 7, '#5A4A70', 2) + e(chimX, cy - 28, 10, 3, '#F2F0FF') +
    `<g class="yh-smoke">${c(chimX + 3, cy - 38, 5, '#E6E3F4', 'opacity=".5"')}${c(chimX + 8, cy - 50, 6.5, '#E6E3F4', 'opacity=".4" style="animation-delay:-1s"')}${c(chimX + 4, cy - 63, 8, '#E6E3F4', 'opacity=".3" style="animation-delay:-2s"')}</g>` +
    p('M-45 -180 L0 -209 L45 -180 Q34 -174 24 -179 Q14 -172 2 -178 Q-10 -171 -22 -178 Q-34 -173 -45 -180 Z', '#F2F0FF') +
    // a crista de galinha em cima do telhado
    p('M-12 -206 Q-17 -221 -6 -216 Q-4 -229 3 -218 Q10 -226 12 -213 Q18 -210 10 -204 Z', '#E0213B') + c(-3, -213, 1.6, '#FF7A8A');
}
function tail(side) {
  const k = side;
  return `<g transform="translate(${k * 58} -150) scale(${k} 1)">${e(16, -18, 8, 22, '#8C5A3C', 'transform="rotate(38 16 -18)"')}${e(24, -6, 7, 19, '#C9A06A', 'transform="rotate(64 24 -6)"')}${e(8, -24, 6, 18, '#FFF4E0', 'transform="rotate(16 8 -24)"')}</g>`;
}
function windowFront(x) {
  return c(x, -118, 23, '#FFD27A', 'class="yh-wglow"') + r(x - 15, -133, 30, 30, '#D9263D', 4) + r(x - 11, -129, 22, 22, '#FFD27A', 2) +
    ln(`M${x} -129 L${x} -107 M${x - 11} -118 L${x + 11} -118`, '#B5722E', 2) +
    p(`M${x - 18} -132 L${x} -146 L${x + 18} -132 Z`, '#D9263D') + flower(x, -137, 3.4, '#FFFFFF', '#FFD23F') + r(x - 18, -104, 36, 5, '#FFF4E0', 2);
}
// as pernas de galinha (compridas, com o joelhinho para trás); o pé fica no chão (y 0 da casinha)
const LEG = 98;
function leg(x, cls) {
  return `<g transform="translate(${x} ${-LEG})"><g class="yh-lg"><g class="${cls}">` +
    ln('M0 6 Q-11 34 -4 54 L2 86', '#F2A93B', 9) + [58, 66, 74, 82].map((y) => ln(`M-3 ${y} L7 ${y - 1}`, '#D88A1E', 1.6)).join('') +
    e(-2, 12, 13, 17, '#FFF4E0') + e(4, 20, 7, 9, '#F0DCC0') +
    ln('M2 87 L-15 95 M2 87 L2 98 M2 87 L19 95 M2 87 L11 81', '#F2A93B', 5.5) + c(-17, 96, 2.2, '#8C5A3C') + c(2, 100, 2.2, '#8C5A3C') + c(21, 96, 2.2, '#8C5A3C') +
    '</g></g></g>';
}

// front = de frente para ela (com a porta); senão, de costas (de frente para a floresta)
export function hutSVG({ front = false, met = false } = {}) {
  const frontFace = `<g class="yh-front">${tail(1)}${logs()}${windowFront(-38)}${windowFront(38)}` +
    // a porta: atrás dela a luz quentinha e o lugar da Vovó Yaga
    p('M-14 -70 L-14 -104 Q0 -120 14 -104 L14 -70 Z', '#FFE9A8') + '<g class="yh-witch" transform="translate(0 -71) scale(.148)"><g class="yh-wi"></g></g>' +
    `<g transform="translate(-14 0)"><g class="yh-door">${p('M0 -70 L0 -104 Q14 -120 28 -104 L28 -70 Z', '#6B4228')}${ln('M9 -72 L9 -110 M19 -72 L19 -110', '#5A3420', 1.6)}` +
    `${p('M14 -92 C8 -97 9 -103 14 -100 C19 -103 20 -97 14 -92 Z', '#FFD27A')}${c(22, -84, 2.2, '#F2C14E')}</g></g>` +
    r(-20, -72, 40, 5, '#5A3A26', 2) + roof(38) + c(0, -160, 8.5, '#D9263D') + c(0, -160, 5.6, '#FFD27A', 'class="yh-wglow2"') + '</g>';
  const backFace = `<g class="yh-back">${logs()}` +
    c(0, -114, 28, '#FFD27A', 'class="yh-wglow"') + c(0, -114, 16, '#D9263D') + c(0, -114, 12, '#FFD27A') + ln('M0 -126 L0 -102 M-12 -114 L12 -114', '#B5722E', 2) +
    r(-36, -86, 16, 12, '#7A4A30', 2) + r(20, -88, 18, 14, '#7A4A30', 2) + c(-28, -80, 4, '#B07A50') + c(29, -81, 4.5, '#B07A50') +
    roof(-38) + tail(-1) + '</g>';
  return `<g class="yhut${front ? ' front' : ''}${met ? '' : ' unmet'}" transform="translate(${HUT.x} ${HUT.y}) scale(${HUT.s})"><g class="yh-pos">` +
    '<defs><radialGradient id="yhGlowG"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".85"/><stop offset=".5" stop-color="#FFE9A8" stop-opacity=".35"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></radialGradient></defs>' +
    e(0, -150, 124, 150, 'url(#yhGlowG)', 'class="yh-glow"') + e(0, 2, 62, 8, '#1E1830', 'opacity=".3"') +
    `<g class="yh-legs">${leg(-22, 'yh-legL')}${leg(22, 'yh-legR')}</g>` +
    `<g class="yh-body"><g transform="translate(0 ${62 - LEG})">${feathers()}<g class="yh-flip">${backFace}${frontFace}</g>` +
    `<g class="yh-zzz" transform="translate(60 -200)"><text x="0" y="0">z</text><text x="12" y="-14" style="animation-delay:-.8s">z</text><text x="26" y="-30" style="animation-delay:-1.6s">Z</text></g></g></g>` +
    r(-84, -272, 168, 280, '#FFFFFF', 0, 'fill-opacity="0" class="yh-hit"') + '</g></g>';
}

// a cerca de abóboras acesas em volta do quintal da casinha (fica atrás dela, para as pernas de galinha aparecerem)
export function fenceSVG() {
  const xs = [646, 678, 710, 742, 774, 806, 838];
  let s = ln('M640 332 L844 332', '#6B4A36', 4) + ln('M640 343 L844 343', '#6B4A36', 4);
  xs.forEach((x, i) => {
    s += r(x - 4, 322, 8, 28, '#5A3E2E', 3);
    s += c(x, 316, 15, '#FFD23F', 'class="yh-pglow"') + e(x - 4, 316, 6, 7, '#FF8C1A') + e(x + 4, 316, 6, 7, '#FF8C1A') + e(x, 316, 6.5, 7.6, '#FF9F2E') + r(x - 1.2, 306, 2.4, 4, '#2FA35F', 1) +
      p(`M${x - 5} 314 L${x - 3} 311 L${x - 1} 315 Z M${x + 5} 314 L${x + 3} 311 L${x + 1} 315 Z`, '#FFE066') +
      p(i % 2 ? `M${x - 4} 319 Q${x} 323 ${x + 4} 319 Z` : `M${x - 4} 319 L${x - 2} 321 L${x} 319 L${x + 2} 321 L${x + 4} 319 Q${x} 324 ${x - 4} 319 Z`, '#FFE066');
  });
  return `<g class="yh-fence" pointer-events="none">${s}</g>`;
}

// ======================= PRESENTES =======================
// enfeite da casinha para a árvore (centro em x,y, ~30 de altura, com o ganchinho dourado)
export function hutOrnSVG(x, y) {
  return `<g transform="translate(${x} ${y})">${ln('M0 -17 L0 -13', '#C2922A', 1.6)}` +
    ln('M-4 6 L-4 14 M4 6 L4 14', '#F2A93B', 2.2) + ln('M-4 14 L-7 16 M-4 14 L-4 17 M4 14 L7 16 M4 14 L4 17', '#F2A93B', 1.4) +
    e(0, 5, 11, 3, '#FFF4E0') + r(-9, -6, 18, 11, '#94603F', 2) + ln('M-9 -2 L9 -2 M-9 2 L9 2', '#6E4329', 0.8) +
    r(-7, -4, 5, 5, '#FFD27A', 1) + r(2, -4, 5, 5, '#FFD27A', 1) + p('M-12 -5 L0 -15 L12 -5 Z', '#C9A06A') + p('M-6 -10 L0 -15 L6 -10 Z', '#F2F0FF') +
    p('M-3 -14 Q-4 -18 -1 -17 Q0 -20 2 -17 Q4 -18 3 -14 Z', '#E0213B') + '</g>';
}

// ======================= CSS =======================
export const YAGA_CSS = `
.yhut{cursor:pointer}
.yh-pos{transition:transform 1.9s ease-in-out}
.yh-body{transition:transform .7s cubic-bezier(.34,1.3,.64,1)}
.yh-lg{transform-origin:0 98px;transition:transform .7s ease}
.yhut.sit .yh-lg{transform:scaleY(.1)}
.yhut.sit .yh-body{transform:translateY(80px)}
.yhut .yh-front{display:none}
.yhut.front .yh-front{display:inline}
.yhut.front .yh-back{display:none}
.yh-flip{transform-origin:0 -110px}
.yhut.turning .yh-flip{animation:yhFlip .9s ease-in-out}
@keyframes yhFlip{0%{transform:scaleX(1)}45%,55%{transform:scaleX(.04) translateY(-14px)}100%{transform:scaleX(1)}}
.yhut.walk .yh-legL{animation:yhStep .32s ease-in-out infinite alternate}
.yhut.walk .yh-legR{animation:yhStep .32s ease-in-out infinite alternate-reverse}
.yhut.walk .yh-flip{animation:yhBob .16s ease-in-out infinite alternate}
.yhut.dance .yh-legL{animation:yhDance .42s ease-in-out infinite alternate}
.yhut.dance .yh-legR{animation:yhDance .42s ease-in-out infinite alternate-reverse}
.yhut.dance .yh-flip{animation:yhWiggle .42s ease-in-out infinite alternate}
@keyframes yhStep{from{transform:rotate(-15deg)}to{transform:rotate(15deg)}}
@keyframes yhDance{from{transform:rotate(-20deg) translateY(-5px)}to{transform:rotate(12deg)}}
@keyframes yhBob{from{transform:translateY(0)}to{transform:translateY(-6px)}}
@keyframes yhWiggle{from{transform:translateY(0) rotate(-4deg)}to{transform:translateY(-9px) rotate(4deg)}}
.yh-door{transform-origin:0 0;transition:transform .9s ease}
.yhut.open .yh-door{transform:scaleX(.1)}
.yh-witch{opacity:0;transition:opacity .5s}
.yhut.open .yh-witch{opacity:1}
.yhut.open .yh-wi{animation:yhPeek 1.4s ease-out}
@keyframes yhPeek{0%{transform:translateX(-70px)}60%{transform:translateX(8px)}100%{transform:translateX(0)}}
.yh-zzz text{font:700 18px 'Fredoka',sans-serif;fill:#FFF6C9;opacity:0}
.yhut.nap .yh-zzz text{animation:yhZ 2.4s ease-in-out infinite}
@keyframes yhZ{0%{opacity:0;transform:translate(0,6px)}30%{opacity:1}100%{opacity:0;transform:translate(6px,-14px)}}
.yh-smoke circle{animation:yhSmoke 3s ease-in infinite}
@keyframes yhSmoke{from{transform:translateY(6px);opacity:.55}to{transform:translateY(-22px);opacity:0}}
.yh-glow{opacity:0;pointer-events:none}
.yhut.unmet .yh-glow{animation:yhHint 1.6s ease-in-out infinite alternate}
@keyframes yhHint{from{opacity:.2}to{opacity:.65}}
.yh-wglow{opacity:.26;animation:yhWin 1.9s ease-in-out infinite alternate;pointer-events:none}
.yh-pglow{opacity:.2;animation:yhWin 1.4s ease-in-out infinite alternate}
@keyframes yhWin{from{opacity:.14}to{opacity:.34}}
.yhut.boing .yh-flip{animation:yhBoing .5s ease}
@keyframes yhBoing{0%{transform:scale(1)}30%{transform:scale(1.08,.9)}60%{transform:scale(.96,1.05)}100%{transform:scale(1)}}
.modal-card.yg-modal{max-width:800px}
.yg-card .vl-oss{flex-basis:132px}
.yg-card .vl-body h2{color:#A9182C}
.yg-words{font-family:'Patrick Hand',cursive;font-size:23px;line-height:1.2;background:#FFF6D8;border-radius:16px;padding:10px 14px;margin:4px 0 10px;color:#5B3B8C;box-shadow:inset 0 0 0 3px #F2C14E}
.yg-card .vl-opt{width:170px}
.yg-card .vl-opt.wide{width:auto;padding:10px 16px;flex-direction:row;gap:8px}
.yg-card .vl-opt.wide span{font-size:28px}
.yg-gifts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:4px 0 8px}
.yg-gift{background:#FFF6D8;border-radius:16px;padding:6px 8px;width:136px;display:flex;flex-direction:column;align-items:center;gap:2px;box-shadow:inset 0 0 0 2px #F2C14E;font-size:13px;line-height:1.2}
.yg-gift svg{width:72px;height:72px;display:block}
.yg-gift .md-i{font-size:46px;line-height:72px;height:72px}
@media (max-height:460px){
  .yg-card .vl-oss{flex-basis:108px}
  .yg-words{font-size:21px;padding:6px 12px;margin-bottom:6px}
  .yg-card .vl-opt{width:146px}
  .yg-gift svg,.yg-gift .md-i{width:56px;height:56px;line-height:56px;font-size:38px}
}
`;
