// v5.25: desenhos do Resmungo, o travesso do Natal (personagem original do jogo).
// Uma criatura das neves rabugenta: redonda e fofa, de pelo verde quase fluorescente, sobrancelhas de gelo,
// nariz grande e azul, um cachecol listrado tão comprido que arrasta no chão e chinelos de pelúcia.
// Para ser só nosso: corpo redondo (nada de corpo comprido), olhos sem amarelo e sem vermelho,
// nunca vestido de Papai Noel, sem cachorro. Também ficam aqui as "assinaturas" das travessuras
// (tufo de pelo verde, pegada verde de chinelo, bilhete "Bah! — R.") e os objetos que ele usa.

const f1 = (v) => (Math.round(v * 10) / 10).toString();
const r = (x, y, w, h, f, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''} fill="${f}" ${extra}/>`;
const c = (cx, cy, rad, f, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${f}" ${extra}/>`;
const e = (cx, cy, rx, ry, f, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const p = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const line = (d, col, w = 2, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

// verde-limão (o dono pediu em 16/12, depois do primeiro desenho mais fluorescente)
export const RES = {
  fur: '#A6D400', furD: '#7FA600', furDD: '#577300', furL: '#DDF08A',
  ice: '#E2F8FF', iceD: '#8CD6F0', nose: '#4C78E6', noseL: '#A8C0FF',
  slip: '#C9B8FF', slipL: '#F1EBFF', sc1: '#8E5CEB', sc2: '#FFB347', sc3: '#FFFFFF', ink: '#2A2F3A',
};

// um contorno peludo (tufinhos em volta de uma elipse)
function fuzz(cx, cy, rx, ry, n, amp, col, extra = '') {
  let d = '';
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    const am = a - Math.PI / n;
    const x = cx + Math.cos(a) * rx;
    const y = cy + Math.sin(a) * ry;
    const qx = cx + Math.cos(am) * (rx + amp);
    const qy = cy + Math.sin(am) * (ry + amp);
    d += i === 0 ? `M${f1(x)} ${f1(y)}` : ` Q${f1(qx)} ${f1(qy)} ${f1(x)} ${f1(y)}`;
  }
  return p(`${d}Z`, col, extra);
}
// corpo de gota (estreito em cima, largo e fofo embaixo), sempre baixinho e sem pescoço
function fuzzPear(cx, cy, rxTop, rxBot, ry, n, amp, col, extra = '') {
  const rxAt = (a) => { const s = (Math.sin(a) + 1) / 2; return rxTop + (rxBot - rxTop) * Math.pow(s, 0.9); };
  let d = '';
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    const am = a - Math.PI / n;
    const x = cx + Math.cos(a) * rxAt(a);
    const y = cy + Math.sin(a) * ry;
    const qx = cx + Math.cos(am) * (rxAt(am) + amp);
    const qy = cy + Math.sin(am) * (ry + amp);
    d += i === 0 ? `M${f1(x)} ${f1(y)}` : ` Q${f1(qx)} ${f1(qy)} ${f1(x)} ${f1(y)}`;
  }
  return p(`${d}Z`, col, extra);
}

// cachecol listrado: um traço grosso roxo com listras laranja e brancas (stroke-dasharray) e franjinha na ponta
const stripe = (d, col, w, dash, off = 0) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="butt" stroke-linejoin="round" stroke-dasharray="${dash}" stroke-dashoffset="${off}"/>`;
function scarfPath(d, w = 16) {
  return line(d, RES.sc1, w) + stripe(d, RES.sc2, w, '7 17') + stripe(d, RES.sc3, w, '3 21', -9);
}
function fringe(x, y, ang = 0, col = RES.sc2) {
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${ang})">${[-6, -2, 2, 6].map((dx) => line(`M${dx} 0 L${dx + 1} 10`, col, 2.4)).join('')}</g>`;
}
// a ponta do cachecol, solta no chão (é o que aparece quando ele está espiando escondido)
export function scarfTipSVG() {
  return scarfPath('M-62 -6 Q-30 -14 0 -4 Q26 4 44 -2', 15) + fringe(50, -6, -80);
}

