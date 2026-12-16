// v5.12: desenhos da Noite de Natal: trenó com as renas e o Papai Noel, a estrela do céu, o pratinho do Papai Noel,
// a cartinha, a ponteira "Estrela do Jack" e o enfeite de trenó do modo decorar.
// Arquivo sem imports, para o xmas.js e o decor.js usarem sem import circular.
// As renas não têm nariz vermelho: o trenó é do jogo, sem personagem com direitos autorais.

const r = (x, y, w, h, fill, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${extra}/>`;
const c = (cx, cy, rr, fill, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="${fill}" ${extra}/>`;
const e = (cx, cy, rx, ry, fill, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
const p = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
const ln = (d, stroke, w, extra = '') => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

// estrela de n pontas; rot = ângulo da primeira ponta
export function starD(cx, cy, R, ri, rot = -90, n = 5) {
  let d = '';
  for (let i = 0; i < n * 2; i++) {
    const rad = i % 2 ? ri : R;
    const a = (rot + i * (180 / n)) * (Math.PI / 180);
    d += `${i ? 'L' : 'M'}${(cx + Math.cos(a) * rad).toFixed(1)} ${(cy + Math.sin(a) * rad).toFixed(1)} `;
  }
  return `${d}Z`;
}

// ======================= RENA (de lado, voando para a direita; origem no meio do corpo) =======================
function reindeer(x, y, s, k) {
  const fur = k % 2 ? '#9A6238' : '#AE7444';
  const dark = '#7A4A28';
  const hoof = '#3B2A20';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <g class="nt-lb">${ln('M-18 4 L-29 15 L-39 17', fur, 5.5)}${ln('M-12 6 L-20 18 L-30 22', dark, 5)}${e(-40, 17, 3.2, 2.4, hoof)}${e(-31, 22, 3.2, 2.4, hoof)}</g>
    <g class="nt-lf">${ln('M14 4 L26 12 L35 8', fur, 5.5)}${ln('M9 6 L19 16 L29 17', dark, 5)}${e(36, 7, 3.2, 2.4, hoof)}${e(30, 17, 3.2, 2.4, hoof)}</g>
    ${e(-26, -6, 5.5, 3.6, '#FFFFFF', 'transform="rotate(-24 -26 -6)"')}
    ${e(0, 0, 26, 12.5, fur)}${e(3, 6, 18, 5, '#E3C39A')}${e(-4, -6, 14, 4, '#FFFFFF', 'opacity=".12"')}
    ${p('M10 -6 Q18 -20 25 -31 L35 -26 Q29 -12 23 5 Z', fur)}
    ${e(33, -30, 10.5, 7.6, fur, 'transform="rotate(14 33 -30)"')}${e(42, -26, 6.2, 4.6, '#C08A5A')}${c(47, -27.5, 2.6, '#3B2A2A')}
    ${c(34, -32.5, 1.8, '#1F140C')}${c(34.6, -33.2, 0.6, '#FFFFFF')}
    ${e(25.5, -35, 5.4, 2.4, '#8C5A3C', 'transform="rotate(-28 25.5 -35)"')}
    ${ln('M29 -37 Q27 -49 20 -55 M26.5 -46 Q20 -46 15.5 -42 M33 -38 Q36 -51 32 -59 M34.5 -49 Q40.5 -51 43.5 -56', dark, 2.8)}
    ${r(-5, -12.5, 9, 25, '#D9263D', 3)}${c(-0.5, -12, 2.8, '#F2C14E')}
    ${ln('M17 -12 Q25 -4 30 -21', '#D9263D', 3.6)}${c(22, -7, 2.6, '#F2C14E')}${c(27, -12, 2.4, '#F2C14E')}
  </g>`;
}

// ======================= PAPAI NOEL NO TRENÓ =======================
// sack + noel + trenó; o trenó vai de x 2 a 132, o Papai Noel acena com a mão direita
function sleighOnly({ wave = true } = {}) {
  const sack = p('M30 30 Q22 6 38 -2 Q50 -8 60 0 Q68 8 64 30 Z', '#8C5A3C') + p('M30 30 Q24 12 32 4 Q34 18 40 30 Z', '#6E452C', 'opacity=".6"') +
    r(36, -14, 13, 13, '#2E5BD6', 2) + r(41, -14, 3, 13, '#F2C14E') + r(48, -19, 11, 15, '#2FA35F', 2) + r(48, -13, 11, 3, '#FFFFFF') + ln('M38 -1 Q46 3 56 -2', '#5A3A22', 2.4);
  const arm = wave
    ? `<g class="nt-wave">${ln('M92 12 L103 -6', '#D9263D', 7.5)}${c(103.5, -7, 4.2, '#FFFFFF')}${c(105, -11, 4.6, '#2B2B2B')}</g>`
    : ln('M92 12 L104 4', '#D9263D', 7.5) + c(106, 3, 4.6, '#2B2B2B');
  const noel = p('M60 32 Q57 8 74 3 Q90 0 97 16 L99 32 Z', '#D9263D') + p('M84 4 Q94 6 97 16 L99 32 L88 32 Q92 16 84 4 Z', '#B21D31', 'opacity=".7"') +
    r(62, 17, 35, 6, '#2B2B2B', 2) + r(76, 16, 8, 8, '#F2C14E', 1.5) + r(78.5, 18.5, 3, 3, '#2B2B2B') +
    ln('M68 15 Q82 22 100 18', '#B21D31', 6.5) + c(101, 18, 4.4, '#2B2B2B') +
    c(84, -6, 9.5, '#F7D2B0') + p('M74.5 -7 Q75 9 85 12.5 Q95 10 95 -5 Q89 1.5 84.5 1.5 Q79 1.5 74.5 -7 Z', '#FFFFFF') +
    e(86, -1.6, 6.5, 2.6, '#FFFFFF') + c(89, -4.8, 2.4, '#F2A08A') + c(86.5, -9, 1.4, '#3B2A2A') + c(91, -4, 2, '#FF9DA8', 'opacity=".6"') +
    p('M74 -11 L95 -11 Q94 -24 84 -25 Q71 -27 61 -16 Q68 -18 74 -11 Z', '#D9263D') + r(72, -14.5, 25, 5.5, '#FFFFFF', 2.7) + c(61, -16, 4.4, '#FFFFFF') + arm;
  const body = p('M10 22 C2 -2 30 -10 30 10 L30 24 L104 24 C112 24 114 14 120 10 C128 6 133 16 125 24 C117 40 108 52 90 54 L28 54 C16 54 12 40 10 22 Z', '#D9263D') +
    p('M13 38 L122 28 C114 44 106 52 90 54 L28 54 C19 54 15 47 13 38 Z', '#B21D31') +
    ln('M30 24 L104 24', '#F2C14E', 3) + ln('M13 44 Q62 50 116 36', '#F2C14E', 2.2) + ln('M10 22 C4 4 26 -4 26 8', '#F2C14E', 2.4) +
    ln('M120 11 C126 8 130 15 125 21', '#F2C14E', 2.2) + p(starD(60, 38, 6, 2.6), '#F2C14E');
  const runners = ln('M34 54 L34 66 M92 54 L92 66', '#E0A800', 3.2) + ln('M8 66 L112 66 C126 66 132 56 126 48', '#F2C14E', 4.2) + ln('M8 66 C1 66 -1 58 5 56', '#F2C14E', 4.2);
  return runners + sack + noel + body;
}

// trenó inteiro, voando para a direita (para a esquerda, o CSS espelha o svg)
export const SLEIGH_VB = '-8 -84 440 162';
export function sleighSVG() {
  const deer = [[170, 14, 0.95], [236, 6, 0.95], [302, -2, 0.95], [368, -10, 0.95]];
  const reins = deer.map(([x, y], k) => ln(`M101 18 Q${(101 + x) / 2} ${Math.max(18, y) + 14 - k * 2} ${x + 21} ${y - 9}`, '#F2C14E', 1.4, 'opacity=".9"')).join('');
  const glitter = [[-2, 62, 4], [20, 74, 3], [52, 70, 3.6], [-6, 40, 2.8], [80, 76, 2.6]].map(([x, y, rr], i) => p(starD(x, y, rr * 1.6, rr * 0.6), i % 2 ? '#FFFFFF' : '#FFE9A8', 'class="nt-tw"')).join('');
  return `<svg class="nt-sleigh-svg" viewBox="${SLEIGH_VB}" aria-hidden="true">${glitter}${reins}${deer.map(([x, y, s], k) => reindeer(x, y, s, k)).join('')}${sleighOnly()}</svg>`;
}

// ======================= ESTRELA GRANDE DO CÉU (onde o Jack senta) =======================
export function skyStarSVG() {
  return `<svg class="nt-star-svg" viewBox="-60 -60 120 120" aria-hidden="true">
    ${c(0, 0, 56, '#FFF1A8', 'class="nt-halo"')}
    ${p(starD(0, 4, 40, 18), '#FFD23F', 'stroke="#F2A900" stroke-width="3" stroke-linejoin="round"')}
    ${p(starD(-6, -2, 12, 5), '#FFF7CC', 'opacity=".55"')}
  </svg>`;
}

// ======================= ESTRELA DO JACK (ponteira da árvore) =======================
// estrela "de ponta-cabeça": as duas pontas de cima viram orelhinhas de gato, com carinha e rabinho
export function jackStarSVG(cx, cy, R = 27) {
  const k = R / 27;
  const P = (x, y) => `${(cx + x * k).toFixed(1)} ${(cy + y * k).toFixed(1)}`;
  const body = starD(cx, cy, R, R * 0.5, -126);
  return `<g class="jack-star">
    ${ln(`M${P(19, 10)} Q${P(34, 18)} ${P(33, 30)} Q${P(32, 38)} ${P(25, 36)}`, '#F2A900', 3.4 * k)}
    ${p(body, '#FFD23F', `stroke="#F2A900" stroke-width="${(3 * k).toFixed(1)}" stroke-linejoin="round"`)}
    ${p(`M${P(-14, -19)} L${P(-16, -11)} L${P(-9, -14)} Z`, '#FF9DB8')}${p(`M${P(14, -19)} L${P(16, -11)} L${P(9, -14)} Z`, '#FF9DB8')}
    ${ln(`M${P(-9, -1)} Q${P(-6, -5)} ${P(-3, -1)} M${P(3, -1)} Q${P(6, -5)} ${P(9, -1)}`, '#7A4A10', 2 * k)}
    ${p(`M${P(-2, 3)} L${P(2, 3)} L${P(0, 5.5)} Z`, '#FF7A9A')}
    ${ln(`M${P(0, 5.5)} Q${P(-2, 8)} ${P(-4, 7)} M${P(0, 5.5)} Q${P(2, 8)} ${P(4, 7)}`, '#7A4A10', 1.4 * k)}
    ${ln(`M${P(-6, 4)} L${P(-17, 2)} M${P(-6, 6)} L${P(-16, 8)} M${P(6, 4)} L${P(17, 2)} M${P(6, 6)} L${P(16, 8)}`, '#B9820F', 1.2 * k, 'opacity=".8"')}
    ${c(cx - 12 * k, cy - 8 * k, 2.4 * k, '#FFFFFF', 'opacity=".75"')}
  </g>`;
}

// ======================= ENFEITE DE TRENÓ (modo decorar; caixa -90..90 × -45..45) =======================
export function trenoOrnSVG() {
  return `<g transform="translate(-86 -26) scale(.62)">${sleighOnly({ wave: false })}</g>` +
    `<g transform="translate(18 0) scale(.62)">${reindeer(60, 10, 1, 1).replace(/class="nt-l[bf]"/g, '')}</g>` +
    ln('M-21 -15 Q20 -10 49 -3', '#F2C14E', 1.4) + p(starD(76, -32, 7, 3), '#FFD23F') + p(starD(-66, 36, 5, 2), '#FFE9A8');
}

// ======================= PRATINHO DO PAPAI NOEL (origem no chão, no meio do prato) =======================
export function plateSVG(eaten = false) {
  let s = e(0, 4, 46, 8, '#000', 'opacity=".12"') + e(0, 0, 36, 9, '#FFFFFF', 'stroke="#9FC6E8" stroke-width="2.5"') + e(0, -1, 26, 5.5, '#EEF5FB');
  // copo de leite
  const glass = (full) => r(22, -40, 17, 38, '#EAF6FF', 4, 'stroke="#B9D9F2" stroke-width="2"') +
    (full ? r(24, -32, 13, 28, '#FFFFFF', 3) : r(24, -7, 13, 3, '#FFFFFF', 1.5) + ln('M26 -30 Q29 -20 26 -12', '#FFFFFF', 1.6, 'opacity=".8"')) + r(25, -38, 4, 30, '#FFFFFF', 2, 'opacity=".5"');
  if (!eaten) {
    s += glass(true);
    // biscoitos empilhados
    [[-10, -4], [2, -6], [-5, -12]].forEach(([x, y]) => {
      s += e(x, y, 11, 5, '#C98A4B') + e(x, y - 1.5, 10, 4, '#DDA15E') + c(x - 4, y - 2, 1.3, '#5A3A22') + c(x + 3, y - 1, 1.3, '#5A3A22') + c(x, y - 3, 1.1, '#5A3A22');
    });
    // cenoura para as renas
    s += p('M-30 -4 L-12 -9 L-14 -2 Z', '#FF8C1A') + ln('M-26 -6 L-24 -4 M-21 -7 L-19 -5', '#E06A00', 1.2) + ln('M-12 -8 L-6 -14 M-12 -7 L-5 -9 M-12 -6 L-7 -3', '#2FA35F', 2.2);
  } else {
    s += glass(false);
    // farelos e a cenoura mordida
    [[-14, -2], [-6, 1], [4, -3], [10, 1], [-2, -4], [14, -2]].forEach(([x, y], i) => { s += c(x, y, i % 2 ? 1.4 : 1.9, '#C98A4B'); });
    s += p('M-30 -4 L-19 -7 Q-17 -9 -18 -5 Q-16 -3 -18 -2 Z', '#FF8C1A');
    // bilhetinho do Papai Noel
    s += `<g transform="translate(-6 -26) rotate(-8)">${r(-15, -10, 30, 20, '#FFFDF2', 3, 'stroke="#E8DCC0" stroke-width="1.2"')}${ln('M-10 -4 L8 -4 M-10 1 L10 1 M-10 6 L4 6', '#D9263D', 1.3, 'opacity=".75"')}${c(10, 6, 2.6, '#D9263D')}</g>`;
  }
  return s;
}

// ======================= CARTINHA DA CHARLLOTTE (envelope em pé) =======================
export function envelopeSVG() {
  return r(-20, -28, 40, 28, '#FFFFFF', 3, 'stroke="#E6D9C4" stroke-width="1.5"') + p('M-20 -28 L0 -12 L20 -28', 'none', 'stroke="#E6D9C4" stroke-width="1.5"') +
    p('M0 -10 C-6 -16 -9 -10 -4.5 -6.5 L0 -3 L4.5 -6.5 C9 -10 6 -16 0 -10 Z', '#D9263D') + e(0, 2, 20, 3, '#000', 'opacity=".1"');
}

// ======================= PAPAI NOEL NA BARRACA DE CHÁ (v5.24) =======================
// busto de frente (o meio do rosto em 0,0; do gorro, em -50, até os ombros, em +48).
// As classes sv-eo/sv-eh/sv-ms/sv-mo são as mesmas dos retratos da família: a barraca troca a carinha quando ele agradece.
export function noelPortraitSVG() {
  const SK = '#F7D2B0';
  return `<g class="noel-bust">
    ${p('M-38 48 Q-38 24 -18 20 L18 20 Q38 24 38 48 Z', '#D9263D')}${p('M18 20 Q38 24 38 48 L26 48 Q28 30 18 20 Z', '#B21D31', 'opacity=".7"')}
    ${r(-5, 22, 10, 26, '#FFFFFF', 3)}${c(0, 32, 1.8, '#2B2B2B')}${c(0, 41, 1.8, '#2B2B2B')}
    ${e(-37, 46, 7, 4, '#FFFFFF')}${e(37, 46, 7, 4, '#FFFFFF')}
    ${p('M-25 -6 Q-30 20 -15 34 Q0 46 15 34 Q30 20 25 -6 Q14 4 0 4 Q-14 4 -25 -6 Z', '#FFFFFF', 'stroke="#E6E6EE" stroke-width="1.4"')}
    ${ln('M-15 14 Q-12 26 -6 32 M15 14 Q12 26 6 32 M0 22 L0 36', '#E6E6EE', 1.4)}
    ${c(0, -8, 20, SK)}${p('M12 -24 Q22 -16 20 -6 Q19 4 12 10 Q18 -8 12 -24 Z', '#E8B892', 'opacity=".35"')}
    ${c(-11, -1, 4.2, '#FF9DA8', 'opacity=".55"')}${c(11, -1, 4.2, '#FF9DA8', 'opacity=".55"')}
    <g class="sv-eo">${c(-7, -10, 2.6, '#3B2A2A')}${c(7, -10, 2.6, '#3B2A2A')}${c(-6.2, -10.9, 0.9, '#FFFFFF')}${c(7.8, -10.9, 0.9, '#FFFFFF')}</g>
    <g class="sv-eh" display="none">${ln('M-10.5 -9 Q-7 -13.5 -3.5 -9 M3.5 -9 Q7 -13.5 10.5 -9', '#3B2A2A', 2)}</g>
    ${e(-8, -16, 5.5, 2.6, '#FFFFFF', 'stroke="#E6E6EE" stroke-width=".8"')}${e(8, -16, 5.5, 2.6, '#FFFFFF', 'stroke="#E6E6EE" stroke-width=".8"')}
    <g class="sv-ms">${ln('M-4 10 Q0 13 4 10', '#B5485A', 1.8)}</g>
    <g class="sv-mo" display="none">${p('M-5 9 Q0 17 5 9 Q0 10.5 -5 9 Z', '#7A2E3C')}</g>
    ${e(-7, 5, 8.5, 4.2, '#FFFFFF', 'transform="rotate(-12 -7 5)" stroke="#E6E6EE" stroke-width=".8"')}${e(7, 5, 8.5, 4.2, '#FFFFFF', 'transform="rotate(12 7 5)" stroke="#E6E6EE" stroke-width=".8"')}
    ${c(0, -3, 4.2, '#F2A08A')}${c(-1.2, -4.4, 1.2, '#FFFFFF', 'opacity=".6"')}
    ${p('M-20 -22 Q-17 -47 5 -49 Q28 -49 37 -29 Q25 -37 15 -34 Q20 -28 21 -22 Z', '#D9263D')}${p('M5 -49 Q28 -49 37 -29 Q25 -37 15 -34 Q14 -42 5 -49 Z', '#B21D31', 'opacity=".5"')}
    ${r(-24, -28, 48, 10, '#FFFFFF', 5)}${c(38, -28, 6.5, '#FFFFFF')}
  </g>`;
}

// ======================= CANECA DO PAPAI NOEL (enfeite da árvore que ele deixa na barraca; origem no meio, gancho em cima) =======================
export function noelMugOrnSVG(x, y) {
  return `<g transform="translate(${x} ${y})">${ln('M0 -17 L0 -12', '#C2922A', 1.6)}` +
    c(10, 1, 4.6, 'none', 'stroke="#B21D31" stroke-width="2.6"') +
    p('M-10 -10 L10 -10 L9 10 Q9 13 6 13 L-6 13 Q-9 13 -9 10 Z', '#D9263D', 'stroke="#B21D31" stroke-width="1"') +
    r(-9.6, 1, 19.2, 4, '#2B2B2B') + r(-2.6, 0.3, 5.2, 5.4, '#F2C14E', 1) + r(-1.1, 1.8, 2.2, 2.4, '#2B2B2B') +
    e(0, -10, 10, 2.6, '#6A3820') + e(-4, -12, 4.5, 2.6, '#FFFFFF') + e(3, -12.5, 4, 2.4, '#FFFFFF') + e(0, -14.2, 3.2, 2, '#FFFFFF') +
    r(-9.8, -8, 19.6, 3.4, '#FFFFFF', 1.7) + c(-4, -2, 1.1, '#FFFFFF', 'opacity=".7"') + '</g>';
}
