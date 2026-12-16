// v5.28: descida de esquis até a Fábrica de Brinquedos do Polo Norte.
// O globo de neve deixa a criança no alto da montanha e ela desce de esquis até a porta da Fábrica.
// Vista de lado (um pouquinho de cima), com a pista descendo para a direita. Ela desvia inclinando
// o celular como um volante (igual à bike), arrastando o dedo ou com as setas do teclado.
// Pega estrelinhas, pula nas rampinhas e desvia de pinheiros, bonecos de neve e elfos.
// Não tem "fim de jogo": bater só faz rodopiar e ir mais devagar, sem perder nada.
// A volta da Fábrica é só pelo globo (main.js chama a descida apenas na ida).
// Às vezes (mesma regra das bolinhas da bike, decidida pelo resmungo.js) o Resmungo passa de snowboard,
// deixa bolas de neve na pista (desviar vale estrelinha, encostar só faz rodopiar) e, perto do fim,
// cai de bumbum num monte de neve.
import { avatarSVG } from './avatar.js';
import { KIT } from './art.js';
import { elfSVG, LILA, BIJU } from './fabrica-rooms.js';
import { resmungoSVG, furTuftSVG } from './resmungo-art.js';

const r = (x, y, w, h, f, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''} fill="${f}" ${extra}/>`;
const c = (cx, cy, rad, f, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${f}" ${extra}/>`;
const e = (cx, cy, rx, ry, f, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const p = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const line = (d, col, w = 2, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const T = (x, y, s, size, fill, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="middle" font-family="Fredoka, Arial Rounded MT Bold, Arial, sans-serif" font-weight="700" ${extra}>${s}</text>`;
const rng = (seed) => { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
const pick = (R, a) => a[Math.floor(R() * a.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const starD = (cx, cy, R1, r1) => {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r1 : R1;
    const a = ((-90 + i * 36) * Math.PI) / 180;
    d += `${i ? 'L' : 'M'}${(cx + Math.cos(a) * rad).toFixed(1)} ${(cy + Math.sin(a) * rad).toFixed(1)} `;
  }
  return `${d}Z`;
};

// ---------- medidas ----------
const SKI_X = 250; // onde ela fica na tela
const LANES = [262, 326, 390, 452];
const Y_MIN = 244;
const Y_MAX = 470;
const SPEED = 430; // ~30 s de descida
const FINISH = 12400; // posição (no mundo) em que ela para, na frente da Fábrica
const TILT = 4; // a pista desce um pouquinho para a direita
const JUMP = 0.85; // segundos no ar depois da rampinha

const ELVES = [
  { tunic: '#2FA35F', trim: '#D9263D', hat: '#D9263D', hair: '#9A5B33', stripe: '#D9263D' },
  { tunic: '#D9263D', trim: '#FFFFFF', hat: '#2FA35F', hair: '#5A3A22', stripe: '#2FA35F' },
  { tunic: '#4A6FD8', trim: '#F2C14E', hat: '#4A6FD8', hair: '#C9822E', stripe: '#F2C14E' },
  { tunic: '#9B6FE0', trim: '#F2C14E', hat: '#2FA35F', hair: '#3B2418', stripe: '#2FA35F', braids: true },
];
const SAY_START = [
  'Lila: Segura firme, Chefe! A Fábrica fica lá embaixo! 🏭',
  'Lila: Joelhinhos dobrados e lá vamos nós! 🎿',
  'Lila: Os elfos estão te esperando, Chefe! ❄️',
];
const SAY_HIT = {
  pine: ['Lila: Esse pinheiro apareceu do nada! 🌲', 'Lila: Rodopio de Chefe! 🌀'],
  snowman: ['Lila: Desculpa, seu boneco de neve! ☃️', 'Lila: Tudo bem? A neve é fofinha! ❄️'],
  elf: ['Elfo: Opa! Desculpa, Chefe! 🙈', 'Elfo: Ai, ai! Foi mal, Chefe! 😅'],
};

// ---------- desenhos (feet = 0,0) ----------
function skierSVG(look) {
  const ski = (dx, dy, col) => `${r(-60 + dx, -3 + dy, 134, 7, col, 3.5)}${p(`M${72 + dx} ${-3 + dy} Q${90 + dx} ${-4 + dy} ${93 + dx} ${-17 + dy} Q${86 + dx} ${-7 + dy} ${72 + dx} ${4 + dy} Z`, col)}`;
  return `<g class="sk-shadow">${e(12, 4, 82, 10, '#3A5A80', 'opacity=".16"')}</g>
    <g class="sk-body">
      ${line('M-23 -53 L-70 2', '#4B5260', 2.8)}${e(-70, 2, 8, 2.6, '#4B5260')}
      ${ski(7, 6, '#B51E31')}
      <g transform="scale(.48)">${avatarSVG(look, { hit: false })}</g>
      ${ski(0, 0, '#E0313E')}${r(-9, -4, 25, 8, '#2B2F3A', 3)}
      ${line('M23 -53 L-10 4', '#4B5260', 2.8)}${e(-10, 4, 8, 2.6, '#4B5260')}
    </g>`;
}

function pineSVG(s = 1) {
  return `<g transform="scale(${s.toFixed(2)})">
    ${e(0, 2, 40, 9, '#3A5A80', 'opacity=".14"')}
    ${r(-6, -22, 12, 24, '#7A4E2E', 3)}
    ${p('M0 -150 L36 -86 L18 -88 L46 -40 L22 -42 L54 -12 L-54 -12 L-22 -42 L-46 -40 L-18 -88 L-36 -86 Z', '#2E8B57')}
    ${p('M0 -150 L36 -86 L18 -88 L46 -40 L22 -42 L54 -12 L0 -12 Z', '#246F45', 'opacity=".55"')}
    ${p('M0 -150 L17 -119 Q0 -112 -17 -119 Z', '#FFFFFF')}
    ${p('M-30 -89 Q-15 -82 0 -90 Q15 -82 30 -89 L18 -88 L-18 -88 Z', '#FFFFFF', 'opacity=".95"')}
    ${p('M-42 -41 Q-20 -33 0 -43 Q20 -33 42 -41 L22 -42 L-22 -42 Z', '#FFFFFF', 'opacity=".95"')}
  </g>`;
}

function farPine(x, y, s) {
  return `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s.toFixed(2)})">${p('M0 -120 L30 -60 L16 -62 L42 -10 L-42 -10 L-16 -62 L-30 -60 Z', '#5E9C80')}${p('M0 -120 L14 -92 Q0 -86 -14 -92 Z', '#FFFFFF')}</g>`;
}

