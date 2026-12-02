// Casa de Praia — cômodos de dentro (8 quarto dela, 9 suíte, 10 sala), inspirados nas fotos da casa no Frade (Angra dos Reis).
// K = kit de desenho do art.js (r, c, e, p, line, txt, slot, ctr, inside, door, toy, base...).
// Coordenadas locais do cômodo (0..1100 x 0..540). FLOOR = 330. Este arquivo NÃO importa o art.js (evita import circular).

const WALL = '#F7F5F0';

const f1 = (v) => (Math.round(v * 10) / 10).toString();

function heartD(cx, cy, w) {
  return `M${f1(cx)} ${f1(cy + 0.36 * w)} C${f1(cx - 0.62 * w)} ${f1(cy - 0.04 * w)} ${f1(cx - 0.42 * w)} ${f1(cy - 0.56 * w)} ${f1(cx)} ${f1(cy - 0.24 * w)} ` +
    `C${f1(cx + 0.42 * w)} ${f1(cy - 0.56 * w)} ${f1(cx + 0.62 * w)} ${f1(cy - 0.04 * w)} ${f1(cx)} ${f1(cy + 0.36 * w)} Z`;
}

// porcelanato claro em placas grandes (perspectiva leve)
function porcelain(K) {
  const { r, e, line, RW, FLOOR } = K;
  let s = r(0, FLOOR, RW, 1200, '#F2EEE7');
  [356, 392, 442, 508].forEach((y) => (s += r(0, y, RW, 2, '#E3DACB', 0, 'opacity=".9"')));
  for (let i = -8; i <= 8; i++) s += line(`M${550 + i * 80} ${FLOOR} L${550 + i * 150} 600`, '#E3DACB', 2, 'opacity=".8"');
  return s + e(550, 440, 460, 46, '#FFFFFF', 'opacity=".28"');
}

function palm(K, x, y, h, col = '#3E8E4E') {
  const { e, line } = K;
  const tx = x + 4;
  const ty = y - h;
  let s = line(`M${x} ${y} Q${x - 6} ${y - h / 2} ${tx} ${ty}`, '#8B6A4A', 4);
  [-165, -125, -70, -20, 25, 160].forEach((a) => {
    const rad = (a * Math.PI) / 180;
    const cx = tx + Math.cos(rad) * 14;
    const cy = ty + Math.sin(rad) * 7 + 3;
    s += e(f1(cx), f1(cy), 17, 4.5, col, `transform="rotate(${a} ${f1(cx)} ${f1(cy)})"`);
  });
  return s;
}

