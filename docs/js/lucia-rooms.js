// Apartamento da Lúcia em Botafogo (Rio de Janeiro) — 14 portaria, 15 sala, 16 quarto da Lúcia, 17 quarto do Tomás.
// Desenho original inspirado nas fotos da família (sem pessoas: os moradores são personagens animados à parte).
// K = kit de desenho do art.js (r, c, e, p, line, txt, slot, ctr, inside, door, toy, base, woodFloor, plant, rng...).
// Coordenadas locais do cômodo (0..1100 x 0..540). FLOOR = 330. Este arquivo NÃO importa o art.js (evita import circular).

const f1 = (v) => (Math.round(v * 10) / 10).toString();

// mini-ajudantes para as constantes do módulo (bagunça e "frentes" dos esconderijos)
const R = (x, y, w, h, f, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''} fill="${f}" ${extra}/>`;
const C = (cx, cy, rad, f, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${f}" ${extra}/>`;
const E = (cx, cy, rx, ry, f, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const P = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const L = (d, col, w = 2, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

function cloud(K, x, y, s = 1, delay = 0) {
  const { c, e } = K;
  return `<g class="lc-cloud" style="animation-delay:${delay}s"><g transform="translate(${x} ${y}) scale(${s})">` +
    e(2, 6, 46, 9, '#E6F3FB') + e(0, 0, 46, 15, '#FFFFFF') + c(-20, -8, 16, '#FFFFFF') + c(6, -15, 21, '#FFFFFF') + c(30, -5, 14, '#FFFFFF') + '</g></g>';
}

// florzinha de 5 pétalas
function bloom(K, x, y, col, rad = 4, mid = '#F6D04D') {
  const { e, c } = K;
  let s = '';
  for (let i = 0; i < 5; i++) {
    const a = (i * 72 - 90) * Math.PI / 180;
    const px = x + Math.cos(a) * rad * 0.9;
    const py = y + Math.sin(a) * rad * 0.9;
    s += e(f1(px), f1(py), f1(rad * 0.85), f1(rad * 0.55), col, `transform="rotate(${i * 72} ${f1(px)} ${f1(py)})"`);
  }
  return s + c(x, y, f1(rad * 0.45), mid);
}

// ======================= 14 — PORTARIA (Botafogo) =======================
// carpa vista de cima, nadando para a direita (o CSS .lc-koi leva e traz)
function koiFish(K, x, y, s, body, spots, d, dur, delay) {
  const { c, e, p } = K;
  return `<g class="lc-koi" style="--d:${d}px;animation-duration:${dur}s;animation-delay:${delay}s"><g transform="translate(${x} ${y}) scale(${s})">` +
    p('M-11 0 Q-17 -8 -24 -7 Q-19 0 -24 7 Q-17 8 -11 0 Z', body, 'opacity=".92"') +
    e(2, -5.5, 4.8, 2, body, 'transform="rotate(-35 2 -5.5)"') + e(2, 5.5, 4.8, 2, body, 'transform="rotate(35 2 5.5)"') +
    e(0, 0, 14, 5.2, body) + spots + c(10.5, -2, 0.9, '#1E1E1E') + c(10.5, 2, 0.9, '#1E1E1E') + '</g></g>';
}

function portaria(K) {
  const { r, c, e, p, line, txt, slot, ctr, inside, door, toy, plant, rng } = K;

  // ---- céu de Botafogo: Cristo no Corcovado, Pão de Açúcar com o bondinho e a enseada ----
  const sky = r(0, -900, 1100, 1160, '#A8DBF5') + r(0, 150, 560, 110, '#C8EAFA', 0, 'opacity=".75"');
  const clouds = cloud(K, 170, 46, 0.62) + cloud(K, 420, 26, 0.5, -9);
  const cristo = r(234.5, 109, 3, 13, '#F7F4EE', 1) + r(227, 111, 18, 2.6, '#F7F4EE', 1.3) + c(236, 106.5, 2, '#F7F4EE') + r(232, 121, 8, 4, '#E8E2D6', 1);
  const morros =
    p('M120 252 Q168 200 204 156 Q222 128 236 124 Q252 126 266 152 Q296 212 344 252 Z', '#6F9B86') +
    p('M236 124 Q252 126 266 152 Q296 212 344 252 L290 252 Q270 190 236 124 Z', '#5E8A76', 'opacity=".6"') + cristo +
    p('M318 252 Q340 196 384 186 Q422 184 440 214 L452 252 Z', '#5F8E78') +
    p('M424 252 Q432 168 452 120 Q466 88 488 88 Q512 90 520 132 Q528 184 544 252 Z', '#7D948A') +
    p('M488 88 Q512 90 520 132 Q528 184 544 252 L512 252 Q514 160 488 88 Z', '#6A8077', 'opacity=".7"') +
    p('M424 252 Q430 214 444 200 Q470 212 492 206 Q520 214 544 252 Z', '#5C8A6E');
  const cable = line('M398 189 L486 92', '#4A4F55', 1.1) + line('M300 252 L392 190', '#4A4F55', 1.1, 'opacity=".7"');
  const bonde = `<g class="lc-bonde">${line('M414 171 L414 176', '#4A4F55', 1.2)}${r(408, 176, 13, 9, '#F2C14E', 2)}${r(410, 178, 9, 3.5, '#BFE3F5', 1)}</g>`;
  let shim = '';
  [[40, 244], [150, 250], [270, 242], [390, 256], [480, 246]].forEach(([x, y], i) => {
    shim += line(`M${x} ${y} h${14 + (i % 3) * 6}`, '#FFFFFF', 2, `opacity=".6" class="lc-shine" style="animation-delay:${(i * 0.41).toFixed(2)}s"`);
  });
  const sail = (x, y) => p(`M${x} ${y} L${x} ${y - 16} L${x + 10} ${y} Z`, '#FFFFFF') + p(`M${x - 7} ${y + 1} L${x + 12} ${y + 1} L${x + 9} ${y + 5} L${x - 4} ${y + 5} Z`, '#FFFFFF');
  const bay = r(0, 238, 560, 30, '#6DB6D3') + r(0, 238, 560, 4, '#8FCBE2') + shim + sail(196, 248) + sail(330, 254);

  // ---- grade baixa do jardim com cerca-viva ----
  let hedge = r(0, 270, 546, 40, '#3F8A55');
  for (let x = 10; x < 546; x += 22) hedge += c(x, 272 + (x % 3) * 2, 14, x % 44 ? '#4A9A5F' : '#3B8250');
  [[40, 276, '#E8455B'], [130, 282, '#FF8FB8'], [262, 274, '#E8455B'], [380, 280, '#FFFFFF'], [470, 276, '#FF8FB8']].forEach(([x, y, col]) => {
    hedge += bloom(K, x, y, col, 4.5);
  });
  let fence = '';
  for (let x = 6; x < 544; x += 15) fence += r(x, 262, 3, 42, '#2E3134') + p(`M${x - 2} 263 L${x + 1.5} 254 L${x + 5} 263 Z`, '#2E3134');
  fence += r(0, 270, 546, 3, '#2E3134') + r(0, 294, 546, 3, '#2E3134');
  const wall = r(0, 302, 546, 28, '#E6DDCF') + r(0, 298, 546, 6, '#D3C8B6', 2) + r(0, 322, 546, 8, '#000', 0, 'opacity=".05"');

  // ---- fachada do prédio (andares de cima) ----
  let facade = r(540, -900, 560, 1004, '#EEE7DB');
  [-96, 6].forEach((y0) => {
    facade += r(540, y0 + 84, 560, 10, '#DCD3C4');
    [586, 716, 846, 976].forEach((x, i) => {
      facade += r(x, y0 + 10, 96, 64, '#A8C8DB', 2, 'stroke="#FFFFFF" stroke-width="3"') + r(x + 46, y0 + 10, 4, 64, '#FFFFFF') +
        p(`M${x + 6} ${y0 + 14} L${x + 26} ${y0 + 14} L${x + 6} ${y0 + 44} Z`, '#FFFFFF', 'opacity=".35"') +
        r(x - 8, y0 + 46, 112, 36, '#CFE6F0', 2, 'opacity=".55"') + r(x - 8, y0 + 44, 112, 4, '#B9C3CB', 2);
      if ((i + (y0 > 0 ? 1 : 0)) % 2) facade += c(x + 14, y0 + 62, 9, '#4E9A5A') + c(x + 24, y0 + 58, 8, '#5FAE5A') + r(x + 8, y0 + 64, 22, 14, '#C8693E', 2);
    });
  });

  // ---- saguão: parede clara, porta de vidro, ripado de madeira ----
  const lobbyWall = r(576, 116, 524, 214, '#EFE5D6') + r(576, 318, 524, 12, '#E0D4C2');
  const glassView = r(592, 150, 104, 180, '#CFEAF6') + r(592, 262, 104, 68, '#7DBE7A') + c(610, 268, 18, '#5FA866') + c(648, 262, 22, '#6CB36F') +
    c(684, 270, 16, '#5FA866') + r(592, 306, 104, 24, '#D6CFC3');
  const doorG = glassView + p('M598 154 L628 154 L596 232 Z', '#FFFFFF', 'opacity=".35"') + p('M664 154 L676 154 L622 328 L610 328 Z', '#FFFFFF', 'opacity=".18"') +
    r(588, 146, 112, 184, 'none', 2, 'stroke="#8C959E" stroke-width="7"') + r(641, 150, 6, 180, '#8C959E') + r(592, 194, 104, 4, '#8C959E') +
    r(630, 228, 4, 58, '#E3E7EA', 2) + r(654, 228, 4, 58, '#E3E7EA', 2) + r(592, 322, 104, 8, '#8C959E');
  let ripado = r(768, 116, 164, 206, '#B98B5E');
  for (let x = 772; x < 930; x += 9) ripado += r(x, 116, 5, 206, '#A57A50');
  ripado += r(768, 116, 164, 8, '#000', 0, 'opacity=".1"');

  // ---- caixas de correio (uma abre) ----
  const boxFace = (x, y) => r(x, y, 34, 28, '#D9B676', 2) + r(x + 7, y + 6, 20, 3.5, '#6B4E2E', 1.5) + r(x + 4, y + 17, 13, 5, '#FFFFFF', 1, 'opacity=".75"') + c(x + 28, y + 20, 1.8, '#8A6A3A');
  let mail = r(788, 132, 126, 108, '#7A5A3C', 4);
  for (let j = 0; j < 3; j++) {
    for (let i = 0; i < 3; i++) {
      if (!(i === 1 && j === 2)) mail += boxFace(796 + i * 38, 140 + j * 32);
    }
  }
  mail += ctr('lcCorreio',
    r(834, 204, 34, 28, '#2A1E14', 2) +
    inside(r(838, 210, 24, 14, '#FFFFFF', 1) + line('M838 210 L850 218 L862 210', '#D9CFBF', 1.2)) +
    door('hl', boxFace(834, 204)));

  // ---- teto do saguão + marquise da entrada ----
  let ceiling = r(540, 100, 560, 16, '#D9D0C2') + r(540, 114, 560, 4, '#000', 0, 'opacity=".08"');
  [626, 740, 860, 1000].forEach((x) => (ceiling += p(`M${x - 6} 118 L${x + 6} 118 L${x + 30} 220 L${x - 30} 220 Z`, '#FFF6D8', 'opacity=".18"') + c(x, 118, 4.5, '#FFF6D8')));
  let pillar = r(540, -900, 36, 1230, '#DDD2C1') + r(540, -900, 6, 1230, '#FFFFFF', 0, 'opacity=".3"');
  for (let y = 136; y < 320; y += 44) pillar += line(`M541 ${y} L575 ${y}`, '#CBBFAC', 1.2);
  pillar += r(536, 318, 44, 12, '#CBBFAC', 2);

  // ---- interfone no pilar da entrada (pisca com .on) ----
  let keypad = '';
  for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) keypad += r(549.5 + i * 6, 246 + j * 5.2, 4.2, 3.6, '#EEF1F4', 1);
  const interfone = toy('interfone',
    r(544, 220, 28, 54, '#B9C0C7', 4) + r(545, 221, 26, 52, '#CDD3D9', 3.5) + r(549, 226, 18, 13, '#1E2A36', 2) + c(558, 232.5, 2.4, '#3E5468') +
    keypad + r(551, 268, 14, 2, '#8D959D', 1) + c(567, 269, 1.8, '#E5533D', 'class="lc-led"'), 'beep');

  // ---- chão de pedrinhas portuguesas (mosaico miúdo de pedrinhas claras) e piso de mármore do saguão ----
  let calc = r(0, 330, 560, 1200, '#CFC7B8');
  const rp = rng(2024);
  const STONE = ['#F4F0E8', '#ECE6DA', '#E4DDD0', '#F7F4EE', '#DED6C8'];
  for (let y = 332, row = 0; y < 560; row++) {
    const h = 5 + (y - 330) * 0.045; // as pedrinhas da frente parecem maiores
    for (let x = -10 + (row % 2) * h * 0.6; x < 562; x += h * 1.25) {
      const w = h * (0.95 + rp() * 0.35);
      calc += r(f1(x + rp() * 1.5), f1(y + rp() * 1.2), f1(w), f1(h * (0.82 + rp() * 0.2)), STONE[Math.floor(rp() * STONE.length)], f1(h * 0.3));
    }
    y += h * 1.12;
  }
  let marble = p('M548 330 L1100 330 L1100 600 L518 600 Z', '#F2EFEA');
  [356, 392, 442, 508].forEach((y) => (marble += line(`M${f1(548 - (y - 330) * 0.143)} ${y} L1100 ${y}`, '#E0DAD0', 2)));
  [640, 730, 820, 910, 1000, 1090].forEach((x) => (marble += line(`M${x} 330 L${f1(820 + (x - 820) * 1.55)} 540`, '#E0DAD0', 2)));
  marble += line('M610 350 Q660 364 700 352 Q740 344 790 360 M860 406 Q910 392 960 414 Q1000 426 1060 410 M640 470 Q700 452 760 476', '#D9D3CA', 1.4, 'opacity=".8"') +
    e(820, 430, 220, 40, '#FFFFFF', 'opacity=".28"') + p('M548 330 L556 330 L526 540 L518 540 Z', '#D6CEC0');
  const mat = r(600, 332, 90, 9, '#6F5F51', 3) + r(606, 334, 78, 5, '#806F60', 2);

  // ---- amendoeira no canteiro ----
  const rnd = rng(1414);
  let canopy = '';
  const GREENS = ['#3F8F52', '#4FA45E', '#5DB46A', '#46985A'];
  for (let i = 0; i < 26; i++) {
    const a = rnd() * Math.PI * 2;
    const rr = Math.sqrt(rnd());
    canopy += c(f1(76 + Math.cos(a) * rr * 82), f1(128 + Math.sin(a) * rr * 64), f1(24 + rnd() * 18), GREENS[i % GREENS.length]);
  }
  [[30, 150], [128, 92], [150, 168], [60, 74], [104, 186]].forEach(([x, y]) => (canopy += e(x, y, 7, 4, '#D9603B', `transform="rotate(${x % 60} ${x} ${y})"`)));
  const tree = e(68, 388, 50, 12, '#9C8B74') + e(68, 386, 42, 8, '#6B5240') +
    p('M58 388 Q62 300 54 236 Q66 236 70 250 Q74 236 86 232 Q78 300 80 388 Z', '#7A5A40') +
    line('M64 250 Q40 214 30 180 M74 246 Q104 206 126 186', '#7A5A40', 8) + canopy;

  // ---- laguinho das carpas (com pedras, ninfeias e bica de bambu) ----
  // laguinho quadrado: borda de granito em blocos, água por dentro
  let rimBlocks = '';
  for (let x = 156; x < 372; x += 36) rimBlocks += line(`M${x} 362 L${x - 2} 370`, '#8F959A', 1.4);
  for (let x = 150; x < 390; x += 40) rimBlocks += line(`M${f1(x - 6)} 420 L${f1(x - 8)} 428`, '#8F959A', 1.4);
  rimBlocks += line('M148 382 L140 386 M140 404 L132 408 M376 382 L384 386 M386 404 L394 408', '#8F959A', 1.4);
  const stonesB = p('M144 362 L380 362 L398 428 L126 428 Z', '#AEB3B7') + p('M144 362 L380 362 L381 366 L143 366 Z', '#C9CDD0') + rimBlocks;
  const stonesF = p('M126 428 L398 428 L398 438 L126 438 Z', '#8A9095') + p('M126 428 L398 428 L396 431 L128 431 Z', '#B8BDC1') +
    line('M170 431 L170 438 M222 431 L222 438 M274 431 L274 438 M326 431 L326 438 M378 431 L378 438', '#7A8085', 1.2);
  const kohaku = e(-2, 0, 5.5, 3.4, '#E8552B') + e(8, 0, 3, 2.4, '#E8552B');
  const showa = e(-3, 0, 5, 3.6, '#F07A2A') + e(6, 0, 3, 2.6, '#FFFFFF') + e(-9, 1, 2.5, 2, '#FFFFFF');
  const orange = e(4, 0, 3.4, 2.2, '#FFC07A') + e(-5, 0, 2.6, 1.8, '#FFB060');
  const fishes = koiFish(K, 176, 388, 1, '#F28C28', orange, 150, 12, 0) + koiFish(K, 190, 403, 0.92, '#FAF7F2', kohaku, 140, 14, -6) +
    koiFish(K, 214, 394, 0.95, '#2B2B2E', showa, 120, 10, -3) + koiFish(K, 170, 410, 0.78, '#F6C445', e(0, 0, 4, 2, '#FFE28A'), 170, 15, -9);
  const pad = (x, y, w, col = '#4E9A4E') => `<g class="lc-pad">${e(x, y, w, f1(w * 0.36), col)}${p(`M${x} ${y} L${x + w} ${f1(y - 2.5)} L${x + w} ${f1(y + 2.5)} Z`, '#3E93B0')}` +
    `${line(`M${x - w * 0.6} ${y} L${x} ${y} M${x - w * 0.3} ${f1(y - w * 0.22)} L${x} ${y} M${x - w * 0.3} ${f1(y + w * 0.22)} L${x} ${y}`, '#3F8540', 1, 'opacity=".6"')}</g>`;
  const lotus = (x, y, col = '#F6A8C4') => p(`M${x - 7} ${y} Q${x - 9} ${y - 8} ${x - 3} ${y - 6} Q${x} ${y - 13} ${x + 3} ${y - 6} Q${x + 9} ${y - 8} ${x + 7} ${y} Z`, col) +
    p(`M${x - 3} ${y} Q${x} ${y - 9} ${x + 3} ${y} Z`, '#FFFFFF', 'opacity=".55"') + c(x, y - 2, 1.6, '#F6D04D');
  const bamboo = line('M392 376 L392 340', '#8DB255', 7) + line('M392 352 L392 353 M392 364 L392 365', '#6E9440', 7) +
    line('M394 346 L366 360', '#9CC062', 5) + line('M365 361 Q360 368 360 380', '#D6F1FB', 2.5, 'class="lc-drip" stroke-dasharray="4 4"');
  const papyrus = line('M146 384 L138 344 M150 384 L152 340 M154 384 L166 348', '#5E9A4E', 2) +
    e(136, 340, 7, 3, '#6FAE5A', 'transform="rotate(-30 136 340)"') + e(152, 336, 7, 3, '#6FAE5A') + e(168, 344, 7, 3, '#6FAE5A', 'transform="rotate(30 168 344)"');
  const pond = toy('koi',
    '<defs><clipPath id="lcPondClip"><path d="M158 370 L366 370 L380 420 L144 420 Z"/></clipPath></defs>' +
    papyrus + stonesB + bamboo +
    p('M158 370 L366 370 L380 420 L144 420 Z', '#2F7F9C') + p('M164 374 L360 374 L372 414 L152 414 Z', '#3E93B0') +
    `<g clip-path="url(#lcPondClip)">${fishes}</g>` +
    line('M190 384 q10 -3 20 0 M300 410 q12 -3 24 0 M250 400 q8 -2 16 0', '#8FD0E6', 1.6, 'opacity=".8"') +
    pad(196, 404, 15) + pad(300, 380, 13, '#5AA85A') + pad(220, 382, 11, '#5AA85A') + pad(330, 407, 22) + lotus(200, 400) + lotus(304, 377, '#FFFFFF') +
    slot('lcLago') + stonesF, 'splash');

  // ---- bicicletário + bicicleta elétrica (quadro preto, selim e assento comprido da garupa marrons, cestinha) ----
  const rack = line('M402 404 L402 354 Q402 338 418 338 L436 338 Q452 338 452 354 L452 404', '#A3ABB3', 5) +
    line('M474 404 L474 354 Q474 338 490 338 L508 338 Q524 338 524 354 L524 404', '#A3ABB3', 5) + r(392, 402, 142, 5, '#8F979F', 2);
  const wheel = (x) => {
    let s = c(x, 374, 30, 'none', 'stroke="#232326" stroke-width="7"') + c(x, 374, 25, 'none', 'stroke="#9AA1A8" stroke-width="1.8"');
    for (let a = 0; a < 180; a += 30) {
      const rad = (a * Math.PI) / 180;
      s += line(`M${f1(x - Math.cos(rad) * 24)} ${f1(374 - Math.sin(rad) * 24)} L${f1(x + Math.cos(rad) * 24)} ${f1(374 + Math.sin(rad) * 24)}`, '#B9BFC5', 1);
    }
    return s;
  };
  let weave = '';
  [308, 315, 322].forEach((y) => (weave += line(`M${f1(512 + (y - 300) * 0.1)} ${y} L${f1(554 - (y - 300) * 0.12)} ${y}`, '#A9773F', 1.5)));
  [520, 530, 540, 548].forEach((x) => (weave += line(`M${x} 302 L${x - 1} 330`, '#B8864C', 1.2)));
  const bike = toy('bikeL',
    wheel(430) + c(430, 374, 9, '#2E3034') + c(430, 374, 3, '#6A7078') +
    wheel(526) + c(526, 374, 4.5, '#5A5F66') +
    line('M397 368 A34 34 0 0 1 462 362', '#232326', 4) + line('M494 362 A34 34 0 0 1 559 365', '#232326', 4) +
    line('M430 374 L474 380 M430 374 L460 326', '#232326', 4.5) +
    line('M474 380 L458 318', '#232326', 6) +
    line('M474 380 Q500 378 508 332', '#232326', 8) + line('M479 375 Q498 371 503 348', '#3A3B41', 11) + c(497, 356, 1.6, '#5BE37D') +
    line('M506 320 L512 342', '#232326', 8) + line('M512 342 L526 374', '#232326', 5) +
    line('M506 322 L502 300', '#232326', 5) + line('M502 300 Q496 296 486 300', '#232326', 4) + line('M487 300 L480 302', '#141416', 6) + c(497, 296, 3.2, '#D9DEE3') +
    c(474, 380, 8, 'none', 'stroke="#55595E" stroke-width="2.5"') + line('M474 380 L482 392', '#3A3B40', 3) + r(477, 391, 11, 3.2, '#2A2A2D', 1.5) +
    line('M470 382 L462 404', '#3A3B40', 3) +
    line('M459 318 L458 326', '#8E949A', 3) + p('M443 314 Q452 307 471 311 Q475 314 468 318 L448 319 Q441 318 443 314 Z', '#8A5A34') +
    line('M420 336 L462 336 M424 336 L430 372', '#2A2A2D', 3) +
    // assento comprido da garupa (estofado marrom em cima do bagageiro)
    r(400, 322, 66, 14, '#7A4A2A', 7) + r(404, 323, 58, 6, '#9A6640', 3) + line('M412 329 L456 329', '#5A3820', 1.2, 'stroke-dasharray="3 3" opacity=".7"') +
    line('M448 336 L452 360', '#5A3820', 3) + e(455, 362, 6, 3, '#5A3820') + c(402, 330, 2.4, '#E5533D') +
    // cestinha da frente
    line('M509 318 L514 336', '#232326', 2.5) + p('M512 298 L554 298 L550 330 L516 330 Z', '#9A6A36') +
    slot('lcCesta') +
    p('M510 300 L556 300 L551 332 L515 332 Z', '#C99A5C') + weave + r(508, 296, 50, 5, '#B5844A', 2.5) + c(516, 336, 3.2, '#FFF4C2', 'stroke="#232326" stroke-width="1.5"'), 'jingle');

  // ---- balcão da portaria (sem ninguém), campainha ----
  const chair = r(846, 280, 36, 36, '#3C4046', 9) + r(852, 286, 24, 22, '#4A4F56', 6);
  const monitor = r(778, 266, 54, 40, '#1F2226', 3) + r(782, 270, 22, 15, '#5E7A68', 1) + r(806, 270, 22, 15, '#6C7E8C', 1) +
    r(782, 287, 22, 15, '#7A8A70', 1) + r(806, 287, 22, 15, '#5C6E7E', 1) + r(800, 306, 10, 7, '#2A2D31');
  const bell = toy('campainha', e(878, 313, 11, 3, '#6E6258') + p('M869 312 Q869 300 878 300 Q887 300 887 312 Z', '#E0B84A') + c(878, 298, 2, '#C99A2E') +
    p('M872 306 Q873 302 877 301', 'none', 'stroke="#FFF3C0" stroke-width="1.5" stroke-linecap="round"'), 'jingle');
  let grooves = '';
  for (let x = 774; x < 922; x += 12) grooves += r(x, 324, 3, 88, '#7A5A3E', 1);
  const counter = r(758, 310, 176, 10, '#EEE8DE', 3) + r(758, 318, 176, 3, '#D8D0C4') +
    r(764, 321, 164, 95, '#8E6A4A', 3) + grooves + r(768, 414, 156, 8, '#5E4632', 2) + r(784, 336, 40, 4, '#C9A36B', 2, 'opacity=".5"');
  const book = `<g transform="rotate(-5 849 311)">${r(836, 305, 26, 6, '#2B3A67', 1.5)}${r(838, 304, 22, 2, '#F4F1EA')}</g>`;

  // ---- elevador de inox (portas abrem com .on) ----
  let brushed = '';
  for (let y = 160; y < 326; y += 12) brushed += r(964, y, 102, 1, '#FFFFFF', 0, 'opacity=".25"');
  const elev = toy('elevador',
    '<defs><clipPath id="lcElevClip"><rect x="962" y="150" width="106" height="180"/></clipPath>' +
    '<linearGradient id="lcSteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#BCC3C9"/><stop offset=".45" stop-color="#EEF1F3"/><stop offset="1" stop-color="#B0B7BE"/></linearGradient></defs>' +
    r(948, 126, 134, 204, '#CFC7BA', 4) + r(948, 126, 134, 6, '#E2DBCF', 3) + r(956, 144, 118, 186, '#B5AC9E', 2) +
    r(990, 132, 50, 14, '#1E2126', 3) + txt(1006, 143.5, 'T', 11, '#FF8A3D') + p('M1020 143 L1025 136 L1030 143 Z', '#FF8A3D') +
    `<g clip-path="url(#lcElevClip)">` +
      r(962, 150, 106, 180, '#DCE1E5') + r(974, 160, 82, 120, '#B8C8D4', 2) + p('M980 166 L1000 166 L976 232 Z', '#FFFFFF', 'opacity=".45"') +
      r(966, 248, 98, 4, '#9AA3AB', 2) + r(962, 304, 106, 26, '#C9BFB1') + c(1015, 156, 4, '#FFF6D8') +
      `<g class="lc-dl">${r(962, 150, 53, 180, 'url(#lcSteel)')}${r(1013, 150, 2, 180, '#8F979E')}</g>` +
      `<g class="lc-dr">${r(1015, 150, 53, 180, 'url(#lcSteel)')}${r(1015, 150, 1.5, 180, '#A1A9B0')}</g>` +
      `<g opacity=".7">${brushed}</g>` +
    '</g>' + r(958, 328, 114, 4, '#B9BFC5') +
    r(930, 230, 14, 44, '#DCE0E4', 3, 'stroke="#AEB6BD" stroke-width="1"') +
    c(937, 243, 4.3, '#F7F8F9', 'class="lc-btn" stroke="#9AA3AB" stroke-width="1.2"') + p('M934.6 244.6 L937 240.6 L939.4 244.6 Z', '#6F7A84') +
    c(937, 261, 4.3, '#F7F8F9', 'class="lc-btn" stroke="#9AA3AB" stroke-width="1.2"') + p('M934.6 259.4 L937 263.4 L939.4 259.4 Z', '#6F7A84'), 'beep', 'lc-elev');

  return sky + clouds + morros + cable + bonde + bay + hedge + fence + wall +
    facade + lobbyWall + doorG + ripado + mail + ceiling + pillar + interfone +
    calc + marble + mat + tree + rack + pond + bike +
    plant(732, 414, 0.8, '#CDBFA9') + chair + monitor + slot('lcBalcao') + counter + bell + book + elev + mosquitos(K);
}

// mosquitos voando em volta do laguinho e do saguão (toque num deles: paf!)
const MOSQ = [[150, 300, 1, 0], [250, 250, 2, -1.2], [340, 330, 3, -2.1], [420, 280, 1, -3.3], [210, 350, 2, -0.7], [480, 230, 3, -1.8],
  [640, 220, 1, -2.6], [720, 280, 2, -0.4], [880, 200, 3, -3.0], [100, 220, 2, -1.5]];
function mosquitos(K) {
  const { c, e, line } = K;
  const bug = e(0, 0, 6.5, 2.2, '#2A2A30') + c(6.5, -1, 2.2, '#2A2A30') + line('M8.5 -0.5 L14 1.5', '#2A2A30', 1) +
    line('M-2 1 L-9 11 M1 1 L-1 12 M3 1 L9 11', '#2A2A30', 0.7) + line('M-6 0 L-12 3', '#2A2A30', 1.2) +
    `<g class="lc-wing">${e(-1, -5, 5, 2.4, '#DDEFFF', 'opacity=".8" transform="rotate(-25 -1 -5)"')}${e(2, -5, 4.4, 2, '#EAF6FF', 'opacity=".75" transform="rotate(15 2 -5)"')}</g>`;
  return `<g class="lc-mosqs">${MOSQ.map(([x, y, k, delay], i) =>
    `<g class="lc-mosq" data-mq="${i}" transform="translate(${x} ${y})"><g class="lc-fly lc-fly${k}" style="animation-delay:${delay}s"><g transform="scale(1.05)">${bug}</g>${c(0, 0, 20, '#fff', 'fill-opacity="0"')}</g></g>`).join('')}</g>`;
}

// ======================= 15 — SALA (jantar + estar) =======================
function sala(K) {
  const { r, c, e, p, line, txt, slot, toy, base, woodFloor, rng } = K;

  // ---- parede de cimento queimado (manchinhas suaves) ----
  const rnd = rng(1515);
  let cement = '';
  for (let i = 0; i < 80; i++) {
    const x = rnd() * 760;
    const y = rnd() * 330;
    cement += e(f1(x), f1(y), f1(18 + rnd() * 55), f1(10 + rnd() * 26), rnd() < 0.5 ? '#BFBBB5' : '#AAA6A0', `opacity="${(0.14 + rnd() * 0.2).toFixed(2)}"`);
  }
  for (let i = 0; i < 16; i++) {
    const x = rnd() * 700;
    const y = 20 + rnd() * 290;
    cement += line(`M${f1(x)} ${f1(y)} q${f1(20 + rnd() * 30)} ${f1(-4 + rnd() * 8)} ${f1(50 + rnd() * 40)} 0`, '#A9A59F', 1.2, 'opacity=".35"');
  }

  // ---- porta branca de entrada (vem do hall do elevador) ----
  const doorL = r(34, 98, 144, 232, '#E9E7E3', 2) + r(40, 104, 132, 226, '#F6F5F2', 1) + r(48, 112, 116, 218, '#FDFDFB') +
    r(48, 112, 6, 218, '#000', 0, 'opacity=".05"') + r(48, 326, 116, 4, '#000', 0, 'opacity=".06"') +
    r(150, 224, 6, 14, '#BFC4C9', 2) + r(136, 227, 20, 5, '#CDD2D7', 2.5) + c(153, 230, 4, '#D5DADE') + r(150, 244, 6, 6, '#BFC4C9', 1.5) +
    c(52, 140, 1.8, '#C9CDD2') + c(52, 300, 1.8, '#C9CDD2');
  const switchA = r(190, 220, 14, 22, '#F7F6F3', 3, 'stroke="#D2D0CB" stroke-width="1"') + r(194, 226, 6, 9, '#ECEAE5', 1.5);

  // ---- estar: rebaixamento de gesso com sanca de luz quente, cortina de voal ----
  const defs = '<defs><linearGradient id="lcCove" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC978" stop-opacity=".95"/><stop offset="1" stop-color="#FFC978" stop-opacity="0"/></linearGradient>' +
    '<radialGradient id="lcWarm" cx=".5" cy="0" r=".9"><stop offset="0" stop-color="#FFD9A0" stop-opacity=".6"/><stop offset="1" stop-color="#FFD9A0" stop-opacity="0"/></radialGradient></defs>';
  let folds = '';
  for (let x = 780, i = 0; x < 1092; x += 15, i++) folds += line(`M${x} 52 Q${x + 4} 190 ${x} 326`, i % 2 ? '#F7E6DC' : '#DFC0B0', 5, 'opacity=".75"');
  const living = r(756, -900, 344, 1230, '#F0E2D6') + r(772, 48, 320, 282, '#EBD3C6') + folds + r(772, 320, 320, 10, '#E2C7B8') +
    r(766, 44, 330, 5, '#E3DDD4', 2) + r(756, 46, 344, 284, 'url(#lcWarm)') +
    r(756, -900, 344, 936, '#F7F4EF') + r(756, 32, 344, 6, '#E6E0D6') + r(756, 38, 344, 110, 'url(#lcCove)') +
    r(738, -900, 26, 1230, '#A9A59F') + r(758, -900, 6, 1230, '#8F8B86', 0, 'opacity=".45"') + r(738, -900, 3, 1230, '#C4C0BA');

  // ---- lustre: barra dourada com globos de vidro (acende com .on) ----
  const GL = [[330, 30], [376, 88], [422, 30], [468, 92], [514, 30], [560, 88], [606, 32]];
  let glow = p('M330 64 L610 64 L700 336 L240 336 Z', '#FFF1C8', 'opacity=".26"');
  let bulbs = '';
  GL.forEach(([x, y]) => {
    const up = y < 60;
    glow += c(x, y, 34, '#FFE6A3', 'opacity=".4"');
    bulbs += line(`M${x} 60 L${x} ${up ? y + 15 : y - 15}`, '#B8923E', 3) + r(x - 4, up ? y + 12 : y - 18, 8, 6, '#C9A24A', 1.5) +
      c(x, y, 16, '#F3F7F7', 'opacity=".5" stroke="#CDD6D9" stroke-width="1.5"') +
      c(x, y, 4.5, '#EFE3C6', 'class="lc-fil"') + line(`M${x - 9} ${y - 6} Q${x - 6} ${y - 11} ${x - 1} ${y - 12}`, '#FFFFFF', 2.5, 'opacity=".9"');
  });
  const lustre = toy('lustre', `<g class="lc-glow">${glow}</g>` + line('M400 -20 L400 60 M540 -20 L540 60', '#9C7A34', 1.5) +
    r(310, 57, 310, 6, '#C9A24A', 3) + r(310, 57, 310, 2, '#E9CB7A', 1) + slot('lcLustre') + bulbs, 'click');

  // ---- mesa comprida com toalha branca bordada ----
  let hem = 'M244 352 L700 352 L700 418';
  for (let x = 700; x > 244; x -= 19) hem += ` Q${f1(x - 9.5)} 427 ${f1(x - 19)} 418`;
  hem += ' Z';
  let emb = '';
  for (let x = 254; x < 692; x += 16) emb += p(`M${x} 366 l4 -4 l4 4 l-4 4 Z`, '#A4553F') + c(x + 8, 366, 1.2, '#7A3B2C');
  for (let x = 258; x < 690; x += 19) emb += line(`M${x} 404 l5 5 M${x + 5} 404 l-5 5`, '#A4553F', 1.5);
  let jac = '';
  for (let y = 378; y < 400; y += 8) for (let x = 252 + (y % 16 ? 4 : 0); x < 694; x += 8) jac += c(x, y, 0.9, '#E2DED6');
  const table = r(258, 418, 8, 22, '#6B4E36', 2) + r(678, 418, 8, 22, '#6B4E36', 2) +
    p('M262 334 L682 334 L700 352 L244 352 Z', '#FCFBF8') + line('M262 334 L682 334', '#FFFFFF', 2) +
    p(hem, '#F8F6F1') + r(244, 352, 456, 5, '#000', 0, 'opacity=".04"') + jac + emb;

  // ---- taças, copo de cristal, docinhos e o vaso de flores ----
  const wine = (x, fill) => e(x, 349, 8, 2.2, '#E3ECEF', 'opacity=".9"') + line(`M${x} 348 L${x} 326`, '#DCE6EA', 2) +
    (fill ? p(`M${x - 8} 316 Q${x - 7} 326 ${x} 327 Q${x + 7} 326 ${x + 8} 316 Z`, fill, 'opacity=".85"') : '') +
    p(`M${x - 10} 296 Q${x - 11} 326 ${x} 327 Q${x + 11} 326 ${x + 10} 296 Z`, '#EAF4F7', 'opacity=".45" stroke="#C3D3DA" stroke-width="1.2"') +
    line(`M${x - 6} 301 Q${x - 7} 312 ${x - 4} 320`, '#FFFFFF', 1.8, 'opacity=".9"');
  const tumbler = (x) => r(x - 9, 320, 18, 28, '#EAF4F7', 2, 'opacity=".55" stroke="#C3D3DA" stroke-width="1.2"') +
    line(`M${x - 9} 328 L${x} 336 L${x + 9} 328 M${x - 9} 340 L${x} 332 L${x + 9} 340`, '#C9DCE3', 1.1) + line(`M${x - 5} 323 L${x - 5} 345`, '#FFFFFF', 1.6, 'opacity=".8"');
  const macaron = (x, y, col) => e(x, y - 2, 6, 2.6, col) + r(x - 5.5, y - 1, 11, 2, '#FFF3F7') + e(x, y + 2, 6, 2.6, col);
  const stand = line('M360 346 L360 300', '#E9B6CB', 2.5) + c(360, 298, 3, '#E9B6CB') +
    e(360, 342, 26, 4.5, '#F7D6E4') + macaron(344, 336, '#F59BBE') + macaron(360, 337, '#F7B4CF') + macaron(376, 336, '#F59BBE') +
    e(360, 318, 18, 3.5, '#F7D6E4') + macaron(352, 313, '#F7B4CF') + macaron(368, 313, '#F59BBE');
  let brig = e(410, 346, 30, 5, '#FFFFFF', 'stroke="#E6E1E8" stroke-width="1"');
  [[392, 340, 0], [404, 342, 1], [416, 340, 0], [428, 342, 1], [398, 333, 1], [410, 334, 0], [422, 333, 1]].forEach(([x, y, w]) => {
    brig += p(`M${x - 5} ${y} L${x + 5} ${y} L${x + 4} ${y + 5} L${x - 4} ${y + 5} Z`, '#F7A8C8') + c(x, y - 1, 4.8, w ? '#FBF3E4' : '#4A2A1C') +
      (w ? c(x, y - 5, 1.1, '#5A3420') : c(x - 2, y - 3, 0.8, '#F2C14E') + c(x + 2, y - 1, 0.8, '#FF8FB8') + c(x, y - 4, 0.8, '#7FD6C4'));
  });

  // ---- bolo de chocolate na boleira de vidro (com plaquinha rosa) ----
  let drips = '';
  for (let x = 440; x < 500; x += 9) drips += r(x, 284, 5, 8 + ((x / 9) % 2) * 6, '#F28DB8', 2.5);
  let dots = '';
  for (let x = 442; x < 502; x += 8) dots += c(x, 323, 2.6, '#F28DB8');
  const bolo = toy('bolo',
    e(470, 348, 20, 4, '#DDEBF0', 'opacity=".9"') + p('M466 346 L468 330 L472 330 L474 346 Z', '#D7E7EE', 'opacity=".85"') +
    e(470, 328, 44, 6, '#E6F2F6', 'opacity=".9" stroke="#C6D9E1" stroke-width="1.2"') +
    r(438, 282, 64, 44, '#4A2B1F', 4) + r(494, 284, 8, 40, '#3A2018', 3, 'opacity=".6"') + e(470, 282, 32, 6, '#5A3626') +
    r(436, 279, 68, 8, '#F28DB8', 4) + drips + dots + c(452, 277, 3, '#F7B4CF') + c(488, 277, 3, '#F7B4CF') + c(470, 276, 1.4, '#F2C14E') +
    line('M458 278 L458 256 M482 278 L482 256', '#E9D9B0', 1.5) + r(444, 241, 52, 15, '#F06BA8', 4) + txt(470, 251.5, 'PARABÉNS', 8.5, '#FFFFFF') +
    r(491, 264, 4, 16, '#FF9AC8', 1) + line('M491 268 L495 266 M491 274 L495 272', '#FFFFFF', 1) + e(493, 260, 2.6, 4.2, '#FFC94A') + c(493, 261, 1.2, '#FFF3C0'), 'nham');
  const flores = toy('flores',
    line('M546 314 Q540 294 532 282 M548 314 Q550 290 548 272 M550 314 Q558 296 566 286 M547 314 Q543 302 540 296 M549 314 Q554 302 556 292', '#5E9A4E', 1.8) +
    e(536, 300, 6, 2.6, '#6FAE5A', 'transform="rotate(-35 536 300)"') + e(560, 302, 6, 2.6, '#6FAE5A', 'transform="rotate(35 560 302)"') +
    bloom(K, 532, 280, '#E85C9B', 5) + bloom(K, 548, 270, '#F07FB0', 5.5) + bloom(K, 566, 284, '#B98BD6', 5) + bloom(K, 540, 294, '#C79BE0', 4.2) + bloom(K, 557, 292, '#E85C9B', 4.5) +
    p('M538 312 L558 312 L556 348 L540 348 Z', '#DCEFF2', 'opacity=".6" stroke="#BCD6DD" stroke-width="1.2"') + r(540, 326, 16, 21, '#BFE3EA', 1, 'opacity=".5"') +
    line('M542 316 L541 344', '#FFFFFF', 1.6, 'opacity=".8"'), 'sparkle');

  // ---- sofá bege do estar ----
  const sofa = toy('sofaL',
    r(806, 290, 260, 74, '#DCC9B4', 22) +
    r(820, 298, 112, 60, '#E6D5C2', 18) + r(940, 298, 112, 60, '#E6D5C2', 18) +
    `<g transform="rotate(-10 856 330)">${r(830, 306, 52, 44, '#C98B6E', 12)}${r(836, 312, 40, 6, '#D9A389', 3, 'opacity=".7"')}</g>` +
    `<g transform="rotate(8 1028 330)">${r(1004, 308, 50, 42, '#F4EDE2', 12)}${line('M1012 318 L1046 318 M1012 328 L1046 328 M1012 338 L1046 338', '#D8C3A8', 2)}</g>` +
    r(826, 350, 228, 28, '#EADBC8', 10) + r(830, 352, 220, 6, '#F3E8DA', 3, 'opacity=".8"') + line('M940 352 L940 376', '#D3C0AA', 2) +
    r(796, 318, 40, 96, '#D6C2AC', 16) + r(1046, 318, 40, 96, '#D6C2AC', 16) + r(800, 320, 32, 10, '#E2D1BD', 5) + r(1050, 320, 32, 10, '#E2D1BD', 5) +
    r(810, 374, 262, 40, '#CFBBA4', 8) + r(822, 412, 8, 10, '#7A5A40', 2) + r(1052, 412, 8, 10, '#7A5A40', 2), 'boing');
  const rugS = e(936, 448, 150, 15, '#D9CBB8', 'opacity=".9"') + e(936, 448, 132, 10, 'none', 'stroke="#EFE6DA" stroke-width="2" stroke-dasharray="8 6"');

  return defs + base('#B5B1AB', cement, woodFloor('#D2B08A', '#B08A60')) + living + doorL + switchA + lustre +
    table + tumbler(266) + wine(292, '') + wine(318, '#8E2A3A') + stand + brig +
    slot('lcBolo') + bolo + flores + wine(604, '') + wine(630, '#8E2A3A') + tumbler(658) +
    rugS + sofa;
}

// ======================= 16 — QUARTO DA LÚCIA =======================
function quartoLucia(K) {
  const { r, c, e, p, line, slot, ctr, inside, toy, base, woodFloor } = K;

  // ---- janela com voal (lá fora, o Pão de Açúcar) ----
  const view = r(40, 74, 130, 172, '#BFE3F7') + e(80, 100, 22, 7, '#FFFFFF', 'opacity=".9"') +
    p('M40 196 Q70 156 100 172 Q120 140 150 156 L170 160 L170 246 L40 246 Z', '#86AE95') +
    p('M118 190 Q126 146 140 134 Q152 136 156 162 L162 190 Z', '#7D948A') +
    r(40, 200, 40, 46, '#EDE6DA') + r(84, 208, 34, 38, '#F2D9C4') + r(122, 192, 48, 54, '#E6EEF2') +
    [[46, 208], [60, 208], [46, 224], [60, 224], [90, 216], [102, 216], [128, 200], [146, 200], [128, 216], [146, 216]].map(([x, y]) => r(x, y, 8, 8, '#A9C3D3', 1)).join('');
  const win = '<defs><clipPath id="lcWin16"><rect x="40" y="74" width="130" height="172"/></clipPath></defs>' +
    r(32, 66, 146, 188, '#FFFFFF', 4, 'stroke="#E2DFDA" stroke-width="2"') +
    `<g clip-path="url(#lcWin16)">${view}${p('M48 74 L84 74 L48 150 Z', '#FFFFFF', 'opacity=".3"')}</g>` +
    r(102, 72, 6, 178, '#FFFFFF') + r(24, 248, 162, 10, '#FFFFFF', 3) + r(24, 256, 162, 3, '#000', 0, 'opacity=".06"');
  const curtains = r(18, 56, 176, 5, '#CFC8BC', 2.5) +
    p('M22 60 L62 60 Q54 200 64 330 L22 330 Z', '#FFFFFF', 'opacity=".88"') + p('M150 60 L190 60 L190 330 L146 330 Q158 200 150 60 Z', '#FFFFFF', 'opacity=".88"') +
    line('M34 64 Q30 200 36 326 M50 64 Q46 200 52 326 M164 64 Q168 200 164 326 M178 64 Q182 200 178 326', '#ECE8E2', 2.5);

  // ---- criado-mudo com gaveta (abre) e abajur ----
  const criado = r(182, 328, 74, 10, '#E7E0D4', 3) + r(186, 336, 66, 84, '#F3EEE6', 2) + r(250, 336, 2, 84, '#000', 0, 'opacity=".05"') +
    r(192, 384, 54, 30, '#EAE3D8', 2) + r(212, 396, 14, 4, '#C9A36B', 2) + r(190, 418, 6, 14, '#BFAF98') + r(242, 418, 6, 14, '#BFAF98') +
    ctr('lcCriado',
      `<g class="sc">${r(192, 344, 54, 32, '#EAE3D8', 2)}${r(212, 358, 14, 4, '#C9A36B', 2)}</g>` +
      `<g class="so">${r(192, 344, 54, 32, '#3A322C', 2)}</g>` +
      inside(r(198, 358, 20, 12, '#F2C1D6', 2) + r(222, 360, 18, 10, '#9CC4E4', 2)) +
      `<g class="so">${p('M186 366 L252 366 L250 388 L188 388 Z', '#EAE3D8')}${r(186, 362, 66, 5, '#DCD3C6', 2)}${r(212, 374, 14, 4, '#C9A36B', 2)}</g>`);
  const lamp = e(218, 328, 14, 3, '#D8CBB6') + r(214, 300, 8, 28, '#E9DCC6', 3) + p('M200 270 L236 270 L242 302 L194 302 Z', '#F7EFE1') +
    p('M222 270 L236 270 L242 302 L226 302 Z', '#EDE1CC') + r(194, 300, 48, 3, '#E2D4BC', 1.5) + r(236, 318, 14, 10, '#7FA6D9', 2) + r(238, 316, 10, 3, '#5D86C0', 1);

  // ---- cabeceira de ripas horizontais brancas (shiplap) ----
  let ship = r(258, 46, 584, 286, '#F9F9F7', 3) + r(254, 42, 592, 8, '#FFFFFF', 3);
  for (let y = 76; y < 330; y += 28) ship += r(262, y, 576, 2, '#E1DFDA') + r(262, y + 2, 576, 1.5, '#FFFFFF');
  ship += r(838, 46, 4, 286, '#000', 0, 'opacity=".05"') + r(258, 46, 3, 286, '#000', 0, 'opacity=".04"');

  // ---- cama de casal: colcha bege com hexágonos, travesseiros estampados ----
  const hexTile = '<rect width="42" height="24" fill="#C8BEAE"/><path d="M0 12 L7 0 L21 0 L28 12 L21 24 L7 24 Z M28 12 L42 12 M7 12 L10.5 6 L17.5 6 L21 12 L17.5 18 L10.5 18 Z" fill="none" stroke="#ECE6DA" stroke-width="1.7"/>';
  const defs = `<defs><pattern id="lcHexT" width="42" height="24" patternUnits="userSpaceOnUse" patternTransform="scale(1 .55)">${hexTile}</pattern>` +
    `<pattern id="lcHexF" width="42" height="24" patternUnits="userSpaceOnUse">${hexTile}</pattern>` +
    '<pattern id="lcDots16" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#D2C9BA"/><path d="M6 2 L10 6 L6 10 L2 6 Z" fill="none" stroke="#BDB2A0" stroke-width="1.2"/></pattern></defs>';
  const bigPillow = (x) => r(x, 244, 150, 78, 'url(#lcDots16)', 24) + r(x, 244, 150, 78, 'none', 24, 'stroke="#C2B7A5" stroke-width="2"') + r(x + 10, 304, 130, 14, '#000', 7, 'opacity=".06"');
  let flowersP = '';
  [[548, 252, '#F2A7BE'], [586, 246, '#9CC4E4'], [624, 256, '#F2A7BE'], [560, 280, '#F7C9A8'], [604, 284, '#B9A3DE'], [632, 282, '#9CC4E4']].forEach(([x, y, col]) => {
    flowersP += bloom(K, x, y, col, 6, '#FFFFFF') + e(x + 9, y + 7, 5, 2.4, '#8DBB8A', `transform="rotate(30 ${x + 9} ${y + 7})"`);
  });
  let stripes = '';
  ['#F4B3C8', '#C9B3E6', '#A9D3F0', '#BFE3C5', '#FBE3A6'].forEach((col, i) => (stripes += r(380, 300 + i * 6, 60, 4, col, 2)));
  const camaL = toy('camaL',
    p('M292 304 L808 304 L834 392 L266 392 Z', 'url(#lcHexT)') + p('M292 304 L808 304 L812 318 L288 318 Z', '#000', 'opacity=".05"') +
    r(262, 388, 576, 46, 'url(#lcHexF)', 8) + r(262, 388, 576, 46, '#000', 8, 'opacity=".05"') + r(266, 386, 568, 6, '#D6CDBE', 3) + r(262, 424, 576, 10, '#000', 0, 'opacity=".07"') +
    r(276, 432, 10, 10, '#8C7A66', 2) + r(814, 432, 10, 10, '#8C7A66', 2) +
    bigPillow(296) + bigPillow(654) +
    r(530, 234, 118, 72, '#FBF7F2', 22) + r(530, 234, 118, 72, 'none', 22, 'stroke="#E8E1D6" stroke-width="1.5"') + flowersP +
    r(374, 294, 72, 40, '#FFFDF8', 14) + stripes, 'boing');

  // ---- pelúcias: bolinha rosa de chapéu e ursinho amarelo deitado ----
  const pelucia1 = toy('pelucia1',
    e(470, 374, 24, 5, '#000', 'opacity=".07"') + c(470, 352, 23, '#F4A6C3') + e(470, 360, 14, 11, '#F9C9DA') +
    e(462, 348, 6, 7, '#FFFFFF') + e(478, 348, 6, 7, '#FFFFFF') + c(463, 349, 3.4, '#4A90D9') + c(477, 349, 3.4, '#4A90D9') + c(463, 349, 1.5, '#1E2A40') + c(477, 349, 1.5, '#1E2A40') +
    c(464.5, 347, 1, '#FFFFFF') + c(478.5, 347, 1, '#FFFFFF') + e(470, 358, 2.4, 1.6, '#E07A9E') +
    e(456, 372, 6, 3.5, '#F4A6C3') + e(484, 372, 6, 3.5, '#F4A6C3') +
    e(470, 331, 24, 5, '#3BB3B0') + p('M455 331 Q456 312 470 311 Q484 312 485 331 Z', '#3BB3B0') + r(455, 326, 30, 4, '#2A9A97', 2) +
    p(K.starPath(462, 320, 3, 1.3), '#FFD84D') + p(K.starPath(476, 318, 3, 1.3), '#FFD84D') + p(K.starPath(448, 331, 2.6, 1.1), '#FFD84D') + p(K.starPath(490, 331, 2.6, 1.1), '#FFD84D'), 'squeak');
  // ursinho creme deitado de barriga para cima: orelhas redondas, focinho curtinho e lacinho azul (v5.7)
  const bearC = '#F6E3A0';
  const bearL = '#FBF1CC';
  const pelucia2 = toy('pelucia2',
    e(590, 386, 52, 6, '#000', 'opacity=".08"') +
    // pernas e patinhas
    e(630, 362, 9, 11, bearC) + e(634, 357, 4.6, 5.6, bearL) + e(632, 381, 10, 8, bearC) + e(638, 381, 4.4, 5, bearL) +
    // corpo e barriguinha
    e(602, 370, 30, 18, bearC) + e(604, 369, 17, 11, bearL) +
    // bracinhos
    e(586, 352, 6.5, 10, bearC) + e(590, 386, 9, 6, bearC) +
    // cabeça e orelhas redondas
    c(546, 347, 8.5, bearC) + c(574, 345, 8.5, bearC) + c(546, 347, 4.4, bearL) + c(574, 345, 4.4, bearL) +
    c(560, 364, 20, bearC) +
    // lacinho azul entre as orelhas
    e(553, 344, 5.5, 3.6, '#8EC5E8') + e(566, 344, 5.5, 3.6, '#8EC5E8') + c(559.5, 344, 2.6, '#5DA4D6') +
    // rostinho: olhos, focinho, nariz e sorriso
    e(560, 371, 9.5, 7, bearL) + e(560, 368, 3.4, 2.5, '#5A4636') + line('M555.5 373 Q560 377 564.5 373', '#5A4636', 1.4) +
    c(552.5, 360, 2.3, '#3B2A2A') + c(567.5, 360, 2.3, '#3B2A2A') + c(553.3, 359.2, 0.8, '#FFFFFF') + c(568.3, 359.2, 0.8, '#FFFFFF') +
    e(547, 368, 3.2, 2, '#F2B2A0', 'opacity=".6"') + e(573, 368, 3.2, 2, '#F2B2A0', 'opacity=".6"'), 'squeak');

  // ---- painel branco na parede + rack baixo com nichos abertos (sem gavetas) ----
  let painel = r(852, 96, 240, 236, '#FBFAF8', 4) + r(852, 96, 240, 236, 'none', 4, 'stroke="#E6E2DC" stroke-width="2"');
  for (let x = 872; x < 1090; x += 20) painel += r(x, 98, 1.5, 232, '#EDEAE5');
  painel += r(852, 324, 240, 8, '#000', 0, 'opacity=".05"');
  const niche = (x) => r(x, 346, 64, 52, '#E3DCD0', 3) + r(x, 346, 64, 6, '#000', 2, 'opacity=".06"');
  const books = [[870, 14, '#E07A8E'], [886, 10, '#7FA6D9'], [898, 12, '#F6D06B'], [912, 9, '#9BCB8E']].map(([x, w, col], i) => r(x + 4, 360 - (i % 2) * 4, w, 38 + (i % 2) * 4, col, 2)).join('') +
    `<g transform="rotate(-12 930 398)">${r(924, 360, 10, 38, '#B9A3DE', 2)}</g>`;
  const vase = e(1056, 396, 16, 3, '#000', 'opacity=".08"') + p('M1046 396 L1066 396 L1062 372 L1050 372 Z', '#E9DCC8') + line('M1056 372 Q1050 356 1044 350 M1056 372 Q1060 354 1068 350 M1056 372 L1056 352', '#7AA86A', 2) +
    c(1044, 350, 4, '#F2A7BE') + c(1068, 350, 4, '#FFFFFF') + c(1056, 351, 4, '#F2A7BE');
  // cestinha de palha no nicho do meio (a Charllotte pode se esconder atrás dela)
  let cesta = p('M950 370 L998 370 L994 398 L954 398 Z', '#C99A5C') + r(948, 366, 52, 6, '#B5844A', 3);
  [956, 966, 976, 986].forEach((x) => (cesta += line(`M${x} 372 L${x + 1} 396`, '#A9773F', 1.3)));
  [378, 386, 394].forEach((y) => (cesta += line(`M952 ${y} L996 ${y}`, '#A9773F', 1.2, 'opacity=".8"')));
  const comoda = painel + r(856, 330, 232, 10, '#F1ECE4', 3) + r(860, 338, 224, 74, '#F7F3ED', 3) + r(1078, 338, 6, 74, '#000', 0, 'opacity=".05"') +
    niche(866) + niche(940) + niche(1014) + books + vase + slot('lcComoda') + cesta +
    r(866, 410, 8, 18, '#CFC4B4', 2) + r(1070, 410, 8, 18, '#CFC4B4', 2);
  const hill = e(970, 320, 120, 32, '#7CCB6A');
  const sunF = c(1020, 232, 13, '#FFD84D') + c(1016, 230, 1.6, '#5A4636') + c(1024, 230, 1.6, '#5A4636') + line('M1015 236 Q1020 240 1025 236', '#5A4636', 1.4);
  let rainbow = '';
  ['#FF6B6B', '#FFB84D', '#FFE66D', '#7CCB6A', '#5DADE2'].forEach((col, i) => (rainbow += line(`M${900 + i * 5} 300 Q${955} ${222 + i * 5} ${1010 - i * 5} 300`, col, 4.5)));
  const bunny = `<g class="lc-hop">${e(940, 284, 10, 8, '#FFFFFF')}${c(950, 276, 6.5, '#FFFFFF')}${e(947, 264, 2.4, 7, '#FFFFFF')}${e(953, 264, 2.4, 7, '#FFFFFF')}` +
    `${e(947, 265, 1.1, 4.5, '#FFB3C7')}${e(953, 265, 1.1, 4.5, '#FFB3C7')}${c(952, 275, 1.2, '#333')}${c(931, 283, 3, '#FFFFFF')}</g>`;
  const show = r(890, 208, 160, 92, '#8ED8F8') + e(916, 224, 14, 5, '#FFFFFF') + rainbow + hill + sunF + bunny;
  // TV grande em pé em cima do rack (o desenho é o mesmo, ampliado para a tela maior)
  const tvL = toy('tvL',
    '<defs><clipPath id="lcTvClip"><rect x="874" y="170" width="196" height="116"/></clipPath></defs>' +
    r(926, 324, 18, 8, '#2A2C30', 2) + r(1000, 324, 18, 8, '#2A2C30', 2) + line('M935 324 L944 300 M1009 324 L1000 300', '#2A2C30', 4) +
    r(864, 160, 216, 136, '#1B1D21', 6) + r(874, 170, 196, 116, '#283041', 2) +
    `<g clip-path="url(#lcTvClip)"><g class="lc-tvshow" transform="translate(874 170) scale(1.23 1.26) translate(-890 -208)">${show}</g></g>` +
    p('M878 172 L930 172 L878 240 Z', '#FFFFFF', 'opacity=".07"') + c(1072, 291, 1.8, '#E5533D'), 'click');

  const rugQ = e(550, 466, 220, 20, '#D9D2C8', 'opacity=".9"') + e(550, 466, 200, 14, 'none', 'stroke="#ECE7E0" stroke-width="2.5" stroke-dasharray="10 8"');

  return defs + base('#E9E6E2', '', woodFloor('#D4B48C', '#B8946A')) + win + curtains + criado + lamp + ship +
    rugQ + camaL + pelucia1 + slot('lcPelucias') + pelucia2 + comoda + tvL;
}

// ======================= 17 — QUARTO DO TOMÁS =======================
function quartoTomas(K) {
  const { r, c, e, p, line, txt, slot, ctr, inside, toy, base, woodFloor, rng } = K;
  const defs = '<defs><pattern id="lcGing" width="32" height="32" patternUnits="userSpaceOnUse"><rect width="32" height="32" fill="#FFFFFF"/>' +
    '<rect width="16" height="32" fill="#5C7DB8" opacity=".42"/><rect width="32" height="16" fill="#5C7DB8" opacity=".42"/></pattern>' +
    '<pattern id="lcGingS" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#FFFFFF"/>' +
    '<rect width="5" height="10" fill="#6E95CF" opacity=".45"/><rect width="10" height="5" fill="#6E95CF" opacity=".45"/></pattern></defs>';

  // ---- lambri azul embaixo, rodameio branco ----
  let wains = r(0, 204, 1100, 126, '#8CAFDB');
  for (let x = 0; x < 1100; x += 24) wains += r(x, 204, 2, 126, '#7499CB') + r(x + 2, 204, 2, 126, '#A6C3E6', 0, 'opacity=".6"');
  wains += r(0, 196, 1100, 10, '#FFFFFF', 2) + r(0, 206, 1100, 3, '#000', 0, 'opacity=".06"');

  // ---- janelinha com persiana de rolo ----
  const win = r(26, 54, 136, 128, '#FFFFFF', 3, 'stroke="#E2DFDA" stroke-width="2"') + r(34, 62, 120, 112, '#CBE9F8') +
    e(70, 140, 30, 8, '#FFFFFF', 'opacity=".9"') + r(34, 150, 120, 24, '#9CCB8E') + r(34, 62, 120, 56, '#F7F7F5') + r(34, 114, 120, 5, '#E4E2DD', 2) +
    c(94, 124, 3, '#E4E2DD') + line('M94 119 L94 124', '#D6D3CD', 1.2) + r(20, 180, 148, 8, '#FFFFFF', 3);

  // ---- banheirinha no suporte dobrável branco (com fraldinha pendurada) ----
  let tri = '';
  [[48, 352, '#F2B0C6'], [62, 372, '#8EC5E8'], [44, 392, '#F6D06B'], [58, 410, '#8EC5E8'], [72, 344, '#F6D06B'], [74, 396, '#F2B0C6']].forEach(([x, y, col]) => (tri += p(`M${x} ${y} l5 -8 l5 8 Z`, col)));
  const banheira = toy('banheira',
    line('M42 424 L146 330 M146 424 L42 330', '#F4F4F2', 5) + c(42, 426, 4, '#D6D9DC') + c(146, 426, 4, '#D6D9DC') + r(32, 326, 124, 6, '#ECECEA', 3) +
    p('M36 330 L82 330 L84 420 Q62 414 38 420 Z', '#FBFBF9') + tri + line('M36 330 L82 330', '#E6E6E2', 2) +
    r(22, 284, 144, 9, '#FFFFFF', 4.5) + e(94, 291, 64, 6, '#CFE8F2') + `<g class="lc-bub">${c(70, 288, 4, '#FFFFFF')}${c(112, 287, 3, '#FFFFFF')}</g>` +
    slot('lcBanho') +
    p('M26 292 L162 292 Q160 326 142 332 L46 332 Q28 326 26 292 Z', '#FDFDFB') + p('M130 292 L162 292 Q160 326 142 332 L128 332 Q140 316 130 292 Z', '#000', 'opacity=".05"') +
    line('M156 302 Q168 304 168 318 Q168 326 160 326', '#E6E6E2', 4) + slot('lcBanhoFront'), 'splash');

  // ---- poltrona de amamentação (balanço) com o pufe de pé ----
  let tufts = '';
  [[226, 262], [270, 262], [248, 286], [226, 310], [270, 310]].forEach(([x, y]) => (tufts += c(x, y, 2.4, '#C9BCAB')));
  const poltrona = toy('poltrona',
    r(178, 414, 144, 8, '#B9AA96', 4) + line('M196 414 L206 396 M304 414 L294 396', '#9E8F7C', 4) + c(196, 418, 4, '#9E8F7C') + c(304, 418, 4, '#9E8F7C') +
    r(186, 222, 128, 132, '#D9CFC2', 32) + r(198, 236, 104, 112, '#E3DACE', 26) + tufts +
    r(214, 312, 72, 32, '#BFD5EC', 14) + line('M222 320 L278 320 M222 334 L278 334', '#D7E6F5', 2) +
    r(196, 342, 108, 30, '#E6DED2', 12) + r(200, 344, 100, 6, '#EFE9E0', 3) +
    r(168, 298, 40, 106, '#D2C7B9', 18) + r(292, 298, 40, 106, '#D2C7B9', 18) + e(188, 302, 20, 8, '#DED5C9') + e(312, 302, 20, 8, '#DED5C9') +
    r(184, 370, 132, 40, '#D2C7B9', 10) + line('M190 392 L310 392', '#C6BAAA', 2) +
    // pufe de pé (balança junto)
    r(326, 396, 58, 28, '#D9CFC2', 11) + r(330, 398, 50, 7, '#E3DACE', 4) + r(330, 424, 50, 6, '#B9AA96', 3) + c(336, 432, 3.5, '#9E8F7C') + c(374, 432, 3.5, '#9E8F7C'), 'boing');

  // ---- berço branco com grades de madeira e lacinhos azuis ----
  let slats = '';
  for (let x = 370; x < 540; x += 17) slats += r(x, 264, 9, 116, '#C99A60', 3) + r(x + 1.5, 264, 2.5, 116, '#DDB582', 1.2);
  const bow = (x, y) => p(`M${x} ${y} Q${x - 14} ${y - 10} ${x - 13} ${y + 1} Q${x - 12} ${y + 9} ${x} ${y} Z`, '#9CC3EA') +
    p(`M${x} ${y} Q${x + 14} ${y - 10} ${x + 13} ${y + 1} Q${x + 12} ${y + 9} ${x} ${y} Z`, '#9CC3EA') +
    line(`M${x - 2} ${y + 2} L${x - 7} ${y + 14} M${x + 2} ${y + 2} L${x + 7} ${y + 14}`, '#9CC3EA', 3) + c(x, y, 3.4, '#7FAEDD');
  let quilt = '';
  for (let x = 386; x < 540; x += 22) quilt += line(`M${x} 300 L${x} 350`, '#E2E8F0', 1.4);
  const berco = toy('berco',
    r(358, 224, 192, 160, '#FAFAF8', 6) + r(362, 230, 184, 4, '#ECECEA', 2) +
    r(366, 296, 176, 58, '#F5F7FA', 14) + r(366, 296, 176, 5, '#9DBEE6', 2.5) + quilt +
    r(372, 330, 64, 24, '#D9E6F5', 12) + line('M384 332 L384 352 M424 332 L424 352', '#C3D6EE', 2) +
    e(504, 336, 30, 15, '#F2EEE6') + c(496, 334, 3, '#B9A07A') + c(512, 338, 2.6, '#9CC3EA') +
    r(364, 352, 180, 26, '#FFFFFF', 4) + r(364, 352, 180, 7, '#CFE0F2', 3) +
    slot('lcBerco') +
    slats + r(352, 252, 204, 14, '#FFFFFF', 5) + r(352, 262, 204, 3, '#000', 0, 'opacity=".05"') + r(352, 378, 204, 12, '#FFFFFF', 4) +
    r(356, 390, 196, 34, '#F4F3F0', 3) + r(436, 402, 36, 6, '#C99A60', 3) +
    r(346, 222, 16, 210, '#FFFFFF', 5) + r(546, 222, 16, 210, '#FFFFFF', 5) + r(346, 218, 16, 8, '#F1F1EE', 4) + r(546, 218, 16, 8, '#F1F1EE', 4) +
    r(558, 222, 4, 210, '#000', 0, 'opacity=".05"') +
    bow(404, 258) + bow(504, 258), 'boing');

  // ---- móbile em cima do berço (gira com .on) ----
  const mobStar = (x, y, col) => p(K.starPath(x, y, 8, 3.6), col);
  const sheep = (x, y) => c(x - 5, y, 6, '#FFFFFF') + c(x + 3, y - 2, 6.5, '#FFFFFF') + c(x + 6, y + 3, 5, '#FFFFFF') + e(x + 11, y + 1, 4, 3.5, '#6E6A66') + c(x + 12, y, 0.9, '#FFFFFF');
  const mobile = toy('mobile',
    line('M354 222 L354 150 Q354 116 390 114 L452 114', '#FFFFFF', 5) + line('M354 222 L354 150 Q354 116 390 114 L452 114', '#E6E6E2', 1, 'opacity=".8"') +
    c(452, 118, 8, '#FFFFFF') + r(447, 112, 10, 4, '#9CC3EA', 2) +
    `<g class="lc-mob">${line('M452 124 L414 150 M452 124 L436 164 M452 124 L468 160 M452 124 L492 148 M452 124 L452 176', '#C9CED3', 1)}` +
    `${mobStar(414, 156, '#FFD84D')}${p('M432 164 A10 10 0 1 0 446 176 A7.5 7.5 0 1 1 432 164 Z', '#FFE68A')}${sheep(470, 166)}` +
    `${e(492, 156, 12, 7, '#9CC3EA')}${c(486, 152, 6, '#9CC3EA')}${c(497, 151, 7, '#9CC3EA')}${mobStar(452, 182, '#FFFFFF')}</g>`, 'magic');

  // ---- bandeirinhas com o nome do Tomás + prateleira com brinquedos ----
  const P0 = [586, 40];
  const P1 = [676, 88];
  const P2 = [766, 40];
  const bz = (t) => [(1 - t) * (1 - t) * P0[0] + 2 * (1 - t) * t * P1[0] + t * t * P2[0], (1 - t) * (1 - t) * P0[1] + 2 * (1 - t) * t * P1[1] + t * t * P2[1]];
  let bunting = line(`M${P0[0]} ${P0[1]} Q${P1[0]} ${P1[1]} ${P2[0]} ${P2[1]}`, '#B9A07A', 1.5) + c(P0[0], P0[1], 2.5, '#B9A07A') + c(P2[0], P2[1], 2.5, '#B9A07A');
  const FLAGS = ['#5C7DB8', '#9CC3EA', '#F6D06B', '#9CC3EA', '#5C7DB8'];
  'TOMÁS'.split('').forEach((ch, i) => {
    const [x, y] = bz(0.12 + i * 0.19);
    bunting += p(`M${f1(x - 14)} ${f1(y - 2)} L${f1(x + 14)} ${f1(y - 2)} L${f1(x)} ${f1(y + 30)} Z`, FLAGS[i]) +
      txt(f1(x), f1(y + 14), ch, 13, i % 2 ? '#3E5F96' : '#FFFFFF');
  });
  const teddy = c(632, 132, 11, '#C99A6B') + c(624, 122, 4.5, '#C99A6B') + c(640, 122, 4.5, '#C99A6B') + c(632, 116, 9, '#D4A877') +
    e(632, 119, 4, 3, '#EED4B0') + c(629, 113, 1.2, '#3A2A20') + c(635, 113, 1.2, '#3A2A20') + c(632, 118, 1.4, '#3A2A20') + e(624, 142, 5, 4, '#C99A6B') + e(640, 142, 5, 4, '#C99A6B');
  const boat = p('M664 140 L700 140 L694 148 L670 148 Z', '#5C7DB8') + line('M682 140 L682 112', '#B9A07A', 2) + p('M684 114 L684 138 L698 138 Z', '#FFFFFF') + p('M680 118 L680 138 L668 138 Z', '#F6D06B');
  const shelf = r(598, 148, 150, 8, '#FFFFFF', 2, 'stroke="#E2DFDA" stroke-width="1"') + r(606, 156, 6, 10, '#ECECEA') + r(734, 156, 6, 10, '#ECECEA') +
    teddy + boat + r(712, 128, 10, 20, '#F2B0C6', 2) + r(723, 124, 9, 24, '#9CC3EA', 2) + r(733, 130, 9, 18, '#F6D06B', 2);

  // ---- cômoda branca com trocador xadrez (gavetas abrem) ----
  const handle = (y) => r(881, y, 28, 9, '#C99A60', 4.5) + r(884, y + 2, 22, 3, '#A97A44', 1.5);
  const comoda = r(786, 296, 218, 10, '#F7F6F3', 3) + r(792, 304, 206, 122, '#FBFAF8', 3) + r(990, 304, 8, 122, '#000', 0, 'opacity=".05"') +
    r(798, 352, 194, 34, '#F2F1EE', 2) + handle(364) + r(796, 424, 198, 8, '#E9E6E1') +
    ctr('lcGaveta',
      `<g class="sc">${r(798, 312, 194, 36, '#F2F1EE', 2)}${handle(324)}</g>` +
      `<g class="so">${r(798, 312, 194, 36, '#3A3430', 2)}</g>` +
      inside(p('M812 336 L828 330 L842 330 L858 336 L854 344 L816 344 Z', '#9CC3EA') + r(950, 334, 30, 10, '#F2B0C6', 3) + c(965, 333, 5, '#FFFFFF') + slot('lcGaveta')) +
      `<g class="so">${p('M792 336 L998 336 L994 362 L796 362 Z', '#F2F1EE')}${r(792, 332, 206, 6, '#E6E4DF', 2)}${handle(346)}</g>`) +
    ctr('lcGaveta2',
      `<g class="sc">${r(798, 390, 194, 32, '#F2F1EE', 2)}${handle(400)}</g>` +
      `<g class="so">${r(798, 390, 194, 32, '#3A3430', 2)}</g>` +
      inside(r(820, 404, 34, 12, '#F6D06B', 3) + r(930, 402, 40, 14, '#FFFFFF', 3, 'stroke="#E2DFDA" stroke-width="1"')) +
      `<g class="so">${p('M792 412 L998 412 L994 436 L796 436 Z', '#F2F1EE')}${r(792, 408, 206, 6, '#E6E4DF', 2)}${handle(420)}</g>`);
  const trocador = toy('trocador',
    r(800, 276, 162, 24, 'url(#lcGingS)', 11) + r(800, 276, 162, 24, 'none', 11, 'stroke="#FFFFFF" stroke-width="2.5"') +
    r(806, 270, 22, 18, '#FFFFFF', 9) + r(934, 270, 22, 18, '#FFFFFF', 9) +
    p('M818 274 Q810 268 812 276 Q810 282 818 278 Z', '#9CC3EA') + p('M818 274 Q826 268 824 276 Q826 282 818 278 Z', '#9CC3EA') +
    r(966, 250, 14, 46, '#FFFFFF', 4, 'stroke="#E2DFDA" stroke-width="1"') + r(966, 268, 14, 12, '#5D8FD0', 1) + r(969, 242, 8, 9, '#F1F1EE', 2) + r(970, 238, 14, 4, '#F1F1EE', 2) +
    r(984, 270, 12, 26, '#F4F8FC', 3, 'stroke="#E2DFDA" stroke-width="1"') + r(985, 264, 10, 7, '#F2B0C6', 2) +
    e(944, 294, 9, 3, '#FFFFFF') + r(936, 284, 16, 10, '#FFFFFF', 3, 'stroke="#E2DFDA" stroke-width="1"'), 'puff');

  // ---- pufe bege (cubo) ----
  let bou = '';
  const rnd = rng(1717);
  for (let i = 0; i < 40; i++) bou += c(f1(1012 + rnd() * 64), f1(378 + rnd() * 48), 1.1, '#CBBBA2');
  const pufe = toy('pufe', e(1044, 434, 40, 5, '#000', 'opacity=".08"') + r(1006, 362, 76, 70, '#D9CBB5', 12) + bou + r(1006, 362, 76, 16, '#E4D8C4', 10) +
    r(1074, 368, 8, 60, '#000', 4, 'opacity=".05"'), 'boing');

  // ---- tapete azul-claro de bolinhas ----
  let rugDots = '';
  const rnd2 = rng(1771);
  for (let i = 0; i < 70; i++) {
    const y = 414 + rnd2() * 100;
    const k = (y - 404) / 120;
    const x = 120 - k * 50 + rnd2() * (880 + k * 100);
    rugDots += i % 3 ? c(f1(x), f1(y), 1.4, '#FFFFFF', 'opacity=".9"') : p(`M${f1(x)} ${f1(y)} l3 -5 l3 5 Z`, '#F6D06B', 'opacity=".9"');
  }
  const rugT = p('M130 404 L1000 404 L1060 528 L70 528 Z', '#B6CAD9') + p('M130 404 L1000 404 L1003 410 L127 410 Z', '#000', 'opacity=".04"') + rugDots;

  return defs + base('url(#lcGing)', wains, woodFloor('#C99C6B', '#A87A4C')) + win + bunting + shelf +
    rugT + banheira + berco + mobile + poltrona + comoda + trocador + pufe;
}

// ======================= exports =======================
export function luciaRooms(K) {
  return [portaria(K), sala(K), quartoLucia(K), quartoTomas(K)];
}

export const LUCIA_CSS = `
.lc-cloud{animation:lcCloud 26s ease-in-out infinite alternate}
@keyframes lcCloud{from{transform:translateX(-18px)}to{transform:translateX(18px)}}
.lc-shine{animation:lcTw 1.8s ease-in-out infinite alternate}
@keyframes lcTw{from{opacity:.9}to{opacity:.25}}
.lc-bonde{animation:lcBonde 16s ease-in-out infinite alternate}
@keyframes lcBonde{from{transform:translate(0,0)}to{transform:translate(54px,-59px)}}
.lc-koi{transform-box:fill-box;transform-origin:50% 50%;animation:lcKoi 12s linear infinite}
@keyframes lcKoi{0%{transform:translateX(0) scaleX(1)}46%{transform:translateX(var(--d)) scaleX(1)}50%{transform:translateX(var(--d)) scaleX(-1)}96%{transform:translateX(0) scaleX(-1)}100%{transform:translateX(0) scaleX(1)}}
.lc-pad{animation:lcPad 3s ease-in-out infinite alternate}
@keyframes lcPad{from{transform:translateY(0)}to{transform:translateY(1.5px)}}
.lc-drip{animation:lcDrip .5s linear infinite}
@keyframes lcDrip{to{stroke-dashoffset:-8}}
.lc-led{transition:fill .2s}.toy.on .lc-led{fill:#4CE07A}
.lc-dl,.lc-dr{transition:transform 1s ease-in-out}
.toy.on .lc-dl{transform:translateX(-50px)}
.toy.on .lc-dr{transform:translateX(50px)}
.lc-btn{transition:fill .2s}.toy.on .lc-btn{fill:#FFE27A}
.lc-glow{opacity:0;transition:opacity .35s;pointer-events:none}
.toy.on .lc-glow{opacity:1}
.lc-fil{transition:fill .35s}.toy.on .lc-fil{fill:#FFD45C}
.lc-tvshow{display:none}.toy.on .lc-tvshow{display:inline}
.lc-hop{animation:lcHop .7s ease-in-out infinite alternate}
@keyframes lcHop{from{transform:translateY(0)}to{transform:translateY(-14px)}}
.lc-mob{transform-box:fill-box;transform-origin:50% 0}
.toy.on .lc-mob{animation:lcMob 2.6s ease-in-out infinite}
@keyframes lcMob{0%{transform:scaleX(1)}50%{transform:scaleX(-1)}100%{transform:scaleX(1)}}
.lc-bub{animation:lcBub 2.4s ease-in-out infinite alternate}
.lc-mosq{cursor:pointer}
.lc-mosq.swat{display:none}
.lc-fly1{animation:lcFly1 3.2s ease-in-out infinite}
.lc-fly2{animation:lcFly2 4.1s ease-in-out infinite}
.lc-fly3{animation:lcFly3 3.6s ease-in-out infinite}
@keyframes lcFly1{0%{transform:translate(0,0)}25%{transform:translate(26px,-14px)}50%{transform:translate(6px,-30px)}75%{transform:translate(-22px,-8px)}100%{transform:translate(0,0)}}
@keyframes lcFly2{0%{transform:translate(0,0) scaleX(1)}30%{transform:translate(-30px,10px) scaleX(-1)}60%{transform:translate(-8px,-22px) scaleX(-1)}100%{transform:translate(0,0) scaleX(1)}}
@keyframes lcFly3{0%{transform:translate(0,0)}20%{transform:translate(14px,18px)}45%{transform:translate(34px,-6px)}70%{transform:translate(10px,-24px)}100%{transform:translate(0,0)}}
.lc-wing{transform-box:fill-box;transform-origin:50% 100%;animation:lcWing .06s linear infinite alternate}
@keyframes lcWing{from{transform:scaleY(1)}to{transform:scaleY(.3)}}
@keyframes lcBub{from{transform:translateY(0)}to{transform:translateY(-3px)}}
`;

// ---------- frentes dos esconderijos ----------
const LOTUS_FRONT = P('M314 414 Q312 404 320 406 Q323 397 327 406 Q334 404 332 414 Z', '#F6A8C4') + C(323, 410, 1.8, '#F6D04D') +
  E(352, 414, 12, 4, '#5AA85A') + P('M346 414 Q344 405 351 407 Q354 399 357 407 Q364 405 362 414 Z', '#FFFFFF') + C(354, 410, 1.6, '#F6D04D');
const BUBBLES_FRONT = [[70, 292, 9], [84, 296, 7], [100, 291, 10], [116, 295, 8], [60, 297, 6], [128, 290, 6], [92, 286, 5]]
  .map(([x, y, rr]) => C(x, y, rr, '#FFFFFF', 'stroke="#CFE8F2" stroke-width="1.2"') + C(x - rr * 0.35, y - rr * 0.35, rr * 0.25, '#CFE8F2')).join('');

export const LUCIA_HIDEOUTS = [
  { room: 14, slot: 'lcCesta', x: 533, y: 309, s: 0.2, pose: { arms: 'edge', legs: 'none', eyes: 'happy' },
    letter: 'Fui passear de bicicleta elétrica... e acabei estacionada num lugar de levar compras! Procure uma coisinha trançada bem na frente do guidão. 🚲',
    riddle: 'Bi-bi! Estou num lugar trançado de levar compras, bem na frente de uma coisa de duas rodas que anda com bateria. 🚲',
    caption: 'Na cestinha da bicicleta', found: 'Achou! Bi-bi! Me leva para passear no Aterro?' },
  { room: 14, slot: 'lcLago', x: 330, y: 404, s: 0.2, pose: { arms: 'down', legs: 'front', eyes: 'happy' },
    after: LOTUS_FRONT,
    letter: 'Fiz amizade com uns peixes coloridos: laranja, branquinho e pretinho! Estou sentada numa folha redonda que boia na água. 🐟',
    riddle: 'Fiz amizade com peixes laranja, branco e pretinho! Estou sentada num pratinho verde que boia, do ladinho de uma flor cor-de-rosa. 🐟',
    caption: 'Na folha do laguinho das carpas', found: 'Achou! As carpas fazem cócegas no meu pé!' },
  { room: 14, slot: 'lcBalcao', x: 908, y: 323, s: 0.22, pose: { arms: 'edge', legs: 'none', mouth: 'open' },
    letter: 'Hoje eu sou a porteira do prédio! Fico atrás de um balcão de madeira, vendo quem chega... Quem é? Pode subir! 🛎️',
    riddle: 'Hoje eu atendo a campainha! Estou atrás de um móvel de madeira cheio de risquinhos, do ladinho de uma TV que mostra o prédio todinho. 🛎️',
    caption: 'Atrás do balcão da portaria', found: 'Achou! Bem-vinda! Pode subir, a Lúcia está esperando!' },
  { room: 15, slot: 'lcLustre', x: 445, y: 61, s: 0.2, pose: { arms: 'down', legs: 'dangle', eyes: 'happy' },
    letter: 'Subi bem alto, num lugar cheio de bolinhas de vidro que acendem! Lá de cima eu vejo a mesa da festa inteirinha. ✨',
    riddle: 'Subi num varal dourado cheio de bolhas de vidro que acendem, lá em cima da mesa da festa. ✨',
    caption: 'Sentada no lustre', found: 'Achou! Daqui de cima eu vi o bolo primeiro!' },
  { room: 15, slot: 'lcBolo', x: 508, y: 326, s: 0.2, pose: { arms: 'down', legs: 'none', eyes: 'happy', item: 'spoon' },
    letter: 'Hoje tem festa! Estou escondidinha atrás de uma coisa de chocolate com uma plaquinha rosa... e já peguei a minha colher! 🎂',
    riddle: 'Hoje tem festa! Estou atrás de uma torre marrom de cobertura rosa, com uma plaquinha que dá parabéns... e já peguei a minha colher! 🎂',
    caption: 'Atrás do bolo de aniversário', found: 'Achou! Eu só ia provar um pedacinho...' },
  { room: 16, slot: 'lcPelucias', x: 514, y: 370, s: 0.2, pose: { arms: 'down', legs: 'front', eyes: 'happy' },
    letter: 'Na cama da Lúcia tem uma bolinha rosa de chapéu e um ursinho amarelo dormindo. Hoje eu fingi que era uma pelúcia também! 🧸',
    riddle: 'Fingi que era um bichinho fofo, entre uma bolinha rosa de chapéu verde-água e um ursinho amarelo que dorme deitado. 🧸',
    caption: 'No meio das pelúcias da cama', found: 'Achou! Eu estava fazendo pose de bichinho de pelúcia!' },
  { room: 16, slot: 'lcComoda', x: 974, y: 392, s: 0.2, pose: { arms: 'edge', legs: 'none', mouth: 'open' },
    letter: 'Fui ver desenho com a Lúcia... mas me escondi num cantinho aberto do móvel embaixo da TV, atrás de uma coisa de palha! 📺',
    riddle: 'Embaixo de uma tela grande e preta tem três buraquinhos quadrados. No do meio, estou atrás de uma coisa trançada de palha! 📺',
    caption: 'Atrás da cestinha do rack da TV', found: 'Achou! Daqui eu escuto o desenho todinho!' },
  { room: 17, slot: 'lcBerco', x: 454, y: 267, s: 0.22, pose: { arms: 'edge', legs: 'none', eyes: 'closed', item: 'zzz' },
    letter: 'Shhh! O Tomás está tirando uma soneca no balanço... e eu peguei emprestada a caminha dele, a que tem lacinhos azuis! 😴',
    riddle: 'Shhh! Estou dormindo atrás de grades de madeira com dois lacinhos azuis, embaixo de um carrossel de estrelas e ovelhinhas. 😴',
    caption: 'No berço do Tomás', found: 'Uaaah! A caminha do Tomás é tão fofinha que eu dormi!' },
  { room: 17, slot: 'lcBanho', x: 94, y: 292, s: 0.2, pose: { arms: 'up', legs: 'none', mouth: 'open', eyes: 'happy' },
    front: { slot: 'lcBanhoFront', svg: BUBBLES_FRONT },
    letter: 'Hora do banho! Entrei numa banheira bem pequenininha, cheia de bolhas de sabão. Glub, glub! 🛁',
    riddle: 'Glub, glub! Entrei numa piscininha branca em cima de pernas cruzadas em X, cheia de bolhas de sabão. 🛁',
    caption: 'Na banheirinha do bebê', found: 'Achou! Agora eu estou cheirosinha igual neném!' },
  { room: 17, slot: 'lcGaveta', x: 895, y: 346, s: 0.2, pose: { arms: 'edge', legs: 'none', mouth: 'o' },
    letter: 'Achei uma gaveta cheia de roupinhas de bebê, bem embaixo do lugar onde o Tomás troca a fralda. Será que eu caibo num macacãozinho? 👶',
    riddle: 'Embaixo de um colchãozinho de xadrez azul tem uma barriga que abre pelo puxador de madeira. Estou na de cima, no meio das roupinhas de neném! 👶',
    caption: 'Na gaveta das roupinhas do Tomás', found: 'Achou! Essas meias são do meu tamanho!' },
];

export const LUCIA_KEYS = [
  { room: 14, x: 851, y: 218, rot: 0, ctr: 'lcCorreio' },
  { room: 14, x: 120, y: 118, rot: -15 },
  { room: 15, x: 106, y: 88, rot: -10 },
  { room: 16, x: 219, y: 356, rot: 0, ctr: 'lcCriado' },
  { room: 17, x: 700, y: 136, rot: -10 },
  { room: 17, x: 895, y: 401, rot: 0, ctr: 'lcGaveta2' },
];

// ---------- bagunça da visita (chupeta, festa, pelúcia, chocalho) ----------
export const LUCIA_MESS = [
  { id: 'lcChupeta', room: 14, x: 690, y: 486, svg: `<g transform="rotate(-20 690 486)">${E(690, 486, 13, 8, '#8EC5E8')}${E(690, 486, 7, 4, '#BFE0F5')}` +
    `${C(703, 486, 6, 'none', 'stroke="#5D9FD0" stroke-width="3"')}${E(678, 486, 6, 4, '#F4E3B8', 'opacity=".9"')}${C(687, 483, 2, '#FFFFFF', 'opacity=".8"')}</g>` },
  { id: 'lcBalao', room: 15, x: 360, y: 476, svg: E(334, 470, 20, 24, '#F06BA8') + E(328, 462, 5, 8, '#FFFFFF', 'opacity=".4"') + P('M330 493 L338 493 L334 499 Z', '#D94F8E') +
    L('M334 499 Q344 510 362 500 Q378 490 392 504', '#D94F8E', 1.6) +
    [[372, 478, '#F6D04D'], [386, 486, '#7FD6C4'], [404, 476, '#F06BA8'], [396, 494, '#5DADE2'], [416, 488, '#F6D04D']].map(([x, y, col], i) => R(x, y, 6, 3, col, 1, `transform="rotate(${i * 40} ${x} ${y})"`)).join('') +
    C(420, 470, 2.2, '#4A2B1F') + C(426, 476, 1.6, '#4A2B1F') + C(412, 466, 1.8, '#4A2B1F') },
  { id: 'lcCoelho', room: 16, x: 600, y: 484, svg: `<g transform="rotate(-12 600 484)">${E(606, 488, 20, 11, '#F4EFE8')}${C(584, 480, 11, '#F4EFE8')}` +
    `${E(574, 466, 4, 12, '#F4EFE8', 'transform="rotate(-30 574 466)"')}${E(584, 464, 4, 12, '#F4EFE8', 'transform="rotate(-10 584 464)"')}` +
    `${E(584, 465, 1.8, 8, '#FFC2D4', 'transform="rotate(-10 584 465)"')}${C(580, 480, 1.4, '#333')}${C(576, 484, 1.8, '#FF9AB8')}${C(626, 490, 5, '#FFFFFF')}${E(610, 498, 7, 3.5, '#EDE6DC')}</g>` +
    `<g transform="rotate(20 642 494)">${P('M634 484 L644 484 L645 498 Q652 500 652 506 L636 506 Z', '#9CC4E4')}${R(634, 482, 10, 4, '#FFFFFF', 1.5)}</g>` },
  { id: 'lcChocalho', room: 17, x: 400, y: 488, svg: `<g transform="rotate(-30 392 488)">${R(366, 485, 30, 6, '#F6D06B', 3)}${C(404, 488, 12, '#9CC3EA')}${C(404, 488, 8, '#BFDDF5')}` +
    `${C(400, 485, 2.2, '#F06BA8')}${C(407, 491, 2.2, '#7FD6C4')}${C(406, 483, 1.8, '#F6D04D')}${C(362, 488, 5, '#F6D06B')}</g>` +
    C(432, 494, 9, 'none', 'stroke="#7FD6C4" stroke-width="5"') + C(429, 491, 1.8, '#FFFFFF', 'opacity=".7"') },
];