function snowmanSVG() {
  return `${e(0, 2, 32, 8, '#3A5A80', 'opacity=".14"')}
    ${c(0, -26, 28, '#FFFFFF', 'stroke="#CFE0F2" stroke-width="2"')}
    ${c(0, -70, 20, '#FFFFFF', 'stroke="#CFE0F2" stroke-width="2"')}
    ${line('M-26 -36 L-48 -54', '#7A4E2E', 3)}${line('M-40 -48 L-46 -42', '#7A4E2E', 2)}
    ${line('M26 -36 L46 -56', '#7A4E2E', 3)}${line('M40 -50 L47 -46', '#7A4E2E', 2)}
    ${c(-7, -74, 2.6, '#2B2B30')}${c(7, -74, 2.6, '#2B2B30')}
    ${p('M0 -69 L15 -66 L0 -63 Z', '#FF8C2E')}
    ${line('M-6 -61 Q0 -57 6 -61', '#2B2B30', 1.8)}
    ${r(-21, -54, 42, 8, '#D9263D', 4)}${r(7, -54, 9, 22, '#D9263D', 3)}
    ${r(-15, -110, 30, 20, '#2B2B30', 3)}${r(-21, -93, 42, 6, '#2B2B30', 3)}${r(-15, -97, 30, 4, '#D9263D')}
    ${c(0, -36, 2.6, '#2B2B30')}${c(0, -24, 2.6, '#2B2B30')}`;
}

function elfThing(look) {
  return `${e(0, 2, 22, 6, '#3A5A80', 'opacity=".14"')}<g class="sk-elf-in"><g transform="scale(.62)">${elfSVG(KIT, { ...look, pose: 'wave' })}</g></g>`;
}

function starThing() {
  return `${e(0, 2, 14, 4, '#3A5A80', 'opacity=".12"')}<g class="sk-star-in"><g transform="translate(0 -56)">${p(starD(0, 0, 19, 8.5), '#FFD23F', 'stroke="#E0A800" stroke-width="2.4" stroke-linejoin="round"')}${c(-5, -4, 3, '#FFF6C8', 'opacity=".9"')}</g></g>`;
}

// o Resmungo de snowboard (prancha roxa com listra laranja, das cores do cachecol)
function resRideSVG() {
  return `${e(0, 4, 84, 9, '#3A5A80', 'opacity=".14"')}
    ${p('M-82 -3 Q-92 -9 -84 -16 L80 -16 Q92 -13 88 -3 Z', '#8E5CEB', 'stroke="#5E3AA8" stroke-width="2"')}${r(-74, -12, 150, 3.5, '#FFB347', 1.5)}
    <g transform="translate(0 -12) scale(.5)">${resmungoSVG('grumpy', { run: true })}</g>`;
}
// caído de bumbum no monte de neve, com a prancha espetada e um "Bah!"
function resFallSVG() {
  return `${e(4, 4, 104, 11, '#3A5A80', 'opacity=".14"')}
    <g transform="translate(66 -72) rotate(-72)">${p('M-82 -3 Q-92 -9 -84 -16 L80 -16 Q92 -13 88 -3 Z', '#8E5CEB', 'stroke="#5E3AA8" stroke-width="2"')}${r(-74, -12, 150, 3.5, '#FFB347', 1.5)}</g>
    <g transform="translate(-4 -28) rotate(-14) scale(.5)">${resmungoSVG('caught', { tail: true })}</g>
    ${p('M-104 2 Q-96 -40 -54 -40 Q-36 -62 -4 -48 Q24 -66 52 -44 Q92 -46 100 2 Z', '#FFFFFF', 'stroke="#BFD6EE" stroke-width="2.5"')}
    ${e(-40, -22, 22, 7, '#E2EDF8')}${e(40, -18, 18, 6, '#E2EDF8')}
    <g class="sk-bah">${r(-36, -178, 72, 34, '#FFFFFF', 17, 'stroke="#577300" stroke-width="3"')}${p('M-6 -146 L2 -132 L10 -146 Z', '#FFFFFF')}${T(0, -154, 'Bah!', 20, '#577300')}</g>`;
}
// bola de neve deixada por ele (com um tufinho verde de pelo, a assinatura do Resmungo)
function ballSVG() {
  return `${e(0, 2, 17, 4.5, '#3A5A80', 'opacity=".14"')}<g class="sk-ball-in">${c(0, -15, 16, '#FFFFFF', 'stroke="#BFD6EE" stroke-width="2"')}${e(5, -10, 8, 5, '#DCEBF8')}${furTuftSVG(-3, -28, 0.62)}</g>`;
}