// sobrancelhas de gelo: uma barra azul-clarinha com pingentes pendurados (tilt: >0 = bravo, <0 = surpreso)
function brow(side, tilt) {
  const s = side;
  // ponta de dentro (perto do nariz) mais baixa = cara de rabugento
  const xIn = 6 * s;
  const xOut = 36 * s;
  const yIn = -176 + tilt * 5;
  const yOut = -180 - tilt * 3;
  const xA = Math.min(xIn, xOut);
  const xB = Math.max(xIn, xOut);
  const yA = xA === xIn ? yIn : yOut;
  const yB = xB === xIn ? yIn : yOut;
  const lerp = (t) => [xA + (xB - xA) * t, yA + (yB - yA) * t];
  let icicles = '';
  [0.12, 0.36, 0.6, 0.84].forEach((t, k) => {
    const [x, y] = lerp(t);
    const L = [9, 6, 10, 7][k];
    icicles += p(`M${f1(x - 3.4)} ${f1(y + 3)} L${f1(x)} ${f1(y + 3 + L)} L${f1(x + 3.4)} ${f1(y + 3)} Z`, RES.ice, `stroke="${RES.iceD}" stroke-width="1"`);
  });
  return line(`M${xA} ${f1(yA)} L${xB} ${f1(yB)}`, RES.iceD, 9.5) + line(`M${xA} ${f1(yA)} L${xB} ${f1(yB)}`, RES.ice, 6.5) + icicles +
    line(`M${f1(xA + 3)} ${f1(yA - 1.5)} L${f1(xA + 10)} ${f1(yA - 1.5 + (yB - yA) * 0.25)}`, '#FFFFFF', 2);
}

function eye(side, mood) {
  const x = 17 * side;
  const y = -158;
  if (mood === 'happy') return line(`M${x - 9} ${y + 2} Q${x} ${y - 8} ${x + 9} ${y + 2}`, RES.ink, 3.4);
  const open = mood === 'caught' ? 13 : 11.5;
  let s = e(x, y, 10.5, open, '#FFFFFF', `stroke="${RES.furDD}" stroke-width="1.6"`);
  const px = x + (mood === 'peek' ? 3 * side * -1 + 3 : 1.5 * side);
  s += c(px, y + (mood === 'caught' ? 0 : 2), mood === 'caught' ? 4.6 : 5.4, '#3A2A22') + c(px - 1.6, y - 1, 1.7, '#FFFFFF');
  // pálpebra rabugenta (metade de cima coberta de pelo)
  if (mood === 'grumpy' || mood === 'laugh' || mood === 'peek') {
    const yi = y - 3; // canto de dentro mais baixo
    const yo = y - 7;
    const [xl, yl, xr, yr] = side < 0 ? [x - 11, yo, x + 11, yi] : [x - 11, yi, x + 11, yo];
    s += p(`M${xl} ${yl} Q${x} ${(yl + yr) / 2 - 3} ${xr} ${yr} L${xr} ${y - 14} L${xl} ${y - 14} Z`, RES.furD) + line(`M${xl} ${yl} Q${x} ${(yl + yr) / 2 - 3} ${xr} ${yr}`, RES.furDD, 1.6);
  }
  return s;
}

function mouth(mood) {
  if (mood === 'laugh') return p('M-16 -123 Q0 -102 16 -123 Q0 -116 -16 -123 Z', '#2F1A22') + p('M-9 -121 L-6 -116 L-3 -120 Z', '#FFFFFF');
  if (mood === 'caught') return e(0, -116, 7, 8, '#2F1A22') + e(0, -112, 4, 3, '#E87A9A');
  if (mood === 'happy') return p('M-15 -122 Q0 -106 15 -122 Z', '#2F1A22') + e(0, -114, 6, 3.5, '#E87A9A');
  if (mood === 'sad') return line('M-11 -113 Q0 -121 11 -113', '#2F1A22', 3.2);
  return line('M-14 -114 Q0 -124 14 -114', '#2F1A22', 3.4) + line('M10 -116 L15 -112', '#2F1A22', 2.4);
}

