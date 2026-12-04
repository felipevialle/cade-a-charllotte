// Viagem de carro até a casa da vó Silvana (e de volta): Rio → Ponte Rio-Niterói → Piratininga.
// Sempre no fim da tarde: céu de pôr do sol, roda gigante com neon perto do Museu do Amanhã,
// golfinhos saltando, barcas, e às vezes uma BALEIA jubarte grande que acompanha o carro.
// Toque nos golfinhos, nas barcas e na baleia para contar. "Cochilar" pula a viagem.
import { carSVG, DESTINOS } from './travel.js';

const r = (x, y, w, h, f, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''} fill="${f}" ${extra}/>`;
const c = (cx, cy, rad, f, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${f}" ${extra}/>`;
const e = (cx, cy, rx, ry, f, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const p = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const line = (d, col, w = 2, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const T = (x, y, s, size, fill, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="middle" font-family="Fredoka, Arial Rounded MT Bold, Arial, sans-serif" font-weight="700" ${extra}>${s}</text>`;
const rng = (seed) => { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
const f1 = (n) => Math.round(n * 10) / 10;
const smooth = (k) => { const u = Math.min(1, Math.max(0, k)); return u * u * (3 - 2 * u); };

export const PONTE_SECONDS = 40;
// a baleia aparece neste pedaço da viagem (no meio da ponte) e fica um tempão do lado do carro
const KW0 = 0.36;
const KW1 = 0.72;
const WATER = 372; // linha d'água da baleia (nem tão no fundo)

const NEON = ['#FF4FA3', '#3FE0FF', '#FFE45C', '#9B7BFF'];
const RADIO = ['jingle', 'deck', 'wewish', 'joy', 'godrest', 'hark', 'noel'];

const PONTE_CSS = `
.trip.ponte{background:#E98A7E}
.pn-jump{animation:pnJump var(--d,2.8s) ease-in-out infinite}
@keyframes pnJump{0%{transform:translate(-46px,34px) rotate(-52deg)}12%{transform:translate(-30px,-16px) rotate(-38deg)}25%{transform:translate(0,-46px) rotate(0deg)}38%{transform:translate(30px,-16px) rotate(38deg)}50%{transform:translate(46px,34px) rotate(56deg)}100%{transform:translate(46px,34px) rotate(56deg)}}
.pn-splash{animation:pnSplash var(--d,2.8s) ease-out infinite}
@keyframes pnSplash{0%,2%{opacity:0}5%{opacity:.9}14%{opacity:0}46%{opacity:0}50%{opacity:.9}60%{opacity:0}100%{opacity:0}}
.pn-neon{animation:pnBlink 1.4s steps(2,jump-none) infinite}
@keyframes pnBlink{50%{opacity:.3}}
.pn-spin{animation:pnSpin 36s linear infinite}
@keyframes pnSpin{to{transform:rotate(360deg)}}
.pn-gull{animation:pnGull .45s ease-in-out infinite alternate}
@keyframes pnGull{to{transform:scaleY(.4)}}
.pn-whale{cursor:pointer}
`;

// ---------- desenhos ----------
// golfinho de lado, olhando para a direita, centro na água
function dolphinSVG() {
  return p('M-30 2 Q-20 -14 6 -14 Q24 -14 34 -4 L46 -2 Q46 2 36 3 Q26 10 4 10 Q-14 10 -30 2 Z', '#7189A6') +
    p('M-6 9 Q12 12 32 3 Q22 8 4 8 Z', '#D5E0EA') + p('M-2 -13 Q2 -26 12 -26 Q8 -18 10 -13 Z', '#5F7896') +
    p('M-28 1 L-42 -8 Q-38 0 -44 8 Z', '#5F7896') + p('M8 6 L0 16 L14 8 Z', '#5F7896') +
    c(28, -5, 2, '#1B2330') + line('M36 1 Q40 2 44 0', '#3E5068', 1.4);
}
// um, dois ou três golfinhos saltando (tocáveis)
function dolphinGroup(x, y, s, n, R) {
  let g = '';
  for (let i = 0; i < n; i++) {
    const dx = i * 46;
    const dur = (2.5 + R() * 0.8).toFixed(2);
    const del = (-R() * 2.8 - i * 0.35).toFixed(2);
    g += `<g transform="translate(${f1(x + dx)} ${f1(y + i * 3)}) scale(${s.toFixed(2)})">
      <g clip-path="url(#pnAbove)"><g class="pn-jump" style="--d:${dur}s;animation-delay:${del}s">${dolphinSVG()}</g></g>
      <g class="pn-splash" style="--d:${dur}s;animation-delay:${del}s">${e(-44, 2, 12, 4, '#FFFFFF')}${e(46, 2, 12, 4, '#FFFFFF')}${c(-50, -6, 3, '#FFFFFF')}${c(52, -8, 3, '#FFFFFF')}</g>
    </g>`;
  }
  const w = (n - 1) * 46;
  return `<g class="tr-thing" data-kind="dol">${g}${c(f1(x + w / 2), f1(y - 22), 30 + w / 2, '#fff', 'fill-opacity="0"')}</g>`;
}
// a barca Rio-Niterói (catamarã branco com faixa azul)
function ferrySVG(x, y, s) {
  let win = '';
  for (let i = 0; i < 8; i++) win += r(-40 + i * 10, -13, 7, 7, '#FFD877', 2);
  return `<g class="tr-thing" data-kind="ferry"><g transform="translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(2)})">
    ${line('M-90 6 Q-74 2 -64 6 M-100 10 Q-82 6 -66 10', '#FFFFFF', 2, 'opacity=".7"')}
    ${p('M-62 0 L62 0 L54 12 L-58 12 Z', '#F6F4F0')}${r(-58, 4, 112, 3, '#2E6DB4')}
    ${r(-46, -20, 90, 20, '#FFFFFF', 4)}${win}${r(-22, -30, 42, 10, '#F1EFEA', 3)}${r(8, -40, 9, 12, '#F28C28', 2)}
  </g>${c(f1(x), f1(y - 12 * s), 50 * s + 10, '#fff', 'fill-opacity="0"')}</g>`;
}
function sailSVG(x, y, s) {
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(2)})">${p('M-26 0 L26 0 L18 8 L-20 8 Z', '#F6F4F0')}${r(-1, -54, 2.4, 54, '#8C7A6A')}
    ${p('M2 -52 L28 -4 L2 -4 Z', '#FBE3D6')}${p('M-2 -46 L-22 -4 L-2 -4 Z', '#F6C9B8')}</g>`;
}
function shipSVG(x, y, s) {
  const cols = ['#D9534F', '#3F7FBF', '#F2C14E', '#4FA36B', '#E07B39'];
  let box = '';
  for (let i = 0; i < 7; i++) box += r(-80 + i * 20, -22, 18, 14, cols[i % 5], 1) + (i % 2 ? r(-80 + i * 20, -36, 18, 14, cols[(i + 2) % 5], 1) : '');
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(2)})">${p('M-100 -8 L104 -8 L92 10 L-92 10 Z', '#3A3F4A')}${r(-96, 4, 186, 6, '#B23A3A')}
    ${box}${r(66, -40, 22, 32, '#F1EFEA', 2)}${r(70, -36, 14, 5, '#FFD877')}${r(74, -52, 6, 12, '#3A3F4A')}</g>`;
}
function isletSVG(x, y, s) {
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(2)})">${p('M-80 2 Q-50 -40 0 -44 Q50 -40 82 2 Z', '#4E7A55')}${p('M-60 2 Q-30 -28 10 -30 Q46 -26 62 2 Z', '#5E8C62')}
    ${line('M10 -30 Q14 -56 6 -74', '#6B5440', 4)}${p('M6 -74 Q-14 -80 -26 -66 Q-10 -72 6 -72 Q20 -86 34 -76 Q18 -74 6 -72 Q14 -62 22 -52 Q8 -62 6 -72 Z', '#3E7046')}</g>`;
}
function gullSVG(x, y, s) {
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(2)})"><g class="pn-gull">${line('M-12 0 Q-6 -7 0 0 Q6 -7 12 0', '#3A3550', 2.4)}</g></g>`;
}
function palmSVG(x, y, s) {
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(2)})">${line('M0 0 Q-6 -40 4 -80', '#6E5434', 7)}
    ${p('M4 -80 Q-26 -92 -46 -70 Q-22 -80 4 -78 Q-8 -104 -2 -116 Q10 -96 6 -80 Q30 -104 52 -96 Q28 -88 8 -78 Q36 -76 50 -56 Q26 -70 6 -76 Z', '#2F6B45')}</g>`;
}
function buildingSVG(x, w, h, col, R) {
  const base = 404;
  let s = r(f1(x), f1(base - h), f1(w), f1(h), col) + r(f1(x), f1(base - h), f1(w), 5, '#000', 0, 'opacity=".12"');
  for (let wy = base - h + 14; wy < base - 16; wy += 20) {
    for (let wx = x + 9; wx < x + w - 12; wx += 17) s += r(f1(wx), f1(wy), 9, 10, R() < 0.45 ? '#FFD877' : '#4A4F72', 1.5);
  }
  return s;
}
// roda gigante com luzes neon (gira devagar)
function wheelSVG(x) {
  const cy = 228;
  const rad = 118;
  let spokes = '';
  let lights = '';
  let pods = '';
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const px = Math.cos(a) * rad;
    const py = Math.sin(a) * rad;
    spokes += line(`M0 0 L${f1(px)} ${f1(py)}`, '#F3EEF5', 2);
    pods += c(f1(px), f1(py), 9, ['#FF7A9C', '#5FC7E8', '#FFD25C', '#9FD86B'][i % 4], 'stroke="#FFFFFF" stroke-width="2"');
  }
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * Math.PI * 2;
    lights += c(f1(Math.cos(a) * (rad - 12)), f1(Math.sin(a) * (rad - 12)), 2.8, NEON[i % 4], `class="pn-neon" style="animation-delay:${((i % 4) * 0.35).toFixed(2)}s"`);
  }
  const spin = `<g class="pn-spin">${c(0, 0, rad, 'none', 'stroke="#FFFFFF" stroke-width="5"')}${c(0, 0, rad - 12, 'none', 'stroke="#FF4FA3" stroke-width="2" opacity=".55"')}${spokes}${lights}${pods}</g>`;
  const legs = p(`M${x - 6} ${cy} L${x - 78} 404 L${x - 64} 404 L${x} ${cy + 14} Z`, '#E8E4EC') + p(`M${x + 6} ${cy} L${x + 78} 404 L${x + 64} 404 L${x} ${cy + 14} Z`, '#E8E4EC');
  // letreiros neon na base
  const neon = (tx, ty, s, col, size) => T(tx, ty, s, size, col, `stroke="${col}" stroke-width="5" opacity=".35"`) + T(tx, ty, s, size, '#FFFFFF', `stroke="${col}" stroke-width="1.6"`);
  const sign = `${r(x - 150, 352, 92, 38, '#2A2440', 8)}${neon(x - 104, 380, 'RIO', '#FF4FA3', 26)}${r(x + 58, 356, 96, 32, '#2A2440', 8)}${neon(x + 106, 379, '♥ ♥ ♥', '#3FE0FF', 20)}
    ${r(x - 108, 390, 4, 14, '#4A4560')}${r(x + 104, 388, 4, 16, '#4A4560')}`;
  return `${legs}<g transform="translate(${x} ${cy})">${spin}</g>${c(x, cy, 10, '#D8D2E0')}${r(x - 40, 396, 80, 8, '#CFC8D8', 3)}${sign}`;
}
// Museu do Amanhã: comprido, branco, com o teto pontudo de "barbatanas"
function museumSVG(x) {
  let fins = '';
  for (let i = -12; i <= 12; i++) {
    const fx = x + i * 22;
    const ry = 362 - (i + 12) * 1.25;
    fins += line(`M${f1(fx)} ${f1(ry)} L${f1(fx + 9)} ${f1(ry - 26 + Math.abs(i) * 1.5)}`, '#F4F1EE', 5);
  }
  return `${r(x - 320, 398, 660, 8, '#6FA8DC')}${p(`M${x - 250} 400 L${x - 250} 368 L${x + 240} 352 L${x + 240} 400 Z`, '#E7E2E2')}
    ${r(x - 230, 374, 450, 22, '#8FB4CF', 0, 'opacity=".8"')}${line(`M${x - 230} 385 L${x + 220} 385`, '#FFD877', 3, 'opacity=".9"')}
    ${fins}${p(`M${x - 340} 374 Q${x} 348 ${x + 370} 330 L${x + 370} 335 Q${x} 358 ${x - 340} 380 Z`, '#FBF8F6')}`;
}
// MAC de Niterói: o "disco voador" na pedra, com a rampa vermelha
function macSVG(x) {
  return `${p(`M${x - 170} 440 L${x - 140} 384 Q${x - 60} 364 ${x + 20} 374 Q${x + 96} 368 ${x + 156} 394 L${x + 190} 440 Z`, '#6C5B4E')}
    ${p(`M${x - 140} 386 Q${x - 60} 366 ${x + 20} 376 Q${x + 96} 370 ${x + 154} 394 Q${x + 80} 380 ${x + 20} 384 Q${x - 60} 376 ${x - 140} 390 Z`, '#6F9B5E')}
    ${e(x, 374, 92, 8, '#6FA8DC')}${r(x - 14, 330, 28, 44, '#EDEBE8')}
    ${line(`M${x - 176} 386 Q${x - 126} 378 ${x - 96} 356 Q${x - 74} 340 ${x - 44} 324`, '#D23A3A', 7)}${line(`M${x - 176} 380 Q${x - 126} 372 ${x - 96} 350 Q${x - 74} 334 ${x - 44} 318`, '#FFFFFF', 1.6, 'opacity=".8"')}
    ${p(`M${x - 112} 300 L${x + 112} 300 Q${x + 114} 310 ${x + 102} 312 L${x + 30} 336 L${x - 30} 336 L${x - 102} 312 Q${x - 114} 310 ${x - 112} 300 Z`, '#F6F4F1')}
    ${r(x - 114, 292, 228, 10, '#FFFFFF', 4)}${r(x - 98, 302, 196, 8, '#2F3A4A')}${r(x - 90, 303.5, 180, 4, '#FFD877', 0, 'opacity=".85"')}`;
}
// baleia jubarte, olhando para a direita, centro em (0,0): nadadeiras compridas e brancas
function whaleSVG() {
  return p('M-122 -4 Q-96 -18 -56 -28 Q10 -46 80 -40 Q138 -34 152 -4 Q154 4 148 8 Q136 24 90 32 Q20 42 -46 26 Q-96 14 -122 4 Z', '#2C3950') +
    line('M-100 -14 Q-60 -26 -10 -36 Q40 -42 90 -37 Q130 -32 146 -12', '#7E95B5', 3, 'opacity=".8"') +
    p('M148 8 Q136 24 90 32 Q40 38 0 30 Q50 20 100 12 Q132 8 148 6 Z', '#DCE5EE') +
    line('M60 24 Q96 20 136 10 M50 28 Q92 26 128 16 M70 30 Q100 28 120 22', '#A9B8C8', 1.4) +
    p('M-120 0 Q-138 -8 -160 -34 Q-152 -10 -146 0 Q-152 10 -160 34 Q-138 8 -120 0 Z', '#26324A') +
    p('M-150 -22 Q-146 -10 -144 -2 L-148 -4 Z M-150 22 Q-146 10 -144 2 L-148 4 Z', '#DCE5EE', 'opacity=".8"') +
    p('M-44 -30 Q-32 -50 -20 -36 Z', '#34445A') +
    p('M72 20 Q56 52 6 70 Q20 54 40 26 Z', '#E8EEF4', 'stroke="#9FB0C2" stroke-width="1.5"') +
    c(122, -22, 2.6, '#566A86') + c(108, -28, 2.6, '#566A86') + c(94, -32, 2.6, '#566A86') + c(132, -14, 2.2, '#566A86') +
    c(108, 6, 3.6, '#141A24') + c(107, 4.8, 1.2, '#FFFFFF') + line('M150 2 Q132 10 112 12', '#26344A', 1.6) +
    e(70, -40, 5, 2, '#26344A');
}
function whaleLayer() {
  const spout = `<g class="pn-spout" opacity="0" transform="translate(70 -42)">${e(-10, -26, 10, 26, '#FFFFFF', 'opacity=".85" transform="rotate(-14 -10 -26)"')}${e(10, -26, 10, 26, '#FFFFFF', 'opacity=".85" transform="rotate(14 10 -26)"')}${c(-22, -54, 4, '#FFFFFF')}${c(22, -54, 4, '#FFFFFF')}${c(0, -58, 5, '#FFFFFF')}</g>`;
  const splash = `<g class="pn-wsplash" opacity="0">${e(0, 0, 150, 16, '#FFFFFF', 'opacity=".9"')}${e(-90, -18, 26, 30, '#FFFFFF', 'opacity=".85"')}${e(90, -20, 30, 34, '#FFFFFF', 'opacity=".85"')}${e(0, -30, 34, 40, '#FFFFFF', 'opacity=".8"')}
    ${c(-130, -50, 6, '#FFFFFF')}${c(130, -60, 7, '#FFFFFF')}${c(-40, -76, 6, '#FFFFFF')}${c(60, -84, 5, '#FFFFFF')}</g>`;
  return `<g class="pn-whale" display="none">
    ${line('M-260 4 Q-220 0 -180 4 M-300 12 Q-250 8 -200 12 M-230 -2 Q-200 -5 -170 -2', '#FFFFFF', 2.4, 'class="pn-wake" opacity=".7"')}
    <g clip-path="url(#pnWhaleClip)"><g class="pn-wbody">${whaleSVG()}${spout}${e(0, -10, 160, 60, '#fff', 'fill-opacity="0"')}</g></g>
    ${e(0, 2, 170, 10, '#FFFFFF', 'opacity=".55"')}${splash}
    ${e(0, -36, 180, 70, '#fff', 'fill-opacity="0"')}
  </g>`;
}

// ---------- a paisagem ----------
function sceneStrips(toNit, R, MID, FAR, NEAR, finale) {
  const atM = (uu) => 550 + (toNit ? uu : 1 - uu) * MID;
  const atN = (uu) => 550 + (toNit ? uu : 1 - uu) * NEAR;
  const atF = (uu) => 550 + (toNit ? uu : 1 - uu) * FAR;
  const span = (a, b, at) => { const x0 = at(a); const x1 = at(b); return [Math.min(x0, x1), Math.max(x0, x1)]; };
  const B0 = 0.2;
  const B1 = 0.84;

  // ---- longe: morros (o Pão de Açúcar e o Corcovado do lado do Rio) ----
  let far = '';
  for (let x = -200; x < FAR + 1500; x += 200 + R() * 80) far += p(`M${f1(x)} 320 Q${f1(x + 120)} ${f1(250 + R() * 40)} ${f1(x + 260)} 320 Z`, '#8E7DB0');
  const rio = atF(0.02);
  const pao = rio + 260;
  far += p(`M${pao - 190} 320 Q${pao - 160} 270 ${pao - 110} 264 Q${pao - 70} 268 ${pao - 56} 320 Z`, '#6E5E96') +
    p(`M${pao - 72} 320 Q${pao - 62} 232 ${pao} 214 Q${pao + 48} 222 ${pao + 64} 320 Z`, '#6E5E96') + line(`M${pao - 112} 264 L${pao - 2} 214`, '#3A3060', 1.4) + r(pao - 58, 236, 7, 5, '#FFD877', 1);
  const cor = rio - 260;
  far += p(`M${cor - 130} 320 L${cor - 40} 200 Q${cor - 20} 168 ${cor} 164 Q${cor + 18} 170 ${cor + 32} 196 L${cor + 140} 320 Z`, '#76669E') +
    r(cor - 1.6, 142, 3.2, 22, '#F6E7DA') + r(cor - 11, 148, 22, 3.2, '#F6E7DA');
  const nit = atF(0.94);
  far += p(`M${nit - 260} 320 Q${nit - 150} 210 ${nit - 30} 236 Q${nit + 80} 200 ${nit + 240} 320 Z`, '#7A6AA4');

  // ---- meio: cidade, mar com golfinhos e barcas, Niterói ----
  let mid = '';
  const [r0, r1] = span(0, B0, atM);
  const [n0, n1] = span(B1, 1, atM);
  const land = (a, b) => p(`M${f1(a)} 440 L${f1(a)} 396 Q${f1(a + 30)} 388 ${f1(a + 60)} 392 L${f1(b - 60)} 392 Q${f1(b - 30)} 388 ${f1(b)} 396 L${f1(b)} 440 Z`, '#5E6E5A');
  const wheelX = atM(0.08);
  const museumX = atM(0.15);
  const macX = atM(0.88);
  const lagoon = span(0.93, 0.975, atM);
  // terra dos dois lados (o Rio é cidade grande; Niterói tem prédios baixos e coqueiros)
  const [rioA, rioB] = toNit ? [-400, r1] : [r0, MID + 1600];
  const [nitA, nitB] = toNit ? [n0, MID + 1600] : [-400, n1];
  mid += land(rioA, rioB) + land(nitA, nitB);
  let x = -300;
  while (x < MID + 1500) {
    const onRio = x > rioA && x < rioB - 70;
    const onNit = x > nitA + 70 && x < nitB;
    if (onRio || onNit) {
      const busy = Math.abs(x - wheelX) < 190 || Math.abs(x - museumX) < 370 || Math.abs(x - macX) < 230 || (x > lagoon[0] - 40 && x < lagoon[1] + 40);
      if (!busy) {
        const k = R();
        const city = onRio;
        if (k < (city ? 0.75 : 0.35)) {
          const w = 60 + R() * 60;
          mid += buildingSVG(x, w, (city ? 80 : 40) + R() * (city ? 140 : 60), ['#E7B8A8', '#C9B6D6', '#F2CFA0', '#B9C7DD', '#D7C2B0'][Math.floor(R() * 5)], R);
          x += w + 6 + R() * 16;
        } else {
          mid += palmSVG(x + 20, 404, 0.7 + R() * 0.3);
          x += 70 + R() * 60;
        }
        continue;
      }
      x += 60;
      continue;
    }
    // no mar (embaixo da ponte)
    const k = R();
    const y = 344 + R() * 52;
    const s = 0.55 + ((y - 344) / 52) * 0.45;
    if (k < 0.4) mid += dolphinGroup(x, y, s, 1 + Math.floor(R() * 3), R);
    else if (k < 0.52) mid += ferrySVG(x, y, s);
    else if (k < 0.66) mid += sailSVG(x, y, s);
    else if (k < 0.72) mid += shipSVG(x, 340 + R() * 10, 0.6);
    else if (k < 0.8) mid += isletSVG(x, 336 + R() * 6, 0.5 + R() * 0.3);
    else mid += gullSVG(x, 150 + R() * 110, 0.8 + R() * 0.6);
    x += 170 + R() * 120;
  }
  mid += wheelSVG(wheelX) + museumSVG(museumX) + macSVG(macX);
  // a lagoa de Piratininga, com garças
  mid += p(`M${f1(lagoon[0])} 412 Q${f1(lagoon[0] + 40)} 398 ${f1(lagoon[0] + 120)} 400 L${f1(lagoon[1] - 120)} 400 Q${f1(lagoon[1] - 40)} 398 ${f1(lagoon[1])} 412 Z`, '#5C8FC4') +
    [0.3, 0.55, 0.75].map((q) => { const gx = lagoon[0] + (lagoon[1] - lagoon[0]) * q; return `${line(`M${f1(gx)} 404 L${f1(gx)} 390 M${f1(gx + 3)} 404 L${f1(gx + 3)} 390`, '#3A3A3A', 1.4)}${e(f1(gx + 2), 384, 9, 6, '#FFFFFF')}${line(`M${f1(gx + 8)} 382 Q${f1(gx + 12)} 368 ${f1(gx + 10)} 362`, '#FFFFFF', 3)}${p(`M${f1(gx + 10)} 362 L${f1(gx + 20)} 364 L${f1(gx + 10)} 366 Z`, '#F2C14E')}`; }).join('');

  // ---- perto (do outro lado da pista): mureta da ponte, postes acesos, placas ----
  let near = '';
  const [b0, b1] = span(B0, B1, atN);
  near += r(f1(b0), 412, f1(b1 - b0), 20, '#BFC4CC') + r(f1(b0), 408, f1(b1 - b0), 6, '#DADDE2');
  for (let px = b0 + 40; px < b1; px += 260) {
    near += r(f1(px), 300, 5, 112, '#8A93A0') + line(`M${f1(px + 2)} 302 Q${f1(px + 8)} 290 ${f1(px + 26)} 292`, '#8A93A0', 4) +
      e(f1(px + 28), 295, 11, 4, '#FFD27A') + c(f1(px + 28), 300, 22, '#FFD27A', 'opacity=".22"');
  }
  for (let px = 0; px < NEAR + 1200; px += 150 + R() * 60) {
    if (px > b0 - 60 && px < b1 + 60) continue;
    near += R() < 0.45 ? palmSVG(px, 436, 0.9 + R() * 0.3) : r(f1(px), 404, 6, 34, '#FFFFFF', 2) + r(f1(px), 404, 6, 8, '#D9263D', 2);
  }
  const sign = (sx, text, col = '#2FA35F') => `<g>${r(sx - 4, 360, 8, 76, '#9AA7B4', 3)}${r(sx - 100, 326, 200, 44, col, 8, 'stroke="#FFFFFF" stroke-width="4"')}${T(sx, 355, text, 18, '#FFFFFF')}</g>`;
  const at = (u) => 550 + u * NEAR;
  if (toNit) {
    near += sign(at(0.1), 'Museu do Amanhã', '#7A5BB5') + sign(at(0.24), 'Ponte Rio-Niterói 🌉', '#2E8CB8') + sign(at(0.52), 'Niterói · 8 km') +
      sign(at(0.87), 'Bem-vindos a Niterói!', '#2E8CB8') + sign(at(0.95), 'Piratininga →') + sign(at(0.985), finale, '#D9263D');
  } else {
    near += sign(at(0.1), 'Rio de Janeiro →') + sign(at(0.2), 'Ponte Rio-Niterói 🌉', '#2E8CB8') + sign(at(0.52), 'Rio · 8 km') +
      sign(at(0.86), 'Bem-vindos ao Rio!', '#2E8CB8') + sign(at(0.985), finale, '#D9263D');
  }

  // ---- na frente: o tabuleiro da ponte, os pilares e a água lá embaixo ----
  let front = '';
  const landF = (a, b) => r(f1(a), 528, f1(b - a), 100, '#7DA866') + r(f1(a), 528, f1(b - a), 8, '#B9B2A6');
  const [fr0, fr1] = span(0, B0, atN);
  const [fn0, fn1] = span(B1, 1, atN);
  front += landF(toNit ? -400 : fr0, toNit ? fr1 : NEAR + 1600) + landF(toNit ? fn0 : -400, toNit ? NEAR + 1600 : fn1);
  // vão central (de aço, sem pilares: é por onde os navios passam)
  const [cv0, cv1] = span(0.47, 0.57, atN);
  front += r(f1(b0), 528, f1(b1 - b0), 22, '#A7AEB8') + r(f1(b0), 550, f1(b1 - b0), 8, '#7C8592');
  front += r(f1(cv0), 528, f1(cv1 - cv0), 44, '#4F6B8A') + r(f1(cv0), 528, f1(cv1 - cv0), 6, '#6F8BAA');
  for (let px = b0 + 80; px < b1 - 40; px += 420) {
    if (px > cv0 - 60 && px < cv1 + 20) continue;
    front += r(f1(px), 558, 36, 70, '#7D8794') + r(f1(px), 558, 8, 70, '#6A7380');
  }
  for (let px = b0; px < b1; px += 90 + R() * 80) front += line(`M${f1(px)} ${f1(592 + R() * 20)} q10 -4 20 0`, '#FFD9A0', 2, 'opacity=".55"');
  return { far, mid, near, front };
}

/**
 * Viagem pela ponte. opts: { from, to, look, play, playSong, stopSong, SONG_BOOK, whale, cats }
 * Devolve uma Promise com { counts, whaleShown, napped } quando a criança desce do carro.
 */
export function runPonte(opts) {
  const { from, to, look, play, playSong, stopSong, SONG_BOOK } = opts;
  const toNit = to === 'silvana';
  const dest = DESTINOS[to];
  const other = toNit ? from : to;
  const hours = 1 + ((DESTINOS[other] && DESTINOS[other].hours) || 0);
  const D = PONTE_SECONDS;
  const R = rng(toNit ? 59 : 61);
  const MID = Math.round(300 * D);
  const NEAR = Math.round(500 * D);
  const FAR = Math.round(70 * D);
  const CLOUD = Math.round(20 * D);
  const finale = toNit ? 'Casa da vovó! 🏡' : to === 'praia' ? 'Rumo à praia! 🏖️' : to === 'lucia' ? 'Botafogo →' : 'Chegamos em casa! 🏠';
  const { far, mid, near, front } = sceneStrips(toNit, R, MID, FAR, NEAR, finale);
  let clouds = '';
  for (let x = 0; x < CLOUD + 1500; x += 240) clouds += `<g opacity=".9">${e(x + 60, 70 + (x % 3) * 30, 50, 15, '#F7C6C0')}${e(x + 92, 60 + (x % 3) * 30, 30, 15, '#FBD9CF')}</g>`;
  let glint = '';
  for (let i = 0; i < 9; i++) glint += r(880 + (i % 3) * 14 - i * 3, 326 + i * 12, 70 - i * 5, 3, '#FFC07A', 2, `opacity="${(0.75 - i * 0.06).toFixed(2)}"`);
  const arriveText = toNit ? 'A vovó, o vovô, o tio Lucas e a tia Mari estão esperando. A Cereja e a Amora vieram junto! 🐾'
    : to === 'praia' ? 'Sol, mar, capivaras e sorvete! A Cereja e a Amora vieram junto. 🐾'
      : to === 'lucia' ? 'A Cereja e a Amora ficaram em casa: o Tomás ainda é muito pequenininho para gatinhos. 🐾'
        : 'Que viagem boa! A Cereja e a Amora já estão correndo pela casa. 🐾';
  const arriveTitle = toNit ? 'Chegamos na casa da vó Silvana!' : to === 'praia' ? 'Chegamos na Casa de Praia!' : to === 'lucia' ? 'Chegamos na casa da Lúcia!' : 'Chegamos em casa!';

  const el = document.createElement('div');
  el.className = 'trip ponte';
  el.innerHTML = `<style>${PONTE_CSS}</style><svg class="trip-svg" viewBox="0 0 1100 540" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id="pnSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5B5EA6"/><stop offset=".5" stop-color="#E98A7E"/><stop offset=".9" stop-color="#FFC27A"/></linearGradient>
        <linearGradient id="pnSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5C79AE"/><stop offset="1" stop-color="#2E5487"/></linearGradient>
        <clipPath id="pnAbove"><rect x="-400" y="-400" width="800" height="402"/></clipPath>
        <clipPath id="pnWhaleClip"><rect x="-600" y="-600" width="1200" height="604"/></clipPath></defs>
      ${r(0, 0, 1100, 540, 'url(#pnSky)')}
      <g transform="translate(0 -78)">
        ${c(930, 292, 70, '#FFB36B', 'opacity=".35"')}${c(930, 296, 46, '#FF9E4A')}
        <g class="pn-clouds">${clouds}</g>
        <g class="pn-far">${far}</g>
        ${r(0, 318, 1100, 124, 'url(#pnSea)')}${glint}
        <g class="pn-mid">${mid}</g>
        <g class="pn-wpos" transform="translate(1600 ${WATER})">${opts.whale ? whaleLayer() : ''}</g>
        ${r(0, 430, 1100, 100, '#5E6268')}${r(0, 430, 1100, 6, '#ECECEC')}${r(0, 522, 1100, 6, '#ECECEC')}
        <path class="pn-dash" d="M-200 478 L1300 478" stroke="#FFE066" stroke-width="6" stroke-dasharray="46 40" fill="none"/>
        <g class="pn-near">${near}</g>
        ${carSVG(look, { cats: opts.cats !== false, luggage: false })}
        ${r(0, 528, 1100, 120, '#2B5786')}
        <g class="pn-front">${front}</g>
      </g>
    </svg>
    <div class="trip-top"><span class="trip-clock"></span><span class="trip-count"></span></div>
    <div class="trip-say hidden"></div>
    <div class="trip-nap"><span>💤</span></div>
    <div class="trip-btns">
      <button class="big-btn gold" data-t="ask">🙋 Já chegamos?</button>
      <button class="big-btn blue" data-t="radio">📻 Rádio</button>
      <button class="big-btn grey" data-t="nap">😴 Cochilar</button>
    </div>
    <div class="trip-arrive hidden"><div class="trip-arrive-card"><div class="ta-icon">${dest.icon}</div><h2>${arriveTitle}</h2>
      <p>${arriveText}</p>
      <button class="big-btn red" data-t="out">🚪 Descer do carro</button></div></div>`;
  document.getElementById('app').appendChild(el);
  const $ = (s) => el.querySelector(s);
  const layers = { clouds: $('.pn-clouds'), far: $('.pn-far'), mid: $('.pn-mid'), near: $('.pn-near'), front: $('.pn-front'), dash: $('.pn-dash'), bob: $('.tr-bob') };
  const wheels = [...el.querySelectorAll('.tr-wheel')];
  const counts = { dol: 0, whale: 0, ferry: 0 };
  const clock = $('.trip-clock');
  const countEl = $('.trip-count');
  const say = $('.trip-say');
  let sayTimer = 0;
  let radioN = -1;
  let t0 = performance.now();
  let k = 0;
  let raf = 0;
  let done = false;
  let napped = false;
  let resolveFn;

  // ---- a baleia ----
  const W = opts.whale ? {
    pos: $('.pn-wpos'), g: $('.pn-whale'), body: $('.pn-wbody'), spout: $('.pn-spout'), splash: $('.pn-wsplash'),
    bT: 0, sT: 0, shown: false, told: false, autoB: false, got: false,
  } : null;
  const RIVER = ['Ainda não! 😄', 'Estamos em cima do mar! 🌊', 'Procura os golfinhos! 🐬', 'Essa ponte tem 13 quilômetros!', 'Quem vê uma baleia primeiro? 🐋', 'Olha as barcas indo para Niterói! ⛴️', 'Paciência, filhota! 😉'];
  const ASK_START = toNit ? ['Acabamos de sair! 😄', 'Olha a roda gigante! 🎡', 'Já já a gente entra na ponte!'] : ['Acabamos de sair! 😄', 'Tchau, vovó! 👋', 'Já já a gente entra na ponte!'];
  const ASK_END = toNit ? ['Falta pouquinho!', 'Já estou vendo a casa da vovó!', 'Quase lá! 🏡'] : ['Falta pouquinho!', 'Olha o Cristo lá longe!', 'Quase lá!'];

  const fmt = (h) => {
    const mins = Math.max(0, Math.round((h * 60) / 5) * 5);
    return mins >= 60 ? `${Math.floor(mins / 60)}h${String(mins % 60).padStart(2, '0')}` : `${mins} min`;
  };
  const showCounts = () => { countEl.textContent = `🐬 ${counts.dol} · 🐋 ${counts.whale} · ⛴️ ${counts.ferry}`; };
  showCounts();
  const speak = (txt, ms = 2400) => {
    clearTimeout(sayTimer);
    say.textContent = txt;
    say.classList.remove('hidden');
    sayTimer = setTimeout(() => say.classList.add('hidden'), ms);
  };
  const plus = (txt, x, y) => {
    const lab = document.createElement('div');
    lab.className = 'trip-plus';
    lab.textContent = txt;
    lab.style.left = `${x}px`;
    lab.style.top = `${y}px`;
    el.appendChild(lab);
    setTimeout(() => lab.remove(), 1000);
  };

  function whaleRender(now) {
    if (!W) return;
    const q = (k - KW0) / (KW1 - KW0);
    if (q <= 0 || q >= 0.97) { W.g.setAttribute('display', 'none'); return; }
    W.g.setAttribute('display', 'inline');
    W.shown = true;
    const x = 860 + 720 * Math.pow(1 - 2 * q, 3);
    W.pos.setAttribute('transform', `translate(${f1(x)} ${WATER})`);
    const sw = now / 1000;
    const wave = Math.sin(sw * 2);
    let dy = 6 + 12 * wave;
    let a = 4 * Math.cos(sw * 2);
    let spout = wave < -0.55 ? (-wave - 0.55) / 0.45 : 0;
    let splash = 0;
    if (q < 0.1) dy += ((0.1 - q) / 0.1) * 70; // subindo do fundo
    // o papai avisa quando ela chega perto
    if (!W.told && q > 0.2) { W.told = true; if (!napped) { speak('Papai: Olha ali, uma BALEIA! 🐋', 3200); play('sparkle'); } }
    // um salto sozinho, quando ela está bem à vista
    if (!W.autoB && q > 0.3) { W.autoB = true; if (!W.bT) W.bT = now; }
    if (W.bT) {
      const pb = (now - W.bT) / 2400;
      if (pb < 0) W.bT = 0;
      else if (pb >= 1) { W.bT = 0; W.sT = now; play('splash'); }
      else {
        dy = 30 - 196 * Math.sin(Math.PI * pb);
        a = -40 + 80 * pb;
        spout = 0;
        if (pb < 0.14) splash = 1 - pb / 0.14;
      }
    }
    if (W.sT) {
      const ps = (now - W.sT) / 700;
      if (ps >= 1 || ps < 0) W.sT = 0; else splash = Math.max(splash, 1 - ps);
    }
    // mergulho de despedida: o rabo sobe e afunda
    if (q > 0.8) {
      const pd = Math.min(1, (q - 0.8) / 0.15);
      a = 62 * smooth(pd / 0.55);
      dy = 14 + 26 * Math.min(1, pd / 0.55) + 160 * Math.max(0, (pd - 0.55) / 0.45);
      spout = 0;
      W.bT = 0;
    }
    W.body.setAttribute('transform', `translate(0 ${f1(dy)}) rotate(${f1(a)})`);
    W.spout.setAttribute('opacity', spout.toFixed(2));
    W.spout.setAttribute('transform', `translate(70 -42) scale(${(0.5 + spout * 0.6).toFixed(2)})`);
    W.splash.setAttribute('opacity', splash.toFixed(2));
    W.splash.setAttribute('transform', `scale(${(0.6 + splash * 0.5).toFixed(2)})`);
  }

  function loop(now) {
    if (render(now)) { arrive(); return; }
    raf = requestAnimationFrame(loop);
  }

  function render(now) {
    const dt = (now - t0) / 1000;
    k = Math.min(1, dt / D);
    layers.clouds.setAttribute('transform', `translate(${(-k * CLOUD).toFixed(1)} 0)`);
    layers.far.setAttribute('transform', `translate(${(-k * FAR).toFixed(1)} 0)`);
    layers.mid.setAttribute('transform', `translate(${(-k * MID).toFixed(1)} 0)`);
    layers.near.setAttribute('transform', `translate(${(-k * NEAR).toFixed(1)} 0)`);
    layers.front.setAttribute('transform', `translate(${(-k * NEAR).toFixed(1)} 0)`);
    layers.dash.setAttribute('stroke-dashoffset', (k * NEAR).toFixed(1));
    layers.bob.setAttribute('transform', `translate(0 ${(Math.sin(now / 70) * 1.4).toFixed(2)})`);
    const ang = ((k * NEAR) / (2 * Math.PI * 26)) * 360;
    wheels.forEach((w) => w.setAttribute('transform', `rotate(${ang.toFixed(0)} ${w.dataset.x} 496)`));
    whaleRender(now);
    clock.textContent = k >= 1 ? `${dest.icon} Chegamos!` : `🚗 ${dest.name} · faltam ${fmt(hours * (1 - k))}`;
    return k >= 1;
  }

  function arrive() {
    if (done) return;
    done = true;
    stopSong();
    el.classList.remove('napping');
    play('reward');
    $('.trip-btns').classList.add('hidden');
    $('.trip-arrive').classList.remove('hidden');
    setTimeout(() => finish(), 9000);
  }

  function finish() {
    if (!resolveFn) return;
    cancelAnimationFrame(raf);
    el.classList.add('bye');
    setTimeout(() => el.remove(), 380);
    const r0 = resolveFn;
    resolveFn = null;
    r0({ counts, whaleShown: !!(W && W.shown), napped });
  }

  function whaleTap(ev) {
    if (!W || done) return;
    const q = (k - KW0) / (KW1 - KW0);
    if (!W.got) {
      W.got = true;
      counts.whale += 1;
      showCounts();
      play('reward');
      speak(`🐋 Uma BALEIA jubarte! Que lindaaa! 💙`, 3200);
      plus('+1 🐋', ev.clientX, ev.clientY);
    } else play('bubble');
    // ela pula de novo (se ainda não estiver indo embora)
    if (!W.bT && q > 0.12 && q < 0.76) { W.bT = performance.now(); play('splash'); }
  }

  el.addEventListener('pointerdown', (ev) => {
    if (ev.target.closest && ev.target.closest('.pn-whale')) { whaleTap(ev); return; }
    const th = ev.target.closest && ev.target.closest('.tr-thing');
    if (th && !th.classList.contains('got')) {
      th.classList.add('got');
      const kind = th.dataset.kind;
      counts[kind] += 1;
      showCounts();
      play(kind === 'dol' ? 'squeak' : 'horn');
      plus(`+1 ${kind === 'dol' ? '🐬' : '⛴️'}`, ev.clientX, ev.clientY);
    }
  });
  el.querySelectorAll('[data-t]').forEach((b) => b.addEventListener('click', () => {
    const what = b.dataset.t;
    if (what === 'ask') {
      play('tap');
      const list = k < 0.18 ? ASK_START : k < 0.86 ? RIVER : ASK_END;
      speak(`Papai: ${list[Math.floor(Math.random() * list.length)]}`);
    } else if (what === 'radio') {
      radioN = (radioN + 1) % RADIO.length;
      const id = RADIO[radioN];
      if (SONG_BOOK[id]) { playSong(id, { gain: 0.07 }); speak(`📻 ${SONG_BOOK[id].name}`); }
    } else if (what === 'nap') {
      if (done || el.classList.contains('napping')) return;
      play('yawn');
      napped = true;
      el.classList.add('napping');
      // cochilou: a viagem passa num piscar de olhos
      const startK = k;
      const tStart = performance.now();
      cancelAnimationFrame(raf);
      const fast = (now) => {
        const q = Math.min(1, (now - tStart) / 1400);
        t0 = now - (startK + (1 - startK) * q) * D * 1000;
        if (render(now) || q >= 1) { arrive(); return; }
        raf = requestAnimationFrame(fast);
      };
      raf = requestAnimationFrame(fast);
    } else if (what === 'out') {
      play('tap');
      finish();
    }
  }));
  play('beep');
  raf = requestAnimationFrame(loop);
  return new Promise((resolve) => { resolveFn = resolve; });
}