function rampSVG() {
  return `${e(-4, 3, 74, 8, '#3A5A80', 'opacity=".12"')}
    ${p('M-70 0 L62 0 L62 -30 Q4 -22 -70 0 Z', '#FFFFFF', 'stroke="#BFD6EE" stroke-width="2.5" stroke-linejoin="round"')}
    ${p('M62 0 L62 -30 L70 -26 L70 2 Z', '#D6E6F5')}
    ${line('M-40 -9 L50 -25', '#9CC3EA', 2, 'stroke-dasharray="7 6"')}
    ${line('M62 -30 L62 -62', '#7A4E2E', 2.4)}${p('M62 -62 L84 -55 L62 -48 Z', '#D9263D')}`;
}

// a Fábrica no fim da pista: ela chega de frente para a porta
function factorySVG(x) {
  const win = (wx, wy) => `${r(wx, wy, 56, 60, '#FFFFFF', 8)}${r(wx + 5, wy + 5, 46, 50, '#FFD36B', 5)}${line(`M${wx + 28} ${wy + 5} L${wx + 28} ${wy + 55} M${wx + 5} ${wy + 30} L${wx + 51} ${wy + 30}`, '#FFFFFF', 4)}${p(`M${wx - 4} ${wy + 2} Q${wx + 28} ${wy - 12} ${wx + 60} ${wy + 2} Z`, '#FFFFFF')}`;
  const cane = (cx) => `${r(cx - 11, 90, 22, 440, '#FFFFFF', 11)}${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => p(`M${cx - 11} ${110 + i * 48} L${cx + 11} ${92 + i * 48} L${cx + 11} ${110 + i * 48} L${cx - 11} ${128 + i * 48} Z`, '#D9263D')).join('')}${c(cx, 84, 15, '#F2C14E')}`;
  const bulbs = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => c(40 + i * 50, 134 + (i % 2) * 8, 7, ['#FF4D5E', '#FFD23F', '#4FC3F7', '#7BD389'][i % 4])).join('');
  return `<g transform="translate(${x} 0)">
    ${r(0, 60, 640, 480, '#C8313E', 6)}${r(0, 60, 640, 20, '#A3222F')}
    ${p('M-30 64 L320 -40 L670 64 Z', '#7A4E2E')}${p('M-30 64 L320 -40 L670 64 L640 74 L320 -22 L0 74 Z', '#FFFFFF')}
    ${r(150, 90, 340, 54, '#FFF6E8', 14, 'stroke="#F2C14E" stroke-width="5"')}
    ${T(320, 127, 'FÁBRICA DE BRINQUEDOS', 26, '#C8313E')}
    ${line('M20 130 Q170 160 320 132 Q470 160 620 130', '#2E5E3A', 3)}${bulbs}
    ${win(40, 200)}${win(500, 200)}${win(410, 330)}
    ${p('M110 520 L110 330 Q190 250 270 330 L270 520 Z', '#FFE9A8')}${p('M110 520 L110 330 Q190 250 270 330 L270 520 Z', 'none', 'stroke="#7A4E2E" stroke-width="10"')}
    ${p('M120 516 L120 336 Q134 320 150 312 L150 516 Z', '#8A5A33')}${p('M260 516 L260 336 Q246 320 230 312 L230 516 Z', '#8A5A33')}
    ${c(190, 300, 15, '#2FA35F')}${p(starD(190, 300, 9, 4), '#F2C14E')}
    ${e(190, 528, 120, 14, '#FFE9A8', 'opacity=".55"')}
    ${cane(-14)}${cane(654)}
    <g transform="translate(330 476) scale(.74)">${elfSVG(KIT, { ...BIJU, pose: 'cheer' })}</g>
    <g transform="translate(36 520) scale(.8)">${elfSVG(KIT, { ...LILA, pose: 'wave' })}</g>
  </g>`;
}

function farBG() {
  const R = rng(7);
  let s = '';
  for (let x = -500; x < 3600; x += 240 + R() * 170) {
    const h = 95 + R() * 85;
    const w = 210 + R() * 130;
    const base = 224;
    s += p(`M${(x - w / 2).toFixed(0)} ${base} L${x.toFixed(0)} ${(base - h).toFixed(0)} L${(x + w / 2).toFixed(0)} ${base} Z`, R() < 0.5 ? '#B7CBE5' : '#C5D6EC');
    s += p(`M${(x - w * 0.17).toFixed(0)} ${(base - h * 0.66).toFixed(0)} L${x.toFixed(0)} ${(base - h).toFixed(0)} L${(x + w * 0.17).toFixed(0)} ${(base - h * 0.66).toFixed(0)} L${(x + w * 0.07).toFixed(0)} ${(base - h * 0.58).toFixed(0)} L${x.toFixed(0)} ${(base - h * 0.68).toFixed(0)} L${(x - w * 0.07).toFixed(0)} ${(base - h * 0.58).toFixed(0)} Z`, '#FFFFFF');
  }
  return s;
}