// o Resmungo inteiro (origem nos pés, olhando para a direita). mood: grumpy · laugh · caught · happy · sad · peek
// opts.run = correndo (inclinado, cachecol voando); opts.tail = false tira a ponta comprida do cachecol
export function resmungoSVG(mood = 'grumpy', opts = {}) {
  const run = !!opts.run;
  const tail = opts.tail !== false;
  // ponta do cachecol: arrastando no chão atrás dele (ou voando, se ele estiver correndo)
  const tailD = run ? 'M-28 -110 Q-80 -118 -118 -104 Q-150 -94 -176 -106' : 'M-30 -106 Q-62 -86 -70 -46 Q-76 -10 -110 -6 Q-140 -4 -168 -8';
  const tailEnd = run ? fringe(-182, -110, 80) : fringe(-174, -12, 80);
  const armL = mood === 'caught' ? 'rotate(-58 -36 -96)' : run ? 'rotate(34 -36 -96)' : mood === 'happy' ? 'rotate(-34 -36 -96)' : 'rotate(8 -36 -96)';
  const armR = mood === 'caught' ? 'rotate(58 36 -96)' : run ? 'rotate(-20 36 -96)' : mood === 'laugh' ? 'rotate(-62 36 -96)' : mood === 'happy' ? 'rotate(34 36 -96)' : 'rotate(-8 36 -96)';
  const tilt = mood === 'caught' ? -1.2 : mood === 'happy' ? -0.8 : mood === 'sad' ? -0.6 : mood === 'laugh' ? 0.55 : 1;
  const body = `<g class="rs-body">${fuzzPear(0, -68, 18, 92, 60, 28, 10, RES.fur)}${e(-16, -86, 10, 16, '#FFFFFF', 'opacity=".16"')}${e(0, -38, 52, 30, RES.furL, 'opacity=".5"')}` +
    fuzzPear(0, -68, 18, 92, 60, 28, 10, 'none', `stroke="${RES.furD}" stroke-width="2.2"`) +
    // floquinhos de neve presos no pelo
    [[-40, -30], [28, -70], [18, -18]].map(([x, y]) => line(`M${x - 4} ${y} L${x + 4} ${y} M${x} ${y - 4} L${x} ${y + 4}`, '#FFFFFF', 1.6, 'opacity=".8"')).join('') + '</g>';
  const arms = `<g class="rs-armL" transform="${armL}">${fuzz(-40, -80, 11, 21, 10, 5, RES.fur, `stroke="${RES.furD}" stroke-width="1.6"`)}</g>` +
    `<g class="rs-armR" transform="${armR}">${fuzz(40, -80, 11, 21, 10, 5, RES.fur, `stroke="${RES.furD}" stroke-width="1.6"`)}</g>`;
  const slipper = (x) => fuzz(x, -8, 25, 11, 16, 4, RES.slip, `stroke="#A08AE8" stroke-width="1.6"`) + e(x + 4, -12, 14, 5, RES.slipL, 'opacity=".8"') +
    fuzz(x + 16, -14, 7, 7, 8, 3, '#FFFFFF');
  const head = `<g class="rs-head">${fuzz(-35, -184, 11, 11, 9, 5, RES.fur)}${fuzz(35, -184, 11, 11, 9, 5, RES.fur)}${e(-35, -184, 5, 5, RES.furL)}${e(35, -184, 5, 5, RES.furL)}` +
    fuzz(0, -152, 44, 42, 20, 9, RES.fur, `stroke="${RES.furD}" stroke-width="2"`) +
    line('M-6 -194 Q-10 -214 4 -220 M4 -196 Q8 -212 20 -210 M-14 -192 Q-26 -204 -22 -214', RES.furD, 4) +
    eye(-1, mood) + eye(1, mood) + brow(-1, tilt) + brow(1, tilt) +
    e(0, -138, 16, 14, RES.nose) + e(-5, -143, 6, 4, RES.noseL, 'opacity=".8"') + mouth(mood) +
    (mood === 'sad' || mood === 'happy' ? '' : '') +
    (mood === 'sad' ? p('M24 -150 Q28 -140 24 -136 Q20 -140 24 -150 Z', '#8FD8FF') : '') + '</g>';
  const neck = scarfPath('M-34 -112 Q0 -97 34 -112', 17) + (tail ? scarfPath(tailD, 15) + tailEnd : '');
  const lean = run ? 'rotate(10 0 -40)' : '';
  return `<g class="rs-rig" transform="${lean}">${e(0, -2, 70, 9, '#000', 'opacity=".12"')}${body}${slipper(-30)}${slipper(32)}${arms}${neck}${head}</g>`;
}

// retrato para cartinhas e bilhetes (cabe num quadradinho)
export function resmungoPortrait(mood = 'grumpy') {
  return `<svg viewBox="-110 -236 220 246" aria-hidden="true">${resmungoSVG(mood, { tail: false })}</svg>`;
}
export const RES_PORTRAIT_VB = '-110 -236 220 246';