// ======================= 8 — QUARTO DELA =======================
function quarto(K) {
  const { r, c, e, p, line, slot, ctr, inside, door, toy, base } = K;
  const SPREAD = '#6FAFAA';
  const SPREAD_D = '#5A9893';
  const SPREAD_L = '#8CC4BF';

  // ---- janela grande: morro verde e o prédio de ripas de madeira ----
  let slats = '';
  for (let x = 152; x < 268; x += 11) slats += r(x, 204, 5, 62, '#A06D45');
  const view = r(40, 60, 230, 250, '#CFEAFB') + e(92, 100, 34, 12, '#FFFFFF', 'opacity=".9"') + e(120, 92, 22, 10, '#FFFFFF', 'opacity=".9"') +
    p('M40 196 Q84 132 132 158 Q176 104 226 146 Q252 128 270 150 L270 310 L40 310 Z', '#93BC9E') +
    p('M40 232 Q96 196 150 214 Q206 192 270 214 L270 310 L40 310 Z', '#6F9F80') +
    r(146, 196, 124, 80, '#F4F1EA') + slats + r(146, 196, 124, 6, '#DCD6CB') +
    c(64, 284, 28, '#4F9A5E') + c(104, 292, 22, '#5DAE6A') + c(214, 292, 26, '#4F9A5E') + c(252, 284, 18, '#5DAE6A') + c(150, 300, 20, '#4A8F58');
  const win = '<defs><clipPath id="bpInWin8"><rect x="46" y="66" width="208" height="228"/></clipPath></defs>' +
    r(36, 56, 228, 248, '#FFFFFF', 4, 'stroke="#E4E0D8" stroke-width="2"') +
    `<g clip-path="url(#bpInWin8)">${view}${p('M60 66 L110 66 L60 160 Z', '#FFFFFF', 'opacity=".28"')}${p('M150 66 L170 66 L90 294 L70 294 Z', '#FFFFFF', 'opacity=".18"')}</g>` +
    r(46, 192, 208, 9, '#FFFFFF') + r(46, 199, 208, 2, '#DAD5CC') + r(140, 204, 22, 5, '#C9CDD2', 2);
  const sill = r(28, 296, 246, 12, '#FFFFFF', 4) + r(28, 304, 246, 4, '#000', 0, 'opacity=".06"');
  const curtain = r(22, 42, 282, 5, '#D8D2C8', 2.5) + c(22, 44.5, 5, '#CFC8BC') + c(304, 44.5, 5, '#CFC8BC') +
    p('M234 46 L296 46 Q290 182 300 322 L238 322 Q244 182 234 46 Z', '#FFFFFF', 'opacity=".92"') +
    line('M252 50 Q258 190 252 318 M270 50 Q276 190 272 318 M286 50 Q290 190 290 318', '#E9E5DE', 2.5);

  // ---- quadrinhos de coração (o motor troca a cor do .hfill) ----
  const HEARTS = [[536, 124, '#E5533D'], [612, 96, '#3FA66B'], [688, 124, '#F2C14E'], [612, 176, '#2B3A67']];
  const hearts = HEARTS.map(([cx, cy, col], i) => (i === 3 ? slot('qpHearts') : '') + toy(`heart${i}`,
    r(cx - 26, cy - 26, 52, 52, '#FFFFFF', 2, 'stroke="#E4E0D8" stroke-width="1.5"') +
    r(cx + 26, cy - 23, 3, 52, '#000', 0, 'opacity=".07"') + r(cx - 23, cy + 26, 52, 3, '#000', 0, 'opacity=".07"') +
    `<path class="hfill" d="${heartD(cx, cy + 3, 30)}" fill="${col}"/>` +
    p(heartD(cx - 5, cy - 2, 9), '#FFFFFF', 'opacity=".3"'), 'pop', 'bp-heart')).join('');

  // ---- arandelas de linho ----
  const sconce = (name, x) => toy(name,
    e(x, 176, 46, 86, '#FFF1B8', 'class="lamp-light"') +
    r(x - 7, 146, 14, 22, '#E2DCD0', 3) + p(`M${x - 18} 154 L${x + 18} 154 L${x + 21} 194 L${x - 21} 194 Z`, '#EFE4CF') +
    p(`M${x + 6} 154 L${x + 18} 154 L${x + 21} 194 L${x + 8} 194 Z`, '#E2D4BA') + r(x - 21, 192, 42, 4, '#DCCDB2', 2) +
    c(x, 197, 5, '#FFF7D6', 'class="lamp-light"'), 'click');

  // ---- camas de solteiro com colcha verde-água ----
  const bed = (name, x0, pillowSlot) => {
    let fringe = '';
    for (let x = x0; x < x0 + 266; x += 7) fringe += line(`M${x} 384 L${x} 395`, SPREAD_L, 2);
    let waffle = '';
    for (let y = 314, k = 0; y < 380; y += 12, k++) for (let x = x0 + 6; x < x0 + 260; x += 12) waffle += c(x + (k % 2) * 6, y, 1.5, '#FFFFFF', 'opacity=".25"');
    return toy(name,
      r(x0 + 8, 380, 246, 22, '#3B2B22', 3) + r(x0 + 14, 398, 10, 14, '#2E211B', 2) + r(x0 + 238, 398, 10, 14, '#2E211B', 2) +
      r(x0, 282, 262, 22, SPREAD_L, 9) +
      (pillowSlot ? slot(pillowSlot) : '') +
      r(x0 + 8, 256, 88, 36, '#FFFFFF', 16) + r(x0 + 8, 278, 88, 14, '#ECEBE6', 7) +
      r(x0 - 4, 296, 270, 90, SPREAD, 9) + r(x0 - 4, 296, 270, 10, SPREAD_L, 5, 'opacity=".75"') + waffle + fringe +
      r(x0 + 236, 300, 30, 86, SPREAD_D, 9, 'opacity=".3"'), 'boing');
  };

  // ---- toalhas enroladas que viram bichinhos (cisnes / elefante) ----
  const roll = (tx, ty) => r(tx, ty, 44, 18, '#FFFFFF', 9) + r(tx + 16, ty, 6, 18, '#5B6270') + r(tx + 26, ty, 3, 18, '#5B6270') +
    e(tx + 3, ty + 9, 6, 9, '#EEECE7') + line(`M${tx + 3} ${ty + 6} Q${tx + 7} ${ty + 9} ${tx + 3} ${ty + 12} Q${tx} ${ty + 9} ${tx + 3} ${ty + 7}`, '#D6D2CA', 1.3);
  const swan = (sx, d) => e(sx, 286, 19, 8.5, '#FFFFFF') + p(`M${sx - d * 14} 283 Q${sx - d * 26} 272 ${sx - d * 18} 288 Z`, '#F1EFEA') +
    line(`M${sx + d * 8} 284 Q${sx + d * 2} 264 ${sx + d * 10} 254 Q${sx + d * 16} 248 ${sx + d * 16} 258`, '#FFFFFF', 7) +
    c(sx + d * 15, 256, 5, '#FFFFFF') + p(`M${sx + d * 19} 255 L${sx + d * 25} 258 L${sx + d * 19} 260 Z`, '#FF9F43') + c(sx + d * 15, 254, 1.2, '#333');
  const towel = (name, x) => toy(name,
    `<g class="tw-roll">${roll(x - 32, 278)}${roll(x + 10, 276)}</g>` +
    `<g class="tw-swan">${swan(x - 22, 1)}${swan(x + 22, -1)}${p(heartD(x, 236, 12), '#FF8FB8')}</g>` +
    `<g class="tw-ele">${e(x - 6, 284, 28, 12, '#F4F2EE')}${r(x - 30, 288, 9, 8, '#EEEBE5', 3)}${r(x + 6, 288, 9, 8, '#EEEBE5', 3)}` +
    `${c(x + 22, 272, 14, '#F4F2EE')}${e(x + 12, 270, 9, 13, '#E6E2DA')}${line(`M${x + 33} 276 Q${x + 41} 290 ${x + 34} 296`, '#F4F2EE', 6)}` +
    `${c(x + 25, 268, 3, '#FFFFFF')}${c(x + 25, 268, 1.6, '#222')}${c(x + 31, 268, 2.6, '#FFFFFF')}${c(x + 31, 268, 1.4, '#222')}</g>`, 'pop', 'bp-towel');

  // ---- mesinha de madeira escura entre as camas (gaveta abre) ----
  const sideTable = ctr('sidetable',
    r(574, 290, 92, 10, '#4A3428', 3) + r(580, 298, 80, 90, '#3E2B21', 2) + r(584, 386, 8, 18, '#2E211B', 2) + r(648, 386, 8, 18, '#2E211B', 2) +
    r(586, 352, 68, 28, '#2E2019', 2) + r(594, 358, 14, 20, '#5DADE2', 2) + r(610, 362, 12, 16, '#F2C14E', 2) +
    `<g class="sc">${r(588, 310, 64, 32, '#5A4030', 3)}${c(620, 326, 3.2, '#C9A36B')}</g>` +
    `<g class="so">${r(588, 310, 64, 32, '#1E140E', 2)}</g>` +
    inside(slot('qpTable')) +
    `<g class="so">${p('M582 334 L658 334 L654 362 L586 362 Z', '#5A4030')}${c(620, 348, 3.2, '#C9A36B')}${r(582, 330, 76, 6, '#6B4C38', 2)}</g>` +
    // conchinha e livrinho em cima
    p('M598 291 Q604 274 616 282 Q624 276 630 291 Z', '#F7C9B6') + line('M605 289 L609 280 M614 290 L615 279 M622 290 L622 281', '#E8A58E', 1.2) +
    r(636, 282, 20, 8, '#5DADE2', 2) + r(638, 279, 16, 4, '#FFFFFF', 1));

  // ---- mala de viagem (abre como uma portinha) ----
  let ridges = '';
  for (let x = 990; x < 1058; x += 14) ridges += r(x, 372, 5, 88, '#E66A58', 2.5);
  const mala = r(1004, 344, 32, 18, 'none', 7, 'stroke="#3B3B44" stroke-width="4"') +
    ctr('mala',
      r(978, 362, 86, 106, '#B9584A', 12) +
      inside(r(984, 368, 74, 94, '#F8E9DC', 8) + line('M990 384 L1052 384 M990 444 L1052 444', '#D9C3B0', 3) +
        p('M990 398 L1002 390 L1010 400 L1018 390 L1030 398 L1027 428 L993 428 Z', '#FF8FB8') + r(990, 410, 40, 4, '#FFFFFF', 0, 'opacity=".7"') +
        e(1046, 452, 10, 5, '#5DADE2') + e(1047, 443, 9, 4.5, '#7CC4E8') + slot('qpMala')) +
      door('hr', r(976, 360, 90, 110, '#F07C6B', 12) + ridges + c(998, 384, 10, '#FFE066') + c(998, 384, 5, '#FFB347') +
        p('M1030 440 Q1040 430 1050 440 Q1060 450 1052 452 L1028 452 Q1022 448 1030 440 Z', '#7CC4E8') + r(976, 360, 90, 8, '#FF9A8A', 6, 'opacity=".6"'))) +
    c(990, 474, 5, '#2B2B30') + c(1052, 474, 5, '#2B2B30');

  const switches = r(474, 226, 14, 22, '#FFFFFF', 3, 'stroke="#E3E0DA" stroke-width="1"') + r(478, 232, 6, 9, '#ECEAE5', 1.5) +
    r(960, 226, 14, 22, '#FFFFFF', 3, 'stroke="#E3E0DA" stroke-width="1"') + r(964, 232, 6, 9, '#ECEAE5', 1.5);
  const rugQ = e(620, 452, 156, 24, '#E6D7B9') + e(620, 452, 136, 17, 'none', 'stroke="#FFFFFF" stroke-width="3" stroke-dasharray="10 8" opacity=".8"');

  return base(WALL, '', porcelain(K)) + win + sill + slot('qpWindow') + curtain +
    hearts + switches + sconce('sconceA', 360) + sconce('sconceB', 880) + slot('qpSconce') +
    rugQ + bed('bedA', 300, 'qpPillowA') + towel('towelA', 450) + sideTable + bed('bedB', 680, null) + towel('towelB', 830) +
    slot('qpTowel') + slot('qpTowelFront') + mala;
}

