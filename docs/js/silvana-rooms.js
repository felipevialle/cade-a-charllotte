// Casa da vó Silvana (Piratininga, Niterói) — 18 frente (varanda e jardim), 19 sala, 20 churrasqueira (com a barraca de chá), 21 piscina.
// Desenho original inspirado nas fotos da família (sem pessoas: os moradores são personagens animados à parte, em silvana.js).
// K = kit de desenho do art.js. Coordenadas locais do cômodo (0..1100 x 0..540). FLOOR = 330. Este arquivo NÃO importa o art.js.

const f1 = (v) => (Math.round(v * 10) / 10).toString();
const R = (x, y, w, h, f, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''} fill="${f}" ${extra}/>`;
const C = (cx, cy, rad, f, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${f}" ${extra}/>`;
const E = (cx, cy, rx, ry, f, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const P = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const L = (d, col, w = 2, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

export const SV = { FRENTE: 18, SALA: 19, CHURRAS: 20, PISCINA: 21 };
// piscina (coordenadas do cômodo da piscina): mesmo formato da piscina da praia (fundo em yb, borda da frente em yf)
export const SV_POOL = { yb: 352, yf: 420, xb0: 250, xb1: 750, xf0: 230, xf1: 770 };

// escada caracol branca da sala: degraus em leque em volta de um poste, vistos um pouco de cima (sq achata o círculo)
const ST = { cx: 548, R: 72, y0: 424, rise: 26, n: 13, step: 46, start: -110, sq: 0.3, rail: 52 };
const stAng = (i) => ((ST.start + i * ST.step) * Math.PI) / 180;
const stPt = (ang, rad, y) => [ST.cx + Math.cos(ang) * rad, y + Math.sin(ang) * rad * ST.sq];
const STAIR = Array.from({ length: ST.n }, (_, i) => ({ i, a: stAng(i), y: ST.y0 - i * ST.rise, front: Math.sin(stAng(i)) > 0.05 }));

// ---------- ajudantes ----------
// linhas de perspectiva do piso, cortadas na borda do cômodo (senão invadem o cômodo do lado)
function persp(K, yTop, yBot, step, n, k, col, w = 1.6) {
  let s = '';
  for (let j = -n; j <= n; j++) {
    const x = 550 + j * step;
    const dx = (x - 550) * (k - 1);
    let t0 = 0;
    let t1 = 1;
    if (dx) {
      const ta = (0 - x) / dx;
      const tb = (1100 - x) / dx;
      t0 = Math.max(0, Math.min(ta, tb));
      t1 = Math.min(1, Math.max(ta, tb));
    } else if (x < 0 || x > 1100) continue;
    if (x >= 0 && x <= 1100) t0 = 0;
    if (t1 <= t0) continue;
    s += K.line(`M${f1(x + dx * t0)} ${f1(yTop + (yBot - yTop) * t0)} L${f1(x + dx * t1)} ${f1(yTop + (yBot - yTop) * t1)}`, col, w);
  }
  return s;
}
function cloud(K, x, y, s = 1, delay = 0) {
  const { c, e } = K;
  return `<g class="sv-cloud" style="animation-delay:${delay}s"><g transform="translate(${x} ${y}) scale(${s})">` +
    e(2, 6, 46, 9, '#E6F3FB') + e(0, 0, 46, 15, '#FFFFFF') + c(-20, -8, 16, '#FFFFFF') + c(6, -15, 21, '#FFFFFF') + c(30, -5, 14, '#FFFFFF') + '</g></g>';
}
// trançado de vime/palha (listras tracejadas que parecem a trama)
function weave(K, x, y, w, h, base, col, rx = 6) {
  let s = K.r(x, y, w, h, base, rx);
  for (let yy = y + 4, k = 0; yy < y + h - 2; yy += 5, k++) s += K.line(`M${x + 3} ${yy} L${x + w - 3} ${yy}`, col, 2, `stroke-dasharray="5 3" stroke-dashoffset="${k % 2 ? 4 : 0}" opacity=".85"`);
  return s;
}
// folha de samambaia: talo curvo com folhinhas dos dois lados
function frond(K, x0, y0, qx, qy, x1, y1, col, n = 9, size = 7) {
  const { e, line } = K;
  let s = line(`M${x0} ${y0} Q${qx} ${qy} ${x1} ${y1}`, col, 2);
  for (let i = 1; i <= n; i++) {
    const t = i / (n + 1);
    const x = (1 - t) * (1 - t) * x0 + 2 * t * (1 - t) * qx + t * t * x1;
    const y = (1 - t) * (1 - t) * y0 + 2 * t * (1 - t) * qy + t * t * y1;
    const dx = 2 * (1 - t) * (qx - x0) + 2 * t * (x1 - qx);
    const dy = 2 * (1 - t) * (qy - y0) + 2 * t * (y1 - qy);
    const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
    const sz = size * (1 - t * 0.45);
    s += e(f1(x), f1(y), f1(sz), f1(sz * 0.36), col, `transform="rotate(${f1(ang + 55)} ${f1(x)} ${f1(y)})"`) +
      e(f1(x), f1(y), f1(sz), f1(sz * 0.36), col, `transform="rotate(${f1(ang - 55)} ${f1(x)} ${f1(y)})"`);
  }
  return s;
}
// moita de pingo-de-ouro (folhinhas verde-amarelas)
function shrub(K, cx, cy, w, h, seed, part = 'all') {
  const rnd = K.rng(seed);
  const COLS = ['#B9D43A', '#A4C62F', '#CBE04F', '#93B52A', '#D8EA6A'];
  let s = '';
  for (let i = 0; i < 70; i++) {
    const a = rnd() * Math.PI;
    const rr = Math.sqrt(rnd());
    const x = cx + Math.cos(a) * rr * w * 0.5;
    const y = cy - Math.sin(a) * rr * h + h * 0.15;
    const front = y > cy - h * 0.25;
    if ((part === 'back' && front) || (part === 'front' && !front)) continue;
    s += K.c(f1(x), f1(y), f1(9 + rnd() * 9), COLS[i % COLS.length]);
  }
  return s;
}
// arandela preta de lanterna (luz amarelinha)
function sconce(K, x, y) {
  const { r, p, line } = K;
  return line(`M${x - 16} ${y - 26} L${x} ${y - 26} L${x} ${y - 18}`, '#1F1F22', 3) + r(x - 20, y - 31, 6, 12, '#1F1F22', 2) +
    p(`M${x - 13} ${y - 18} L${x + 13} ${y - 18} L${x} ${y - 29} Z`, '#1F1F22') +
    p(`M${x - 10} ${y - 18} L${x + 10} ${y - 18} L${x + 7} ${y + 12} L${x - 7} ${y + 12} Z`, '#FFF0C2', 'stroke="#1F1F22" stroke-width="2.4"') +
    line(`M${x} ${y - 18} L${x} ${y + 12}`, '#1F1F22', 1.4) + r(x - 8, y + 12, 16, 4, '#1F1F22', 1.5);
}
// cadeira de vime escura da varanda (de frente): encosto redondo, almofadas listradas
function wickerChair(K, x, y, back = '#3E6FA6') {
  const { r, p, e, line } = K;
  let s = e(x, y + 2, 54, 7, '#000', 'opacity=".12"');
  s += r(x - 44, y - 56, 8, 56, '#2E2018', 3) + r(x + 36, y - 56, 8, 56, '#2E2018', 3);
  s += p(`M${x - 50} ${y - 64} Q${x - 56} ${y - 160} ${x} ${y - 162} Q${x + 56} ${y - 160} ${x + 50} ${y - 64} Z`, '#3B2A1F');
  for (let k = 0; k < 9; k++) {
    const yy = y - 72 - k * 10;
    const w = 46 - Math.max(0, k - 5) * 7;
    s += line(`M${x - w} ${yy} Q${x} ${yy - 6} ${x + w} ${yy}`, '#5A4130', 2, 'stroke-dasharray="5 3" opacity=".9"');
  }
  // almofada do encosto + almofada do assento (listras azuis e brancas)
  s += r(x - 34, y - 136, 68, 54, back, 16);
  for (let i = 0; i < 4; i++) s += r(x - 26 + i * 15, y - 132, 6, 46, '#FFFFFF', 3, 'opacity=".35"');
  s += r(x - 52, y - 82, 104, 24, '#3B2A1F', 10);
  let cus = r(x - 46, y - 92, 92, 20, '#FFFFFF', 9);
  for (let i = 0; i < 6; i++) cus += r(x - 40 + i * 15, y - 90, 6, 16, '#2F5E99', 2);
  s += cus;
  // braços curvos
  s += line(`M${x - 50} ${y - 64} Q${x - 62} ${y - 96} ${x - 46} ${y - 112}`, '#2E2018', 9) + line(`M${x + 50} ${y - 64} Q${x + 62} ${y - 96} ${x + 46} ${y - 112}`, '#2E2018', 9);
  s += r(x - 48, y - 60, 96, 14, '#3B2A1F', 5) + line(`M${x - 44} ${y - 53} L${x + 44} ${y - 53}`, '#5A4130', 2, 'stroke-dasharray="4 3"');
  return s;
}
// cadeira de junco com assento bege (a da mesa de jantar), de lado. dir = 1: encosto à esquerda
function rattanChair(K, x, y, dir = 1, cushion = '#E8DCC2', green = false) {
  const { r, p, e, line } = K;
  const X = (dx) => x + dx * dir;
  let s = e(x, y + 2, 40, 6, '#000', 'opacity=".1"');
  s += line(`M${X(-24)} ${y} Q${X(-30)} ${y - 30} ${X(-26)} ${y - 54}`, '#4A3020', 6) + line(`M${X(26)} ${y} Q${X(32)} ${y - 30} ${X(24)} ${y - 54}`, '#4A3020', 6);
  s += line(`M${X(-26)} ${y - 18} Q${x} ${y - 26} ${X(28)} ${y - 18}`, '#6B4A33', 3);
  // encosto trançado (alto, um pouco inclinado)
  s += p(`M${X(-30)} ${y - 60} L${X(-40)} ${y - 176} Q${X(-34)} ${y - 188} ${X(-18)} ${y - 182} L${X(-6)} ${y - 62} Z`, '#4A3020');
  for (let k = 0; k < 11; k++) s += line(`M${X(-36 + k * 0.4)} ${y - 70 - k * 10} L${X(-12 - k * 0.6)} ${y - 70 - k * 10}`, '#7A5638', 2, 'stroke-dasharray="3 2"');
  if (green) s += r(Math.min(X(-40), X(-6)) + 2, y - 168, 30, 70, '#5E7B49', 9) + [[0, 0], [0, 22], [0, 44]].map(([dx, dy]) => K.c(Math.min(X(-40), X(-6)) + 17 + dx, y - 152 + dy, 2.2, '#4A6338')).join('');
  // assento com almofada bege
  s += r(x - 38, y - 64, 76, 14, '#5A3D27', 6) + r(x - 36, y - 78, 72, 18, cushion, 8) + line(`M${x - 30} ${y - 70} L${x + 30} ${y - 70}`, '#D2C1A1', 1.5, 'stroke-dasharray="3 3"');
  // braço
  s += line(`M${X(-28)} ${y - 108} Q${X(10)} ${y - 112} ${X(30)} ${y - 66}`, '#4A3020', 6) + line(`M${X(-28)} ${y - 108} Q${X(10)} ${y - 112} ${X(30)} ${y - 66}`, '#8A6440', 2, 'stroke-dasharray="4 4"');
  return s;
}
// taça de pé preto (da barraca de chá)
function blackGlass(K, x, y, fill = '') {
  const { e, p, line } = K;
  return e(x, y - 1, 9, 2.6, '#1E1E22') + line(`M${x} ${y - 2} L${x} ${y - 22}`, '#1E1E22', 2.4) +
    (fill ? p(`M${x - 9} ${y - 34} Q${x - 8} ${y - 23} ${x} ${y - 22} Q${x + 8} ${y - 23} ${x + 9} ${y - 34} Z`, fill, 'opacity=".9"') : '') +
    p(`M${x - 11} ${y - 50} Q${x - 12} ${y - 23} ${x} ${y - 22} Q${x + 12} ${y - 23} ${x + 11} ${y - 50} Z`, '#EAF4F7', 'opacity=".45" stroke="#B9CDD6" stroke-width="1.2"') +
    line(`M${x - 7} ${y - 46} Q${x - 8} ${y - 36} ${x - 5} ${y - 28}`, '#FFFFFF', 1.6, 'opacity=".9"');
}

// ======================= 18 — FRENTE (varanda e jardim) =======================
function frente(K) {
  const { r, c, e, p, line, slot, toy, plant, rng } = K;

  // ---- céu, casa do vizinho e muro salmão (lado esquerdo) ----
  const sky = r(0, -900, 1100, 1240, '#AEE0F6') + cloud(K, 80, 34, 0.5) + cloud(K, 176, 84, 0.36, -7);
  const neighbor = r(0, 44, 230, 96, '#F4F1EA') + r(0, 38, 230, 8, '#D9D3C8') + r(26, 70, 46, 32, '#BFD8E6', 2) + r(118, 70, 46, 32, '#BFD8E6', 2) +
    r(0, 128, 230, 202, '#DE8B6C') + r(0, 120, 230, 10, '#C9755A', 2) + r(54, 168, 16, 24, '#F7F5EF', 3) + c(62, 164, 6, '#FFF6D6');
  let gate = r(30, 236, 160, 6, '#5E3E26', 2) + r(30, 292, 160, 6, '#5E3E26', 2);
  for (let x = 34; x < 186; x += 15) gate += r(x, 230, 10, 100, '#6E4A2E', 2) + r(x, 230, 3, 100, '#83593A', 1);

  // ---- parede da casa (creme), janela, arandelas, porta de entrada ----
  let wall = r(220, 96, 880, 234, '#F1E8D6');
  const rw = rng(1818);
  for (let i = 0; i < 40; i++) wall += e(f1(230 + rw() * 860), f1(110 + rw() * 210), f1(10 + rw() * 30), f1(5 + rw() * 12), '#E4D8C2', `opacity="${(0.25 + rw() * 0.3).toFixed(2)}"`);
  let stoneBand = r(700, 296, 400, 34, '#D2C8B6');
  for (let x = 704; x < 1096; x += 46) stoneBand += line(`M${x} 297 L${x} 329`, '#BDB29E', 1.4);
  stoneBand += line('M700 312 L1100 312', '#BDB29E', 1.4);
  const win = r(482, 144, 236, 162, '#6B4630', 4) + r(492, 154, 216, 142, '#2E2620') +
    p('M494 156 Q532 150 552 156 L548 294 L494 294 Z', '#E8DCC0') + p('M706 156 Q668 150 648 156 L652 294 L706 294 Z', '#E8DCC0') +
    line('M508 160 L506 292 M522 160 L522 292 M536 160 L538 292 M692 160 L694 292 M678 160 L678 292 M664 160 L662 292', '#D6C7A6', 2) +
    r(552, 160, 96, 134, '#4A3B2E', 0, 'opacity=".55"') + p('M558 162 L592 162 L558 220 Z', '#FFFFFF', 'opacity=".12"') +
    r(596, 154, 8, 142, '#6B4630') + r(492, 222, 216, 6, '#6B4630') + r(476, 300, 248, 10, '#E2D6C0', 3) + r(476, 308, 248, 3, '#000', 0, 'opacity=".08"');
  let doorF = r(840, 124, 130, 206, '#5A3A24', 3) + r(850, 134, 110, 196, '#8A5A36');
  for (let x = 856; x < 958; x += 17) doorF += r(x, 138, 3, 188, '#6E4628', 1);
  doorF += c(944, 236, 5, '#C9A24A') + r(940, 242, 8, 3, '#C9A24A', 1) + r(850, 134, 110, 6, '#000', 0, 'opacity=".12"');
  // vasinho branco de parede
  const wallPot = line('M786 206 Q780 186 768 178 M792 206 Q794 182 806 172 M790 206 Q786 190 790 176', '#4E8A45', 3) +
    e(770, 180, 9, 4, '#5FA552', 'transform="rotate(-30 770 180)"') + e(806, 174, 9, 4, '#5FA552', 'transform="rotate(30 806 174)"') + e(790, 174, 8, 4, '#6DB35F', 'transform="rotate(-80 790 174)"') +
    p('M772 204 L808 204 L804 232 L776 232 Z', '#F3F0EA', 'stroke="#D8D1C2" stroke-width="1.5"') + line('M778 216 Q790 222 802 216', '#9AB6D6', 1.5);

  // ---- piso da varanda (cerâmica clara), degrau e jardim ----
  let floor = r(0, 330, 1100, 132, '#E7E1D5');
  [352, 380, 416].forEach((y) => (floor += line(`M0 ${y} L1100 ${y}`, '#D3CBBC', 1.6)));
  floor += persp(K, 330, 460, 92, 8, 1.35, '#D3CBBC');
  floor += r(0, 330, 1100, 5, '#000', 0, 'opacity=".05"');
  const mat = p('M852 336 L958 336 L966 350 L844 350 Z', '#8C6B4A') + line('M858 343 L952 343', '#A88660', 2, 'stroke-dasharray="4 3"');
  const step = r(0, 458, 1100, 8, '#F0EBE2') + r(0, 466, 1100, 12, '#C8BFAF') + r(0, 476, 1100, 3, '#000', 0, 'opacity=".1"');
  let garden = r(0, 478, 1100, 1100, '#7CB35A');
  const rg = rng(1188);
  for (let i = 0; i < 60; i++) { const x = rg() * 1100; const y = 484 + rg() * 56; garden += line(`M${f1(x)} ${f1(y)} l2 -7 M${f1(x + 4)} ${f1(y)} l-1 -6`, '#5E9A45', 1.4, 'opacity=".7"'); }
  // caminho de pedras até a varanda
  const FL = ['#BDB7AA', '#ABA597', '#C7C1B4'];
  let path = '';
  [[548, 488, 40, 9], [616, 486, 34, 8], [532, 508, 44, 11], [606, 510, 40, 11], [520, 532, 50, 13], [602, 534, 48, 13], [676, 500, 26, 9], [664, 528, 32, 12]].forEach(([x, y, w, h], i) => {
    path += e(x + 2, y + 3, w, h, '#000', 'opacity=".12"') + e(x, y, w, h, FL[i % 3]) + line(`M${x - w * 0.5} ${y - 2} q${w * 0.3} -3 ${w * 0.6} 1`, '#D6D1C5', 1.6, 'opacity=".8"');
  });

  // ---- vasos, cadeiras de vime, mesinha ----
  const pots = plant(330, 432, 0.72, '#35363B') + plant(410, 434, 0.56, '#F2EFE8');
  // a da esquerda dá para sentar; na da direita a Charllotte às vezes se esconde
  const chairs = toy('cadeiraV', wickerChair(K, 528, 430), 'boing') + wickerChair(K, 712, 430, '#2D4F7A');
  const sideTable = e(620, 432, 32, 5, '#000', 'opacity=".1"') + r(616, 372, 8, 58, '#5A3A24', 2) + e(620, 372, 30, 7, '#7A5236') + e(620, 369, 30, 7, '#8E6340') +
    p('M608 368 L632 368 L629 352 L611 352 Z', '#C9734A') + e(612, 346, 8, 4, '#5FA552', 'transform="rotate(-35 612 346)"') + e(628, 344, 9, 4, '#4E9447', 'transform="rotate(30 628 344)"') + e(620, 340, 7, 4, '#6DB35F', 'transform="rotate(-85 620 340)"');

  // ---- orelha-de-elefante no vaso grande (canto direito) ----
  const leaf = (x, y, rot, s, col) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">` +
    p('M0 0 Q-34 -18 -30 -62 Q-14 -86 0 -64 Q14 -86 30 -62 Q34 -18 0 0 Z', col) + line('M0 -4 L0 -70 M0 -30 L-18 -50 M0 -30 L18 -50 M0 -14 L-20 -24 M0 -14 L20 -24', '#2E6A33', 1.6, 'opacity=".55"') + '</g>';
  const bigPlant = toy('orelha',
    line('M1046 380 Q1030 320 1004 270 M1050 380 Q1052 300 1046 236 M1054 380 Q1074 320 1090 280', '#3E7A3A', 5) +
    leaf(1004, 272, -40, 1, '#3F8E46') + leaf(1090, 282, 38, 0.95, '#4A9A4E') + leaf(1046, 238, -6, 1.15, '#378040') + leaf(1028, 312, -70, 0.7, '#4A9A4E') +
    e(1050, 432, 46, 6, '#000', 'opacity=".12"') + p('M1010 376 L1090 376 L1082 430 L1018 430 Z', '#2E2E33') + r(1006, 370, 88, 10, '#3E3E44', 4), 'boing');

  // ---- samambaia pendurada na viga (a Charllotte pode estar dentro do vaso) ----
  const G1 = '#4E9A45';
  const G2 = '#3E8A3A';
  const fernBack = frond(K, 372, 150, 340, 120, 318, 132, G2, 8, 7) + frond(K, 388, 150, 420, 118, 446, 128, G2, 8, 7) + frond(K, 380, 148, 376, 120, 384, 104, G1, 7, 6);
  const fernFront = frond(K, 362, 154, 330, 168, 318, 236, G1, 10, 8) + frond(K, 398, 154, 432, 170, 442, 238, G1, 10, 8) +
    frond(K, 370, 158, 350, 190, 352, 262, G2, 10, 8) + frond(K, 390, 158, 414, 196, 408, 258, G2, 10, 8) + frond(K, 366, 152, 318, 150, 292, 194, G1, 9, 7) + frond(K, 394, 152, 444, 148, 470, 190, G1, 9, 7);
  const fern = toy('samambaia',
    line('M380 100 L356 150 M380 100 L404 150 M380 100 L380 150', '#8C8C90', 1.4) + fernBack + slot('svSamambaia') +
    p('M352 150 L408 150 L400 176 Q380 184 360 176 Z', '#B8683E') + r(348, 145, 64, 9, '#C97A4E', 3) + fernFront, 'boing');

  // ---- telhado da varanda: telhas por baixo, caibros, beiral de telha colonial, viga escura e o pilar ----
  let roof = r(220, -900, 880, 966, '#C9774A');
  for (let x = 230; x < 1100; x += 42) roof += r(x, -900, 10, 966, '#7A4A2C') + r(x + 10, -900, 3, 966, '#000', 0, 'opacity=".12"');
  roof += r(214, 58, 890, 8, '#A9532F');
  for (let x = 214; x < 1104; x += 22) roof += p(`M${x} 64 Q${x + 11} 82 ${x + 22} 64 Z`, '#B65E38') + line(`M${x + 5} 67 Q${x + 11} 76 ${x + 17} 67`, '#D98A5E', 2);
  const beam = r(220, 82, 880, 18, '#4E321F', 2) + r(220, 82, 880, 4, '#6A4630') + r(220, 98, 880, 4, '#000', 0, 'opacity=".12"');
  let bulbs = '';
  let wire = 'M226 102';
  for (let k = 0; k < 6; k++) {
    const x0 = 226 + k * 148;
    wire += ` Q${x0 + 74} 116 ${x0 + 148} 102`;
    [0.25, 0.5, 0.75].forEach((t) => {
      const x = x0 + 148 * t;
      const y = 102 + 28 * t * (1 - t);
      if (x < 1096) bulbs += line(`M${f1(x)} ${f1(y)} L${f1(x)} ${f1(y + 5)}`, '#F4F4F0', 2) + `<ellipse class="bulb" cx="${f1(x)}" cy="${f1(y + 10)}" rx="3.4" ry="5" fill="${['#FFE27A', '#FFF6D6', '#FFD45C'][(k + Math.round(t * 4)) % 3]}" style="animation-delay:${((k * 3 + t * 4) * 0.13).toFixed(2)}s"/>`;
    });
  }
  const lights = toy('lights', line(wire, '#F4F4F0', 1.6) + bulbs, 'click', 'lights-on');
  const post = r(282, 98, 22, 364, '#5A3A26') + r(282, 98, 5, 364, '#71492F') + r(300, 98, 4, 364, '#000', 0, 'opacity=".15"') + r(277, 450, 32, 12, '#4A2E1E', 2);

  // ---- moitas de pingo-de-ouro na frente (a da direita esconde a Charllotte às vezes) ----
  const shrubL = shrub(K, 150, 520, 330, 66, 77);
  const shrubR = shrub(K, 930, 516, 330, 70, 99, 'back') + slot('svArbusto') + shrub(K, 930, 516, 330, 70, 99, 'front');

  return sky + neighbor + gate + wall + stoneBand + win + sconce(K, 446, 168) + sconce(K, 756, 168) + doorF + wallPot +
    floor + mat + step + garden + path + pots + chairs + slot('svCadeira') + sideTable + bigPlant + post +
    roof + beam + lights + fern + shrubL + shrubR;
}

// ======================= 19 — SALA (jantar, escada caracol, aparador) =======================
function sala(K) {
  const { r, c, e, p, line, slot, ctr, inside, toy, rng } = K;
  const fy = (x) => 40 + (x / 1100) * 78; // linha do forro inclinado

  // ---- paredes claras e forro de madeira inclinado (pé-direito alto) ----
  let wall = r(0, -900, 1100, 1230, '#F6F1E7');
  const rw = rng(1919);
  for (let i = 0; i < 30; i++) wall += e(f1(rw() * 1100), f1(130 + rw() * 190), f1(20 + rw() * 40), f1(8 + rw() * 14), '#EFE7D8', 'opacity=".5"');
  let ceil = p('M0 -900 L1100 -900 L1100 118 L0 40 Z', '#BB8B5C');
  for (let k = 1; k < 10; k++) ceil += line(`M0 ${40 - k * 12} L1100 ${118 - k * 12}`, '#A37549', 2);
  [170, 400, 700, 940].forEach((x) => (ceil += p(`M${x - 11} -900 L${x + 11} -900 L${x + 11} ${f1(fy(x) + 4)} L${x - 11} ${f1(fy(x) + 3)} Z`, '#7E5534') + r(x - 11, -900, 4, 900 + fy(x), '#9A6C44', 0, 'opacity=".5"')));
  // buraco da escada no forro (lá em cima é surpresa!)
  const hx0 = 486;
  const hx1 = 616;
  ceil += p(`M${hx0} ${f1(fy(hx0) - 40)} L${hx1} ${f1(fy(hx1) - 40)} L${hx1} ${f1(fy(hx1))} L${hx0} ${f1(fy(hx0))} Z`, '#4A3528');
  for (let x = hx0 + 8; x < hx1; x += 12) ceil += line(`M${x} ${f1(fy(x) - 36)} L${x} ${f1(fy(x) - 12)}`, '#F4F4F0', 2.4);
  ceil += line(`M${hx0} ${f1(fy(hx0) - 36)} L${hx1} ${f1(fy(hx1) - 36)}`, '#F4F4F0', 3);
  ceil += p('M0 34 L1100 112 L1100 126 L0 48 Z', '#8A5E3A') + p('M0 48 L1100 126 L1100 130 L0 52 Z', '#000', 'opacity=".08"');

  // ---- piso de porcelanato claro ----
  let floor = r(0, 330, 1100, 1200, '#EEEAE2');
  [354, 386, 430, 492].forEach((y) => (floor += line(`M0 ${y} L1100 ${y}`, '#DCD6CC', 2)));
  floor += persp(K, 330, 540, 110, 8, 1.6, '#DCD6CC', 2);
  floor += e(560, 444, 280, 46, '#FFFFFF', 'opacity=".35"') + r(0, 318, 1100, 12, '#E8E0D2') + r(0, 330, 1100, 4, '#000', 0, 'opacity=".05"');

  // ---- porta de madeira da entrada (vem da varanda) ----
  let doorS = r(14, 120, 124, 210, '#4E3220', 3) + r(24, 130, 104, 200, '#7A4E2E');
  for (let x = 30; x < 126; x += 16) doorS += r(x, 134, 3, 192, '#5E3A22');
  doorS += c(116, 236, 5, '#C9A24A') + r(24, 130, 104, 5, '#000', 0, 'opacity=".12"');

  // ---- espelho com moldura de madeira de demolição (pastilhas coloridas) ----
  const MOS = ['#8E5A3A', '#C98B5A', '#5F7A86', '#A4532F', '#7E8B5C', '#B9875A', '#6A4A3A'];
  const rm = rng(1990);
  let mirror = r(160, 110, 228, 180, '#5E2A20', 4) + r(160, 110, 228, 4, '#7A3A2C', 2);
  for (let x = 166; x < 380; x += 12) mirror += r(x, 116, 10, 10, MOS[Math.floor(rm() * MOS.length)], 1) + r(x, 274, 10, 10, MOS[Math.floor(rm() * MOS.length)], 1);
  for (let y = 128; y < 272; y += 12) mirror += r(165, y, 10, 10, MOS[Math.floor(rm() * MOS.length)], 1) + r(373, y, 10, 10, MOS[Math.floor(rm() * MOS.length)], 1);
  // reflexo: a parede de madeira da sala de TV
  let refl = r(178, 128, 192, 144, '#A9784A');
  for (let x = 184; x < 370; x += 22) refl += r(x, 128, 2, 144, '#8E6038', 0, 'opacity=".7"');
  refl += r(228, 166, 92, 54, '#1A1A1E', 3) + r(232, 170, 84, 46, '#2A2E36', 2) + r(208, 178, 12, 20, '#222226', 2) + r(328, 178, 12, 20, '#222226', 2) +
    r(212, 236, 128, 12, '#5A3A24', 2) + c(236, 230, 4, '#FF6B8A', 'opacity=".8"') + r(178, 250, 192, 22, '#EDE6DA', 0, 'opacity=".5"');
  mirror += refl + p('M182 132 L236 132 L182 214 Z', '#FFFFFF', 'opacity=".22"') + p('M300 132 L320 132 L262 270 L242 270 Z', '#FFFFFF', 'opacity=".12"') +
    r(178, 128, 192, 144, 'none', 0, 'stroke="#000" stroke-opacity=".15" stroke-width="3"') + slot('svEspelho');

  // ---- aparador de madeira de demolição, cestos de palha com pufes de retalhos ----
  const PL = ['#A26A42', '#C79A68', '#8A5A38', '#B88152', '#7E7458', '#9C6A44'];
  let apar = r(150, 296, 240, 16, '#6E3E26', 3);
  for (let x = 154, i = 0; x < 386; x += 29, i++) apar += r(x, 297, 27, 8, PL[i % PL.length], 1) + (i % 3 === 0 ? r(x + 6, 299, 10, 3, '#5FA7A0', 1, 'opacity=".6"') : '');
  apar += r(150, 310, 18, 120, '#6E3E26', 2) + r(372, 310, 18, 120, '#6E3E26', 2) + r(168, 310, 204, 10, '#5E3420') + r(150, 310, 4, 120, '#8A5236');
  const patch = (x, y, rot = 0) => {
    const rp = rng(x * 7 + 3);
    const PC = ['#7A2E3A', '#C9A24A', '#2E6B6A', '#5B3A6E', '#B5533D', '#2F4F8A'];
    let s = r(x, y, 92, 24, '#2B2F55', 10);
    for (let i = 0; i < 10; i++) s += r(f1(x + 6 + rp() * 76), f1(y + 4 + rp() * 12), 9, 7, PC[i % PC.length], 1.5, 'opacity=".9"');
    s += line(`M${x + 8} ${y + 12} L${x + 84} ${y + 12}`, '#E9D9B0', 1, 'stroke-dasharray="2 3" opacity=".6"');
    return rot ? `<g transform="rotate(${rot} ${x + 8} ${y + 24})">${s}</g>` : s;
  };
  const basketFront = (x) => weave(K, x, 364, 88, 66, '#C9A46A', '#A8834C', 4) + r(x, 362, 88, 5, '#B28E58', 2);
  const cesto = ctr('svCesto',
    `<g class="so">${p('M178 356 L262 356 L262 366 L178 366 Z', '#3A2A1A')}</g>` +
    inside(slot('svCesto')) + basketFront(176) +
    `<g class="sc">${patch(174, 342)}</g><g class="so">${patch(174, 340, -78)}</g>`);
  const cesto2 = basketFront(278) + patch(276, 342);
  // em cima do aparador: bomboniere, garça azul, taça com flores secas, vaso branco com lavanda
  const bomb = e(176, 296, 12, 3, '#DCE8EC') + p('M166 294 Q164 276 176 274 Q188 276 186 294 Z', '#E7F1F4', 'opacity=".6" stroke="#BFD2D9" stroke-width="1.2"') +
    c(172, 288, 3, '#8E5A3A') + c(179, 290, 3, '#A86A3E') + c(176, 284, 2.6, '#7A4A2E') + e(176, 273, 10, 3, '#D8E6EB') + c(176, 268, 3, '#E7F1F4', 'stroke="#BFD2D9" stroke-width="1"');
  const garca = toy('garca',
    r(214, 288, 40, 9, '#2FB5B2', 3) + line('M228 288 L230 262 M238 288 L236 262', '#2FA3A0', 2.4) +
    e(234, 254, 20, 13, '#3CC3C0') + p('M216 250 Q206 254 202 264 Q214 258 224 258 Z', '#2FB5B2') +
    line('M248 248 Q262 226 250 206 Q244 196 250 190', '#3CC3C0', 7) + c(252, 188, 7, '#3CC3C0') + c(254, 186, 1.4, '#1E4A4A') +
    p('M258 187 L284 194 L258 192 Z', '#8E9AA0'), 'tweet');
  const taca = e(306, 296, 14, 3, '#DCE8EC') + line('M306 294 L306 262', '#D2E2E8', 3) +
    [[296, 244, '#E9D7C2'], [310, 238, '#D9B8A0'], [302, 228, '#F1E4D2'], [316, 250, '#E3C6B0'], [292, 254, '#F2E8DC'], [318, 230, '#E9D7C2']].map(([x, y, col]) => c(x, y, 7, col) + c(x, y, 2.4, '#C9A486', 'opacity=".7"')).join('') +
    p('M288 216 Q286 262 306 264 Q326 262 324 216 Z', '#EAF4F7', 'opacity=".35" stroke="#B9CDD6" stroke-width="1.4"');
  let lav = '';
  [[350, 180], [362, 166], [374, 178], [342, 196], [384, 194]].forEach(([x, y]) => {
    lav += line(`M366 246 Q${(366 + x) / 2} ${(246 + y) / 2 + 10} ${x} ${y}`, '#5E8A4E', 1.6);
    for (let k = 0; k < 5; k++) lav += e(x + (k % 2 ? 2 : -2), y + k * 5, 3, 2.4, k % 2 ? '#8A6FC4' : '#A48AD8');
  });
  lav += e(348, 230, 14, 3.4, '#6FA55E', 'transform="rotate(-40 348 230)"') + e(386, 226, 14, 3.4, '#5E9A4E', 'transform="rotate(35 386 226)"');
  const vasoB = lav + p('M346 244 L386 244 L382 296 L350 296 Z', '#F4F2EE', 'stroke="#DAD5CC" stroke-width="1.4"') + r(342, 240, 48, 7, '#EEEBE4', 2) +
    line('M352 258 Q360 252 366 260 Q372 268 380 262 M354 278 Q362 272 368 280 Q374 288 380 282', '#2F4F8A', 1.6) + c(358, 268, 2.4, '#2F4F8A') + c(374, 272, 2.4, '#2F4F8A') + c(366, 288, 2, '#2F4F8A');

  // ---- lanternas pretas com velas (no chão) ----
  const lantern = (x, y, h) => e(x, y + 1, 18, 4, '#000', 'opacity=".12"') + r(x - 14, y - h, 28, h, '#EEF2F3', 3, 'opacity=".4"') +
    r(x - 6, y - h * 0.52, 12, h * 0.46, '#FAF6EC', 2) + e(x, y - h * 0.57, 2.8, 5, '#FFC94A') + e(x, y - h * 0.57, 8, 10, '#FFE6A0', 'opacity=".35"') +
    line(`M${x - 14} ${y} L${x - 14} ${y - h} M${x + 14} ${y} L${x + 14} ${y - h}`, '#1E1E22', 2.4) + r(x - 17, y - 4, 34, 6, '#1E1E22', 2) +
    p(`M${x - 16} ${y - h} L${x + 16} ${y - h} L${x} ${y - h - 12} Z`, '#1E1E22') + c(x, y - h - 18, 6, 'none', 'stroke="#1E1E22" stroke-width="2.4"');
  const lanterns = lantern(414, 428, 70) + lantern(446, 430, 52);

  // ---- escada caracol branca de ferro (vai até o forro; o andar de cima ainda está fechado) ----
  // cada degrau é uma fatia (leque) que sai do poste; o corrimão é uma espiral na ponta dos degraus
  const half = ((ST.step / 2 + 2) * Math.PI) / 180;
  const tread = (s) => {
    const [ax, ay] = stPt(s.a - half, ST.R, s.y);
    const [bx, by] = stPt(s.a + half, ST.R, s.y);
    const [mx, my] = stPt(s.a, ST.R * 1.04, s.y);
    const top = `M${ST.cx} ${s.y} L${f1(ax)} ${f1(ay)} Q${f1(mx)} ${f1(my)} ${f1(bx)} ${f1(by)} Z`;
    const edge = `M${f1(ax)} ${f1(ay)} Q${f1(mx)} ${f1(my)} ${f1(bx)} ${f1(by)} L${f1(bx)} ${f1(by + 6)} Q${f1(mx)} ${f1(my + 6)} ${f1(ax)} ${f1(ay + 6)} Z`;
    return p(edge, '#D9D9D2') + p(top, '#FBFBF8', 'stroke="#DADAD2" stroke-width="1.2"') +
      [0.35, 0.6, 0.85].map((k) => { const [x1, y1] = stPt(s.a - half * 0.8, ST.R * k, s.y); const [x2, y2] = stPt(s.a + half * 0.8, ST.R * k, s.y); return line(`M${f1(x1)} ${f1(y1)} L${f1(x2)} ${f1(y2)}`, '#E6E6DF', 1.2); }).join('');
  };
  // corrimão: amostras da espiral, separadas em pedaços de trás e da frente do poste
  const railBack = [];
  const railFront = [];
  let cur = null;
  let prev = null;
  for (let t = 0; t <= ST.n - 1 + 0.001; t += 0.125) {
    const ang = stAng(t);
    const pt = stPt(ang, ST.R, ST.y0 - t * ST.rise - ST.rail);
    const fr = Math.sin(ang) > 0;
    if (!cur || cur.fr !== fr) {
      cur = { fr, pts: prev ? [prev] : [] };
      (fr ? railFront : railBack).push(cur);
    }
    cur.pts.push(pt);
    prev = pt;
  }
  const railPath = (seg) => 'M' + seg.pts.map(([x, y]) => `${f1(x)} ${f1(y)}`).join(' L');
  const rail = (segs) => segs.map((sg) => line(railPath(sg), '#F7F7F3', 5) + line(railPath(sg), '#D2D2CA', 1.2, 'transform="translate(0 2.4)"')).join('');
  const baluster = (s) => {
    const [x, y] = stPt(s.a, ST.R * 0.96, s.y);
    const [x2, y2] = stPt(s.a - half * 0.5, ST.R * 0.96, s.y);
    return line(`M${f1(x)} ${f1(y)} L${f1(x)} ${f1(y - ST.rail)}`, '#F4F4F0', 2.4) + line(`M${f1(x2)} ${f1(y2)} L${f1(x2)} ${f1(y2 - ST.rail + 4)}`, '#F4F4F0', 1.6) +
      c(f1(x), f1(y - ST.rail * 0.55), 4, 'none', 'stroke="#F4F4F0" stroke-width="1.6"');
  };
  let stairBack = '';
  let stairFront = '';
  STAIR.forEach((s) => {
    const part = tread(s) + baluster(s);
    if (s.front) stairFront += part; else stairBack += part;
  });
  const topY = ST.y0 - (ST.n - 1) * ST.rise;
  const stairs = e(ST.cx, ST.y0 + 12, 78, 11, '#000', 'opacity=".08"') + stairBack + rail(railBack) +
    r(ST.cx - 6, 60, 12, ST.y0 - 54, '#F2F2EE') + r(ST.cx - 6, 60, 4, ST.y0 - 54, '#FFFFFF') + r(ST.cx + 3, 60, 3, ST.y0 - 54, '#D6D6CE') +
    e(ST.cx, ST.y0 + 6, 16, 5, '#E6E6E0') + e(ST.cx, topY - 2, 9, 3, '#FFFFFF') + stairFront + rail(railFront) + slot('svEscada');

  // ---- mesa de jantar de madeira (pés torneados), caminho de crochê, vaso azul com lírios laranja ----
  const backChair = (x, green) => {
    let s = weave(K, x - 28, 280, 56, 80, '#4A3020', '#7A5638', 14);
    if (green) s += r(x - 24, 286, 48, 64, '#5E7B49', 12) + c(x - 10, 304, 2.2, '#4A6338') + c(x + 10, 304, 2.2, '#4A6338') + c(x, 326, 2.2, '#4A6338');
    return s + line(`M${x - 28} 300 L${x - 28} 362 M${x + 28} 300 L${x + 28} 362`, '#3A2618', 4);
  };
  const chairsBack = backChair(722, false) + backChair(900, true);
  let apron = r(668, 388, 300, 26, '#B57A42');
  for (let x = 676; x < 960; x += 36) apron += line(`M${x} 392 L${x + 18} 410 L${x + 36} 392`, '#8A5A2E', 2);
  [700, 818, 936].forEach((x) => (apron += c(x, 401, 6, '#C98B52', 'stroke="#7A4A26" stroke-width="2"') + c(x, 401, 2, '#7A4A26')));
  const turned = (x) => r(x - 8, 414, 16, 64, '#B57A42', 4) + e(x, 432, 11, 6, '#C48A50') + e(x, 456, 10, 5, '#C48A50') + r(x - 9, 474, 18, 6, '#9C6434', 2) + r(x - 8, 414, 4, 64, '#CF9A5E', 2, 'opacity=".6"');
  const table = r(700, 414, 12, 40, '#9C6434', 3) + r(926, 414, 12, 40, '#9C6434', 3) +
    p('M690 356 L950 356 L978 380 L660 380 Z', '#C98A4E') + line('M720 362 L948 362 M708 370 L962 370', '#B27640', 1.4) +
    r(660, 380, 318, 9, '#A86A35', 2) + apron + turned(676) + turned(962);
  let runner = p('M706 360 L934 360 L944 372 L696 372 Z', '#F5F1E8');
  for (let x = 712; x < 936; x += 9) runner += c(x, 366, 1.3, '#DED6C6');
  runner += p('M660 380 L700 380 L696 410 L664 410 Z', '#F5F1E8') + p('M938 380 L978 380 L974 410 L942 410 Z', '#F5F1E8');
  for (let x = 666; x < 698; x += 4) runner += line(`M${x} 410 L${x} 422`, '#F0EADF', 1.4);
  for (let x = 944; x < 976; x += 4) runner += line(`M${x} 410 L${x} 422`, '#F0EADF', 1.4);
  const candle = (x) => e(x, 364, 10, 3, '#DCEBF0', 'opacity=".9"') + p(`M${x - 4} 362 Q${x - 7} 344 ${x - 3} 332 L${x + 3} 332 Q${x + 7} 344 ${x + 4} 362 Z`, '#DCEFF5', 'opacity=".75" stroke="#AFCAD4" stroke-width="1"') +
    e(x, 330, 7, 2.4, '#DCEFF5', 'stroke="#AFCAD4" stroke-width="1"') + line(`M${x - 2} 356 L${x - 2} 338`, '#FFFFFF', 1.4, 'opacity=".9"');
  // lírios laranja (6 pétalas com pintinhas) e capim seco
  const lily = (x, y, s = 1, rot = 0) => {
    let g = '';
    for (let k = 0; k < 6; k++) g += e(0, -12, 4.6, 13, k % 2 ? '#FF8A2A' : '#FF7414', `transform="rotate(${k * 60})"`);
    g += c(0, 0, 4, '#E85E10') + c(-3, -7, 1, '#8A2E10') + c(4, -6, 1, '#8A2E10') + c(-6, 2, 1, '#8A2E10') + line('M0 0 L-4 -12 M0 0 L5 -11 M0 0 L1 -14', '#7A3A1A', 1);
    return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${g}</g>`;
  };
  const vaseX = 818;
  let stems = '';
  [[770, 176], [796, 156], [842, 160], [868, 182], [756, 214], [882, 222], [818, 150]].forEach(([x, y]) => (stems += line(`M${vaseX} 282 Q${(vaseX + x) / 2} ${(282 + y) / 2 + 20} ${x} ${y}`, '#4E7A3A', 2)));
  [[740, 196], [760, 166], [880, 168], [900, 200], [818, 140]].forEach(([x, y]) => (stems += line(`M${vaseX} 282 Q${(vaseX + x) / 2} ${(282 + y) / 2} ${x} ${y}`, '#C9B27A', 1.4)));
  stems += e(784, 250, 18, 4, '#5E8A45', 'transform="rotate(-35 784 250)"') + e(852, 248, 18, 4, '#4E7A3A', 'transform="rotate(35 852 248)"');
  const liliesBack = stems + lily(770, 176, 1) + lily(796, 156, 1.05, 20) + lily(842, 160, 1, -15) + lily(868, 182, 0.95, 30) + lily(818, 146, 0.9);
  const liliesFront = lily(756, 214, 0.9, -20) + lily(882, 222, 0.92, 25);
  let facets = '';
  for (let y = 290; y < 360; y += 14) for (let x = vaseX - 22 + ((y / 14) % 2) * 7; x < vaseX + 22; x += 14) facets += p(`M${x} ${y} l7 7 l-7 7 l-7 -7 Z`, '#3FB3DC', 'opacity=".55"');
  const vase = toy('lirios', liliesBack + slot('svLirios') + liliesFront +
    p(`M${vaseX - 26} 362 L${vaseX + 26} 362 L${vaseX + 30} 300 Q${vaseX + 30} 286 ${vaseX + 18} 282 L${vaseX - 18} 282 Q${vaseX - 30} 286 ${vaseX - 30} 300 Z`, '#1C8DB5') +
    facets + p(`M${vaseX - 22} 296 L${vaseX - 14} 296 L${vaseX - 16} 356 L${vaseX - 22} 356 Z`, '#FFFFFF', 'opacity=".2"') + e(vaseX, 282, 18, 4, '#136E8F'), 'sparkle');
  const chairL = rattanChair(K, 636, 476, 1);
  // a cadeira de rattan é vazada: ganha uma área de toque invisível (dedinho de criança)
  const chairR = toy('cadeiraJ', rattanChair(K, 1002, 476, -1, '#E8DCC2', false) + r(958, 292, 88, 190, '#fff', 0, 'fill-opacity="0"'), 'boing');

  // ---- passagem para a área da piscina (porta-balcão de madeira escura) ----
  const opening = r(1018, 118, 82, 212, '#5A3A22') + r(1028, 128, 72, 202, '#DDEFD6') + c(1060, 160, 26, '#9FCB7A') + c(1092, 190, 30, '#86B866') + c(1040, 210, 22, '#A8D27F') +
    r(1028, 280, 72, 50, '#E7E1D5') + p('M1028 128 L1100 128 L1100 140 Q1092 148 1084 140 Q1076 148 1068 140 Q1060 148 1052 140 Q1044 148 1036 140 Q1032 146 1028 140 Z', '#FAFAF8');

  return wall + ceil + floor + doorS + mirror + apar + bomb + garca + slot('svGarca') + taca + vasoB + cesto + cesto2 + lanterns + stairs +
    chairsBack + table + runner + candle(736) + candle(904) + vase + chairL + chairR + opening;
}

// ======================= 20 — CHURRASQUEIRA (área coberta) e BARRACA DE CHÁ =======================
function churrasqueira(K) {
  const { r, c, e, p, line, txt, slot, ctr, inside, toy, rng } = K;

  // ---- paredes: reboco creme à esquerda, lona branca à direita (debaixo do toldo) ----
  let wall = r(0, -900, 780, 1230, '#EEE2C8');
  const rw = rng(2020);
  for (let i = 0; i < 50; i++) wall += e(f1(rw() * 780), f1(90 + rw() * 230), f1(8 + rw() * 26), f1(4 + rw() * 10), '#E2D3B4', `opacity="${(0.3 + rw() * 0.3).toFixed(2)}"`);
  let tent = r(780, -900, 320, 1230, '#F5F4F0');
  for (let x = 800; x < 1100; x += 58) tent += line(`M${x} 90 Q${x + 4} 210 ${x} 330`, '#E3E1DA', 2.4);
  tent += r(780, 90, 320, 240, '#000', 0, 'opacity=".02"');

  // ---- telhado: telhas por baixo, vigas escuras e mão-francesa; toldo branco de bordinha ondulada ----
  let roof = r(0, -900, 1100, 968, '#C47448');
  for (let x = 10; x < 1100; x += 46) roof += r(x, -900, 9, 968, '#5A3A26');
  roof += r(0, 62, 1100, 20, '#3E2A1C', 2) + r(0, 62, 1100, 4, '#5A3E2A') + r(0, 80, 1100, 4, '#000', 0, 'opacity=".12"');
  const brace = line('M252 84 L292 130 M772 84 L732 130', '#3E2A1C', 9) + r(246, 84, 12, 360, '#3E2A1C', 3) + r(766, 84, 14, 362, '#3E2A1C', 3) + r(244, 438, 16, 8, '#2E2016', 2) + r(764, 440, 18, 8, '#2E2016', 2);
  let awning = r(782, 64, 318, 30, '#FAFAF8') + r(782, 64, 318, 4, '#E9E8E2');
  for (let x = 782; x < 1100; x += 22) awning += p(`M${x} 93 Q${x + 11} 108 ${x + 22} 93 Z`, '#FAFAF8', 'stroke="#E2E1DA" stroke-width="1.2"');

  // ---- bancada de tijolinho com tampo de granito e pia ----
  let bricks = r(0, 312, 236, 118, '#B8643E');
  for (let y = 312, row = 0; y < 430; y += 14, row++) {
    bricks += line(`M0 ${y} L236 ${y}`, '#E9D9C6', 1.5, 'opacity=".7"');
    for (let x = (row % 2) * 16; x < 236; x += 32) bricks += line(`M${x} ${y} L${x} ${y + 14}`, '#E9D9C6', 1.5, 'opacity=".7"');
  }
  let granite = r(0, 296, 244, 18, '#7E7A76', 3) + r(0, 296, 244, 4, '#9A9692', 2);
  const rgr = rng(2002);
  for (let i = 0; i < 40; i++) granite += c(f1(rgr() * 240), f1(300 + rgr() * 12), 1, rgr() < 0.5 ? '#B5B0AA' : '#5E5A57');
  const counter = bricks + granite + p('M60 300 L160 300 L156 310 L64 310 Z', '#4E4A47') + line('M150 300 L150 274 Q150 264 138 264 L126 264', '#C9CED3', 4) + r(146, 296, 10, 5, '#AEB4BA', 2);
  // ferro preto com potinhos pendurados, frigideira e concha
  let rack = r(24, 116, 160, 4, '#1E1E22', 2) + r(24, 168, 160, 4, '#1E1E22', 2) + line('M24 116 L24 172 M184 116 L184 172', '#1E1E22', 3) +
    c(104, 108, 8, 'none', 'stroke="#1E1E22" stroke-width="2.5"') + c(34, 110, 5, 'none', 'stroke="#1E1E22" stroke-width="2"') + c(174, 110, 5, 'none', 'stroke="#1E1E22" stroke-width="2"');
  [[46, '#B87333'], [78, '#E8DCC4'], [110, '#7A9A5A'], [142, '#C9A24A'], [168, '#B87333']].forEach(([x, col], i) => {
    rack += line(`M${x} 120 L${x} ${i % 2 ? 136 : 132}`, '#1E1E22', 1.4) + p(`M${x - 8} ${i % 2 ? 136 : 132} L${x + 8} ${i % 2 ? 136 : 132} L${x + 6} ${i % 2 ? 156 : 152} L${x - 6} ${i % 2 ? 156 : 152} Z`, col) + r(x - 9, i % 2 ? 134 : 130, 18, 4, '#3A2A20', 1.5);
  });
  const pan = line('M90 176 L104 186', '#1E1E22', 2) + r(100, 184, 8, 30, '#2A2A2E', 3) + c(104, 248, 38, '#3A3A3E') + c(104, 248, 32, '#2C2C30') + p('M80 232 Q90 222 104 222', 'none', 'stroke="#55555A" stroke-width="3" stroke-linecap="round"') +
    line('M170 176 L170 240', '#AEB4BA', 3) + e(170, 246, 11, 8, '#9AA1A8');
  // tábua decorada azul e branca
  let board = r(206, 112, 46, 86, '#F2F5F8', 10, 'stroke="#2E5C9E" stroke-width="3"') + c(229, 122, 4, '#EEE2C8', 'stroke="#2E5C9E" stroke-width="1.5"');
  for (let y = 136; y < 192; y += 13) for (let x = 216; x < 246; x += 13) board += p(`M${x} ${y - 5} L${x + 5} ${y} L${x} ${y + 5} L${x - 5} ${y} Z`, '#2E5C9E', 'opacity=".75"') + c(x, y, 1.4, '#F2F5F8');
  // prateleira de madeira com três latas (a Charllotte pode estar atrás delas)
  const jar = (x) => r(x - 14, 130, 28, 40, '#F1EEE6', 4, 'stroke="#D8D2C4" stroke-width="1"') + r(x - 16, 124, 32, 8, '#9C6A42', 3) + c(x, 121, 3.4, '#7A5236') + r(x - 9, 142, 18, 12, '#FFFFFF', 2, 'stroke="#C9C1B0" stroke-width="1"');
  const shelf = r(262, 170, 132, 9, '#7A5236', 2) + p('M272 179 L282 179 L272 196 Z', '#5E3E26') + p('M384 179 L374 179 L384 196 Z', '#5E3E26') +
    slot('svLatas') + jar(286) + jar(326) + jar(370) + line('M310 179 L310 194', '#1E1E22', 1.2) + p('M300 194 L320 194 L316 210 L304 210 Z', '#B87333') + r(298, 192, 24, 4, '#8A5226', 1.5);
  // galão de água azul no chão
  const galao = e(222, 444, 26, 5, '#000', 'opacity=".1"') + r(200, 372, 46, 70, '#5AA9E6', 12, 'opacity=".8"') + r(206, 380, 8, 54, '#FFFFFF', 4, 'opacity=".35"') +
    r(216, 358, 14, 16, '#4A94D4', 3) + r(212, 354, 22, 7, '#2E6FB8', 3) + line('M200 396 L246 396 M200 418 L246 418', '#4A94D4', 2, 'opacity=".6"');

  // ---- churrasqueira de tijolinho com chaminé ----
  const brickWall = (x0, y0, w, h, col, seed) => {
    let s = r(x0, y0, w, h, col);
    for (let y = y0, row = 0; y < y0 + h; y += 12, row++) {
      s += line(`M${x0} ${y} L${x0 + w} ${y}`, '#E2C9B0', 1.3, 'opacity=".6"');
      for (let x = x0 + (row % 2) * 13; x < x0 + w; x += 26) s += line(`M${x} ${y} L${x} ${Math.min(y + 12, y0 + h)}`, '#E2C9B0', 1.3, 'opacity=".6"');
    }
    const rb = rng(seed);
    for (let i = 0; i < 14; i++) s += r(f1(x0 + rb() * (w - 24)), f1(y0 + Math.floor(rb() * (h / 12)) * 12 + 1), 22, 10, rb() < 0.5 ? '#C46A40' : '#A85530', 1, 'opacity=".55"');
    return s;
  };
  let grill = brickWall(500, -900, 84, 1060, '#AE5A36', 21) + p('M438 162 L646 162 L606 98 L478 98 Z', '#B5603A') + brickWall(430, 160, 224, 270, '#B5603A', 22) +
    r(430, 160, 224, 6, '#9C4E2E');
  grill += p('M468 306 L468 252 Q468 212 542 212 Q616 212 616 252 L616 306 Z', '#2A1A14') + p('M468 252 Q468 212 542 212 Q616 212 616 252', 'none', 'stroke="#8E4226" stroke-width="8"') +
    e(542, 296, 62, 12, '#FF6B2B', 'opacity=".25" class="sv-glow"') + [[500, 298], [520, 300], [540, 297], [560, 300], [580, 298], [510, 293], [550, 292], [574, 293]].map(([x, y], i) => c(x, y, 6, i % 3 ? '#C0392B' : '#FF8A3D')).join('') +
    line('M476 272 L608 272', '#6E6E72', 3) + [490, 510, 530, 550, 570, 590].map((x) => line(`M${x} 266 L${x} 278`, '#6E6E72', 2)).join('') +
    r(420, 302, 246, 14, '#D2C9BA', 2) + r(420, 314, 246, 3, '#000', 0, 'opacity=".1"') +
    r(470, 332, 144, 90, '#3A2A20', 3);
  const log = (x, y, rr) => c(x, y, rr, '#A06A40') + c(x, y, rr * 0.7, '#C98E5A') + c(x, y, rr * 0.4, 'none', 'stroke="#A06A40" stroke-width="1.4"') + c(x, y, 1.6, '#8A5A34');
  [[492, 408], [516, 408], [540, 408], [564, 408], [588, 408], [504, 388], [528, 388], [552, 388], [576, 388], [516, 368], [540, 368], [564, 368]].forEach(([x, y]) => (grill += log(x, y, 11)));
  // pilha de lenha do lado (a Charllotte sobe nela às vezes)
  let lenha = e(356, 432, 66, 6, '#000', 'opacity=".1"');
  [[304, 418], [328, 418], [352, 418], [376, 418], [400, 418], [316, 396], [340, 396], [364, 396], [388, 396], [328, 374], [352, 374], [376, 374]].forEach(([x, y]) => (lenha += log(x, y, 12)));
  lenha += slot('svLenha');

  // ---- mesa comprida com toalha branca de bordado inglês (dá para levantar a toalha!) ----
  const chairBack = (x) => weave(K, x - 26, 300, 52, 70, '#4A3020', '#7A5638', 14) + line(`M${x - 26} 318 L${x - 26} 368 M${x + 26} 318 L${x + 26} 368`, '#3A2618', 4);
  const T0 = 448;
  const T1 = 714;
  const tableTop = p(`M${T0 + 28} 362 L${T1 - 28} 362 L${T1} 386 L${T0} 386 Z`, '#FBFBF8') + line(`M${T0 + 28} 362 L${T1 - 28} 362`, '#FFFFFF', 2);
  let holes = '';
  for (let y = 398, row = 0; y < 440; y += 12, row++) for (let x = T0 + 12 + (row % 2) * 9; x < T1 - 8; x += 18) holes += e(x, y, 3, 2, '#E2E0D8');
  const hem = (yb) => {
    let d = `M${T0} 386 L${T1} 386 L${T1} ${yb}`;
    const n = Math.round((T1 - T0) / 19);
    const st = (T1 - T0) / n;
    for (let k = 0; k < n; k++) { const x = T1 - k * st; d += ` Q${f1(x - st / 2)} ${yb + 9} ${f1(x - st)} ${yb}`; }
    return d + ' Z';
  };
  const toalha = ctr('svToalha',
    `<g class="so">${r(T0 + 10, 386, T1 - T0 - 20, 66, '#4A4038')}${r(T0 + 18, 386, 10, 66, '#8A6A4A')}${r(T1 - 28, 386, 10, 66, '#8A6A4A')}${e((T0 + T1) / 2, 452, 130, 6, '#000', 'opacity=".2"')}</g>` +
    inside(slot('svToalha')) +
    `<g class="sc">${p(hem(446), '#F8F8F4')}${holes}${line(`M${T0} 386 L${T1} 386`, '#E6E4DC', 2)}</g>` +
    `<g class="so">${p(hem(398), '#F8F8F4')}${line(`M${T0} 386 L${T1} 386`, '#E6E4DC', 2)}</g>`);
  const bottle = (x) => r(x - 8, 334, 16, 36, '#2E8A4E', 4, 'opacity=".9"') + p(`M${x - 8} 336 Q${x - 6} 322 ${x - 4} 316 L${x + 4} 316 Q${x + 6} 322 ${x + 8} 336 Z`, '#2E8A4E', 'opacity=".9"') + r(x - 4, 306, 8, 12, '#2E8A4E') + r(x - 4, 304, 8, 4, '#C9A24A', 1) + r(x - 5, 344, 4, 20, '#FFFFFF', 2, 'opacity=".35"');
  const cup = (x) => r(x - 7, 352, 14, 18, '#EAF4F7', 2, 'opacity=".55" stroke="#B9CDD6" stroke-width="1"');
  const shaker = r(598, 330, 22, 40, '#C9CED3', 5) + r(596, 326, 26, 8, '#AEB4BA', 3) + r(604, 316, 10, 12, '#C9CED3', 3) + r(602, 334, 5, 30, '#FFFFFF', 2, 'opacity=".5"');
  const pitcher = p('M640 370 L668 370 L670 336 L638 336 Z', '#FFB347', 'opacity=".85"') + p('M636 370 L672 370 L674 326 L634 326 Z', '#EAF4F7', 'opacity=".35" stroke="#B9CDD6" stroke-width="1.2"') + line('M674 334 Q688 340 674 356', '#B9CDD6', 3);
  const mesa = chairBack(506) + chairBack(662) + tableTop + bottle(494) + bottle(522) + cup(556) + cup(580) + shaker + pitcher + toalha;

  // ---- barraca de chá: banco de madeira entalhado + mesinha de cubo com taças, amoras e chá ----
  let bunting = line('M820 196 Q938 236 1060 196', '#B9A07A', 1.5);
  const BF = ['#F49AC1', '#7FC8A9', '#FFD166', '#F49AC1', '#7FC8A9', '#FFD166', '#F49AC1'];
  for (let i = 0; i < 7; i++) {
    const t = (i + 0.5) / 7;
    const x = (1 - t) * (1 - t) * 820 + 2 * t * (1 - t) * 938 + t * t * 1060;
    const y = (1 - t) * (1 - t) * 196 + 2 * t * (1 - t) * 236 + t * t * 196;
    bunting += p(`M${f1(x - 12)} ${f1(y - 1)} L${f1(x + 12)} ${f1(y - 1)} L${f1(x)} ${f1(y + 24)} Z`, BF[i]);
    if (i >= 2 && i <= 4) bunting += txt(f1(x), f1(y + 13), ['C', 'H', 'Á'][i - 2], 12, '#FFFFFF');
  }
  let bench = r(816, 236, 250, 98, '#B07A48', 8) + r(824, 244, 234, 82, '#9C6A3E', 6);
  [868, 940, 1012].forEach((x) => (bench += p(`M${x - 28} 320 L${x - 28} 268 Q${x - 28} 250 ${x} 250 Q${x + 28} 250 ${x + 28} 268 L${x + 28} 320 Z`, '#B88250') +
    c(x, 284, 12, 'none', 'stroke="#8E5A32" stroke-width="3"') + [0, 72, 144, 216, 288].map((a) => e(x, 278, 3, 6, '#8E5A32', `transform="rotate(${a} ${x} 284)"`)).join('') + c(x, 284, 3, '#8E5A32')));
  bench += r(806, 290, 22, 60, '#9C6A3E', 8) + r(1054, 290, 22, 60, '#9C6A3E', 8) + c(817, 288, 11, '#B07A48') + c(1065, 288, 11, '#B07A48') +
    r(812, 330, 258, 16, '#9C6A3E', 4) + r(820, 318, 242, 18, '#6E7C46', 8) + [850, 900, 950, 1000, 1040].map((x) => c(x, 327, 2, '#5A6638')).join('') +
    r(822, 346, 12, 82, '#8A5A34', 3) + r(1048, 346, 12, 82, '#8A5A34', 3);
  const pillow = `<g transform="rotate(-8 850 312)">${r(828, 282, 50, 44, '#3D7CC9', 14)}${line('M836 296 L870 296 M836 308 L870 308', '#6FA2E0', 2, 'opacity=".7"')}</g>`;
  const cube = r(858, 386, 176, 13, '#C08A52', 2) + r(858, 386, 176, 4, '#D9A66C', 2) + r(862, 398, 168, 70, '#5A3E28') + r(862, 398, 14, 70, '#B57E48') + r(1016, 398, 14, 70, '#B57E48') + r(862, 456, 168, 12, '#B57E48') +
    // lanternas marroquinas pretas lá dentro
    [918, 976].map((x) => p(`M${x - 13} 454 L${x + 13} 454 L${x + 11} 430 Q${x} 410 ${x} 404 Q${x} 410 ${x - 11} 430 Z`, '#1E1E22') + p(`M${x - 6} 448 L${x + 6} 448 L${x + 5} 432 L${x - 5} 432 Z`, '#FFD46B', 'opacity=".8"')).join('');
  const teaBox = r(866, 362, 30, 24, '#B88A5A', 2) + r(866, 362, 30, 5, '#9C6E42', 2) + r(870, 368, 10, 16, '#F4E8D4', 1) + r(882, 368, 10, 16, '#E8C9A6', 1) + line('M875 368 L875 362 M887 368 L887 362', '#C9A24A', 1);
  const berries = e(934, 384, 15, 4, '#FFFFFF') + p('M919 380 Q920 392 934 392 Q948 392 949 380 Z', '#FFFFFF', 'stroke="#E2DDD5" stroke-width="1"') +
    [[926, 378], [934, 376], [942, 378], [930, 372], [939, 372]].map(([x, y]) => c(x, y, 4, '#3A1838') + c(x - 1.2, y - 1.4, 1.2, '#7A4A7A')).join('');
  const bottleW = r(1004, 330, 20, 56, '#EAF4F7', 5, 'opacity=".6" stroke="#B9CDD6" stroke-width="1.2"') + r(1007, 318, 14, 14, '#EAF4F7', 3, 'opacity=".6" stroke="#B9CDD6" stroke-width="1"') +
    r(1006, 312, 16, 8, '#FF8A1E', 2) + r(1004, 348, 20, 12, '#FF9A3E', 1, 'opacity=".85"');
  const barraca = toy('barraca', cube + teaBox + blackGlass(K, 910, 386, '#F49AC1') + berries + blackGlass(K, 972, 386) + bottleW + r(950, 380, 20, 6, '#C0392B', 2, 'transform="rotate(-12 960 383)"'), 'jingle');
  const vasoChao = e(806, 432, 22, 5, '#000', 'opacity=".1"') + p('M790 430 L822 430 L826 398 L786 398 Z', '#C97A4E') +
    line('M806 398 Q796 370 782 356 M806 398 Q808 364 806 346 M806 398 Q818 372 830 360', '#4E8A45', 3) + e(782, 354, 10, 5, '#5FA552', 'transform="rotate(-40 782 354)"') + e(806, 344, 10, 5, '#4E9447', 'transform="rotate(-90 806 344)"') + e(830, 358, 10, 5, '#5FA552', 'transform="rotate(40 830 358)"');

  // ---- piso de cimento queimado ----
  let floor = r(0, 330, 1100, 1200, '#CFC9BE');
  const rf = rng(2200);
  for (let i = 0; i < 30; i++) floor += e(f1(rf() * 1100), f1(340 + rf() * 190), f1(20 + rf() * 60), f1(6 + rf() * 14), '#C2BBAE', 'opacity=".5"');
  floor += r(0, 330, 1100, 5, '#000', 0, 'opacity=".07"');

  return wall + tent + floor + counter + rack + pan + board + shelf + galao + grill + lenha + mesa +
    bunting + bench + slot('svBancoCha') + pillow + barraca + vasoChao + roof + brace + awning;
}

// ======================= 21 — PISCINA =======================
function piscina(K) {
  const { r, c, e, p, line, slot, ctr, inside, door, toy, rng } = K;
  const PO = SV_POOL;

  const sky = r(0, -900, 1100, 1010, '#A6DCF5') + cloud(K, 430, 40, 0.6, -3) + cloud(K, 760, 24, 0.45, -11);
  // ---- muro creme com bordinha ----
  let wall = r(0, 98, 1100, 236, '#EFE6D3');
  const rw = rng(2121);
  for (let i = 0; i < 46; i++) wall += e(f1(rw() * 1100), f1(110 + rw() * 210), f1(8 + rw() * 26), f1(4 + rw() * 10), '#E3D7BF', `opacity="${(0.3 + rw() * 0.3).toFixed(2)}"`);
  wall += r(0, 90, 1100, 12, '#E3D8C2', 2) + r(0, 100, 1100, 3, '#000', 0, 'opacity=".06"');

  // ---- árvore à esquerda ----
  const rt = rng(2122);
  let canopy = '';
  const GR = ['#3F8F52', '#4FA45E', '#5DB46A', '#46985A', '#357F48'];
  for (let i = 0; i < 30; i++) {
    const a = rt() * Math.PI * 2;
    const rr = Math.sqrt(rt());
    canopy += c(f1(150 + Math.cos(a) * rr * 140), f1(60 + Math.sin(a) * rr * 80), f1(26 + rt() * 22), GR[i % GR.length]);
  }
  const tree = p('M136 336 Q142 240 130 150 Q146 146 154 160 Q160 140 176 138 Q166 240 172 336 Z', '#8E8478') + line('M146 200 Q120 170 96 150 M160 180 Q190 150 214 136', '#8E8478', 8) + canopy;

  // ---- trepadeira de flores cor-de-rosa em cima do muro (direita) ----
  const rv = rng(2123);
  let vineBack = '';
  let vineFront = '';
  const VG = ['#3F7F3A', '#4E9447', '#5FA552', '#366F33'];
  // massa de folhas em cima do muro, com galhos caindo aqui e ali
  for (let i = 0; i < 150; i++) {
    const x = 500 + rv() * 600;
    const drop = rv() < 0.25 ? rv() * 70 : 0;
    const y = 60 + rv() * 56 + drop;
    vineBack += e(f1(x), f1(y), f1(11 + rv() * 9), f1(7 + rv() * 4), VG[i % 4], `transform="rotate(${Math.floor(rv() * 180)} ${f1(x)} ${f1(y)})"`);
  }
  const PINK = ['#F49AC6', '#EE7EB3', '#FBC3DD', '#F06AA6'];
  const trumpet = (x, y, col, rot) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${rot})">${p('M0 0 L-3 -12 Q0 -16 3 -12 Z', col)}${c(0, -13, 5.5, col)}${c(0, -13, 1.8, '#FFF1F7')}</g>`;
  for (let i = 0; i < 60; i++) {
    const x = 520 + rv() * 560;
    const y = 64 + rv() * 70;
    const s = trumpet(x, y, PINK[i % 4], Math.floor(rv() * 360));
    if (i % 3) vineBack += s; else vineFront += s;
  }
  [[560, 150], [640, 186], [700, 170], [760, 200]].forEach(([x, y]) => (vineBack += line(`M${x} 90 Q${x - 10} ${(90 + y) / 2} ${x + 6} ${y}`, '#3F7F3A', 2)));
  vineFront += [[690, 130, '#F06AA6'], [712, 136, '#F49AC6'], [700, 140, '#FBC3DD'], [724, 126, '#EE7EB3'], [684, 120, '#F49AC6']].map(([x, y, col], i) => trumpet(x, y, col, i * 70)).join('') +
    [[682, 134, 20], [726, 136, -30], [704, 146, 80]].map(([x, y, a]) => e(x, y, 14, 8, '#4E9447', `transform="rotate(${a} ${x} ${y})"`)).join('');
  // losango de madeira com plantinhas, arandela
  let diamond = `<g transform="rotate(45 930 160)">${r(902, 132, 56, 56, '#A0703F', 4)}`;
  for (let k = 0; k < 4; k++) diamond += r(905, 136 + k * 13, 50, 9, '#B5834E', 2);
  diamond += '</g>' + [[918, 126, '#6E2A4A', -30], [930, 120, '#7A2E4A', 0], [942, 126, '#6E2A4A', 30], [924, 130, '#4E9447', -60], [936, 130, '#4E9447', 60]].map(([x, y, col, rot]) =>
    e(x, y - 8, 4.4, 13, col, `transform="rotate(${rot} ${x} ${y})"`)).join('');

  // ---- bicicleta encostada, pufe azul, vaso azul ----
  const wheel = (x) => c(x, 304, 28, 'none', 'stroke="#2A2A2E" stroke-width="5"') + c(x, 304, 3, '#6A7078') + [0, 45, 90, 135].map((a) => {
    const rd = (a * Math.PI) / 180;
    return line(`M${f1(x - Math.cos(rd) * 24)} ${f1(304 - Math.sin(rd) * 24)} L${f1(x + Math.cos(rd) * 24)} ${f1(304 + Math.sin(rd) * 24)}`, '#AEB4BA', 1);
  }).join('');
  const bike = wheel(214) + wheel(310) + line('M214 304 L254 304 L240 268 Z M254 304 L294 268 L240 268 M294 268 L310 304 M240 268 L236 256 M294 268 L290 250', '#2E3236', 4) +
    r(226, 250, 22, 6, '#1E1E22', 3) + line('M282 250 L300 248', '#1E1E22', 4) + c(254, 304, 6, 'none', 'stroke="#55595E" stroke-width="2"');
  const pufe = toy('pufe', e(386, 336, 50, 7, '#000', 'opacity=".12"') + p('M338 334 Q332 296 360 288 Q388 280 414 290 Q438 302 432 334 Z', '#2F6FC2') +
    p('M350 300 Q370 288 396 292', 'none', 'stroke="#5A93DC" stroke-width="4" stroke-linecap="round"') + slot('svPufe') + p('M338 334 Q340 316 360 314 Q388 312 412 314 Q432 318 432 334 Z', '#2A62AE'), 'boing');
  const vaso = e(480, 336, 30, 5, '#000', 'opacity=".12"') + line('M480 290 Q456 250 436 238 M480 290 Q478 240 482 222 M480 290 Q506 252 528 244 M480 290 Q462 266 446 270 M480 290 Q500 268 516 272', '#4E8A45', 3) +
    [[436, 238, -40], [482, 222, -90], [528, 244, 40], [446, 270, -20], [516, 272, 20]].map(([x, y, rot]) => e(x, y, 16, 5, '#5FA552', `transform="rotate(${rot} ${x} ${y})"`)).join('') +
    p('M456 288 L504 288 L498 336 L462 336 Z', '#24508E') + r(452, 284, 56, 9, '#2E62A8', 3) + line('M466 296 L464 330', '#4A7CC4', 3, 'opacity=".6"');

  // ---- banco de alvenaria com almofadas (estrela-do-mar, coral, listras) e armarinho de ripas ----
  let bench = r(780, 276, 310, 60, '#D9D5CD', 3) + line('M780 300 L1010 300', '#C9C4BA', 1.2) + line('M860 276 L860 336 M940 276 L940 336', '#C9C4BA', 1.2);
  bench += r(776, 266, 318, 12, '#B47D4B', 3) + r(776, 266, 318, 3, '#C9925E');
  for (let k = 0; k < 4; k++) bench += r(788, 204 + k * 15, 294, 10, '#A06F42', 2);
  bench += r(790, 200, 8, 68, '#8A5E36') + r(1072, 200, 8, 68, '#8A5E36');
  let cush = r(784, 252, 306, 18, '#FFFFFF', 8);
  for (let x = 792; x < 1084; x += 12) cush += r(x, 254, 6, 14, '#22325A', 1);
  bench += cush;
  const starPillow = r(806, 212, 60, 50, '#2D5DA1', 14) + p(K.starPath(836, 237, 18, 7), '#F4F7FB') + [[836, 222], [850, 233], [845, 249], [827, 249], [822, 233]].map(([x, y]) => c(x, y, 1.4, '#2D5DA1')).join('');
  const stripePillow = (() => { let s = r(1004, 214, 58, 48, '#FFFFFF', 12); for (let y = 220; y < 258; y += 8) s += r(1008, y, 50, 4, '#22325A', 2); return s; })();
  const coralPillow = r(946, 210, 60, 52, '#2D5DA1', 14) + line('M976 256 L976 226 M976 240 L962 226 M962 226 L958 216 M962 226 L966 216 M976 232 L990 220 M990 220 L996 212 M990 220 L986 210 M976 226 L976 214', '#F4F7FB', 3);
  const armario = ctr('svArmario',
    r(1016, 280, 66, 54, '#3A2A1E') + inside(c(1036, 318, 10, 'none', 'stroke="#3CBF6A" stroke-width="6"') + slot('svArmario')) +
    door('hr', (() => { let s = r(1016, 280, 66, 54, '#B07A48', 2); for (let x = 1020; x < 1080; x += 9) s += r(x, 282, 5, 50, '#9C6A3E', 1); return s + c(1024, 308, 2.6, '#5A3A22'); })()));
  const benchAll = bench + starPillow + slot('svAlmofadas') + coralPillow + stripePillow + armario;

  // ---- deck de pedra clara ----
  let deck = r(0, 330, 1100, 1200, '#E8E3D9');
  [350, 438, 480].forEach((y) => (deck += line(`M0 ${y} L1100 ${y}`, '#D6D0C4', 1.6)));
  deck += persp(K, 330, 540, 100, 9, 1.5, '#D6D0C4');

  // ---- piscina: borda de pedra, faixa de pastilhas azuis, água turquesa ----
  const MOSAIC = ['#1E5FA8', '#3B7FC4', '#2C9AD1', '#5DB2E0', '#174E8C'];
  let mosaic = '';
  const rmz = rng(2124);
  for (let x = PO.xb0; x < PO.xb1; x += 7) for (let y = PO.yb; y < PO.yb + 14; y += 7) mosaic += r(x + 0.5, y + 0.5, 6, 6, MOSAIC[Math.floor(rmz() * MOSAIC.length)], 1);
  const water = p(`M${PO.xb0} ${PO.yb + 14} L${PO.xb1} ${PO.yb + 14} L${PO.xf1} ${PO.yf} L${PO.xf0} ${PO.yf} Z`, '#3CC4E6') +
    p(`M${PO.xb0} ${PO.yb + 14} L${PO.xb1} ${PO.yb + 14} L${PO.xb1 + 4} ${PO.yb + 26} L${PO.xb0 - 4} ${PO.yb + 26} Z`, '#5ED3EE', 'opacity=".6"');
  let shim = '';
  [[300, 382, 60], [420, 396, 80], [560, 386, 70], [660, 404, 60], [360, 408, 50], [500, 374, 40]].forEach(([x, y, w], i) => {
    shim += line(`M${x} ${y} q${w / 4} -4 ${w / 2} 0 q${w / 4} 4 ${w / 2} 0`, '#BDF2FB', 2.4, `class="sv-shim" style="animation-delay:${(i * 0.37).toFixed(2)}s" opacity=".8"`);
  });
  const coping = r(PO.xb0 - 8, PO.yb - 8, PO.xb1 - PO.xb0 + 16, 8, '#F2EEE6', 2) +
    p(`M${PO.xb0 - 8} ${PO.yb} L${PO.xb0} ${PO.yb} L${PO.xf0} ${PO.yf} L${PO.xf0 - 10} ${PO.yf} Z`, '#F2EEE6') +
    p(`M${PO.xb1} ${PO.yb} L${PO.xb1 + 8} ${PO.yb} L${PO.xf1 + 10} ${PO.yf} L${PO.xf1} ${PO.yf} Z`, '#F2EEE6') +
    r(PO.xf0 - 12, PO.yf, PO.xf1 - PO.xf0 + 24, 12, '#F2EEE6', 3) + r(PO.xf0 - 12, PO.yf + 10, PO.xf1 - PO.xf0 + 24, 3, '#000', 0, 'opacity=".07"');
  // boia de colchão transparente e a rosquinha verde (a Charllotte pode estar boiando nela)
  const lounger = `<g transform="rotate(-6 372 388)">${r(320, 376, 104, 26, '#BFE6FA', 12, 'opacity=".75" stroke="#8FCDEB" stroke-width="2"')}${[['#FF6B8A', 0], ['#FFD166', 8], ['#7BD389', 16], ['#5DADE2', 24]].map(([col, dx]) => r(338 + dx, 380, 5, 18, col, 2, 'opacity=".8"')).join('')}${r(400, 378, 20, 22, '#D6F0FC', 9, 'opacity=".8"')}</g>`;
  const ringX = 626;
  const ringY = 386;
  const boia = toy('boiaVerde',
    e(ringX, ringY + 4, 46, 10, '#2BA9CF', 'opacity=".5"') + e(ringX, ringY, 44, 15, '#2FB463') + e(ringX, ringY - 2, 20, 6, '#3CC4E6') + p(`M${ringX - 34} ${ringY - 6} Q${ringX - 20} ${ringY - 14} ${ringX} ${ringY - 14}`, 'none', 'stroke="#7FE0A2" stroke-width="3" stroke-linecap="round"') +
    slot('svBoia') +
    p(`M${ringX - 44} ${ringY} Q${ringX - 44} ${ringY + 15} ${ringX} ${ringY + 15} Q${ringX + 44} ${ringY + 15} ${ringX + 44} ${ringY} Q${ringX + 30} ${ringY + 7} ${ringX} ${ringY + 7} Q${ringX - 30} ${ringY + 7} ${ringX - 44} ${ringY} Z`, '#2AA65A'), 'splash');
  // peneira de piscina encostada
  const net = line('M40 338 L74 124', '#3C7DD8', 4) + e(76, 114, 14, 22, 'none', 'stroke="#3C7DD8" stroke-width="3" transform="rotate(10 76 114)"') +
    e(76, 114, 12, 20, '#BFE0FF', 'opacity=".35" transform="rotate(10 76 114)"');

  return sky + wall + tree + vineBack + slot('svFlores') + vineFront + diamond + sconce(K, 1070, 200) + bike + vaso + pufe + benchAll + net +
    deck + mosaic + water + shim + lounger + boia + coping;
}

// ======================= exports =======================
export function silvanaRooms(K) {
  return [frente(K), sala(K), churrasqueira(K), piscina(K)];
}

export const SILVANA_CSS = `
.sv-cloud{animation:svCloud 28s ease-in-out infinite alternate}
@keyframes svCloud{from{transform:translateX(-16px)}to{transform:translateX(16px)}}
.sv-shim{animation:svShim 2.2s ease-in-out infinite alternate}
@keyframes svShim{from{opacity:.85;transform:translateX(-6px)}to{opacity:.25;transform:translateX(6px)}}
.sv-glow{animation:svGlow 1.4s ease-in-out infinite alternate}
@keyframes svGlow{from{opacity:.15}to{opacity:.4}}
.sv-npc{cursor:pointer}
.sv-jig{transform-box:fill-box;transform-origin:50% 100%;animation:svJig .45s ease-in-out infinite alternate}
@keyframes svJig{from{transform:scale(1.05,.94)}to{transform:scale(.97,1.04)}}
.sv-drip{transform-box:fill-box;transform-origin:50% 0;animation:svDrip 1.5s ease-in-out infinite alternate}
@keyframes svDrip{from{transform:scaleY(.55)}to{transform:scaleY(1.2)}}
.sv-bub{transform-box:fill-box;animation:svBub 1.5s ease-in infinite}
@keyframes svBub{0%{transform:translateY(0) scale(.6);opacity:0}25%{opacity:.95}100%{transform:translateY(-38px) scale(1.1);opacity:0}}
.sv-cauldron{cursor:pointer;transition:opacity .5s}
`;

// ---------- frentes dos esconderijos ----------
const LILY_FRONT = (() => {
  let g = '';
  for (let k = 0; k < 6; k++) g += E(0, -12, 4.6, 13, k % 2 ? '#FF8A2A' : '#FF7414', `transform="rotate(${k * 60})"`);
  g += C(0, 0, 4, '#E85E10');
  return `<g transform="translate(806 262) rotate(-10) scale(.8)">${g}</g>`;
})();

// a Charllotte na casa da vó (letra "s" no sorteio do dia)
export const SILVANA_HIDEOUTS = [
  { room: 18, slot: 'svSamambaia', x: 380, y: 152, s: 0.2, pose: { arms: 'edge', legs: 'none', eyes: 'happy' },
    letter: 'Cheguei na casa da vó Silvana! Subi num vaso pendurado no teto da varanda, no meio de umas folhinhas verdes que caem igual cabelo comprido. 🌿',
    riddle: 'Estou num vaso que fica pendurado por correntinhas lá no alto da varanda, cheio de folhas que caem como cabelo comprido. 🌿',
    caption: 'No vaso de samambaia da varanda', found: 'Achou! Daqui de cima eu vejo quem chega no portão!' },
  { room: 18, slot: 'svCadeira', x: 712, y: 340, s: 0.2, pose: { arms: 'down', legs: 'front', eyes: 'happy' },
    letter: 'Sentei numa cadeira de vime da varanda, no meio das almofadas listradas. Fiquei tão confortável que quase cochilei! 🪑',
    riddle: 'Estou sentada num trono trançado e escuro, perto da janela, com almofadas de listras azuis e brancas.',
    caption: 'Na cadeira de vime da varanda', found: 'Achou! Essa cadeira é fofinha igual nuvem!' },
  { room: 18, slot: 'svArbusto', x: 900, y: 500, s: 0.2, pose: { arms: 'up', legs: 'none', mouth: 'open' },
    letter: 'Me escondi no jardim da frente, dentro de uma moita amarelinha que parece feita de ouro! 🌼',
    riddle: 'Virei planta! Estou numa bola de folhinhas verde-amarelas, pertinho do caminho de pedras do jardim.',
    caption: 'Na moita amarela do jardim', found: 'Achou! Tinha uma joaninha aqui comigo!' },
  { room: 19, slot: 'svLirios', x: 812, y: 262, s: 0.2, pose: { arms: 'up', legs: 'none', eyes: 'happy' },
    after: LILY_FRONT,
    letter: 'Na sala da vó tem um vaso azul enorme, cheio de flores laranja. Eu virei uma flor também! 🌺',
    riddle: 'Estou no meio de flores cor de laranja, em cima de um vaso azul cheio de quadradinhos, bem no meio da mesa de madeira.',
    caption: 'No vaso de lírios da mesa', found: 'Achou! Eu era a flor mais bonita do vaso, né?' },
  { room: 19, slot: 'svEscada', x: 584, y: 350, s: 0.2, pose: { arms: 'down', legs: 'dangle', eyes: 'happy' },
    letter: 'Subi uns degraus de uma escada branca que gira, gira, gira... mas não fui até lá em cima, porque lá é surpresa! 🌀',
    riddle: 'Estou sentada numa escada branca que dá voltas igual caracol. Subi só um pedacinho!',
    caption: 'Na escada caracol', found: 'Achou! Fiquei tontinha de tanto rodar!' },
  { room: 19, slot: 'svCesto', x: 220, y: 362, s: 0.2, pose: { arms: 'edge', legs: 'none', mouth: 'o' },
    letter: 'Embaixo do móvel do espelho tem uns cestos de palha com almofadas coloridas por cima. Levantei uma e entrei! 🧺',
    riddle: 'Embaixo do móvel do espelho tem dois cestos trançados com chapéu de retalhos coloridos. Estou dentro de um deles!',
    caption: 'Dentro do cesto de palha', found: 'Achou! Aqui dentro é quentinho e escurinho!' },
  { room: 19, slot: 'svGarca', x: 270, y: 296, s: 0.2, pose: { arms: 'down', legs: 'dangle', eyes: 'happy' },
    letter: 'Fiz amizade com uma passarinha azul de pernas compridas que mora em cima do móvel do espelho. Ela é bem quietinha! 🐦',
    riddle: 'Estou ao lado de uma ave azul de pernas finas e pescoço comprido, na frente de um espelho grande.',
    caption: 'Do lado da garça azul', found: 'Achou! A garça não contou para ninguém!' },
  { room: 19, slot: 'svEspelho', x: 330, y: 114, s: 0.2, pose: { arms: 'down', legs: 'dangle', eyes: 'happy' },
    letter: 'Subi no espelho grande da sala, perto da porta. Lá de cima eu dou tchau para mim mesma! 🪞',
    riddle: 'Estou sentada lá em cima da moldura de madeira de um espelho grande, perto da porta de entrada.',
    caption: 'Em cima do espelho da sala', found: 'Achou! Você viu a minha cara no espelho?' },
  { room: 20, slot: 'svLatas', x: 344, y: 170, s: 0.2, pose: { arms: 'edge', legs: 'none', eyes: 'happy' },
    letter: 'Na parede da churrasqueira tem uma prateleira com três latas de guardar coisas. Me escondi atrás delas! 🫙',
    riddle: 'Estou atrás de três potinhos com tampa de madeira, numa tábua presa na parede, do ladinho de uma panela pendurada.',
    caption: 'Atrás das latas da prateleira', found: 'Achou! Tinha cheirinho de canela aqui!' },
  { room: 20, slot: 'svLenha', x: 352, y: 362, s: 0.2, pose: { arms: 'down', legs: 'front', eyes: 'happy' },
    letter: 'O vô Camargo empilhou um montão de madeira para o churrasco. Eu subi lá em cima! 🪵',
    riddle: 'Estou em cima de um monte de pauzinhos de madeira empilhados, do ladinho de uma casinha de tijolos com chaminé.',
    caption: 'Em cima da lenha', found: 'Achou! Cuidado com as farpas, hein!' },
  { room: 20, slot: 'svToalha', x: 581, y: 448, s: 0.22, pose: { arms: 'edge', legs: 'none', mouth: 'open' },
    letter: 'Fui para debaixo da mesa grande! Ninguém me vê, porque a toalha branca vai até quase o chão. Levanta a toalha! 🤫',
    riddle: 'Embaixo de um pano branco cheio de furinhos, na mesa comprida. Levante a pontinha!',
    caption: 'Embaixo da mesa', found: 'Achou! Daqui eu só via os pés de todo mundo!' },
  { room: 20, slot: 'svBancoCha', x: 884, y: 322, s: 0.2, pose: { arms: 'edge', legs: 'none', eyes: 'happy' },
    letter: 'Hoje eu vou ajudar na barraca de chá! Estou no banco de madeira, atrás de uma almofada azul. ☕',
    riddle: 'Estou num banco de madeira cheio de desenhos, atrás de uma almofada azul, pertinho das taças de chá.',
    caption: 'No banco da barraca de chá', found: 'Achou! Um chá de amora, por favor!' },
  { room: 21, slot: 'svBoia', x: 626, y: 384, s: 0.2, pose: { arms: 'up', legs: 'none', mouth: 'open', eyes: 'happy' },
    letter: 'Fui nadar! Estou boiando numa rosquinha verde no meio da piscina da vó. Que delícia! 🛟',
    riddle: 'Estou boiando numa rosquinha verde que não é de comer, numa água bem azul.',
    caption: 'Na boia da piscina', found: 'Achou! Splash! Vem nadar comigo!' },
  { room: 21, slot: 'svAlmofadas', x: 906, y: 262, s: 0.2, pose: { arms: 'down', legs: 'none', eyes: 'closed' },
    letter: 'Deitei no banco da piscina, no meio das almofadas azuis. Uma tem estrela-do-mar! Hora de um solzinho! 😎',
    riddle: 'Estou no meio de almofadas azuis: uma tem uma estrela-do-mar e a outra tem um coral desenhado.',
    caption: 'Entre as almofadas do banco da piscina', found: 'Achou! Eu estava fingindo que era uma almofada!' },
  { room: 21, slot: 'svFlores', x: 705, y: 128, s: 0.2, pose: { arms: 'up', legs: 'none', eyes: 'happy' },
    letter: 'No muro da piscina tem uma planta que dá um monte de flores cor-de-rosa. Subi lá e virei flor! 🌸',
    riddle: 'Estou lá em cima do muro, escondidinha num monte de flores cor-de-rosa.',
    caption: 'Nas flores cor-de-rosa do muro', found: 'Achou! Que cheirinho bom tem aqui!' },
  { room: 21, slot: 'svArmario', x: 1052, y: 330, s: 0.2, pose: { arms: 'edge', legs: 'none', mouth: 'o' },
    letter: 'Embaixo do banco da piscina tem uma portinha de madeira. Entrei lá para guardar as boias... e fiquei! 🚪',
    riddle: 'Embaixo do banco comprido da piscina tem uma portinha de ripas de madeira. Estou lá dentro!',
    caption: 'No armarinho embaixo do banco', found: 'Achou! Aqui guarda as boias... e eu!' },
  { room: 21, slot: 'svPufe', x: 388, y: 306, s: 0.2, pose: { arms: 'up', legs: 'none', mouth: 'open' },
    letter: 'Achei um pufe azul que parece uma almofada gigante, perto da bicicleta. Pulei em cima! 💙',
    riddle: 'Estou afundada num saco azul e fofo, perto de uma bicicleta encostada no muro.',
    caption: 'No pufe azul da piscina', found: 'Achou! Esse pufe me engoliu!' },
];

export const SILVANA_KEYS = [
  { room: 18, x: 120, y: 304, rot: -15 },
  { room: 18, x: 1040, y: 262, rot: 0 },
  { room: 18, x: 600, y: 300, rot: -10 },
  { room: 19, x: 432, y: 352, rot: 0 },
  { room: 19, x: 220, y: 396, rot: 0, ctr: 'svCesto' },
  { room: 20, x: 300, y: 222, rot: -10 },
  { room: 20, x: 520, y: 440, rot: 0, ctr: 'svToalha' },
  { room: 21, x: 520, y: 320, rot: -20 },
  { room: 21, x: 1036, y: 312, rot: 0, ctr: 'svArmario' },
];

// ---------- bagunça da visita (chinelos, almofada, guardanapos, toalha molhada) ----------
export const SILVANA_MESS = [
  { id: 'svChinelos', room: 18, x: 430, y: 494, svg: `<g transform="rotate(-24 414 492)">${E(414, 492, 22, 9, '#FF6B8A')}${L('M404 488 L414 494 L424 488', '#FFFFFF', 2.4)}</g>` +
    `<g transform="rotate(30 452 500)">${E(452, 500, 22, 9, '#FF6B8A')}${L('M442 496 L452 502 L462 496', '#FFFFFF', 2.4)}</g>` },
  { id: 'svAlmofadaChao', room: 19, x: 470, y: 486, svg: `<g transform="rotate(-14 470 486)">${R(430, 470, 82, 30, '#2B2F55', 10)}${R(440, 476, 12, 9, '#7A2E3A', 2)}${R(462, 484, 12, 9, '#C9A24A', 2)}${R(486, 476, 12, 9, '#2E6B6A', 2)}</g>` },
  { id: 'svGuardanapos', room: 20, x: 300, y: 488, svg: [[276, 486, -20], [306, 494, 25], [330, 482, -5]].map(([x, y, a]) => `<g transform="rotate(${a} ${x} ${y})">${P(`M${x - 12} ${y - 8} L${x + 10} ${y - 10} L${x + 12} ${y + 8} L${x - 10} ${y + 10} Z`, '#FFFFFF', 'stroke="#DDD8CE" stroke-width="1.2"')}</g>`).join('') +
    L('M286 506 L318 500', '#FF6B8A', 3) + L('M300 510 L330 512', '#5DADE2', 3) },
  { id: 'svToalhaMolhada', room: 21, x: 560, y: 488, svg: P('M520 496 Q524 468 560 474 Q598 466 604 492 Q584 508 552 504 Q530 506 520 496 Z', '#FF9A5C') + L('M532 488 Q560 482 590 490', '#FFD0A8', 4) +
    E(612, 506, 7, 2.4, '#8FD3EE', 'opacity=".8"') + E(508, 508, 6, 2, '#8FD3EE', 'opacity=".8"') + E(596, 516, 5, 1.8, '#8FD3EE', 'opacity=".8"') },
];