// ---------- assinaturas das travessuras ----------
export function furTuftSVG(x = 0, y = 0, s = 1) {
  return `<g class="rs-tuft" transform="translate(${f1(x)} ${f1(y)}) scale(${s})">${p('M-8 2 Q-12 -10 -4 -16 Q-6 -6 0 -4 Q0 -16 8 -20 Q6 -8 4 -2 Q12 -10 16 -6 Q10 0 8 4 Z', RES.fur, `stroke="${RES.furD}" stroke-width="1.4"`)}</g>`;
}
// pegada de chinelo de pelúcia, verde de pelo
export function slipperPrintSVG(x, y, rot = 0) {
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${rot})" opacity=".7">${e(0, 0, 14, 6.5, RES.furD)}${c(9, -5, 2.4, RES.furD)}${c(12, 0, 2.4, RES.furD)}${c(9, 5, 2.4, RES.furD)}</g>`;
}
// bilhete "Bah! — R." com uma marquinha verde
export function noteSVG(x = 0, y = 0, rot = -8) {
  return `<g class="rs-note" transform="translate(${f1(x)} ${f1(y)}) rotate(${rot})">${r(-30, -22, 60, 40, '#FFFDF2', 3, 'stroke="#D8CFB8" stroke-width="1.5"')}` +
    `<text x="0" y="-3" text-anchor="middle" font-size="15" font-weight="800" fill="${RES.furDD}" font-family="Patrick Hand, Fredoka, sans-serif">Bah!</text>` +
    `<text x="10" y="13" text-anchor="middle" font-size="11" font-weight="700" fill="${RES.ink}" font-family="Patrick Hand, Fredoka, sans-serif">— R.</text>` +
    `${furTuftSVG(-22, 16, 0.55)}</g>`;
}