// ======================= 9 — SUÍTE =======================
function suite(K) {
  const { r, c, e, p, line, slot, ctr, inside, door, toy, base, rng } = K;

  // ---- porta do banheiro aberta: espelho e bancada de venezianas ----
  let louv = '';
  for (let y = 236; y < 312; y += 8) louv += r(42, y, 136, 3.5, '#ECEAE5', 1);
  const bath = r(14, 56, 196, 274, '#FFFFFF', 3) + r(24, 66, 176, 264, '#ECE9E3') +
    r(44, 84, 128, 120, '#DCEEF6', 4, 'stroke="#C9D3DA" stroke-width="3"') + p('M56 92 L92 92 L56 150 Z', '#FFFFFF', 'opacity=".5"') +
    c(70, 76, 4, '#FFF4C2') + c(108, 76, 4, '#FFF4C2') + c(146, 76, 4, '#FFF4C2') +
    r(34, 212, 152, 12, '#3B3B42', 3) + r(38, 224, 144, 94, '#FFFFFF', 2) + louv + r(109, 226, 2, 90, '#E3E0DA') +
    r(60, 198, 10, 14, '#FFFFFF', 3) + r(76, 202, 8, 10, '#F4F1EA', 2) + c(152, 206, 6, '#F4F1EA') +
    r(24, 318, 176, 12, '#E6E0D5') + p('M14 56 L38 70 L38 322 L14 334 Z', '#F6F4F0') + c(30, 200, 3, '#B9BEC6');

  // ---- armário branco de venezianas ----
  const louvDoor = (x, w, y0, h) => {
    let s = r(x, y0, w, h, '#FFFFFF', 3, 'stroke="#E3E0DA" stroke-width="1.5"');
    for (let y = y0 + 10; y < y0 + h - 8; y += 9) s += r(x + 8, y, w - 16, 4, '#EFEDE8', 1.5) + r(x + 8, y + 4, w - 16, 1.2, '#DCD8D0');
    return s;
  };
  const hanger = (x) => line(`M${x} 138 L${x} 146`, '#9AA7B4', 2) + line(`M${x - 15} 154 L${x} 146 L${x + 15} 154 Z`, '#9AA7B4', 2);
  const clothes = hanger(248) + p('M232 152 L264 152 L272 250 L224 250 Z', '#43C1C9') +
      [[238, 172], [256, 190], [240, 214], [260, 232], [250, 160]].map(([x, y]) => c(x, y, 3, '#FFFFFF', 'opacity=".75"')).join('') +
    hanger(290) + p('M278 154 L302 154 L304 174 Q298 200 302 212 L278 212 Q282 200 276 174 Z', '#FF7F6B') + r(277, 184, 26, 4, '#FFFFFF', 0, 'opacity=".8"') +
    hanger(332) + r(318, 152, 28, 64, '#BFE0F5', 5) + r(318, 166, 28, 4, '#5DADE2') + r(318, 182, 28, 4, '#5DADE2') + r(318, 198, 28, 4, '#5DADE2');
  const bagBack = p('M238 270 Q262 246 286 270', 'none', 'stroke="#B98F4A" stroke-width="4"') + p('M232 274 L292 274 L288 296 L236 296 Z', '#C9A25A');
  const bagFront = p('M230 290 L294 290 L288 326 L236 326 Z', '#D9B36B') + line('M236 300 L290 300 M238 310 L288 310 M240 320 L286 320', '#C49A52', 1.6) +
    r(252, 294, 20, 8, '#FF8FB8', 3);
  const closet = r(220, 30, 140, 82, '#FFFFFF', 3, 'stroke="#E3E0DA" stroke-width="1.5"') + louvDoor(224, 64, 34, 74) + louvDoor(292, 64, 34, 74) +
    c(284, 72, 2.4, '#B9BEC6') + c(296, 72, 2.4, '#B9BEC6') +
    ctr('closetP',
      r(222, 116, 136, 212, '#EAE5DC') + r(226, 136, 128, 4, '#B9BEC6', 2) +
      inside(clothes + bagBack + slot('suCloset') + bagFront) +
      door('hl', louvDoor(220, 70, 114, 216) + c(284, 226, 3, '#B9BEC6')) +
      door('hr', louvDoor(290, 70, 114, 216) + c(296, 226, 3, '#B9BEC6')));

  // ---- plaquinha de madeira com ganchos + chapéu de palha ----
  const sign = p('M378 148 L468 144 L470 164 L380 168 Z', '#A9C3CF') + line('M386 154 L460 151 M388 160 L462 157', '#8FAAB6', 1.5) +
    c(396, 158, 2.5, '#6E7C86') + c(456, 155, 2.5, '#6E7C86') +
    line('M424 164 L424 174 Q424 180 430 178', '#6E7C86', 2.5) + line('M452 162 L452 172 Q452 178 458 176', '#6E7C86', 2.5);
  const hat = toy('hat', `<g transform="rotate(-10 424 196)">${e(424, 200, 36, 10, '#E2C27A')}${e(424, 198, 31, 7, '#EBCF8E')}` +
    `${p('M406 199 Q405 170 424 170 Q443 170 442 199 Z', '#E8C885')}${r(406, 186, 36, 7, '#2B2B30')}` +
    `${line('M410 178 L438 178 M408 193 L440 193', '#D4B06A', 1.2)}${line('M394 203 L454 203', '#D4B06A', 1)}</g>`, 'pop');

  // ---- quadro das ninfeias (ganha vida com .alive) ----
  const rnd = rng(509);
  const WCOL = ['#5FAFB8', '#2E6F8A', '#7CC3BE', '#4E9BB0', '#9BD3C8', '#2F5F7F', '#6FB7A8'];
  let strokes = '';
  for (let i = 0; i < 70; i++) {
    strokes += r(f1(536 + rnd() * 220), f1(58 + rnd() * 100), f1(12 + rnd() * 22), 3, WCOL[i % WCOL.length], 1.5, 'opacity=".85"');
  }
  for (let i = 0; i < 14; i++) strokes += r(f1(540 + rnd() * 215), 58, 3, f1(14 + rnd() * 30), '#4E8F6E', 1.5, 'opacity=".55"');
  const pad = (x, y, w = 18, col = '#4F9A5A') => e(x, y, w, w / 3, col) + p(`M${x} ${y} L${x + w * 0.9} ${y - 2} L${x + w * 0.9} ${y + 2} Z`, '#3D8AA3');
  const lily = (x, y, col = '#F6A8C4') => `<g class="mn-lily">${c(x - 3, y - 2, 3, '#FFFFFF')}${c(x + 3, y - 2, 3, '#F9C8DA')}${c(x, y - 4, 4, col)}${c(x, y - 4, 1.8, '#FFE38A')}</g>`;
  const frog = `<g class="mn-frog">${e(736, 147, 7, 5, '#5FAE4A')}${c(732, 142, 2.6, '#5FAE4A')}${c(740, 142, 2.6, '#5FAE4A')}` +
    `${c(732, 142, 1.1, '#222')}${c(740, 142, 1.1, '#222')}${e(730, 151, 3.5, 1.6, '#4C9A3A')}${e(742, 151, 3.5, 1.6, '#4C9A3A')}</g>`;
  const monet = toy('monet',
    '<defs><clipPath id="bpInMonet"><rect x="542" y="58" width="216" height="98"/></clipPath></defs>' +
    r(520, 40, 260, 144, '#EFE7DA', 3, 'stroke="#D8CDBB" stroke-width="2"') + r(530, 48, 240, 128, '#FFFFFF') +
    `<g clip-path="url(#bpInMonet)">${r(540, 56, 220, 104, '#3D8AA3')}<g class="mn-water">${strokes}</g>` +
    pad(578, 82, 14, '#6DB56B') + pad(640, 100) + pad(700, 78, 15, '#6DB56B') + pad(668, 150) + pad(736, 152) + pad(604, 154, 20) + pad(560, 128, 13, '#6DB56B') + pad(728, 118, 13) +
    lily(584, 80) + lily(646, 98, '#FFFFFF') + lily(706, 76) + lily(566, 126, '#FFFFFF') + lily(732, 116) +
    slot('suMonet') + frog + '</g>' +
    r(540, 56, 220, 104, 'none', 0, 'stroke="#2F5F7F" stroke-width="1" opacity=".3"') +
    `<text x="650" y="172" font-size="10" fill="#4C5E86" text-anchor="middle" font-family="Patrick Hand, cursive" font-style="italic">Claude Monet</text>`, 'sparkle');

  // ---- cama de casal com cabeceira escura de venezianas ----
  let head = r(492, 188, 416, 12, '#2A1E18', 4) + r(498, 196, 404, 110, '#3A2A22', 3);
  for (let i = 0; i < 4; i++) {
    const x = 506 + i * 99;
    head += r(x, 204, 91, 96, '#2E211B', 3);
    for (let y = 210; y < 296; y += 7) head += r(x + 6, y, 79, 3.5, '#4A372D', 1);
  }
  let waffle = '';
  for (let y = 338, k = 0; y < 378; y += 10, k++) for (let x = 482; x < 626; x += 10) waffle += c(x + (k % 2) * 5, y, 1.4, '#E3E1DB');
  const towelRoll = (tx, ty) => r(tx, ty, 50, 18, '#EFE6D6', 9) + r(tx + 18, ty, 5, 18, '#3B3B44') + r(tx + 27, ty, 3, 18, '#3B3B44') + e(tx + 3, ty + 9, 6, 9, '#E3D8C4');
  const bedS = toy('bedS', head +
    r(520, 236, 160, 56, '#FFFFFF', 20) + r(720, 236, 160, 56, '#FFFFFF', 20) +
    slot('suPillow') +
    r(546, 252, 116, 42, '#AEB4BC', 16) + r(738, 252, 116, 42, '#AEB4BC', 16) + r(546, 280, 116, 14, '#9CA2AA', 7) + r(738, 280, 116, 14, '#9CA2AA', 7) +
    p('M500 286 L900 286 L926 334 L474 334 Z', '#FFFFFF') + p('M640 286 L900 286 L926 334 L628 334 Z', '#8E9399') +
    r(474, 330, 452, 52, '#F6F6F3', 6) + waffle + r(628, 330, 298, 46, '#80858C', 6) + r(628, 330, 298, 6, '#9A9FA6', 3) +
    r(482, 378, 436, 18, '#2A1E18', 4) + r(492, 394, 10, 10, '#2A1E18', 2) + r(898, 394, 10, 10, '#2A1E18', 2) +
    towelRoll(530, 300) + towelRoll(572, 308), 'boing');

  const nightstand = (x) => r(x - 4, 298, 72, 10, '#2A1E18', 3) + r(x, 306, 64, 84, '#3A2A22', 2) + r(x + 6, 316, 52, 28, '#4A372D', 2) +
    r(x + 6, 350, 52, 28, '#4A372D', 2) + c(x + 32, 330, 2.6, '#C9A36B') + c(x + 32, 364, 2.6, '#C9A36B') + r(x + 4, 388, 6, 12, '#2A1E18') + r(x + 54, 388, 6, 12, '#2A1E18');
  const cubeLamp = c(458, 282, 18, '#FFF7D6', 'opacity=".5"') + r(446, 274, 24, 24, '#FFFFFF', 4, 'stroke="#EDE7DA" stroke-width="1.5"') + r(450, 278, 16, 16, '#FFF9E6', 3);
  const lampS = toy('lampS',
    p('M916 214 L964 214 L1012 400 L868 400 Z', '#FFF3C4', 'class="lamp-light"') +
    e(940, 298, 16, 4, '#7A4B2C') + r(934, 236, 12, 60, '#8B5A36', 5) + e(940, 288, 9, 6, '#8B5A36') + e(940, 268, 8, 5, '#9C673F') + e(940, 250, 7, 4.5, '#8B5A36') +
    r(912, 194, 56, 42, '#FFF8EE', 5, 'stroke="#E9DFCE" stroke-width="1.5"') + r(912, 228, 56, 8, '#F3EAD9', 3) +
    c(940, 238, 8, '#FFF7D6', 'class="lamp-light"'), 'click');
  const thermo = r(990, 248, 16, 24, '#FFFFFF', 3, 'stroke="#E3E0DA" stroke-width="1"') + r(993, 252, 10, 7, '#DDEFE6', 1) + c(998, 265, 2, '#C9CDD2');

  // ---- ar-condicionado (venta com .ac-on) ----
  const ac = toy('ac',
    r(830, 32, 180, 50, '#FFFFFF', 10, 'stroke="#E3E0DA" stroke-width="2"') + r(830, 64, 180, 18, '#F1F2F3', 8) + r(846, 72, 148, 4, '#D5DADF', 2) +
    c(992, 44, 2.4, '#5DADE2') + r(844, 42, 60, 3, '#ECEDEE', 1.5) +
    `<g class="bp-wind">${[0, 1, 2, 3].map((i) => line(`M${860 + i * 38} 90 Q${852 + i * 38} 106 ${862 + i * 38} 122 Q${872 + i * 38} 138 ${862 + i * 38} 154`, '#9FD8F2', 3, 'stroke-dasharray="8 8"')).join('')}</g>`, 'wind');

  return base(WALL, '', porcelain(K)) + bath + closet + sign + hat + slot('suHat') + monet +
    nightstand(428) + cubeLamp + slot('suNight') + bedS + nightstand(908) + slot('suLamp') + lampS + thermo + ac + slot('suAC');
}