function fieldBG() {
  const R = rng(11);
  const end = FINISH + 1800;
  let s = r(-700, 204, end + 700, 760, '#F4FAFF');
  s += r(-700, 204, end + 700, 22, '#DCEBF8');
  for (let x = -600; x < end; x += 60 + R() * 80) s += farPine(x, 212 + R() * 6, 0.32 + R() * 0.2);
  for (let x = -600; x < end; x += 110 + R() * 190) s += e(x, 236 + R() * 300, 26 + R() * 34, 5 + R() * 4, '#E2EDF8');
  [300, 366, 432].forEach((y) => { s += line(`M-600 ${y} L${end} ${y}`, '#D8E7F5', 3, 'stroke-dasharray="44 28"'); });
  // placas de "Fábrica →" pelo caminho
  [3000, 6200, 9400].forEach((x, i) => {
    s += `<g transform="translate(${x} 236)">${r(-3, -70, 6, 72, '#7A4E2E', 2)}${p('M-46 -78 L40 -78 L54 -64 L40 -50 L-46 -50 Z', '#FFF6E8', 'stroke="#C8313E" stroke-width="3"')}${T(2, -58, i === 2 ? 'Fábrica: pertinho!' : 'Fábrica →', 13, '#C8313E')}</g>`;
  });
  s += factorySVG(FINISH + 120);
  return s;
}

function snowFlakes() {
  const R = rng(5);
  let s = '';
  for (let i = 0; i < 34; i++) {
    const dur = 5 + R() * 6;
    s += c((R() * 1200).toFixed(0), (R() * 520 - 40).toFixed(0), (1.6 + R() * 2.6).toFixed(1), '#FFFFFF', `class="sk-flake" opacity="${(0.6 + R() * 0.4).toFixed(2)}" style="animation-duration:${dur.toFixed(1)}s;animation-delay:-${(R() * dur).toFixed(1)}s"`);
  }
  return s;
}

function buildWorld() {
  const R = rng((Date.now() ^ 0x5eed) >>> 0);
  const things = [];
  const add = (o) => things.push(o);
  let x = 1100;
  let nextRamp = 2500;
  while (x < FINISH - 900) {
    if (x >= nextRamp) {
      const lane = 1 + Math.floor(R() * 2);
      add({ type: 'ramp', x, y: LANES[lane] });
      for (let i = 1; i <= 3; i++) add({ type: 'star', x: x + 120 + i * 74, y: LANES[lane] });
      nextRamp += 2300 + R() * 700;
      x += 560;
      continue;
    }
    const free = Math.floor(R() * 4);
    const nObs = R() < 0.45 ? 2 : 1;
    const lanes = [0, 1, 2, 3].filter((l) => l !== free).sort(() => R() - 0.5).slice(0, nObs);
    lanes.forEach((l) => {
      const k = R();
      const ox = x + (R() - 0.5) * 70;
      const oy = LANES[l] + (R() - 0.5) * 14;
      if (k < 0.5) add({ type: 'pine', x: ox, y: oy, s: 0.85 + R() * 0.3, hw: 30, hh: 18 });
      else if (k < 0.78) add({ type: 'snowman', x: ox, y: oy, hw: 26, hh: 16 });
      else add({ type: 'elf', x: ox, y: oy, base: oy, ph: R() * 6.28, look: pick(R, ELVES), hw: 18, hh: 16 });
    });
    const n = 2 + Math.floor(R() * 2);
    for (let i = 0; i < n; i++) add({ type: 'star', x: x - 50 + i * 66, y: LANES[free] });
    x += 300 + R() * 170;
  }
  things.sort((a, b) => a.y - b.y);
  return things;
}

function thingSVG(o) {
  if (o.type === 'pine') return pineSVG(o.s);
  if (o.type === 'snowman') return snowmanSVG();
  if (o.type === 'elf') return elfThing(o.look);
  if (o.type === 'star') return starThing();
  if (o.type === 'ramp') return rampSVG();
  return '';
}

const CSS = `
.trip.ski { background: #E8F6FF; }
.sk-svg { touch-action: none; }
.sk-thing.got { opacity: 0; transition: opacity .25s; }
.sk-star-in { animation: skbob 1.1s ease-in-out infinite alternate; }
@keyframes skbob { from { transform: translateY(-4px); } to { transform: translateY(5px); } }
.sk-elf.oops .sk-elf-in { transform-box: fill-box; transform-origin: 50% 100%; animation: skoops .7s ease-out forwards; }
@keyframes skoops { 0% { transform: rotate(0); } 35% { transform: rotate(-24deg); } 100% { transform: rotate(-10deg) translateY(3px); } }
.sk-skier.blink .sk-body { animation: skblink .2s steps(2) infinite; }
@keyframes skblink { 50% { opacity: .5; } }
.sk-flake { animation: skfall linear infinite; }
@keyframes skfall { from { transform: translate(0, -30px); } to { transform: translate(-90px, 600px); } }
.ski .bk-prog i { background: #8EC9F2; }
.ski .trip-arrive-card .sk-elves { display: flex; justify-content: center; gap: 6px; margin: 2px 0 4px; }
.sk-ball-in { transform-box: fill-box; transform-origin: 50% 100%; animation: skdrop .35s ease-out; }
@keyframes skdrop { from { transform: scale(.2) translateY(-30px); } to { transform: none; } }
.sk-res-sit.pop { transform-box: fill-box; transform-origin: 50% 100%; animation: skpop .5s ease-out; }
@keyframes skpop { 0% { transform: scale(.6, 1.3); } 60% { transform: scale(1.12, .9); } 100% { transform: none; } }
.sk-bah { animation: skbah 1.2s ease-in-out infinite alternate; }
@keyframes skbah { from { transform: translateY(0); } to { transform: translateY(-5px); } }
@media (prefers-reduced-motion: reduce) { .sk-flake, .sk-star-in, .sk-bah { animation: none; } }
`;
function addCSS() {
  if (document.getElementById('sk-css')) return;
  const st = document.createElement('style');
  st.id = 'sk-css';
  st.textContent = CSS;
  document.head.appendChild(st);
}

