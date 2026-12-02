// Casa de Praia — lado de fora: 11 marina/gramado (com a churrasqueira), 12 piscina (com a Sorveteria Rochinha), 13 praia.
// Desenho original inspirado nas fotos do Frade (Angra dos Reis). Coordenadas locais do cômodo (0..1100 x 0..540).
// K = kit de desenho do art.js (r, c, e, p, line, txt, slot, ctr, inside, door, toy, base, rng, ...).
// Este arquivo não importa o art.js (evita import circular): tudo que precisa vem no K.

const W = 1100;
const f1 = (v) => (+v).toFixed(1);

// mini-ajudantes para as constantes do módulo (bagunça e "frentes" dos esconderijos)
const R = (x, y, w, h, f, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''} fill="${f}" ${extra}/>`;
const C = (cx, cy, rad, f, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${f}" ${extra}/>`;
const E = (cx, cy, rx, ry, f, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const P = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const L = (d, col, w = 2, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

export const BEACH_OUT_CSS = `
.bp-wave{animation:bpWave 3.2s ease-in-out infinite}
.bp-wave2{animation:bpWave 3.2s ease-in-out -1.6s infinite}
@keyframes bpWave{0%,100%{transform:translateY(0);opacity:.95}50%{transform:translateY(8px);opacity:.5}}
.bp-flag{transform-box:fill-box;transform-origin:0% 50%;animation:bpFlag .8s ease-in-out infinite alternate}
@keyframes bpFlag{from{transform:scaleX(1) skewY(0deg)}to{transform:scaleX(.8) skewY(7deg)}}
.bp-bob{animation:bpBob 3.4s ease-in-out infinite alternate}
@keyframes bpBob{from{transform:translateY(0)}to{transform:translateY(3px)}}
.bp-sail{transform-box:fill-box;transform-origin:50% 100%;animation:bpSail 3.6s ease-in-out infinite alternate}
@keyframes bpSail{from{transform:skewX(-3deg)}to{transform:skewX(3deg)}}
.bp-rays{transform-box:fill-box;transform-origin:50% 50%;animation:bpRays 20s linear infinite}
@keyframes bpRays{to{transform:rotate(360deg)}}
.bp-cloud{animation:bpCloud 24s ease-in-out infinite alternate}
@keyframes bpCloud{from{transform:translateX(-20px)}to{transform:translateX(20px)}}
.bp-shine{animation:tw 1.7s ease-in-out infinite alternate}
.bp-ember{animation:kglow .9s ease-in-out infinite alternate}
.bp-smoke{animation:steam 2.2s ease-in-out infinite alternate}
.bp-glass,.bp-glass *{pointer-events:none}
`;

// ---------- peças ----------
function cloud(K, x, y, s = 1, delay = 0) {
  const { c, e } = K;
  return `<g class="bp-cloud" style="animation-delay:${delay}s"><g transform="translate(${x} ${y}) scale(${s})">` +
    e(2, 6, 46, 9, '#E6F3FB') + e(0, 0, 46, 15, '#FFFFFF') + c(-20, -8, 16, '#FFFFFF') + c(6, -15, 21, '#FFFFFF') + c(30, -5, 14, '#FFFFFF') + '</g></g>';
}

function sunToy(K, x, y) {
  const { c, line, toy } = K;
  let rays = '';
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    rays += line(`M${f1(x + Math.cos(a) * 46)} ${f1(y + Math.sin(a) * 46)} L${f1(x + Math.cos(a) * 60)} ${f1(y + Math.sin(a) * 60)}`, '#FFD84D', 5);
  }
  return toy('sun', `<g class="bp-rays">${rays}</g>` + c(x, y, 46, '#FFF3B0', 'opacity=".5"') + c(x, y, 34, '#FFE14D') + c(x - 10, y - 10, 10, '#FFF6C9', 'opacity=".75"'), 'sparkle', 'bp-sun');
}

// coqueiro: tronco curvo com anéis, folhas de trás, folhas da frente + cocos (devolve as partes para pôr um slot no meio)
function palmParts(K, x, y, h, lean, s = 1, fs = 1.2) {
  const { p, c, line } = K;
  const x2 = x + lean;
  const y2 = y - h;
  const cx = x + lean * 0.1;
  const cy = y - h * 0.6;
  const pt = (t) => [(1 - t) * (1 - t) * x + 2 * (1 - t) * t * cx + t * t * x2, (1 - t) * (1 - t) * y + 2 * (1 - t) * t * cy + t * t * y2];
  let trunk = line(`M${x} ${y} Q${f1(cx)} ${f1(cy)} ${f1(x2)} ${f1(y2)}`, '#A57B55', 15 * s) +
    line(`M${f1(x + 4 * s)} ${y} Q${f1(cx + 4 * s)} ${f1(cy)} ${f1(x2 + 3 * s)} ${f1(y2 + 4)}`, '#C29A70', 5 * s);
  for (let i = 1; i < 11; i++) {
    const [px, py] = pt(i / 11);
    trunk += line(`M${f1(px - 7 * s)} ${f1(py)} Q${f1(px)} ${f1(py + 3 * s)} ${f1(px + 7 * s)} ${f1(py)}`, '#7E5A3A', 1.8 * s);
  }
  const fr = (deg, len, col) => {
    const a = (deg * Math.PI) / 180;
    const ex = x2 + Math.cos(a) * len;
    const ey = y2 + Math.sin(a) * len * 0.5 + 30 * s;
    const mx = x2 + Math.cos(a) * len * 0.55;
    const my = y2 + Math.sin(a) * len * 0.28 - 20 * s;
    const w = 16 * s;
    return p(`M${f1(x2)} ${f1(y2)} Q${f1(mx)} ${f1(my - w)} ${f1(ex)} ${f1(ey)} Q${f1(mx)} ${f1(my + w)} ${f1(x2)} ${f1(y2)} Z`, col) +
      line(`M${f1(x2)} ${f1(y2)} Q${f1(mx)} ${f1(my)} ${f1(ex)} ${f1(ey)}`, '#2A7343', 1.5 * s);
  };
  const back = [[200, 88], [250, 72], [290, 74], [338, 88]].map(([d, len], i) => fr(d, len * s * fs, i % 2 ? '#2F8F58' : '#38A062')).join('');
  const front = [[162, 98], [18, 98], [128, 84], [52, 84], [92, 64]].map(([d, len], i) => fr(d, len * s * fs, i % 2 ? '#3FAE6A' : '#47B974')).join('');
  const nuts = c(x2 - 7 * s, y2 + 9 * s, 7 * s, '#8C5A3C') + c(x2 + 7 * s, y2 + 10 * s, 7 * s, '#7A4D31') + c(x2, y2 + 15 * s, 7 * s, '#8C5A3C');
  return { trunk, back, crown: nuts + front };
}

// palmeira-leque (a da foto da piscina)
function fanPalm(K, x, y, h, s = 1) {
  const { p, line } = K;
  const top = y - h;
  let t = line(`M${x} ${y} L${x} ${top}`, '#8E7A62', 12 * s);
  for (let yy = y - 14; yy > top + 10; yy -= 13) t += line(`M${x - 6 * s} ${yy} L${x + 6 * s} ${yy - 4}`, '#6F5E4A', 2);
  let f = '';
  for (let i = 0; i < 15; i++) {
    const a = ((165 + i * 15.7) * Math.PI) / 180;
    const len = (i % 2 ? 66 : 76) * s;
    const a1 = a - 0.09;
    const a2 = a + 0.09;
    f += p(`M${x} ${top} L${f1(x + Math.cos(a1) * len)} ${f1(top + Math.sin(a1) * len)} L${f1(x + Math.cos(a) * (len + 8))} ${f1(top + Math.sin(a) * (len + 8))} L${f1(x + Math.cos(a2) * len)} ${f1(top + Math.sin(a2) * len)} Z`, i % 2 ? '#3E8F55' : '#4FA563');
  }
  return t + f + p(`M${x - 8} ${top + 4} L${x - 14} ${top + 40} L${x - 4} ${top + 8} Z M${x + 6} ${top + 4} L${x + 16} ${top + 36} L${x + 2} ${top + 8} Z`, '#B8955E');
}

// iate (origem = linha d'água no meio, proa para a esquerda)
function yachtSVG(K, accent) {
  const { r, p, e, line } = K;
  return e(0, 3, 104, 5, '#FFFFFF', 'opacity=".3"') +
    p('M-112 -24 L110 -24 Q112 -6 96 0 L-86 0 Q-104 -8 -112 -24 Z', '#FFFFFF') +
    p('M60 -24 L110 -24 Q112 -6 96 0 L70 0 Q86 -10 60 -24 Z', '#E3EAF0') +
    r(-100, -17, 200, 5, accent, 2.5) +
    [-62, -44, -26].map((x) => e(x, -8, 4, 2.4, '#2B3A4A')).join('') +
    p('M-74 -24 L-58 -50 L66 -50 L84 -24 Z', '#FFFFFF') + r(-54, -45, 110, 11, '#34495E', 5) +
    p('M-36 -50 L-24 -68 L42 -68 L54 -50 Z', '#F4F7FA') + r(-20, -64, 60, 9, '#34495E', 4.5) +
    r(-30, -72, 84, 4, '#D5DDE5', 2) + line('M10 -72 L10 -92', '#9AA7B4', 2.5) + r(0, -91, 22, 3, '#9AA7B4', 1.5) +
    line('M-98 -24 L60 -24', '#D5DDE5', 1.5) +
    line('M100 -24 L104 -52', '#9AA7B4', 2) + `<g class="bp-flag">${p('M104 -52 L126 -47 L104 -41 Z', '#E5533D')}</g>`;
}

function lampPost(K, x, y) {
  const { r, c } = K;
  return r(x - 3, y - 56, 6, 56, '#3B3F45', 2) + r(x - 8, y - 5, 16, 7, '#3B3F45', 2) +
    c(x, y - 63, 9, '#FFFBEA', 'stroke="#C9CED4" stroke-width="2"') + r(x - 6, y - 75, 12, 5, '#3B3F45', 2);
}

// espreguiçadeira de lado (x = cabeceira, y = superfície onde deita)
function lounger(K, x, y, s = 1) {
  const { r, p, line, c } = K;
  let slats = '';
  for (let i = 26; i < 164; i += 14) slats += line(`M${i} -6 L${i} 4`, '#E1E6EA', 1.6);
  return `<g transform="translate(${x} ${y}) scale(${s})">` +
    line('M18 2 L10 30 M150 2 L158 26', '#C9D0D6', 4) + c(160, 28, 5, '#9AA7B4') +
    r(0, -6, 170, 10, '#FFFFFF', 5, 'stroke="#D3D9DF" stroke-width="1.5"') + slats +
    p('M4 -4 L24 -4 L2 -54 L-16 -50 Z', '#FFFFFF', 'stroke="#D3D9DF" stroke-width="1.5"') +
    line('M-2 -40 L12 -40 M4 -26 L16 -26 M10 -14 L20 -14', '#E1E6EA', 1.6) + '</g>';
}

// ================= 11 — MARINA / GRAMADO (com a churrasqueira de pergolado) =================
function marina(K) {
  const { r, c, e, p, line, slot, ctr, inside, door, toy } = K;
  const sky = r(0, -900, W, 1100, '#BFE6FA') + r(0, 110, W, 80, '#D2EEFB');
  const clouds = cloud(K, 200, 62, 1) + cloud(K, 560, 34, 0.8, -8) + cloud(K, 790, 112, 0.65, -15);
  const mountains =
    p('M0 192 L0 118 Q70 76 150 104 Q230 44 330 96 Q410 58 510 100 Q600 66 690 108 Q790 54 880 100 Q990 46 1100 100 L1100 192 Z', '#AFC8DA') +
    p('M0 192 L0 152 Q110 112 230 142 Q340 104 460 150 Q520 136 580 160 L580 192 Z', '#8DB0C5') +
    p('M600 192 Q700 128 820 150 Q930 112 1100 148 L1100 192 Z', '#86AAC0') +
    p('M-10 196 Q90 160 210 176 Q290 168 350 196 Z', '#6F9F7B') + p('M740 196 Q830 172 930 184 Q990 178 1040 196 Z', '#6F9F7B');
  let shim = '';
  [[70, 212], [250, 226], [430, 210], [610, 230], [800, 214], [990, 236], [150, 284], [700, 286], [1040, 278]].forEach(([x, y], i) => {
    shim += line(`M${x} ${y} h${16 + (i % 3) * 6}`, '#FFFFFF', 2.2, `opacity=".6" class="bp-shine" style="animation-delay:${(i * 0.37).toFixed(2)}s"`);
  });
  const water = r(0, 188, W, 112, '#4BA7C9') + r(0, 188, W, 9, '#80C7E0') + r(0, 252, W, 48, '#43A0C2', 0, 'opacity=".5"') + shim;
  let dock = r(60, 266, 740, 8, '#B88B5C', 3) + r(60, 272, 740, 3, '#8C6440', 0, 'opacity=".6"');
  for (let x = 80; x <= 780; x += 116) dock += r(x, 258, 7, 22, '#8C6440', 2);
  const yachts = toy('yacht1', `<g class="bp-bob"><g transform="translate(232 262) scale(.95)">${yachtSVG(K, '#2B3A67')}</g></g>`, 'boing') + slot('maYacht') +
    toy('yacht2', `<g class="bp-bob" style="animation-delay:-1.4s"><g transform="translate(662 260) scale(-.86 .86)">${yachtSVG(K, '#2F8F9D')}</g></g>`, 'boing');

  // píer de madeira saindo do gramado + lancha amarrada
  const pier = p('M852 302 L940 302 L918 246 L874 246 Z', '#C69C6D') + p('M918 246 L940 302 L932 302 L913 252 Z', '#A87D52') +
    [258, 272, 288].map((y) => line(`M${f1(852 + (302 - y) * 0.393)} ${y} L${f1(940 - (302 - y) * 0.393)} ${y}`, '#A87D52', 1.6)).join('') +
    r(871, 238, 6, 24, '#7E5A3A', 2) + r(915, 238, 6, 24, '#7E5A3A', 2);
  const lanchaBack = `<g transform="translate(1004 272)">${r(-22, -33, 54, 13, '#EAD3AE', 5)}${r(-4, -44, 14, 13, '#EAD3AE', 4)}` +
    `${p('M-44 -21 L-30 -40 L-16 -40 L-20 -21 Z', '#BFE3F5', 'opacity=".9"')}${c(-12, -29, 4.5, 'none', 'stroke="#555" stroke-width="2"')}</g>`;
  const lanchaFront = `<g transform="translate(1004 272)">${e(-6, 3, 86, 4, '#FFFFFF', 'opacity=".3"')}` +
    `${p('M-92 -22 L66 -22 L62 0 L-72 0 Q-86 -8 -92 -22 Z', '#FFFFFF')}${p('M30 -22 L66 -22 L62 0 L40 0 Q50 -10 30 -22 Z', '#E3EAF0')}` +
    `${p('M-84 -14 L64 -14 L63.6 -9 L-79 -9 Z', '#E5533D')}${r(64, -30, 16, 32, '#2E2E36', 4)}${r(66, -38, 12, 10, '#44444E', 3)}` +
    `${line('M-90 -18 Q-108 -4 -128 -18', '#C9A27A', 2)}</g>`;
  const lancha = toy('lancha', lanchaBack + slot('maLancha') + lanchaFront, 'splash');

  const seawall = r(0, 296, W, 8, '#DAD6CE') + r(0, 302, W, 3, '#BEB8AD');
  let lawn = r(0, 304, W, 1200, '#7DC95B');
  [[340, 24], [384, 30], [440, 38], [506, 48]].forEach(([y, h]) => (lawn += r(0, y, W, h, '#8ED46B', 0, 'opacity=".55"')));
  const hedge = (x0, x1) => {
    let s = r(x0, 304, x1 - x0, 34, '#2F7D4A', 6);
    for (let x = x0 + 10; x < x1 - 4; x += 20) s += c(x, 306, 12, '#3A8F56');
    for (let x = x0 + 18; x < x1 - 10; x += 40) s += c(x, 300, 5, '#4BA866', 'opacity=".8"');
    return s + r(x0, 332, x1 - x0, 6, '#256B3E', 3);
  };
  // guarita de madeira com portãozinho na sebe
  const booth = toy('booth',
    r(474, 334, 82, 8, '#A9A398', 3) +
    r(482, 262, 66, 74, '#B5805C', 3) + r(482, 262, 66, 8, '#9C6A49') +
    r(490, 276, 50, 30, '#BFE3F5', 3, 'stroke="#8C5F3C" stroke-width="3"') + r(514, 276, 3, 30, '#8C5F3C') +
    p('M496 280 L506 280 L496 296 Z', '#FFFFFF', 'opacity=".6"') + r(490, 314, 50, 4, '#8C5F3C') +
    p('M462 268 L515 218 L568 268 Z', '#7A5440') + p('M515 218 L568 268 L542 268 Z', '#000', 'opacity=".12"') +
    r(460, 264, 110, 8, '#6B4632', 3) + c(515, 216, 4, '#6B4632'), 'tap');
  const gate = r(558, 312, 40, 3, '#2E2E33') + r(558, 328, 40, 3, '#2E2E33') + [563, 573, 583, 593].map((x) => r(x, 310, 2.5, 24, '#2E2E33')).join('') +
    r(555, 302, 4, 36, '#2E2E33') + r(597, 302, 4, 36, '#2E2E33');
  let path = p('M556 338 L600 338 L700 560 L456 560 Z', '#D2CAB8');
  [[570, 350, 9], [591, 363, 10], [566, 379, 12], [601, 397, 12], [560, 416, 14], [606, 436, 15], [553, 459, 16], [614, 483, 17], [548, 508, 18], [620, 532, 19], [572, 550, 20]]
    .forEach(([x, y, rr]) => (path += e(x, y, rr * 1.3, rr * 0.55, '#BDB4A1')));
  const palmL = palmParts(K, 438, 358, 226, -28, 1);
  const palmR = palmParts(K, 798, 352, 250, 30, 1.05);
  let flowers = '';
  [[40, 342], [130, 344], [300, 342], [650, 342], [720, 344], [960, 330], [1080, 334]].forEach(([x, y], i) => {
    flowers += c(x, y, 4, ['#FF6FA3', '#FFD23F', '#FF8C42'][i % 3]) + c(x + 9, y + 3, 3.5, ['#FFD23F', '#FF6FA3', '#FFFFFF'][i % 3]) + c(x - 2, y + 6, 4, '#3A8F56');
  });
  let tufts = '';
  [[90, 474], [262, 514], [880, 490], [1042, 520], [740, 528], [380, 462]].forEach(([x, y]) => (tufts += line(`M${x - 6} ${y} L${x - 2} ${y - 9} M${x} ${y} L${x} ${y - 11} M${x + 6} ${y} L${x + 2} ${y - 9}`, '#5FAE44', 2.2)));

  // churrasqueira de pergolado (bancada de granito, coifa de pedra, grelha em y=292 de x 80 a 220)
  let joints = line('M62 214 L92 214 M208 214 L238 214 M62 254 L90 254 M210 254 L238 254 M120 176 L120 196 M180 176 L180 196 M76 214 L76 254 M224 214 L224 254', '#7C8389', 2);
  let rods = '';
  for (let x = 86; x <= 214; x += 10) rods += line(`M${x} 285 L${x} 292`, '#6A6F75', 2);
  const grill = toy('grill',
    r(112, 136, 76, 9, '#6E747A', 3) + r(118, 142, 64, 40, '#7E858B', 3) + `<g class="bp-smoke">${c(140, 124, 8, '#FFFFFF', 'opacity=".5"')}${c(156, 110, 10, '#FFFFFF', 'opacity=".4"')}</g>` +
    r(62, 176, 176, 122, '#8F969C', 8) + joints +
    p('M90 294 L90 238 Q150 196 210 238 L210 294 Z', '#2E2A2A') +
    e(150, 287, 54, 7, '#FF7A2E', 'class="bp-ember"') + [[116, 285], [140, 289], [168, 286], [188, 289]].map(([x, y]) => c(x, y, 3.5, '#FFD166', 'class="bp-ember"')).join('') +
    rods + line('M80 292 L220 292', '#55595E', 5) +
    r(38, 294, 218, 14, '#C6CCD1', 4) + r(38, 294, 218, 4, '#DDE2E6', 2), 'crackle');
  const counter = r(44, 306, 206, 82, '#A6ADB3', 4) + r(44, 382, 206, 6, '#8E959B', 2) +
    ctr('bbqCab',
      r(68, 318, 162, 58, '#3A3F45', 4) +
      inside(r(176, 338, 40, 36, '#6B5B4A', 4) + r(182, 348, 28, 12, '#F2C14E', 2) + slot('maBbqCab')) +
      door('hl', r(68, 318, 81, 58, '#BAC1C7', 4) + r(136, 338, 4, 18, '#6E747A', 2)) +
      door('hr', r(149, 318, 81, 58, '#BAC1C7', 4) + r(158, 338, 4, 18, '#6E747A', 2)));
  const pergola = r(24, 134, 14, 256, '#9C6B43', 3) + r(24, 134, 4, 256, '#B98250', 2) + r(244, 134, 14, 256, '#9C6B43', 3) +
    [16, 50, 84, 118, 152, 186, 220, 254].map((x) => r(x, 112, 10, 18, '#B98250', 2)).join('') +
    r(6, 126, 270, 14, '#8C5F3C', 4) + r(6, 126, 270, 4, '#A8703F', 2);

  return sky + sunToy(K, 990, 70) + clouds + mountains + water + dock + yachts + pier + lancha + seawall + lawn +
    slot('maHedge') + hedge(0, 556) + booth + slot('maBooth') + gate + hedge(600, 842) + flowers + path +
    palmL.trunk + palmL.back + palmL.crown + palmR.trunk + palmR.back + slot('maPalm') + palmR.crown +
    lampPost(K, 330, 380) + slot('maLamp') + lampPost(K, 1046, 372) +
    grill + counter + pergola + slot('maGrill') + tufts;
}

// ================= 12 — PISCINA (com a Sorveteria Rochinha ao lado) =================
function condo(K) {
  const { r, p, line } = K;
  let s = '';
  for (let x = -10; x < 560; x += 146) s += p(`M${x} 152 L${x + 22} 126 L${x + 124} 126 L${x + 146} 152 Z`, '#8A929C') + r(x, 148, 146, 6, '#737B86');
  s += r(0, 152, 574, 150, '#F3F1EC') + r(0, 152, 574, 6, '#E2DED6') + r(566, 152, 8, 150, '#DEDAD2');
  for (let f = 0; f < 3; f++) {
    const y = 162 + f * 46;
    for (let x = 12; x < 560; x += 70) {
      s += r(x, y + 4, 54, 28, '#A9BDCB', 2) + r(x + 26, y + 4, 2, 28, '#E8ECEF') + r(x, y + 4, 54, 6, '#FFFFFF', 0, 'opacity=".35"');
      if ((x / 70 + f) % 3 === 0) s += r(x + 6, y + 8, 14, 20, '#B0805A', 1, 'opacity=".75"');
    }
    s += r(0, y + 30, 574, 3, '#C9C4BA') + line(`M0 ${y + 40} L574 ${y + 40}`, '#D8D3CA', 3);
  }
  // ar-condicionados nas janelas
  [[96, 214], [306, 168], [516, 260], [446, 214]].forEach(([x, y]) => (s += r(x, y, 22, 14, '#FFFFFF', 2, 'stroke="#C9C4BA" stroke-width="1"')));
  return s;
}

function piscina(K) {
  const { r, c, e, p, line, txt, slot, ctr, inside, toy } = K;
  const sky = r(0, -900, W, 1200, '#8FD2F4') + r(0, 150, W, 140, '#B5E2F8');
  const clouds = cloud(K, 140, 58, 0.9) + cloud(K, 470, 92, 0.7, -6) + cloud(K, 1010, 48, 0.75, -12);
  const peak = p('M0 236 Q140 180 300 208 Q440 182 600 226 L600 300 L0 300 Z', '#7FA58B') +
    p('M430 300 Q520 200 580 150 Q650 70 690 60 Q722 62 748 110 Q820 200 1100 236 L1100 300 Z', '#5D8A6C') +
    p('M690 60 Q722 62 748 110 Q820 200 1100 236 L1100 300 L740 300 Q764 190 690 60 Z', '#4E7A5D') +
    p('M668 92 Q690 60 712 70 Q700 76 690 94 Z', '#7FA58B', 'opacity=".6"');
  let garden = r(0, 282, W, 56, '#4E9A5E');
  for (let x = 8; x < W; x += 26) garden += c(x, 288 + (x % 3) * 2, 15, x % 52 ? '#5AAE68' : '#4A9558');
  [[64, 312], [330, 308], [610, 314], [740, 310]].forEach(([x, y]) => {
    garden += p(`M${x} ${y} L${x - 12} ${y - 18} L${x - 3} ${y - 4} L${x} ${y - 24} L${x + 3} ${y - 4} L${x + 13} ${y - 17} Z`, '#E5533D');
  });
  let deck = r(0, 330, W, 1200, '#ECE4D3');
  [352, 382, 416, 458, 508].forEach((y) => (deck += r(0, y, W, 2, '#DCD2BF')));
  for (let x = 40; x < W; x += 92) deck += line(`M${x} 330 L${f1(x + (x - 550) * 0.14)} 560`, '#DCD2BF', 2);

  // piscina: água = trapézio (trás y 346 de 250 a 750; frente y 420 de 230 a 770), borda clara em volta (frente 420–432)
  let caustics = '';
  [[292, 374], [430, 368], [560, 380], [330, 400], [500, 404], [610, 396]].forEach(([x, y]) => {
    caustics += line(`M${x} ${y} q12 -5 24 0 t24 0 t24 0`, '#B8ECF7', 2.4, 'opacity=".8"');
  });
  const pool = p('M240 336 L760 336 L782 432 L218 432 Z', '#F8F6F1') +
    p('M250 346 L750 346 L770 420 L230 420 Z', '#5CC8E0') +
    p('M250 346 L750 346 L752.6 356 L247.4 356 Z', '#3FAFD0') +
    line('M400 350 L396 420 M600 350 L604 420', '#4FB8D4', 3, 'opacity=".55"') + caustics +
    p('M218 432 L782 432 L779.2 424 L220.8 424 Z', '#E6E1D8') + r(218, 432, 564, 3, '#000', 0, 'opacity=".06"');
  // escadinha de inox (encostada na borda de trás)
  const ladderBack = r(725, 358, 19, 3, '#A9DDEE', 1.5) + r(725, 372, 19, 3, '#A9DDEE', 1.5) +
    line('M726 380 L726 348 M743 380 L743 348', '#A9DDEE', 3, 'opacity=".7"');
  const ladderFront = line('M726 348 L726 324 Q726 314 735 316 L738 336', '#D5DCE3', 4) + line('M743 348 L743 324 Q743 314 752 316 L755 336', '#D5DCE3', 4) +
    line('M727 322 L727 344', '#FFFFFF', 1.4, 'opacity=".8"') + line('M744 322 L744 344', '#FFFFFF', 1.4, 'opacity=".8"');

  // guarda-sol + espreguiçadeiras + caixa térmica
  let parasol = line('M212 366 L212 212', '#E6E0D6', 5);
  const xs = [128, 170, 212, 254, 296];
  for (let i = 0; i < 4; i++) parasol += p(`M212 194 L${xs[i]} 240 Q${(xs[i] + xs[i + 1]) / 2} 233 ${xs[i + 1]} 240 Z`, i % 2 ? '#FFFFFF' : '#2FB5A8');
  parasol += c(212, 193, 4.5, '#2FB5A8');
  const loungers = lounger(K, 70, 344, 0.74) +
    toy('lounger1', lounger(K, 40, 368, 1) + r(150, 357, 48, 9, '#4FC3B8', 3) + r(150, 360, 48, 2, '#FFFFFF', 0, 'opacity=".7"'), 'tap');
  const cooler = ctr('cooler',
    `<g class="so">${p('M118 402 L188 402 L182 372 L124 372 Z', '#EAF6FD', 'stroke="#C9D6E0" stroke-width="1.5"')}</g>` +
    r(120, 398, 66, 10, '#1F4F72', 3) +
    inside(r(124, 396, 14, 12, '#E8F8FF', 3, 'stroke="#A9DDF5"') + r(168, 396, 13, 11, '#E8F8FF', 3, 'stroke="#A9DDF5"') +
      r(146, 384, 8, 18, '#FF8FB8', 3) + r(149, 400, 2.5, 8, '#E9D3B0') + slot('piCooler')) +
    r(118, 404, 70, 32, '#3E8CC4', 6) + r(118, 414, 70, 5, '#FFFFFF', 0, 'opacity=".85"') + r(146, 422, 14, 6, '#2B6E9E', 3) +
    `<g class="sc">${r(114, 394, 78, 13, '#FFFFFF', 5, 'stroke="#C9D6E0" stroke-width="1.5"')}${r(140, 390, 26, 6, '#2B6E9E', 3)}</g>`);
  let sprinkles = '';
  [[772, 380, '#FFE36B'], [794, 374, '#5DADE2'], [810, 386, '#FFFFFF'], [776, 404, '#7CF29C'], [806, 404, '#FFE36B'], [790, 410, '#5DADE2']]
    .forEach(([x, y, col], i) => (sprinkles += r(x, y, 7, 2.6, col, 1.3, `transform="rotate(${i * 37} ${x} ${y})"`)));
  const donut = `<g transform="rotate(-12 790 394)">${e(790, 394, 28, 22, '#FF8FB8')}${e(790, 388, 22, 13, '#FFB3CF', 'opacity=".6"')}${sprinkles}${e(790, 394, 9, 7, '#ECE4D3')}</g>`;

  // Sorveteria Rochinha (quiosque ao lado da piscina)
  let awning = '';
  for (let x = 800, i = 0; x < 1094; x += 21, i++) {
    const col = i % 2 ? '#FFFFFF' : '#1E5E3A';
    awning += r(x, 198, 21, 34, col) + c(x + 10.5, 232, 10.5, col);
  }
  awning += r(800, 198, 294, 6, '#000', 0, 'opacity=".06"');
  const flavors = ['#FF9EC4', '#8C5A3C', '#FFF1C9', '#9FE3C8', '#B58CF2', '#FFC857'];
  let tubs = '';
  flavors.forEach((col, i) => {
    const x0 = 838 + i * 37;
    tubs += c(x0 + 16, 300, 13, col) + c(x0 + 11, 295, 4, '#FFFFFF', 'opacity=".45"') + r(x0, 302, 32, 18, '#FFFFFF', 3, 'stroke="#E6D9E0" stroke-width="1"') + r(x0, 308, 32, 3, col, 0, 'opacity=".7"');
  });
  let drips = 'M816 322 L1082 322 L1082 332';
  for (let x = 1082; x > 816; x -= 19) drips += ` Q${x - 4} ${x % 2 ? 350 : 342} ${x - 9.5} 334 Q${x - 14} 338 ${x - 19} 332`;
  drips += ' L816 332 Z';
  // picolé do logo (corpo verde com contorno branco e palito)
  const popsicle = (x, y, rot, w = 16, h = 26) => `<g transform="translate(${x} ${y}) rotate(${rot})">` +
    r(-2.6, -2, 5.2, h * 0.5, '#D8B46A', 2) + r(-w / 2, -h, w, h, '#1E5E3A', w / 2, 'stroke="#FFFFFF" stroke-width="3"') + '</g>';
  const popIcon = (x, y) => popsicle(x - 5, y + 18, -38, 12, 20) + popsicle(x + 5, y + 18, 38, 12, 20);
  const coneIcon = (x, y) => p(`M${x - 9} ${y} L${x + 9} ${y} L${x} ${y + 24} Z`, '#E7B573') + line(`M${x - 6} ${y + 4} L${x + 4} ${y + 14} M${x + 6} ${y + 4} L${x - 4} ${y + 14}`, '#C98B45', 1.4) + c(x, y - 4, 10, '#FFFFFF');
  const icecream = toy('icecream',
    r(826, 276, 240, 46, '#E9F7FC', 6) + tubs + slot('piTub') + slot('piTubFront') +
    `<g class="bp-glass">${p('M826 282 L1066 282 L1066 322 L826 322 Z', '#DFF4FB', 'opacity=".28"')}${line('M842 288 L862 288 M960 288 L1000 288', '#FFFFFF', 2.5, 'opacity=".75"')}</g>` +
    r(822, 272, 248, 8, '#1E5E3A', 4) +
    r(816, 322, 266, 98, '#2E7A4E', 8) + p(drips, '#FFFFFF') + popIcon(882, 360) + coneIcon(949, 362) + popIcon(1016, 360) +
    r(816, 412, 266, 8, '#164A2D', 4), 'pop');
  const kiosk =
    r(812, 198, 268, 222, '#FFF3E4') +
    r(838, 244, 96, 46, '#5A3A2A', 6) + txt(886, 262, 'SABORES', 11, '#FFFFFF') + line('M850 272 L922 272 M850 280 L906 280', '#FFFFFF', 1.6, 'opacity=".7"') +
    r(952, 252, 112, 5, '#C98B55', 2) + [970, 994, 1018, 1042].map((x) => p(`M${x - 6} 252 L${x + 6} 252 L${x} 236 Z`, '#E7B573')).join('') +
    r(804, 190, 12, 230, '#1E5E3A', 4) + r(1078, 190, 12, 230, '#1E5E3A', 4) +
    r(794, 180, 306, 16, '#2E7A4E', 6) + awning +
    r(844, 168, 8, 14, '#164A2D') + r(1040, 168, 8, 14, '#164A2D') + slot('piKiosk') +
    // placa com o logo da Rochinha: verde-escuro, moldura branca, coração de picolés e "sorvetes" dourado
    p('M834 98 Q834 90 842 90 L902 90 Q943 50 984 90 L1046 90 Q1054 90 1054 98 L1054 172 Q1054 180 1046 180 L842 180 Q834 180 834 172 Z', '#1E5E3A') +
    p('M846 104 Q852 104 852 98 L906 98 Q943 62 980 98 L1036 98 Q1036 104 1042 104 L1042 166 Q1036 166 1036 172 L852 172 Q852 166 846 166 Z', 'none', 'stroke="#FFFFFF" stroke-width="1.8"') +
    popsicle(937, 104, -42, 17, 30) + popsicle(951, 104, 42, 17, 30) +
    `<text x="944" y="146" font-size="30" fill="#FFFFFF" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="700">Rochinha</text>` +
    `<text x="944" y="166" font-size="15" fill="#E9CF73" text-anchor="middle" font-family="Fredoka, Arial Rounded MT Bold, Arial, sans-serif" font-weight="600">sorvetes</text>` +
    slot('piCone') +
    // picolé gigante no canto do quiosque
    r(1074, 132, 9, 40, '#D8B46A', 3) + r(1060, 74, 36, 66, '#2E7A4E', 18, 'stroke="#FFFFFF" stroke-width="4"') +
    r(1066, 82, 7, 40, '#FFFFFF', 3.5, 'opacity=".35"') +
    icecream;

  const palmR = palmParts(K, 768, 352, 262, 22, 1);

  return sky + clouds + peak + condo(K) + garden + fanPalm(K, 110, 334, 190, 1) + deck +
    pool + ladderBack + slot('piLadder') + slot('piLadderFront') + ladderFront +
    parasol + slot('piUmbrella') + loungers + slot('piLounger') + cooler +
    palmR.trunk + palmR.back + slot('piPalm') + palmR.crown + donut + kiosk;
}

// ================= 13 — PRAIA =================
function praia(K) {
  const { r, c, e, p, line, slot, ctr, inside, toy, rng } = K;
  const sky = r(0, -900, W, 1100, '#A6DCF6') + r(0, 110, W, 70, '#C7EAFA');
  const clouds = cloud(K, 160, 70, 0.9, -4) + cloud(K, 520, 46, 0.75, -10) + cloud(K, 720, 104, 0.6, -2);
  const far = p('M0 172 Q140 104 300 140 Q460 98 620 138 Q800 92 1100 130 L1100 176 L0 176 Z', '#A9C2D3') +
    p('M0 174 Q60 150 140 160 Q200 146 262 168 L262 178 L0 178 Z', '#6F9C84') + p('M372 176 Q448 140 520 156 Q560 150 604 176 Z', '#7FA890') +
    p('M760 176 Q860 132 960 150 Q1040 140 1100 160 L1100 178 L760 178 Z', '#6A957E');
  let shim = '';
  [[60, 200], [230, 214], [420, 196], [700, 220], [880, 204], [1020, 232], [140, 262], [520, 272], [760, 290], [980, 276]].forEach(([x, y], i) => {
    shim += line(`M${x} ${y} h${14 + (i % 3) * 7}`, '#FFFFFF', 2.2, `opacity=".55" class="bp-shine" style="animation-delay:${(i * 0.29).toFixed(2)}s"`);
  });
  const sea = r(0, 172, W, 168, '#4FB3C9') + r(0, 172, W, 28, '#4B9FC3') + r(0, 250, W, 90, '#5CCACB', 0, 'opacity=".75"') + shim;
  // veleiro (a vela balança)
  const boat = `<g class="bp-sail">${p('M560 146 L560 222 L606 222 Z', '#FFFFFF')}${p('M554 154 L554 222 L522 222 Z', '#FFE3EC')}</g>` + line('M557 140 L557 226', '#8C6440', 3) +
    slot('prBoat') + p('M518 224 L608 224 L596 240 L530 240 Z', '#FFFFFF') + r(522, 228, 82, 4, '#FF6FA3', 2) + e(563, 243, 46, 3.5, '#FFFFFF', 'opacity=".35"');

  // beira-mar: espuma das ondas
  let foamTop = 'M0 322';
  for (let x = 0; x < W; x += 50) foamTop += ` Q${x + 25} 312 ${x + 50} 320`;
  let foam = foamTop + ' L1100 330';
  for (let x = W; x > 0; x -= 50) foam += ` Q${x - 25} 336 ${x - 50} 328`;
  foam += ' Z';
  let ripple = 'M0 300';
  for (let x = 0; x < W; x += 80) ripple += ` Q${x + 40} 292 ${x + 80} 300`;
  const shore = r(0, 318, W, 30, '#E2C68D') + `<g class="bp-wave2">${line(ripple, '#FFFFFF', 3, 'opacity=".5"')}</g>` +
    `<g class="bp-wave">${p(foam, '#FFFFFF', 'opacity=".9"')}</g>`;
  let sand = r(0, 340, W, 1200, '#F5E3B3');
  const rnd = rng(1313);
  for (let i = 0; i < 46; i++) sand += c(f1(20 + rnd() * 1060), f1(350 + rnd() * 185), f1(1.4 + rnd() * 1.6), '#E2CB90');
  [[120, 372], [300, 520], [520, 372], [880, 410], [1000, 520], [640, 528]].forEach(([x, y]) => (sand += line(`M${x - 30} ${y} Q${x} ${y - 7} ${x + 30} ${y}`, '#E9D3A0', 2.5)));

  // pedras na beira
  const rocks = slot('prRock') +
    p('M884 342 Q888 300 928 294 Q966 296 972 342 Z', '#A2A9B0') + p('M900 312 Q912 300 930 300', 'none', 'stroke="#C3C9CE" stroke-width="4" stroke-linecap="round"') +
    p('M956 346 Q962 304 1004 300 Q1048 304 1052 346 Z', '#8D949B') + p('M972 316 Q990 306 1010 306', 'none', 'stroke="#AEB4BA" stroke-width="4" stroke-linecap="round"') +
    e(1040, 346, 26, 12, '#7C838A') + e(870, 346, 18, 8, '#8D949B') +
    e(924, 344, 40, 4, '#FFFFFF', 'opacity=".7" class="bp-shine"') + e(1010, 348, 46, 4, '#FFFFFF', 'opacity=".6" class="bp-shine"');

  // coqueiro com cocos (toy)
  const palm = palmParts(K, 72, 414, 272, 60, 1.1, 1.35);
  const palmToy = toy('palmP', palm.trunk + palm.back + slot('prPalm') + palm.crown, 'boing');

  // castelo de areia em 5 etapas (o motor mostra .sc1 … .sc5)
  const S = '#E8C887';
  const D = '#D9B370';
  const crenel = (x, y, w) => {
    let s = '';
    for (let i = 0; i < 3; i++) s += r(x + i * (w / 3) + 1, y - 7, w / 3 - 4, 8, S, 1.5);
    return s;
  };
  const shell = (x, y, col) => p(`M${x - 6} ${y + 3} Q${x} ${y - 9} ${x + 6} ${y + 3} Z`, col) + line(`M${x} ${y + 3} L${x} ${y - 4} M${x - 3} ${y + 3} L${x - 2} ${y - 2} M${x + 3} ${y + 3} L${x + 2} ${y - 2}`, '#FFFFFF', 1, 'opacity=".7"');
  const castle = toy('sandcastle',
    e(390, 446, 80, 10, '#EAD29E') +
    `<g class="sc1" display="none">${p('M326 446 Q328 410 390 406 Q452 410 454 446 Z', '#E4C17E')}${p('M412 410 Q450 416 454 446 L430 446 Q432 424 412 410 Z', D)}</g>` +
    `<g class="sc2" display="none">${r(372, 366, 36, 46, S, 3)}${r(394, 366, 14, 46, D, 3)}${crenel(372, 366, 36)}${p('M384 404 L384 392 Q390 384 396 392 L396 404 Z', '#B8925A')}</g>` +
    `<g class="sc3" display="none">${r(334, 384, 28, 34, S, 3)}${crenel(334, 384, 28)}${r(418, 384, 28, 34, S, 3)}${r(436, 384, 10, 34, D, 3)}${crenel(418, 384, 28)}` +
    `${c(348, 398, 4, '#B8925A')}${c(432, 398, 4, '#B8925A')}</g>` +
    `<g class="sc4" display="none">${r(340, 410, 100, 26, S, 3)}${r(340, 410, 100, 4, '#F2D9A2', 2)}${crenel(340, 410, 33)}${crenel(374, 410, 33)}${crenel(407, 410, 33)}` +
    `${p('M380 436 L380 422 Q390 410 400 422 L400 436 Z', '#9C7A48')}${r(352, 420, 8, 8, '#B8925A', 2)}${r(420, 420, 8, 8, '#B8925A', 2)}</g>` +
    `<g class="sc5" display="none">${line('M390 366 L390 330', '#8C6440', 2.5)}${p('M391 331 L414 337 L391 345 Z', '#FF6FA3')}` +
    `${shell(356, 428, '#FFB3C7')}${shell(426, 428, '#FFFFFF')}${shell(390, 404, '#FFD9A8')}` +
    `${p(K.starPath(452, 440, 9, 4), '#FF8C42')}${c(360, 380, 2.5, '#FFFFFF')}${c(430, 380, 2.5, '#FFFFFF')}</g>` +
    // baldinho vermelho e pazinha amarela (sempre aparecem)
    p('M470 412 L500 412 L496 446 L474 446 Z', '#E5533D') + e(485, 412, 15, 4, '#C43C2B') + e(485, 411, 12, 2.6, '#E4C17E') +
    line('M472 414 Q485 396 498 414', '#C43C2B', 2) +
    line('M306 446 L322 404', '#F2B705', 4) + p('M318 404 L330 392 L334 410 Z', '#FFD23F'), 'puff');

  // baldinho azul virado (abre)
  const bucket = ctr('bucket',
    `<g class="so">${p('M584 446 L630 440 L628 414 L584 408 Z', '#4C9BE0')}${e(584, 427, 7, 19, '#3A86C8')}${e(584, 427, 4.5, 15, '#2B6EA8')}</g>` +
    inside(e(560, 444, 26, 5, '#E4C17E') + slot('prBucket')) +
    `<g class="sc">${p('M538 444 L584 444 L576 406 L546 406 Z', '#4C9BE0')}${r(534, 438, 54, 8, '#3A86C8', 3)}${p('M546 406 L556 406 L548 436 L541 436 Z', '#FFFFFF', 'opacity=".3"')}` +
    `${line('M544 412 Q561 384 578 412', '#3A86C8', 2.4)}</g>`);

  // guarda-sol listrado + canga (onde ela deita: y 452–492)
  let canopy = '';
  const bx = [644, 689, 734, 779, 824];
  const cols = ['#FF6B6B', '#FFFFFF', '#FFB84D', '#FFFFFF'];
  for (let i = 0; i < 4; i++) canopy += p(`M734 196 L${bx[i]} 262 Q${(bx[i] + bx[i + 1]) / 2} 254 ${bx[i + 1]} 262 Z`, cols[i]);
  let canga = p('M690 452 L856 452 L872 492 L676 492 Z', '#4FC3B8');
  [470, 480].forEach((y) => (canga += line(`M${f1(690 - (y - 452) * 0.35)} ${y} L${f1(856 + (y - 452) * 0.4)} ${y}`, '#FFFFFF', 3, 'opacity=".75"')));
  for (let x = 680; x <= 868; x += 9) canga += line(`M${x} 492 L${x} 499`, '#3AA99E', 1.6);
  const umbrella = toy('umbrella',
    line('M734 456 L734 200', '#EDE6DA', 5) + e(734, 266, 92, 6, '#000', 'opacity=".06"') + canopy + c(734, 194, 5, '#FF6B6B') +
    canga + r(804, 464, 34, 12, '#FFFFFF', 6) + r(812, 458, 18, 8, '#FFD23F', 4), 'tap');

  // meio enterrada na areia (slot + frente) e o montinho com a garrafa
  const mound = toy('mound',
    p('M938 480 Q980 446 1022 480 Z', '#EBD29A') + p('M990 456 Q1012 466 1022 480 L1004 480 Q1002 466 990 456 Z', '#DDBE80') +
    `<g transform="rotate(32 986 458)">${r(980, 426, 12, 34, '#5FBF8F', 4, 'opacity=".9"')}${r(982, 418, 8, 10, '#5FBF8F', 2)}${r(981, 412, 10, 8, '#C98B55', 2)}` +
    `${r(983, 434, 3, 20, '#FFFFFF', 1.5, 'opacity=".5"')}</g>` + c(966, 470, 2, '#D9B370') + c(1000, 474, 2, '#D9B370'), 'puff');

  return sky + sunToy(K, 900, 70) + clouds + far + sea + boat + shore + sand + rocks + palmToy +
    umbrella + slot('prUmbrella') + castle + bucket + slot('prSand') + slot('prSandFront') + mound;
}

export function beachOutside(K) {
  return [marina(K), piscina(K), praia(K)];
}

// ---------- esconderijos da Charllotte do lado de fora ----------
const waterPatch = (x, y, rx) => P(`M${x - rx} ${y} Q${x} ${y - 3} ${x + rx} ${y} L${x + rx} ${y + 24} L${x - rx} ${y + 24} Z`, '#5CC8E0') +
  E(x, y, rx * 0.62, 4.5, 'none', 'stroke="#E9FAFF" stroke-width="2.2" opacity=".9"') + L(`M${x - rx + 8} ${y + 12} q10 -4 20 0`, '#B8ECF7', 2.2, 'opacity=".8"');

export const BEACH_OUT_HIDEOUTS = [
  {
    room: 11, slot: 'maLancha', x: 990, y: 262, s: 0.22, pose: { arms: 'edge', legs: 'none', mouth: 'open' },
    letter: 'Vrummm! Hoje eu quis ser capitã de um barquinho bem rápido. Procure onde a água balança e tem um motor!',
    riddle: 'Vrummm! Hoje eu sou capitã de uma coisa branca de listra vermelha, que fica amarrada no píer e corre na água. 🚤',
    caption: 'Capitã da lancha', found: 'Achou! Me leva para dar uma volta na baía?',
  },
  {
    room: 11, slot: 'maBbqCab', x: 112, y: 374, s: 0.24, pose: { arms: 'up', legs: 'none', mouth: 'open', eyes: 'happy' },
    letter: 'Senti um cheirinho de pão de alho e fui me esconder pertinho do fogo... num cantinho escuro e fresquinho, atrás de duas portinhas!',
    riddle: 'Senti cheirinho de churrasco e me escondi embaixo de onde a fumaça sai, atrás de duas portinhas cinzentas. 🍖',
    caption: 'No armário da churrasqueira', found: 'Achou! Eu estava esperando o queijo coalho!',
  },
  {
    room: 11, slot: 'maBooth', x: 515, y: 238, s: 0.26, pose: { arms: 'wave', legs: 'dangle', mouth: 'open' },
    letter: 'Hoje eu virei vigia! Subi num lugar alto de onde dá para ver quem chega pelo caminho de pedrinhas.',
    riddle: 'Virei vigia! Subi no telhado de uma casinha de madeira com janela, do ladinho do portãozinho da cerca verde. 👀',
    caption: 'Vigia em cima da guarita', found: 'Achou! Daqui de cima eu vi as capivaras!',
  },
  {
    room: 12, slot: 'piTub', x: 1002, y: 314, s: 0.2, pose: { arms: 'up', legs: 'none', mouth: 'open', item: 'popsicle' },
    front: { slot: 'piTubFront', svg: R(986, 302, 32, 18, '#FFFFFF', 3, 'stroke="#E6D9E0" stroke-width="1"') + R(986, 308, 32, 3, '#B58CF2', 0, 'opacity=".7"') + C(990, 301, 4, '#B58CF2') + C(1015, 302, 4, '#B58CF2') },
    letter: 'Hoje eu quis virar sorvete! Estou bem geladinha, no meio de muitas cores e sabores. Que delícia!',
    riddle: 'Virei sabor novo! Estou geladinha numa vitrine cheia de bolas coloridas, debaixo de um toldo listrado de verde e branco. 🍦',
    caption: 'Sabor Charllotte', found: 'Achou! Sou sabor morango com magia!',
  },
  {
    room: 12, slot: 'piLadder', x: 702, y: 376, s: 0.26, pose: { arms: 'edge', legs: 'none', mouth: 'open', eyes: 'happy' },
    front: { slot: 'piLadderFront', svg: waterPatch(702, 366, 30) },
    letter: 'Que calor! Fui dar um mergulho e fiquei agarradinha numa coisa de metal brilhante para não afundar.',
    riddle: 'Que calor! Fui nadar e fiquei agarradinha em dois corrimãos prateados que levam para dentro da água azul. 🏊',
    caption: 'Mergulho na piscina', found: 'Achou! A água está uma delícia, vem!',
  },
  {
    room: 12, slot: 'piCooler', x: 160, y: 424, s: 0.22, pose: { arms: 'up', legs: 'none', mouth: 'o' },
    letter: 'Brrr! Achei um cantinho cheio de gelo e picolés para me refrescar. É só abrir a tampa!',
    riddle: 'Brrr! Achei um cantinho azul de tampa branca, cheio de gelo e picolés, do ladinho de onde a gente deita para pegar sol. 🧊',
    caption: 'Na caixa térmica', found: 'Achou! Eu ia comer só um picolezinho...',
  },
  {
    room: 13, slot: 'prBucket', x: 561, y: 446, s: 0.2, pose: { arms: 'down', legs: 'front', eyes: 'happy' },
    letter: 'Brinquei de esconde-esconde com o meu amigo caranguejo e me escondi debaixo de um brinquedo de praia!',
    riddle: 'Brinquei de esconde-esconde com o caranguejo e fiquei debaixo de um chapéu azul de plástico, que serve para carregar água e areia. 🦀',
    caption: 'Debaixo do baldinho', found: 'Achou! O caranguejo me dedurou!',
  },
  {
    room: 13, slot: 'prSand', x: 862, y: 386, s: 0.27, pose: { arms: 'up', legs: 'none', mouth: 'open', eyes: 'happy' },
    front: { slot: 'prSandFront', svg: P('M820 402 Q824 372 862 368 Q900 372 904 402 Z', '#EBD29A') + P('M876 372 Q900 380 904 402 L888 402 Q888 384 876 372 Z', '#DDBE80') + C(842, 392, 2, '#D9B370') + C(880, 396, 2, '#D9B370') + L('M900 400 L914 364', '#F2B705', 3) + P('M910 366 L920 352 L924 370 Z', '#FFD23F') },
    letter: 'Fiz uma brincadeira de praia: me enterrei na areia! Só deixei de fora a cabeça e os bracinhos.',
    riddle: 'Brinquei de virar montinho: só a cabeça e os bracinhos ficaram de fora! Procure do ladinho de uma pazinha amarela, onde as ondas não chegam. ⛱️',
    caption: 'Enterrada na areia', found: 'Achou! Me ajuda a sair? Tem areia até na orelha!',
  },
];

// ---------- chave dourada ----------
export const BEACH_OUT_KEYS = [
  { room: 11, x: 214, y: 118, rot: -10 },
  { room: 11, x: 122, y: 354, ctr: 'bbqCab' },
  { room: 12, x: 152, y: 410, ctr: 'cooler' },
  { room: 12, x: 880, y: 190, rot: 15 },
  { room: 13, x: 560, y: 430, ctr: 'bucket' },
  { room: 13, x: 1000, y: 298, rot: 20 },
];

// ---------- bagunça praiana ----------
const flip = (x, y, rot, col) => `<g transform="rotate(${rot} ${x} ${y})">${E(x, y, 9, 18, col)}${E(x, y + 2, 6, 13, '#FFFFFF', 'opacity=".35"')}${L(`M${x - 5} ${y - 8} L${x} ${y - 13} L${x + 5} ${y - 8}`, '#FFFFFF', 2.4)}</g>`;
export const BEACH_OUT_MESS = [
  { id: 'bpoFlipflops', room: 11, x: 700, y: 480, svg: flip(684, 476, -24, '#FF6FA3') + flip(718, 486, 38, '#FF6FA3') },
  { id: 'bpoTowel', room: 12, x: 560, y: 476, svg: P('M520 486 Q522 460 556 464 Q590 456 600 480 Q584 496 552 494 Q530 496 520 486 Z', '#4FC3B8') + L('M532 478 Q556 470 588 482', '#FFFFFF', 3, 'opacity=".8"') + C(604, 494, 3, '#7CC8F0') + C(612, 486, 2.2, '#7CC8F0') },
  { id: 'bpoGoggles', room: 12, x: 380, y: 488, svg: E(368, 488, 11, 8, '#5DADE2', 'stroke="#2B6EA8" stroke-width="2.5"') + E(394, 488, 11, 8, '#5DADE2', 'stroke="#2B6EA8" stroke-width="2.5"') + L('M379 488 L383 488', '#2B6EA8', 2.5) + L('M357 488 Q340 500 360 506 Q390 512 410 500 Q414 492 405 488', '#2B6EA8', 2.4) + C(364, 485, 3, '#FFFFFF', 'opacity=".6"') + C(390, 485, 3, '#FFFFFF', 'opacity=".6"') },
  { id: 'bpoShovel', room: 13, x: 240, y: 490, svg: `<g transform="rotate(-28 226 488)">${R(206, 486, 30, 4, '#3E8CC4', 2)}${P('M234 480 L250 478 L252 496 L234 494 Z', '#3E8CC4')}</g><g transform="rotate(20 262 494)">${R(244, 492, 28, 4, '#FF8C42', 2)}${P('M270 486 L282 486 L282 500 L270 500 Z', '#FF8C42')}${L('M272 500 v6 M276 500 v6 M280 500 v6', '#FF8C42', 1.6)}</g>` + E(250, 502, 26, 5, '#E4C17E') },
];