// ======================= 10 — SALA =======================
function sala(K) {
  const { r, c, e, p, line, slot, toy, base } = K;

  const spots = [200, 420, 620, 905].map((x) => c(x, 8, 5, '#F4F1EA', 'stroke="#D8D3CA" stroke-width="1.5"')).join('');

  // ---- quadro abstrato dourado (duas telas sobrepostas) ----
  const gold = toy('paintGold',
    `<g transform="rotate(7 250 110)">${r(190, 52, 120, 112, '#F1ECE2', 2)}${p('M196 60 Q240 100 300 74 L302 92 Q250 120 198 84 Z', '#D6A54A')}${line('M210 140 Q250 120 290 150', '#7A5434', 5)}</g>` +
    r(116, 76, 172, 128, '#C8963E', 2) + p('M116 76 L200 76 L116 150 Z', '#E2B65C') + p('M232 76 L288 76 L288 118 L172 204 L122 204 Z', '#F3EFE6') +
    line('M150 110 Q190 150 160 190 M204 132 Q238 122 252 170', '#2B2522', 6) + line('M242 92 Q272 110 264 140', '#7A5434', 4) +
    p('M196 160 Q230 150 238 190 L200 196 Z', '#3A2E26', 'opacity=".8"') + c(140, 182, 8, '#E9C46A') +
    r(288, 78, 4, 128, '#000', 0, 'opacity=".12"') + r(118, 204, 172, 4, '#000', 0, 'opacity=".1"'), 'sparkle');

  // ---- quadro azul comprido ----
  const blue = r(512, 50, 40, 186, '#E3EEDC', 2) + p('M512 70 L552 60 L552 120 L520 130 Z', '#86AEDD') + p('M516 150 L548 140 L552 200 L512 210 Z', '#5E86C7') +
    c(530, 110, 10, '#E9E39A') + p('M512 220 L552 214 L552 236 L512 236 Z', '#A7C9EA') + r(552, 52, 3, 186, '#000', 0, 'opacity=".1"');

  // ---- nicho branco com a TV (desenho animado com .tv-on) ----
  const fish = (x, y, col, d) => `<g class="bp-fish" style="animation-delay:${d}s">${e(x, y, 8, 5, col)}${p(`M${x - 7} ${y} L${x - 14} ${y - 5} L${x - 14} ${y + 5} Z`, col)}${c(x + 4, y - 1, 1.2, '#222')}</g>`;
  const tv = r(562, 128, 124, 120, '#EDEAE3', 4) + r(566, 132, 116, 112, '#E4E0D8', 3) +
    toy('tv', '<defs><clipPath id="bpInTv"><rect x="578" y="146" width="92" height="54"/></clipPath></defs>' +
      slot('saTV') +
      r(572, 140, 104, 66, '#16191F', 5) + r(578, 146, 92, 54, '#252C3A', 2) +
      `<g clip-path="url(#bpInTv)"><g class="bp-tvshow">${r(578, 146, 92, 54, '#3FA9E0')}${r(578, 190, 92, 12, '#F2D48A')}` +
      `${line('M592 200 Q588 186 594 176 M660 200 Q664 188 658 178', '#3FA66B', 3)}${fish(600, 166, '#FF8C42', 0)}${fish(600, 180, '#FFD43B', -1.7)}` +
      `<g class="bp-bub">${c(640, 186, 2.5, '#FFFFFF', 'opacity=".8"')}${c(646, 176, 1.8, '#FFFFFF', 'opacity=".8"')}</g></g></g>` +
      p('M582 148 L600 148 L582 172 Z', '#FFFFFF', 'opacity=".08"') + r(612, 206, 24, 4, '#16191F', 2), 'click') +
    r(596, 222, 56, 10, '#3A3532', 2) + r(604, 214, 18, 8, '#2B2B30', 2);

  // ---- rack escuro ----
  const rack = r(510, 296, 180, 10, '#2E2A27', 3) + r(516, 304, 168, 94, '#3A3532', 2) + r(522, 312, 80, 78, '#D8CCB4', 3) + r(558, 344, 8, 3, '#A89A80', 1.5) +
    r(608, 312, 70, 36, '#1F1C1A', 2) + r(608, 354, 70, 36, '#1F1C1A', 2) + r(614, 320, 6, 26, '#C9A36B', 1) + r(622, 324, 6, 22, '#7FA6D9', 1) + r(630, 318, 6, 28, '#F2F0EA', 1) +
    r(524, 396, 5, 12, '#9AA0A8', 2) + r(672, 396, 5, 12, '#9AA0A8', 2) +
    r(530, 264, 14, 32, '#F4F2EE', 6) + r(548, 276, 12, 20, '#EDEAE4', 5) + r(604, 282, 30, 14, '#FFFFFF', 2, 'stroke="#E3E0DA" stroke-width="1"') + r(644, 288, 36, 8, '#4A4038', 2);

  // ---- janelão panorâmico para a marina ----
  const boat = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${p('M-30 0 L30 0 L22 10 L-24 10 Z', '#FFFFFF')}${r(-14, -10, 26, 10, '#F4F6F8', 3)}${r(-10, -8, 18, 4, '#5B7C99', 2)}${r(-28, 10, 50, 2, '#2F6F8F', 0, 'opacity=".4"')}</g>`;
  const view = r(690, 40, 400, 230, '#BFE3F7') + e(760, 84, 30, 9, '#FFFFFF', 'opacity=".9"') + e(1000, 96, 40, 10, '#FFFFFF', 'opacity=".9"') +
    p('M690 150 Q740 96 800 126 Q850 84 916 118 Q980 80 1040 112 Q1070 100 1090 112 L1090 200 L690 200 Z', '#89A7BF') +
    p('M690 168 Q760 132 830 152 Q900 126 970 150 Q1040 134 1090 150 L1090 200 L690 200 Z', '#6B9296') +
    r(690, 168, 400, 46, '#4BA6C8') + line('M700 180 L740 180 M800 190 L860 190 M930 178 L990 178 M1010 198 L1060 198', '#8FD0E8', 2) +
    r(840, 196, 120, 4, '#B08A62') + [850, 880, 910, 940].map((x) => r(x, 196, 3, 10, '#8C6A48')).join('') +
    boat(760, 188, 0.9) + boat(900, 194, 1) + boat(1032, 184, 0.8) +
    r(690, 208, 400, 10, '#3F8A4A') + r(690, 216, 400, 54, '#7CC66A') + r(946, 194, 18, 16, '#C9A27A') + p('M940 196 L955 184 L970 196 Z', '#8A929C') +
    palm(K, 724, 236, 74) + palm(K, 862, 228, 60, '#469A56') + palm(K, 1064, 240, 82);
  const win = '<defs><clipPath id="bpInWin10"><rect x="694" y="40" width="392" height="222"/></clipPath></defs>' +
    `<g clip-path="url(#bpInWin10)">${view}${p('M720 40 L760 40 L700 160 L694 160 Z', '#FFFFFF', 'opacity=".22"')}${p('M990 40 L1010 40 L940 262 L920 262 Z', '#FFFFFF', 'opacity=".16"')}</g>` +
    r(686, 36, 408, 230, 'none', 3, 'stroke="#C9CDD2" stroke-width="8"') + r(690, 62, 400, 5, '#C9CDD2') +
    r(818, 40, 7, 222, '#C9CDD2') + r(956, 40, 7, 222, '#C9CDD2') +
    [736, 788, 870, 924, 1004, 1056].map((x) => r(x, 58, 9, 12, '#3B3F45', 2)).join('');

  // ---- prateleira alta com vasinhos de cacto ----
  const pot = (x) => p(`M${x - 9} 18 L${x + 9} 18 L${x + 7} 30 L${x - 7} 30 Z`, '#C8693E') + r(x - 10, 16, 20, 4, '#D9804F', 2);
  const shelf = r(686, 30, 408, 6, '#FFFFFF', 2, 'stroke="#E3E0DA" stroke-width="1"') +
    pot(740) + r(735, 4, 10, 14, '#4E9A5A', 5) + r(729, 8, 5, 7, '#4E9A5A', 2.5) + r(746, 6, 5, 7, '#4E9A5A', 2.5) +
    pot(800) + c(800, 10, 8, '#5FAE5A') + line('M795 6 L805 14 M805 6 L795 14', '#E8F3D8', 1) + c(800, 3, 2.5, '#FF8FB8') +
    slot('saCactus') +
    pot(870) + e(865, 9, 6, 8, '#4E9A5A') + e(876, 6, 5, 7, '#5FAE5A', 'transform="rotate(20 876 6)"');

  // ---- floreira sob o janelão: bromélias, cactos, pedrinhas, sapo e capivarinha de cerâmica ----
  const brom = (x, s, col, col2) => `<g transform="translate(${x} 262) scale(${s})">${[-72, -48, -24, 0, 24, 48, 72].map((a, i) =>
    `<path d="M0 0 L-6 -30 L0 -40 L6 -30 Z" fill="${i % 2 ? col : col2}" transform="rotate(${a})"/>`).join('')}</g>`;
  const pear = (x, y) => e(x, y, 9, 13, '#6EA85A') + e(x + 10, y - 16, 7, 10, '#7DB866', `transform="rotate(25 ${x + 10} ${y - 16})"`) +
    e(x - 10, y - 14, 6, 9, '#7DB866', `transform="rotate(-25 ${x - 10} ${y - 14})"`) + c(x - 2, y - 4, 1, '#E8F3D8') + c(x + 3, y + 3, 1, '#E8F3D8') + c(x + 10, y - 18, 1, '#E8F3D8');
  let pebbles = '';
  for (let x = 704, i = 0; x < 1090; x += 9, i++) pebbles += c(x, 261 + (i % 2) * 2, 4.5, '#FFFFFF', 'stroke="#E1DDD5" stroke-width="1"');
  const capy = e(798, 280, 15, 9, '#A8774C') + e(810, 272, 8, 7, '#A8774C') + c(807, 265, 2.5, '#94663F') + c(813, 270, 1.2, '#2B2B30') +
    r(788, 286, 4, 5, '#94663F', 1) + r(804, 286, 4, 5, '#94663F', 1);
  const frog = toy('frog', e(1050, 280, 17, 12, '#A8DDB5') + e(1050, 284, 11, 7, '#C9EBD0') + c(1041, 267, 6, '#A8DDB5') + c(1059, 267, 6, '#A8DDB5') +
    c(1041, 267, 3.4, '#FFFFFF') + c(1059, 267, 3.4, '#FFFFFF') + c(1041, 267, 1.8, '#2B2B30') + c(1059, 267, 1.8, '#2B2B30') +
    line('M1043 278 Q1050 283 1057 278', '#5E9C6B', 1.6) + e(1036, 290, 6, 3, '#94CFA2') + e(1064, 290, 6, 3, '#94CFA2'), 'boing');
  const planter = brom(762, 1, '#E0533D', '#F08A4B') + pear(856, 248) + brom(884, 0.9, '#D94F6A', '#F2A65A') +
    r(924, 212, 12, 50, '#4E9A5A', 6) + r(912, 226, 8, 20, '#4E9A5A', 4) + r(940, 222, 8, 22, '#4E9A5A', 4) + brom(1084, 0.7, '#E0533D', '#F08A4B') +
    r(696, 258, 398, 40, '#F4F2EE', 4, 'stroke="#E3E0DA" stroke-width="1.5"') + r(696, 290, 398, 8, '#E6E2DA', 3) + pebbles +
    capy + slot('saPlanter') + frog;
  const binoc = toy('binoculars', r(714, 240, 13, 20, '#2B2F36', 5) + r(733, 240, 13, 20, '#2B2F36', 5) + r(724, 246, 12, 6, '#3B4048', 2) +
    c(720.5, 242, 4.5, '#5D8FB8') + c(739.5, 242, 4.5, '#5D8FB8') + c(719, 240.5, 1.5, '#FFFFFF') + c(738, 240.5, 1.5, '#FFFFFF') +
    line('M716 258 Q730 266 744 258', '#5B4636', 1.6), 'click');

  // ---- tapete de sisal + sofá azul-marinho ----
  let sisal = '';
  for (let y = 410; y < 460; y += 6) sisal += r(18, y, 532, 1.5, '#C9B48C', 0, 'opacity=".55"');
  const rug = r(14, 404, 540, 58, '#D9C8A6', 10) + sisal;
  const sofa = toy('sofaP',
    r(34, 232, 382, 104, '#24304F', 16) +
    [0, 1, 2, 3].map((i) => r(46 + i * 91, 214, 96, 82, '#2E3C62', 24) + r(56 + i * 91, 222, 76, 16, '#3B4A74', 8, 'opacity=".6"')).join('') +
    `<g transform="rotate(-8 110 282)">${r(80, 258, 60, 48, '#3A4A78', 14)}</g><g transform="rotate(10 330 282)">${r(300, 258, 60, 48, '#3A4A78', 14)}</g>` +
    slot('saSofa') +
    r(52, 326, 346, 30, '#33426A', 12) + r(60, 328, 330, 8, '#40507D', 4, 'opacity=".7"') + line('M225 330 L225 354', '#26324F', 2) +
    r(24, 268, 40, 120, '#24304F', 16) + r(386, 268, 40, 120, '#24304F', 16) + r(28, 270, 32, 12, '#2E3C62', 6) + r(390, 270, 32, 12, '#2E3C62', 6) +
    r(40, 352, 370, 42, '#26324F', 10) + r(58, 392, 10, 10, '#1A1A1E', 2) + r(382, 392, 10, 10, '#1A1A1E', 2), 'boing');

  // ---- carrinho de vidro redondo com bandeja de mármore ----
  const cart = toy('cart',
    line('M446 318 L446 420 M494 318 L494 420', '#C9CED6', 3.5) + line('M452 320 L452 412 M488 320 L488 412', '#B5BBC4', 2) +
    e(470, 398, 32, 7, '#CFEAF0', 'opacity=".85"') + e(470, 398, 32, 7, 'none', 'stroke="#B5BBC4" stroke-width="2"') +
    slot('saCart') +
    r(458, 380, 24, 16, '#FFFFFF', 6) + e(470, 380, 12, 3, '#F1EFEA') + c(470, 377, 3, '#E3E0DA') +
    e(470, 320, 32, 7, '#CFEAF0', 'opacity=".85"') + e(470, 320, 32, 7, 'none', 'stroke="#B5BBC4" stroke-width="2"') +
    e(470, 314, 20, 5, '#F7F6F3') + line('M456 314 Q466 312 476 316 M462 316 Q472 318 482 313', '#C8C6C2', 1) +
    c(446, 424, 4, '#7D838C') + c(494, 424, 4, '#7D838C'), 'click');

  // ---- pendente branco sobre a mesa ----
  const pendant = toy('pendant',
    p('M880 112 L930 112 L1012 330 L798 330 Z', '#FFF3C4', 'class="lamp-light"') +
    line('M905 0 L905 76', '#B9BEC6', 2) + r(900, 72, 10, 6, '#E3E0DA', 2) +
    p('M868 110 Q868 78 905 76 Q942 78 942 110 Z', '#FFFFFF', 'stroke="#E3E0DA" stroke-width="1.5"') + e(905, 110, 37, 5, '#EEEBE5') + c(905, 112, 6, '#FFF4C2'), 'click');

  // ---- cadeiras de madeira com encosto em X + mesa redonda de vidro ----
  const chair = (x, seatY = 330, backTop = 240) => r(x - 27, backTop, 7, seatY - backTop + 72, '#B87B42', 3) + r(x + 20, backTop, 7, seatY - backTop + 72, '#B87B42', 3) +
    r(x - 27, backTop, 54, 9, '#C58A4E', 4) + line(`M${x - 20} ${backTop + 10} L${x + 20} ${seatY - 4} M${x + 20} ${backTop + 10} L${x - 20} ${seatY - 4}`, '#C58A4E', 6) +
    r(x - 32, seatY, 64, 10, '#D39A5C', 4) + r(x - 28, seatY + 10, 6, 60, '#B87B42', 2) + r(x + 22, seatY + 10, 6, 60, '#B87B42', 2);
  const table = e(905, 324, 115, 20, '#8CCAD9', 'opacity=".55"') +
    p('M890 336 L920 336 Q918 382 952 402 L858 402 Q892 382 890 336 Z', '#FFFFFF') + p('M906 336 L920 336 Q918 382 952 402 L916 402 Q912 380 906 336 Z', '#ECE9E3') + e(905, 404, 50, 8, '#F1EFEA') +
    e(905, 318, 115, 20, '#BFE6F2', 'opacity=".72"') + e(905, 318, 115, 20, 'none', 'stroke="#9FD3E3" stroke-width="2.5"') +
    p('M820 314 Q860 304 900 306', 'none', 'stroke="#FFFFFF" stroke-width="3" opacity=".7"');
  const bowl = toy('fruitbowl',
    e(905, 316, 52, 6, '#000', 'opacity=".08"') +
    p('M856 302 Q905 290 954 302 L950 306 Q905 296 860 306 Z', '#AEB5BE') +
    c(884, 296, 9, '#E2453C') + c(924, 295, 9, '#F39A2B') + p('M896 296 Q906 278 920 286 Q908 286 900 298 Z', '#F6D04D') +
    slot('saFruit') +
    p('M856 302 Q905 326 954 302 Q930 312 905 312 Q880 312 856 302 Z', '#C9CED6') + p('M864 304 Q905 318 946 304', 'none', 'stroke="#EEF1F4" stroke-width="2"') +
    c(870, 302, 6, '#B23A48') + slot('saFruitFront'), 'pop');

  return base(WALL, spots, porcelain(K)) + gold + slot('saPainting') + blue + tv + rack + win + shelf + planter + binoc +
    rug + sofa + cart + pendant + slot('saPendant') + chair(840) + chair(975) + slot('saChair') + table + bowl;
}

// ======================= exports =======================
export function beachInside(K) {
  return [quarto(K), suite(K), sala(K)];
}

export const BEACH_IN_CSS = `
.bp-towel .tw-swan,.bp-towel .tw-ele{display:none}
.bp-towel.swan .tw-roll,.bp-towel.ele .tw-roll{display:none}
.bp-towel.swan .tw-swan,.bp-towel.ele .tw-ele{display:inline}
.bp-heart .hfill{transition:fill .35s}
.mn-frog,.mn-lily{transform-box:fill-box;transform-origin:50% 100%}
.alive .mn-frog{animation:bpFrog 1.5s ease-in-out infinite alternate}
@keyframes bpFrog{0%{transform:translate(0,0)}45%{transform:translate(-30px,-22px)}55%{transform:translate(-38px,-22px)}100%{transform:translate(-68px,0)}}
.alive .mn-lily{animation:bpLily 1.8s ease-in-out infinite alternate}
@keyframes bpLily{from{transform:rotate(-8deg) translateY(0)}to{transform:rotate(8deg) translateY(-2px)}}
.alive .mn-water{animation:bpRipple 2.4s ease-in-out infinite alternate}
@keyframes bpRipple{from{transform:translateX(-4px)}to{transform:translateX(4px)}}
.bp-tvshow{display:none}.tv-on .bp-tvshow{display:inline}
.bp-fish{animation:bpSwim 3.6s linear infinite}
@keyframes bpSwim{from{transform:translateX(-36px)}to{transform:translateX(110px)}}
.bp-bub{animation:bpBub 2.2s linear infinite}
@keyframes bpBub{from{transform:translateY(0);opacity:.9}to{transform:translateY(-40px);opacity:0}}
.bp-wind{opacity:0;transition:opacity .3s}
.ac-on .bp-wind{opacity:1}
.ac-on .bp-wind path{animation:bpWind .6s linear infinite}
@keyframes bpWind{to{stroke-dashoffset:-16}}
`;

// frutinhas na frente dela na fruteira
const FRUITS_FRONT = '<circle cx="892" cy="303" r="8" fill="#E2453C"/><circle cx="889" cy="300" r="2.5" fill="#FF8A7A" opacity=".7"/>' +
  '<circle cx="918" cy="304" r="8" fill="#7DBA4A"/><path d="M904 308 Q912 296 926 300 Q914 302 908 312 Z" fill="#F6D04D"/>';
// folhas de bromélia na frente dela na floreira
const LEAVES_FRONT = '<g transform="translate(1010 288) scale(.8)">' + [-60, -30, 0, 30, 60].map((a, i) =>
  `<path d="M0 0 L-6 -30 L0 -40 L6 -30 Z" fill="${i % 2 ? '#3FA66B' : '#4FB87A'}" transform="rotate(${a})"/>`).join('') + '</g>' +
  '<g transform="translate(1032 290) scale(.6)">' + [-50, -20, 10, 40].map((a, i) =>
  `<path d="M0 0 L-6 -30 L0 -40 L6 -30 Z" fill="${i % 2 ? '#E0533D' : '#F08A4B'}" transform="rotate(${a})"/>`).join('') + '</g>';

export const BEACH_IN_HIDEOUTS = [
  { room: 8, slot: 'qpMala', x: 1020, y: 448, s: 0.28, pose: { arms: 'wave', legs: 'front', mouth: 'open' },
    letter: 'Arrumei as coisas para a viagem e... ops! Acho que eu me arrumei junto, no meio dos maiôs e dos chinelos! 🧳',
    riddle: 'Vim escondidinha na viagem! Estou numa coisa vermelhinha de rodinhas e alça preta, no meio de uma roupa de banho e de chinelinhos azuis. 🧳',
    caption: 'Dentro da mala de viagem', found: 'Achou! Eu vim escondidinha na viagem!' },
  { room: 8, slot: 'qpTable', x: 620, y: 344, s: 0.22, pose: { arms: 'edge', legs: 'none', eyes: 'happy' },
    letter: 'Entre duas caminhas verdinhas tem um móvel que guarda coisinhas... e hoje ele está guardando uma elfa!',
    riddle: 'Entre duas caminhas de colcha verde-água tem um móvel escurinho com uma concha em cima. Puxe a barriga dele! 🐚',
    caption: 'Na gaveta da mesinha', found: 'Achou! Estava quentinho aqui dentro!' },
  { room: 8, slot: 'qpPillowA', x: 352, y: 266, s: 0.26, pose: { arms: 'edge', legs: 'none', eyes: 'closed', item: 'zzz' },
    letter: 'O barulhinho do mar me deu um soninho... Será que eu ainda estou atrás de alguma coisa bem fofinha? 😴',
    riddle: 'O barulhinho do mar me deu sono... Estou escondida atrás de uma nuvem branca de dormir, na caminha mais pertinho da janela. 😴',
    caption: 'Atrás do travesseiro', found: 'Uaaah! Bom dia! Eu estava só cochilando...' },
  { room: 9, slot: 'suCloset', x: 262, y: 313, s: 0.26, pose: { arms: 'edge', legs: 'none', mouth: 'open' },
    letter: 'Portas de veneziana, cabides e roupas de banho... Eu me escondi numa coisa de palha que sempre vai para a praia!',
    riddle: 'Estou dentro de uma coisa trançada de palha, com alça, que adora ir à praia. Hoje ela está guardada no escurinho, junto com os cabides! 👜',
    caption: 'Na bolsa de praia, dentro do armário', found: 'Achou! Eu já estava prontinha para a praia!' },
  { room: 9, slot: 'suMonet', x: 604, y: 150, s: 0.19, pose: { arms: 'down', legs: 'front', eyes: 'happy' },
    letter: 'Hoje eu virei obra de arte! Procure um lugar cheio de flores que boiam na água... mas que fica pendurado na parede. 🎨',
    riddle: 'Virei arte! Estou num laguinho que não molha: tem florzinhas boiando, um sapinho e o nome de um pintor escrito embaixo. 🎨',
    caption: 'Dentro do quadro das ninfeias', found: 'Achou! Eu e o sapinho estávamos posando para o pintor!' },
  { room: 9, slot: 'suHat', x: 454, y: 177, s: 0.2, pose: { arms: 'down', legs: 'dangle', eyes: 'happy' },
    letter: 'Tem uma coisa de palha esperando o sol na parede... e eu fiquei pendurada bem do ladinho dela! 👒',
    riddle: 'Na parede tem uma plaquinha azul, e dela pendura um amigo de palha que protege do sol. Estou pendurada do ladinho dele! 👒',
    caption: 'No gancho, ao lado do chapéu de palha', found: 'Achou! Quase virei um enfeite de chapéu!' },
  { room: 10, slot: 'saFruit', x: 905, y: 304, s: 0.2, pose: { arms: 'up', legs: 'none', mouth: 'open' },
    front: { slot: 'saFruitFront', svg: FRUITS_FRONT },
    letter: 'Estou no meio de coisinhas docinhas e coloridas, em cima de um vidro redondo. Cuidado para não me descascar! 🍎',
    riddle: 'Fiquei no meio de uma maçã, uma laranja e uma banana, embaixo de uma luz branca que parece um sino. Cuidado para não me descascar! 🍎',
    caption: 'Na fruteira', found: 'Achou! Eu era a fruta mais fofa da fruteira!' },
  { room: 10, slot: 'saPlanter', x: 1020, y: 270, s: 0.24, pose: { arms: 'zip', legs: 'none', eyes: 'closed' },
    after: LEAVES_FRONT,
    letter: 'Fiquei paradinha igual estátua, do lado de um amigo verde que faz "croac", olhando os barcos lá fora! 🐸',
    riddle: 'Fiquei paradinha feito estátua no meio de pedrinhas brancas e plantas espetadas, do ladinho de um amigo verde que nunca pula. Lá fora passam os barcos! 🐸',
    caption: 'Na floreira, junto do sapo', found: 'Achou! O sapo de cerâmica guardou o meu segredo direitinho!' },
];

export const BEACH_IN_KEYS = [
  { room: 8, x: 1018, y: 440, rot: 0, ctr: 'mala' },
  { room: 8, x: 110, y: 290, rot: -10 },
  { room: 9, x: 330, y: 312, rot: 0, ctr: 'closetP' },
  { room: 9, x: 948, y: 186, rot: 0 },
  { room: 10, x: 466, y: 388, rot: 0 },
  { room: 10, x: 834, y: 20, rot: -10 },
];

export const BEACH_IN_MESS = [
  { id: 'bpFlipflops', room: 8, x: 620, y: 474, svg: `<g transform="rotate(-24 596 472)"><ellipse cx="596" cy="472" rx="9" ry="19" fill="#FF7FA8"/><path d="M590 462 L596 470 L602 462" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/></g>` +
    `<g transform="rotate(38 646 484)"><ellipse cx="646" cy="484" rx="9" ry="19" fill="#FF7FA8"/><path d="M640 474 L646 482 L652 474" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/></g>` },
  { id: 'bpWetTowel', room: 9, x: 400, y: 462, svg: '<path d="M352 470 Q360 446 396 452 Q430 440 446 462 Q440 482 402 478 Q368 486 352 470 Z" fill="#7FC8E8"/>' +
    '<path d="M362 466 Q396 456 436 466" fill="none" stroke="#FFFFFF" stroke-width="4" opacity=".8"/><path d="M366 474 Q398 468 430 474" fill="none" stroke="#FFD166" stroke-width="3"/>' +
    '<circle cx="456" cy="474" r="3" fill="#8FD3F5"/><circle cx="342" cy="478" r="2.5" fill="#8FD3F5"/><circle cx="452" cy="486" r="2" fill="#8FD3F5"/>' },
  { id: 'bpSand', room: 10, x: 320, y: 480, svg: '<ellipse cx="306" cy="482" rx="44" ry="8" fill="#E9D3A0"/><ellipse cx="350" cy="478" rx="20" ry="5" fill="#E9D3A0"/>' +
    '<ellipse cx="380" cy="490" rx="6" ry="3.5" fill="#E2C98F"/><ellipse cx="398" cy="482" rx="6" ry="3.5" fill="#E2C98F"/><ellipse cx="416" cy="492" rx="6" ry="3.5" fill="#E2C98F"/>' +
    '<circle cx="290" cy="480" r="1.6" fill="#C9AE74"/><circle cx="318" cy="484" r="1.6" fill="#C9AE74"/><circle cx="334" cy="478" r="1.6" fill="#C9AE74"/>' },
  { id: 'bpGoggles', room: 10, x: 1000, y: 470, svg: '<path d="M972 474 Q1000 456 1028 474" fill="none" stroke="#2B3A67" stroke-width="3"/>' +
    '<circle cx="988" cy="472" r="9" fill="#5DC2E8" stroke="#2B3A67" stroke-width="3"/><circle cx="1012" cy="472" r="9" fill="#5DC2E8" stroke="#2B3A67" stroke-width="3"/>' +
    '<rect x="996" y="470" width="8" height="4" rx="2" fill="#2B3A67"/><circle cx="985" cy="469" r="2.5" fill="#FFFFFF" opacity=".7"/>' +
    '<path d="M1030 486 L1066 470 Q1074 466 1072 456" fill="none" stroke="#FFD43B" stroke-width="6" stroke-linecap="round"/>' },
];