// ---------- os objetos das travessuras ----------
export function sockSVG(col = '#E8E2D6', stripe = '#B58CF2') {
  return `<g>${p('M-9 -26 L9 -26 L9 6 Q9 18 -2 18 L-16 18 Q-24 18 -24 11 Q-24 5 -15 4 L-9 4 Z', col, 'stroke="#9A907E" stroke-width="1.4"')}` +
    r(-9, -18, 18, 5, stripe) + r(-9, -8, 18, 5, stripe) + c(-1, 9, 3.2, '#5A5246') + c(-17, 11, 2.4, '#5A5246') + c(4, -2, 2, '#5A5246') +
    line('M-6 -30 L0 -26 L6 -30', '#9A907E', 1.4) + `</g>`;
}
export function fishboneSVG() {
  return `<g>${line('M-24 0 L18 0', '#D8D2C4', 3.2)}${[-14, -6, 2, 10].map((x) => line(`M${x} -8 L${x + 4} 0 L${x} 8`, '#D8D2C4', 2.4)).join('')}` +
    p('M18 0 L32 -10 L30 0 L32 10 Z', '#E6E0D2') + c(-26, 0, 6, '#E6E0D2') + c(-27, -1.5, 1.6, '#3A3A44') + `</g>`;
}
export function coalSVG() {
  return `<g>${p('M-14 4 L-16 -6 L-6 -14 L8 -12 L16 -2 L12 8 L-2 10 Z', '#2E2E36')}${p('M-6 -10 L4 -10 L0 -4 Z', '#5A5A66')}${p('M6 -4 L12 -2 L8 3 Z', '#4A4A56')}${furTuftSVG(10, -10, 0.5)}</g>`;
}
// bolinha de papel de presente amassado (ciclovia da bike)
export function paperBallSVG(col = '#E0213B', dot = '#F2C14E') {
  return `<g>${fuzz(0, 0, 14, 13, 9, 4, col, 'stroke="rgba(0,0,0,.25)" stroke-width="1.2"')}${line('M-8 -3 L-1 2 L6 -4 M-5 6 L2 3 L8 7', 'rgba(0,0,0,.25)', 1.4)}${c(-4, -6, 2, dot)}${c(6, 4, 2, dot)}${c(4, -8, 1.6, dot)}</g>`;
}
// plugue fora da tomada com o fio no chão
export function plugSVG() {
  return `<g>${line('M0 0 Q-30 18 -64 12 Q-90 8 -104 22', '#3A3A44', 4)}${r(-122, 14, 22, 16, '#F2F2F2', 4, 'stroke="#9A9AA6" stroke-width="1.5"')}${r(-130, 17, 9, 3, '#C9CED6')}${r(-130, 24, 9, 3, '#C9CED6')}</g>`;
}
// pote de açúcar com a etiqueta trocada para SAL
export function saltJarSVG(fixed = false) {
  return `<g>${r(-16, -34, 32, 34, '#F4F8FF', 6, 'stroke="#AFC3D9" stroke-width="1.6"')}${r(-18, -40, 36, 8, '#D96A6A', 4)}${c(0, -42, 4, '#B84E4E')}` +
    `${r(-13, -24, 26, 14, fixed ? '#FFF6DA' : '#E6FFE0', 3, `stroke="${fixed ? '#D9B36A' : RES.furD}" stroke-width="1.4"`)}` +
    `<text x="0" y="-13.5" text-anchor="middle" font-size="${fixed ? 7.5 : 10}" font-weight="900" fill="${fixed ? '#8A5A1E' : RES.furDD}" font-family="Fredoka, sans-serif">${fixed ? 'AÇÚCAR' : 'SAL'}</text>` +
    (fixed ? '' : furTuftSVG(14, -36, 0.5)) + `</g>`;
}
// bolinha de discoteca (pisca-pisca no modo discoteca)
export function discoBallSVG() {
  let s = line('M0 -34 L0 -16', '#9AA0AA', 1.6) + c(0, 0, 16, '#C9CED6', 'stroke="#8A909A" stroke-width="1.2"');
  for (let y = -12; y <= 12; y += 6) s += line(`M${-Math.sqrt(256 - y * y).toFixed(1)} ${y} L${Math.sqrt(256 - y * y).toFixed(1)} ${y}`, '#8A909A', 0.8);
  [-8, 0, 8].forEach((x) => { s += line(`M${x} -15 Q${x * 1.6} 0 ${x} 15`, '#8A909A', 0.8); });
  s += c(-5, -6, 3, '#FFFFFF', 'opacity=".9"') + c(6, 4, 2, '#7CF2FF', 'opacity=".9"');
  return `<g class="rs-disco-ball">${s}</g>`;
}
// a tecla desafinada do piano (um tufinho de pelo preso entre as teclas)
export function keyTuftSVG() { return furTuftSVG(0, 0, 0.6); }
// etiqueta de presente com o nome trocado
export function tagSVG(text) {
  const t = String(text).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  return `<g>${line('M0 -6 L-6 4', '#B58CF2', 1.6)}${p('M-6 2 L40 2 L46 12 L40 22 L-6 22 Z', '#FFFDF2', 'stroke="#D8CFB8" stroke-width="1.4"')}` +
    `<text x="18" y="16" text-anchor="middle" font-size="9.5" font-weight="800" fill="${RES.furDD}" font-family="Fredoka, sans-serif">${t}</text>${furTuftSVG(42, 4, 0.35)}</g>`;
}
// presentinhos "do bem", depois que ele vira amigo (8A)
export function cocoaSVG() {
  return `<g>${r(-14, -24, 28, 26, '#FFFFFF', 5, 'stroke="#C9CED6" stroke-width="1.4"')}${r(-14, -14, 28, 5, RES.sc1)}${line('M14 -18 Q24 -16 22 -8 Q20 -2 14 -4', '#C9CED6', 3)}` +
    `${e(0, -24, 12, 3.5, '#7A4426')}${line('M-4 -30 Q-8 -38 -3 -44 M5 -30 Q1 -38 6 -44', '#FFFFFF', 2, 'opacity=".75"')}${furTuftSVG(-12, -22, 0.4)}</g>`;
}
export function paperFlakeSVG() {
  let s = '';
  for (let k = 0; k < 6; k++) s += `<g transform="rotate(${k * 60})">${line('M0 0 L0 -20 M0 -10 L-6 -15 M0 -10 L6 -15', '#FFFFFF', 3)}</g>`;
  return `<g>${c(0, 0, 21, RES.fur, 'opacity=".25"')}${s}${c(0, 0, 4, RES.sc2)}</g>`;
}
export function iceHeartSVG() {
  return `<g>${p('M0 12 L-16 -2 Q-22 -12 -14 -18 Q-6 -22 0 -12 Q6 -22 14 -18 Q22 -12 16 -2 Z', '#BFEFFF', `stroke="${RES.iceD}" stroke-width="1.6"`)}${p('M-10 -12 Q-8 -16 -4 -14', '#FFFFFF', 'stroke="#FFFFFF" stroke-width="2"')}${furTuftSVG(14, -16, 0.4)}</g>`;
}