// opts: { look, play, best, under, res }  (under = fecha a neve do globo que ficou embaixo;
//   res = o Resmungo passa de snowboard nesta descida) → Promise<{ stars, skipped, resDodged }>
export function runSki(opts) {
  const { look, play } = opts;
  addCSS();
  const things = buildWorld();
  const touch = (window.matchMedia && matchMedia('(pointer: coarse)').matches) || 'ontouchstart' in window;
  const how = touch
    ? `<li>📱 Segure o celular <b>deitado, com as duas mãos</b>, e <b>gire como um volante</b> para desviar.</li>
        <li class="bk-test"><span class="bk-phone">📱</span><span class="bk-track"><b>🎿</b></span><span class="bk-test-txt">Teste agora: gire o celular e veja os esquis subirem e descerem!</span></li>`
    : '<li>⬆️⬇️ Use as <b>setas do teclado</b> (ou arraste com o mouse) para desviar.</li>';
  const el = document.createElement('div');
  el.className = 'trip ski';
  el.innerHTML = `<svg class="trip-svg sk-svg" viewBox="0 0 1100 540" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="skSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8CC8F0"/><stop offset="1" stop-color="#E6F5FF"/></linearGradient>
        <linearGradient id="skAur" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7BE0B0" stop-opacity="0"/><stop offset=".45" stop-color="#7BE0B0" stop-opacity=".6"/><stop offset="1" stop-color="#B58CF2" stop-opacity="0"/></linearGradient>
      </defs>
      ${r(-200, -200, 1500, 900, 'url(#skSky)')}
      ${p('M-60 60 Q250 10 560 52 T1180 34 L1180 74 Q860 96 560 90 T-60 104 Z', 'url(#skAur)')}
      <g transform="rotate(${TILT} 550 300)">
        <g class="sk-far">${farBG()}</g>
        <g class="sk-world"><g class="sk-bg">${fieldBG()}</g><g class="sk-things">${things.map((o, i) =>
    `<g class="sk-thing sk-${o.type}" data-i="${i}" transform="translate(${o.x.toFixed(0)} ${o.y.toFixed(0)})">${thingSVG(o)}</g>`).join('')}<g class="sk-skier">${skierSVG(look)}</g>${opts.res ? `<g class="sk-res" style="display:none"><g class="sk-res-ride">${resRideSVG()}</g><g class="sk-res-sit" style="display:none">${resFallSVG()}</g></g>` : ''}</g></g>
      </g>
      <g class="sk-snow">${snowFlakes()}</g>
    </svg>
    <div class="bk-top">
      <span class="bk-stars">⭐ 0</span>
      <button class="bk-skip" data-b="skip">⏩ Chegar logo</button>
    </div>
    <div class="bk-prog"><i></i><b>🎿</b><span>🏭</span></div>
    <div class="trip-say hidden"></div>
    <div class="bk-alert hidden"></div>
    <div class="trip-arrive bk-intro"><div class="trip-arrive-card">
      <div class="ta-icon">🎿</div><h2>Do alto da montanha até a Fábrica!</h2>
      <ul class="bk-how">
        ${how}
        <li>⭐ Pegue as estrelinhas e desvie dos pinheiros, bonecos de neve e elfos!</li>
        <li>❄️ Nas rampinhas de neve você dá um pulinho!</li>
      </ul>
      <button class="big-btn red" data-b="go">🎿 Pôr os esquis e descer!</button></div></div>
    <div class="trip-arrive sk-arrive hidden"><div class="trip-arrive-card"><div class="ta-icon">🏭</div>
      <h2>Chegamos na Fábrica!</h2><p class="sk-result"></p>
      <p>A Lila e o Biju abriram a porta para a Chefe! 🎁</p>
      <button class="big-btn red" data-b="out">🚪 Entrar na Fábrica</button></div></div>`;
  document.getElementById('app').appendChild(el);
  // a neve do globo (embaixo) já pode ir embora
  if (typeof opts.under === 'function') setTimeout(() => { try { opts.under(); } catch { /* */ } }, 60);
  const $ = (s) => el.querySelector(s);
  const svgEl = $('.sk-svg');
  const world = $('.sk-world');
  const far = $('.sk-far');
  const thingsG = $('.sk-things');
  const skierG = $('.sk-skier');
  const bodyG = $('.sk-body');
  const starsEl = $('.bk-stars');
  const progFill = $('.bk-prog i');
  const progIcon = $('.bk-prog b');
  const sayEl = $('.trip-say');
  const alertEl = $('.bk-alert');
  things.forEach((o, i) => { o.el = thingsG.querySelector(`.sk-thing[data-i="${i}"]`); o.visible = true; });

  // estado
  let dist = 0;
  let v = 0;
  let y = LANES[1] + 33;
  let targetY = y;
  let stars = 0;
  let hitUntil = 0;
  let spinT = -9;
  let jumpT = -9;
  let running = false;
  let done = false;
  let finished = false;
  let skipped = false;
  let raf = 0;
  let last = 0;
  let tNow = 0;
  let resolveFn;
  let sayTimer = 0;
  let alertTimer = 0;
  const said = new Set();
  // o Resmungo de snowboard (só quando opts.res)
  const COURSE = FINISH - SKI_X;
  const resG = opts.res ? $('.sk-res') : null;
  const res = resG ? { phase: 'wait', x: 0, y: LANES[2], drops: 0, lastDrop: 0 } : null;
  let resDodged = 0;

  const say = (txt, ms = 2200) => {
    clearTimeout(sayTimer);
    sayEl.textContent = txt;
    sayEl.classList.remove('hidden');
    sayTimer = setTimeout(() => sayEl.classList.add('hidden'), ms);
  };
  const alert = (html, ms = 0) => {
    clearTimeout(alertTimer);
    alertEl.innerHTML = html;
    alertEl.classList.remove('hidden');
    if (ms) alertTimer = setTimeout(() => alertEl.classList.add('hidden'), ms);
  };
  const hideAlert = () => { clearTimeout(alertTimer); alertEl.classList.add('hidden'); };
  const plus = (txt, cls = '') => {
    const g = skierG.getBoundingClientRect();
    const lab = document.createElement('div');
    lab.className = `trip-plus ${cls}`;
    lab.textContent = txt;
    lab.style.left = `${g.left + g.width / 2}px`;
    lab.style.top = `${g.top}px`;
    el.appendChild(lab);
    setTimeout(() => lab.remove(), 1000);
  };
  const showStars = () => { starsEl.textContent = `⭐ ${stars}`; };

  // ---------- controle: inclinar o celular (igual à bike) ----------
  let tiltOK = false;
  let tilt = 0;
  let neutral = null;
  let calib = [];
  let dragging = false;
  const screenAngle = () => {
    try { if (screen.orientation && typeof screen.orientation.angle === 'number') return screen.orientation.angle; } catch { /* */ }
    return typeof window.orientation === 'number' ? window.orientation : 0;
  };
  const onMotion = (ev) => {
    const g = ev.accelerationIncludingGravity;
    if (!g || g.x == null || g.y == null) return;
    tiltOK = true;
    const a = (screenAngle() * Math.PI) / 180;
    const sx = g.x * Math.cos(a) - g.y * Math.sin(a);
    const raw = -sx / 9.8;
    if (neutral === null) {
      calib.push(raw);
      if (calib.length > 40) calib.shift();
      const base = calib.reduce((s0, v0) => s0 + v0, 0) / calib.length;
      const k = clamp((raw - base) / Math.sin((20 * Math.PI) / 180), -1, 1);
      const b = el.querySelector('.bk-track b');
      if (b) b.style.top = `${(50 + k * 40).toFixed(0)}%`;
      return;
    }
    tilt = clamp((raw - neutral) / Math.sin((20 * Math.PI) / 180), -1, 1);
  };
  window.addEventListener('devicemotion', onMotion);
  setTimeout(() => {
    if (tiltOK || !touch) return;
    const t = el.querySelector('.bk-test');
    if (t) { t.className = 'bk-test-off'; t.innerHTML = '👆 Este celular não mandou o movimento: <b>arraste o dedo</b> para cima e para baixo na tela para desviar.'; }
  }, 1800);
  const svgY = (clientY) => {
    const m = svgEl.getScreenCTM();
    if (!m) return y;
    const pt = svgEl.createSVGPoint();
    pt.x = SKI_X;
    pt.y = clientY;
    return pt.matrixTransform(m.inverse()).y;
  };
  svgEl.addEventListener('pointerdown', (ev) => { dragging = true; targetY = clamp(svgY(ev.clientY), Y_MIN, Y_MAX); });
  svgEl.addEventListener('pointermove', (ev) => { if (dragging) targetY = clamp(svgY(ev.clientY), Y_MIN, Y_MAX); });
  const endDrag = () => { dragging = false; };
  svgEl.addEventListener('pointerup', endDrag);
  svgEl.addEventListener('pointercancel', endDrag);
  const keys = new Set();
  const onKey = (ev) => {
    if (ev.type === 'keydown') keys.add(ev.key); else keys.delete(ev.key);
    if (ev.key === 'ArrowUp' || ev.key === 'ArrowDown') ev.preventDefault();
  };
  window.addEventListener('keydown', onKey);
  window.addEventListener('keyup', onKey);

  // ---------- quadro a quadro ----------
  function update(dt) {
    const want = done ? 0 : SPEED;
    const acc = want < v ? 900 : 300;
    v = want < v ? Math.max(want, v - acc * dt) : Math.min(want, v + acc * dt);
    dist = Math.min(dist + v * dt, FINISH - SKI_X);
    if (!dragging) {
      if (tiltOK && neutral !== null) targetY = (Y_MIN + Y_MAX) / 2 + tilt * (Y_MAX - Y_MIN) / 2;
      if (keys.has('ArrowUp')) targetY -= 380 * dt;
      if (keys.has('ArrowDown')) targetY += 380 * dt;
      targetY = clamp(targetY, Y_MIN, Y_MAX);
    }
    y += (targetY - y) * Math.min(1, dt * 7);
    const hx = dist + SKI_X + 10;
    const air = tNow - jumpT < JUMP;
    things.forEach((o) => {
      if (o.type === 'elf' && !o.oops) o.y = o.base + Math.sin(tNow * 1.3 + o.ph) * 22;
      if (o.got || o.used || o.oops) return;
      const dx = Math.abs(o.x - hx);
      if (dx > 200) return;
      if (o.type === 'star') {
        if (dx < 56 && Math.abs(o.y - y) < 36) {
          o.got = true;
          o.el.classList.add('got');
          stars += 1;
          showStars();
          play('coin');
        }
        return;
      }
      if (o.type === 'ramp') {
        if (!air && hx > o.x - 50 && hx < o.x + 62 && Math.abs(o.y - y) < 34) {
          o.used = true;
          jumpT = tNow;
          stars += 2;
          showStars();
          play('whoosh');
          plus('Pulinho! +2 ⭐');
        }
        return;
      }
      // bola de neve do Resmungo: passou sem encostar = estrelinha
      if (o.type === 'ball' && !o.touched && hx - o.x > o.hw + 40) {
        o.passed = true;
        o.used = true;
        stars += 1;
        resDodged += 1;
        showStars();
        play('star');
        plus('Desviou! +1 ⭐');
        return;
      }
      if (air || tNow < hitUntil) return;
      if (dx < o.hw + 34 && Math.abs(o.y - y) < o.hh + 10) {
        hitUntil = tNow + 1.2;
        spinT = tNow;
        v *= 0.4;
        targetY = clamp(y + (y < o.y ? -64 : 64), Y_MIN, Y_MAX);
        play('boing');
        if (o.type === 'elf') { o.oops = true; o.el.classList.add('oops'); setTimeout(() => play('laugh'), 250); }
        if (o.type === 'ball' || o.type === 'resPile') {
          o.touched = true;
          setTimeout(() => play('laugh'), 250);
          say(o.type === 'ball' ? 'Resmungo: Bah! Ha, ha! 😾' : 'Resmungo: Bah! Olha por onde anda! 😾');
          return;
        }
        const lines = SAY_HIT[o.type] || SAY_HIT.pine;
        say(lines[Math.floor(Math.random() * lines.length)]);
      }
    });
    if (res) updateRes(dt);
    const k = dist / (FINISH - SKI_X);
    if (!said.has('mid') && k > 0.5) { said.add('mid'); say('Lila: Já dá para ver a fumacinha da Fábrica! 💨', 2400); }
    if (!said.has('end') && FINISH - SKI_X - dist < 900) { said.add('end'); say('Lila: Olha a Fábrica! Freia devagarinho... chegamos! 🎁', 2600); }
    if (dist >= FINISH - SKI_X && !done) { done = true; setTimeout(arrive, 600); }
  }

  // ---------- o Resmungo de snowboard ----------
  function addThing(o, svg) {
    let idx = things.findIndex((t) => t.y > o.y);
    if (idx < 0) idx = things.length;
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', `sk-thing sk-${o.type}`);
    g.setAttribute('transform', `translate(${o.x.toFixed(0)} ${o.y.toFixed(0)})`);
    g.innerHTML = svg;
    if (idx < things.length) thingsG.insertBefore(g, things[idx].el); else thingsG.appendChild(g);
    o.el = g;
    o.visible = true;
    things.splice(idx, 0, o);
  }
  function updateRes(dt) {
    const k = dist / COURSE;
    const me = dist + SKI_X;
    if (res.phase === 'wait') {
      if (k < 0.16) return;
      res.phase = 'ride';
      res.x = me - 300;
      res.y = y > 380 ? Y_MIN + 20 : Y_MAX - 20;
      res.lastDrop = res.x;
      resG.style.display = '';
      play('whoosh');
      say('Lila: Quem vem lá de snowboard?! É o Resmungo! 😾', 2800);
      return;
    }
    if (res.phase === 'sit' && !said.has('resPass') && me > res.x + 80) { said.add('resPass'); say('Resmungo: Bah! Neve boba! 😾', 2400); }
    if (res.phase !== 'ride') return;
    const ahead = res.x - me;
    // passa por ela e fica uns passos na frente, ziguezagueando pela pista
    const want = ahead < 640 ? v + 320 : Math.max(120, v - 20);
    res.x += want * dt;
    res.y += (((Y_MIN + Y_MAX) / 2 + Math.sin(tNow * 0.95) * 104) - res.y) * Math.min(1, dt * 2.5);
    if (ahead > 500 && res.x - res.lastDrop > 340 && res.drops < 9 && k < 0.78) {
      res.lastDrop = res.x;
      res.drops += 1;
      addThing({ type: 'ball', x: res.x - 50, y: res.y, hw: 14, hh: 12 }, ballSVG());
      play('pop');
      if (res.drops === 1) say('Resmungo: Bah! Desvia dessas, Chefe! 😾', 2600);
    }
    // perto do fim ele cai de bumbum num monte de neve (e vira um montinho para desviar)
    if (k > 0.8 && ahead > 380) {
      res.phase = 'sit';
      resG.querySelector('.sk-res-ride').style.display = 'none';
      const sit = resG.querySelector('.sk-res-sit');
      sit.style.display = '';
      sit.classList.add('pop');
      play('boing');
      say('Lila: Ih! O Resmungo caiu de bumbum na neve! 😂', 2800);
      things.push({ type: 'resPile', x: res.x, y: res.y, hw: 44, hh: 18, el: resG, visible: true, dyn: true });
    }
  }

  let zBefore = undefined;
  function render() {
    world.setAttribute('transform', `translate(${(-dist).toFixed(1)} 0)`);
    far.setAttribute('transform', `translate(${(-dist * 0.15).toFixed(1)} 0)`);
    const st = tNow - spinT;
    // rodopio: duas voltinhas em 0,7 s (vira de costas e volta)
    const spin = st < 0.7 ? Math.cos((st / 0.7) * Math.PI * 4) : 1;
    const jt = tNow - jumpT;
    const hop = jt < JUMP ? Math.sin((jt / JUMP) * Math.PI) * 64 : st < 0.7 ? Math.sin((st / 0.7) * Math.PI) * 12 : 0;
    const lean = clamp((targetY - y) * 0.2, -10, 10);
    skierG.setAttribute('transform', `translate(${(dist + SKI_X).toFixed(1)} ${y.toFixed(1)})`);
    bodyG.setAttribute('transform', `translate(0 ${(-hop).toFixed(1)}) rotate(${(lean + (jt < JUMP ? -8 : 0)).toFixed(1)}) scale(${spin.toFixed(2)} 1)`);
    skierG.classList.toggle('blink', tNow < hitUntil);
    if (res && res.phase !== 'wait') {
      const bob = res.phase === 'ride' ? Math.sin(tNow * 9) * 2 : 0;
      resG.setAttribute('transform', `translate(${res.x.toFixed(1)} ${(res.y + bob).toFixed(1)})`);
    }
    // quem está mais perto (mais embaixo na tela) fica na frente
    let before = null;
    let resBefore = null;
    things.forEach((o) => {
      if (o.dyn) return;
      const sx = o.x - dist;
      const vis = sx > -260 && sx < 1360 && !o.got;
      if (vis !== o.visible) { o.visible = vis; o.el.style.display = vis ? '' : 'none'; }
      if (vis && o.type === 'elf' && !o.oops) o.el.setAttribute('transform', `translate(${o.x.toFixed(0)} ${o.y.toFixed(1)})`);
      // (os elfos andam um pouquinho, então a ordem usa só o que fica parado)
      if (!before && vis && o.y > y && o.type !== 'ramp' && o.type !== 'elf') before = o.el;
      if (res && !resBefore && vis && o.y > res.y && o.type !== 'ramp' && o.type !== 'elf') resBefore = o.el;
    });
    const sib = (n) => { let s = n.nextSibling; while (s && s === skierG) s = s.nextSibling; return s; };
    if (res && res.phase !== 'wait' && sib(resG) !== resBefore) thingsG.insertBefore(resG, resBefore);
    // os dois no mesmo vão: quem está mais em cima na tela vai primeiro
    if (res && res.phase !== 'wait' && before === resBefore && y < res.y) before = resG;
    if (before !== zBefore || skierG.nextSibling !== before) {
      zBefore = before;
      thingsG.insertBefore(skierG, before);
    }
    const k = clamp(dist / (FINISH - SKI_X), 0, 1);
    progFill.style.width = `${(k * 100).toFixed(1)}%`;
    progIcon.style.left = `${(k * 100).toFixed(1)}%`;
  }

  function loop(now) {
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
    last = now;
    tNow = now / 1000;
    if (running) update(dt);
    render();
    if (!finished) raf = requestAnimationFrame(loop);
  }

  // ---------- começo, chegada e fim ----------
  async function go() {
    play('tap');
    try {
      if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') await DeviceMotionEvent.requestPermission();
    } catch { /* */ }
    $('.bk-intro').classList.add('hidden');
    play('jingle');
    for (const n of ['3', '2', '1']) {
      alert(`<span class="bk-count">${n}</span>`);
      play('tap');
      await new Promise((res) => setTimeout(res, 550));
    }
    neutral = calib.length ? calib.slice(-8).reduce((s, v0) => s + v0, 0) / Math.min(8, calib.length) : 0;
    calib = [];
    alert(!touch ? '⬆️⬇️ Use as setas do teclado para desviar!' : tiltOK ? '📱 Gire o celular como um volante para desviar!' : '👆 Arraste o dedo para cima e para baixo para desviar!', 2800);
    say(SAY_START[Math.floor(Math.random() * SAY_START.length)]);
    play('whoosh');
    running = true;
  }

  function arrive() {
    running = false;
    done = true;
    hideAlert();
    play('reward');
    const best = opts.best || 0;
    $('.sk-result').innerHTML = skipped ? 'Pulamos a descida desta vez. 😉'
      : `Você pegou <b>⭐ ${stars}</b> estrelinha${stars === 1 ? '' : 's'} na descida!${stars > best && best > 0 ? ' Novo recorde! 🏆' : ''}`;
    $('.sk-arrive').classList.remove('hidden');
    $('.bk-prog').classList.add('hidden');
    $('.bk-skip').classList.add('hidden');
  }

  function finish() {
    if (finished) return;
    finished = true;
    cancelAnimationFrame(raf);
    clearTimeout(sayTimer);
    clearTimeout(alertTimer);
    window.removeEventListener('devicemotion', onMotion);
    window.removeEventListener('keydown', onKey);
    window.removeEventListener('keyup', onKey);
    el.classList.add('bye');
    setTimeout(() => el.remove(), 380);
    if (resolveFn) resolveFn({ stars, skipped, resDodged });
  }

  el.querySelectorAll('[data-b]').forEach((b) => b.addEventListener('click', (ev) => {
    const what = b.dataset.b;
    if (what === 'go') go();
    else if (what === 'skip') {
      ev.stopPropagation();
      if (done) return;
      play('whoosh');
      skipped = true;
      done = true;
      running = false;
      $('.bk-intro').classList.add('hidden');
      dist = FINISH - SKI_X;
      arrive();
    } else if (what === 'out') {
      play('tap');
      finish();
    }
  }));
  last = performance.now();
  raf = requestAnimationFrame(loop);
  return new Promise((resolve) => { resolveFn = resolve; });
}