// ---------- o arco de Natal ----------
// a cartinha dele, amassada e esquecida no tubo do Correio da Fábrica
export function oldLetterSVG() {
  return `<g>${p('M-30 -20 L30 -22 L32 20 L-28 22 Z', '#F4E9C8', 'stroke="#C9B88A" stroke-width="1.6"')}${line('M-30 -20 L0 2 L30 -22', '#C9B88A', 1.6)}` +
    `${line('M-22 12 L-6 12 M-22 16 L4 16', RES.furD, 1.8)}${furTuftSVG(22, 14, 0.45)}${c(18, -8, 5, '#E0B54A', 'opacity=".7"')}</g>`;
}
// a pontinha do envelope verde saindo da boca do tubo
export function letterTipSVG() {
  return `<g class="rs-ltip">${p('M-16 -8 L16 -12 L18 8 L-14 10 Z', '#F4E9C8', 'stroke="#C9B88A" stroke-width="1.4"')}${line('M-16 -8 L0 2 L16 -12', '#C9B88A', 1.4)}${furTuftSVG(12, 6, 0.4)}` +
    `${c(0, 0, 26, '#FFF3A8', 'opacity=".25" class="rs-glow"')}</g>`;
}
// a caixinha de música de gelo que toca bem baixinho (o brinquedo que ele pediu quando era pequeno)
// parts = quais partes ela já montou: base, bailarina, manivela
export function musicBoxSVG(parts = { base: true, dancer: true, crank: true }, t = 0) {
  let s = '';
  if (parts.base) {
    s += r(-46, -30, 92, 34, '#BFEFFF', 8, `stroke="${RES.iceD}" stroke-width="2"`) + r(-46, -30, 92, 8, '#E2F8FF', 6) +
      r(-40, -16, 80, 4, RES.sc1, 2) + r(-40, -9, 80, 3, RES.sc2, 1.5) + p('M-34 -26 L-24 -26 L-30 -18 Z', '#FFFFFF', 'opacity=".7"');
  }
  if (parts.dancer) {
    s += `<g transform="translate(0 -30) rotate(${(t * 40) % 360})">${line('M0 0 L0 -12', '#9AA0AA', 2)}` +
      [0, 60, 120, 180, 240, 300].map((a) => `<g transform="translate(0 -30) rotate(${a})">${line('M0 0 L0 -16 M0 -9 L-5 -13 M0 -9 L5 -13', '#FFFFFF', 2.6)}${line('M0 0 L0 -16', '#9AD8F0', 1)}</g>`).join('') +
      `${c(0, -30, 5, RES.sc2)}</g>`;
  }
  if (parts.crank) s += `<g transform="translate(50 -14)">${line('M0 0 L12 0 L12 -12', '#C9A24A', 3.5)}${c(12, -14, 4, '#E0B54A')}</g>`;
  return `<g>${s}</g>`;
}
// o saco do trenó, que ele ajuda a carregar
export function sackSVG() {
  return `<g>${p('M-40 0 Q-48 -40 -26 -66 Q0 -78 26 -66 Q48 -40 40 0 Z', '#C9302C')}${p('M-26 -66 Q0 -74 26 -66 L20 -76 Q0 -84 -20 -76 Z', '#A52520')}${line('M-18 -74 Q0 -66 18 -74', '#F2C14E', 4)}` +
    `${e(-14, -36, 10, 16, '#FFFFFF', 'opacity=".12"')}</g>`;
}
// a esteira da Fábrica (no final do dia 24): faixa cinza com roletes
export function beltSVG(w = 260) {
  let s = r(-w / 2, 0, w, 16, '#5A6270', 8) + r(-w / 2, 2, w, 5, '#7C8594', 3);
  for (let x = -w / 2 + 14; x < w / 2; x += 26) s += c(x, 8, 5.5, '#3A404A') + c(x, 8, 2, '#9AA3B0');
  return `<g>${s}${r(-w / 2 - 6, 16, 12, 40, '#8A93A2', 3)}${r(w / 2 - 6, 16, 12, 40, '#8A93A2', 3)}</g>`;
}

export const RES_CSS = `
.rs-layer{pointer-events:auto}
.rs-prank,.rs-peek,.rs-ltip,.rs-mimo{cursor:pointer}
.rs-peek .rs-peeky{animation:rspeek 2.6s ease-in-out infinite}
@keyframes rspeek{0%,100%{transform:translateX(0)}45%{transform:translateX(16px)}55%{transform:translateX(16px)}}
.rs-peek .rs-tipw{transform-box:fill-box;transform-origin:0% 50%;animation:rswig 1.1s ease-in-out infinite alternate}
@keyframes rswig{from{transform:rotate(-3deg)}to{transform:rotate(4deg)}}
.rs-ltip .rs-glow{animation:rsglow 1.4s ease-in-out infinite alternate}
@keyframes rsglow{from{opacity:.1}to{opacity:.45}}
.rs-pop{animation:rspop .45s cubic-bezier(.34,1.56,.64,1) both}
@keyframes rspop{from{opacity:0;transform:scale(.2)}to{opacity:1;transform:none}}
.rs-pop,.rs-bob{transform-box:fill-box;transform-origin:50% 100%}
.rs-bob{animation:rsbob 1.6s ease-in-out infinite alternate}
@keyframes rsbob{from{transform:translateY(0)}to{transform:translateY(-3px)}}
.toy.rs-disco .bulb{animation:rsdisco .32s steps(1) infinite !important;opacity:1 !important}
.toy.rs-disco .bulb:nth-of-type(3n){animation-delay:-.1s !important}
.toy.rs-disco .bulb:nth-of-type(3n+1){animation-delay:-.2s !important}
@keyframes rsdisco{0%{fill:#FF3DF2}25%{fill:#3DF2FF}50%{fill:#FFF23D}75%{fill:#5CFF3A}}
.rs-disco-ball{transform-box:fill-box;transform-origin:50% 0%;animation:rsspin .8s linear infinite}
@keyframes rsspin{0%{transform:scaleX(1)}50%{transform:scaleX(.82)}100%{transform:scaleX(1)}}
.toy.rs-off{filter:grayscale(.85) brightness(.82)}
.sm-gone{display:none}
.trip.resfinal{position:absolute;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at 50% 30%,#2D3F7A,#141C3E);
  font-family:'Fredoka',sans-serif;color:#fff;transition:opacity .4s}
.trip.resfinal.bye{opacity:0;pointer-events:none}
.resfinal .rf-wrap{display:flex;gap:14px;align-items:center;width:min(96vw,980px);height:min(94vh,420px)}
.resfinal .rf-stage{flex:1.25;height:100%;background:linear-gradient(#3A4F8F,#26356A);border-radius:22px;box-shadow:inset 0 -40px 60px rgba(0,0,0,.25)}
.resfinal .rf-stage svg{width:100%;height:100%;display:block}
.resfinal .rf-side{flex:1;display:flex;flex-direction:column;gap:10px;align-items:stretch}
.resfinal .rf-side h2{margin:0;font-size:clamp(18px,3.4vh,24px)}
.resfinal .rf-say{background:#fff;color:#2B2B2B;border-radius:16px;padding:10px 14px;font:600 clamp(14px,3.2vh,18px)/1.3 'Fredoka',sans-serif;min-height:3.2em}
.resfinal .rf-parts{display:flex;gap:8px;flex-wrap:wrap}
.resfinal .rf-parts button{flex:1;min-width:84px;border:0;border-radius:14px;background:#fff;padding:6px;font:700 13px 'Fredoka',sans-serif;color:#3A2858;cursor:pointer}
.resfinal .rf-parts button svg{width:64px;height:48px;display:block;margin:0 auto}
.resfinal .rf-parts button.done{opacity:.35;pointer-events:none}
.resfinal .big-btn{align-self:stretch}
.rs-letter{background:#FBF4DC;border-radius:10px;padding:12px 16px;font:400 clamp(17px,3.6vh,21px)/1.35 'Patrick Hand','Fredoka',sans-serif;color:#2F5A2A;transform:rotate(-1deg);box-shadow:0 2px 0 #E4D6A8}
.rs-letter p{margin:.25em 0}
.rs-letter .rs-sig{text-align:right;color:#1E7A1E;font-weight:700}
`;
