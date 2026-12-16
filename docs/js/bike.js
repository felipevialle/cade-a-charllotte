// Viagem de bike até a casa da Lúcia (Botafogo, Rio): minijogo visto de cima.
// A bike anda sozinha para a direita. Ela desvia inclinando o celular (como um volante),
// segura o FREIO no sinal vermelho e toca a campainha para os pedestres distraídos.
// Não tem "fim de jogo": batida só faz a bike balançar e perder uma estrelinha.
// Sem sensor de movimento (computador), dá para arrastar o dedo ou usar as setas do teclado.
import { SKINS, HAIR_COLORS, TOPS, DRESSES, normalizeLook } from './avatar.js';
import { paperBallSVG, furTuftSVG } from './resmungo-art.js';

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
const BIKE_X = 270; // onde a bike fica na tela
const ROAD_TOP = 150;
const ROAD_BOT = 430;
const LANES = [197, 290, 384];
const Y_MIN = 178;
const Y_MAX = 404;
const SPEED = 340; // ~40 s de viagem contando os dois sinais
const FINISH = 11800; // posição (no mundo) da frente do prédio de chegada
const WORLD = FINISH + 900;
const LIGHTS = [2600, 6900];
const CICLO = [[2900, 4300], [9200, 10700]];
const WALL = [4500, 6600]; // muro do Cemitério São João Batista (túmulos, árvores e a capela atrás)
export const BIKE_MEDAL_STARS = 35;

// ---------- desenhos (vistos de cima, indo para a direita) ----------
function bikeSVG(lookIn) {
  const look = normalizeLook(lookIn);
  const skin = (SKINS.find((s) => s.id === look.skin) || SKINS[0]).c;
  const hair = (HAIR_COLORS.find((h) => h.id === look.hairColor) || HAIR_COLORS[0]).c;
  const top = look.dress !== 'nenhum' ? (DRESSES.find((d) => d.id === look.dress) || DRESSES[0]) : (TOPS.find((t) => t.id === look.top) || TOPS[0]);
  const kidTop = top.c || '#E5533D';
  const wicker = [0, 1, 2, 3].map((i) => line(`M${58 + i * 7} -18 L${58 + i * 7} 18`, '#8A5A2E', 1.4, 'opacity=".7"')).join('') +
    [0, 1, 2, 3].map((i) => line(`M57 ${-14 + i * 9} L85 ${-14 + i * 9}`, '#8A5A2E', 1.4, 'opacity=".6"')).join('');
  return `<g class="bk-bike-in">
    ${e(6, 8, 84, 26, '#000', 'opacity=".16"')}
    ${r(-74, -5, 46, 10, '#1E1E22', 5)}${r(32, -5, 46, 10, '#1E1E22', 5)}
    ${line('M-52 0 L54 0', '#16161A', 9)}${r(-16, -7, 30, 14, '#2B2B30', 4)}${c(9, 0, 2.2, '#5BE37D')}
    ${r(-84, -12, 66, 24, '#7A4E2E', 11)}${r(-80, -9, 58, 8, '#9A6640', 4)}${line('M-78 0 L-24 0', '#5E3A20', 1.4, 'stroke-dasharray="4 3" opacity=".6"')}
    ${r(55, -21, 32, 42, '#B07A45', 6)}${wicker}${c(66, -6, 6, '#FF8FB8')}${c(74, 6, 5, '#FFD23F')}
    ${line('M45 -32 L45 32', '#1E1E22', 6)}${r(39, -40, 12, 12, '#6B4226', 4)}${r(39, 28, 12, 12, '#6B4226', 4)}
    <g class="bk-dad">
      ${line('M-4 -22 L42 -32', skin, 8)}${line('M-4 22 L42 32', skin, 8)}${line('M-4 -22 L12 -26', '#3E6FB0', 10)}${line('M-4 22 L12 26', '#3E6FB0', 10)}
      ${e(-8, 0, 17, 29, '#3E6FB0')}${e(-4, 0, 17, 14.5, '#2B2F3A')}${line('M-14 -6 L4 -6 M-14 6 L4 6', '#FFFFFF', 1.6, 'opacity=".5"')}${e(12, 0, 4, 8, '#2B2F3A')}
    </g>
    <g class="bk-kid">
      ${line('M-46 -14 L-24 -20', skin, 6)}${line('M-46 14 L-24 20', skin, 6)}
      ${e(-50, 0, 12.5, 20, kidTop)}${e(-64, 0, 9, 13, hair)}${e(-51, 0, 13, 11.5, '#FF6FA3')}
      ${line('M-60 -4 L-42 -4 M-60 4 L-42 4', '#FFFFFF', 1.6, 'opacity=".7"')}${p(starD(-48, 0, 5, 2.2), '#FFE066')}
    </g>
  </g>`;
}

function carSVG(col, taxi = false) {
  const dark = taxi ? '#D9A800' : 'rgba(0,0,0,.18)';
  return `${e(4, 6, 60, 30, '#000', 'opacity=".15"')}${r(-56, -27, 112, 54, col, 15)}${r(-26, -22, 38, 44, dark, 8)}
    ${r(14, -21, 19, 42, '#9FD3F0', 6)}${r(-40, -20, 14, 40, '#9FD3F0', 5)}
    ${c(52, -19, 4, '#FFF4B0')}${c(52, 19, 4, '#FFF4B0')}${r(-58, -22, 4, 9, '#E0213B', 2)}${r(-58, 13, 4, 9, '#E0213B', 2)}
    ${r(6, -31, 8, 6, col, 2)}${r(6, 25, 8, 6, col, 2)}
    ${taxi ? r(-56, -5, 112, 10, '#2E6FD9', 0, 'opacity=".9"') + r(-12, -9, 26, 18, '#FFFFFF', 4) + T(1, 5, 'TÁXI', 9, '#2E6FD9') : ''}`;
}
function busSVG() {
  let win = '';
  for (let x = -110; x < 110; x += 30) win += r(x, -30, 20, 6, '#9FD3F0', 2) + r(x, 24, 20, 6, '#9FD3F0', 2);
  return `${e(6, 8, 136, 38, '#000', 'opacity=".15"')}${r(-132, -34, 264, 68, '#F2A93B', 12)}${r(-120, -26, 240, 52, '#FFFFFF', 8, 'opacity=".25"')}${win}
    ${r(-60, -16, 60, 32, '#C9CED6', 6)}${r(30, -12, 34, 24, '#C9CED6', 6)}${r(118, -30, 10, 60, '#9FD3F0', 4)}`;
}
function motoSVG() {
  return `${e(2, 4, 40, 14, '#000', 'opacity=".15"')}${r(-30, -4, 60, 8, '#1E1E22', 4)}${line('M24 -14 L24 14', '#1E1E22', 5)}
    ${r(-36, -15, 24, 30, '#E0213B', 4)}${line('M-32 -8 L-16 -8 M-32 0 L-16 0', '#FFFFFF', 2, 'opacity=".6"')}${e(-2, 0, 11, 16, '#FFD23F')}${c(2, 0, 9, '#2B2F3A')}${e(8, 0, 3, 6, '#9FD3F0')}`;
}
function pedSVG(shirt, hair) {
  return `${e(0, 4, 18, 12, '#000', 'opacity=".15"')}
    <g class="bk-legs">${e(-6, -9, 5, 8, '#3B4A6B')}${e(-6, 9, 5, 8, '#3B4A6B')}</g>
    ${e(0, 0, 11, 17, shirt)}${c(2, 0, 8.5, hair)}${r(10, -10, 7, 12, '#2B2B33', 2)}${r(11.5, -8.5, 4, 9, '#9FE0FF', 1)}
    <g class="bk-phone">${T(20, -16, '📱', 15, '#000')}</g>`;
}
// pombos ciscando na rua (voam quando a bike chega perto ou com a campainha)
function pigeonsSVG() {
  const one = (x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})"><g class="bk-peck">${e(0, 0, 11, 6.5, '#8C939C')}` +
    `<g class="bk-pwing">${e(-3, -4, 8, 4, '#A7AEB6')}${e(-3, 4, 8, 4, '#A7AEB6')}</g>${p('M-10 -3 L-17 0 L-10 3 Z', '#6E7680')}` +
    `${c(9, 0, 4.6, '#6E7680')}${c(6.5, 0, 3.4, '#5E8C7A', 'opacity=".7"')}${p('M13 -1.2 L17 0 L13 1.2 Z', '#E0A060')}${c(10, -1.6, 1, '#E8552B')}</g></g>`;
  return one(-20, -14, 10) + one(12, -22, -20) + one(0, 8, 30) + one(26, 12, -5) + one(-30, 14, 160);
}
function holeSVG(R) {
  const pts = [];
  for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2; const rad = 0.75 + R() * 0.3; pts.push([Math.cos(a) * 30 * rad, Math.sin(a) * 19 * rad]); }
  const d = `M${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L')} Z`;
  return `${p(d, '#9AA0A6', 'transform="scale(1.18)"')}${p(d, '#2E3134')}${p(d, '#1E2022', 'transform="translate(3 3) scale(.6)"')}
    ${line('M28 4 L40 10 M-30 -6 L-42 -12 M6 20 L10 30', '#3A3D40', 2)}`;
}
function puddleSVG() {
  return `${e(0, 0, 46, 22, '#7FC4EA', 'opacity=".85"')}${e(-8, -4, 30, 12, '#A9DDF7', 'opacity=".8"')}${e(-16, -8, 10, 3, '#FFFFFF', 'opacity=".8"')}`;
}
function conesSVG() {
  const cone = (y) => c(0, y, 13, '#FF7A1A') + c(0, y, 8, '#FFFFFF') + c(0, y, 4, '#FF7A1A');
  return `${r(-6, -46, 12, 92, '#FFFFFF', 4)}${[-40, -24, -8, 8, 24].map((y) => r(-6, y, 12, 8, '#E0213B')).join('')}${cone(-46)}${cone(0)}${cone(46)}`;
}
function starSVG() {
  return `<g class="bk-star-in">${c(0, 0, 20, '#FFE066', 'opacity=".35"')}${p(starD(0, 0, 17, 7.5), '#FFD23F', 'stroke="#E0A800" stroke-width="2"')}${c(-4, -4, 2.4, '#FFFFFF', 'opacity=".85"')}</g>`;
}
function lightSVG() {
  return `${r(-6, 10, 12, 24, '#55585E', 3)}${r(-17, -40, 34, 54, '#2B2B33', 8)}
    ${c(0, -28, 8, '#5A1E1E', 'class="bk-red"')}${c(0, -12, 7, '#5A4A1E')}${c(0, 4, 8, '#1E4A2A', 'class="bk-green"')}`;
}
function treeSVG(x, y, rad, R) {
  return `${c(x + 4, y + 5, rad, '#000', 'opacity=".12"')}${c(x, y, rad, '#3E9150')}${c(x - rad * 0.3, y - rad * 0.25, rad * 0.6, '#58B064')}${c(x + rad * 0.35, y + rad * 0.1, rad * 0.45, '#4CA45A')}` +
    (R() < 0.3 ? c(x + rad * 0.2, y - rad * 0.4, 3.4, '#FF8FB8') + c(x - rad * 0.4, y + rad * 0.2, 3.4, '#FFD23F') : '');
}
// telhado de prédio visto de cima
function roofSVG(x, y, w, h, R) {
  const col = pick(R, ['#D9D4CC', '#C9C2B8', '#E3B9A0', '#BFC7CF', '#D7CBB8', '#E8DCC8']);
  let s = r(x, y, w, h, col, 4, 'stroke="#FFFFFF" stroke-width="5" stroke-opacity=".55"');
  const n = 1 + Math.floor(R() * 3);
  for (let i = 0; i < n; i++) {
    const k = R();
    const bx = x + 16 + R() * (w - 60);
    const by = y + 12 + R() * (h - 44);
    if (k < 0.35) s += c(bx + 14, by + 14, 14, '#5FA8D3') + c(bx + 14, by + 14, 9, '#7CC0E6');
    else if (k < 0.7) s += r(bx, by, 26, 18, '#9AA3AC', 3) + c(bx + 13, by + 9, 6, '#7A838C');
    else if (k < 0.85 && w > 120) s += r(bx, by, 44, 26, '#5BC8E8', 6, 'stroke="#FFFFFF" stroke-width="3"');
    else s += r(bx, by, 34, 22, '#3A4F6B', 2) + line(`M${bx + 11} ${by} L${bx + 11} ${by + 22} M${bx + 22} ${by} L${bx + 22} ${by + 22}`, '#6C86A8', 1.2);
  }
  return s;
}
// túmulo visto de cima: lápide com cruzinha na ponta e, às vezes, flores
function graveSVG(x, y, R) {
  let s = r(x, y, 30, 34, '#C9CDD2', 3, 'stroke="#AEB4BA" stroke-width="1.5"') + r(x + 4, y + 4, 22, 22, '#D6DADE', 2) +
    p(`M${x - 1} ${y + 30} L${x + 31} ${y + 30} L${x + 31} ${y + 38} Q${x + 15} ${y + 48} ${x - 1} ${y + 38} Z`, '#9EA5AD') +
    line(`M${x + 15} ${y + 18} L${x + 15} ${y + 40} M${x + 8} ${y + 25} L${x + 22} ${y + 25}`, '#5E666E', 3);
  if (R() < 0.45) s += c(x + 7, y + 10, 3.2, '#FF8FB8') + c(x + 13, y + 7, 3.2, '#FFD23F') + c(x + 19, y + 11, 3.2, '#E8455B') + c(x + 24, y + 7, 2.6, '#FFFFFF');
  return s;
}
// jazigo (casinha de mármore com cruz no telhado)
function tombHouseSVG(x, y) {
  return r(x, y, 54, 60, '#EDEAE3', 4, 'stroke="#C9C4BA" stroke-width="2"') + line(`M${x + 27} ${y + 2} L${x + 27} ${y + 58}`, '#D6D0C4', 2) +
    r(x + 14, y + 46, 26, 14, '#5E666E', 2) + line(`M${x + 27} ${y + 10} L${x + 27} ${y + 36} M${x + 18} ${y + 18} L${x + 36} ${y + 18}`, '#8A6A3A', 4);
}
// calçada carioca (ondinhas de pedra portuguesa)
function sidewalk(y, h) {
  let s = r(-200, y, WORLD + 1400, h, '#EEE8DC');
  s += `<path d="${(() => { let d = ''; for (let x = -200; x < WORLD + 1200; x += 60) d += `M${x} ${y + h / 2} q15 -9 30 0 t30 0 `; return d; })()}" fill="none" stroke="#5E5A55" stroke-width="3" opacity=".45"/>`;
  return s;
}
function placeTag(x, y, label) {
  const w = label.length * 10 + 30;
  return `${r(x - w / 2, y - 18, w, 30, '#FFFFFF', 12, 'stroke="#E9DED0" stroke-width="2"')}${T(x, y + 4, label, 16, '#3B2A2A')}`;
}
// prédio da Lúcia: jardim com o laguinho de carpas e o bicicletário
function luciaBuilding(x) {
  let koi = '';
  [[-40, -4, '#FF8A1A'], [-6, 6, '#FFFFFF'], [26, -6, '#FF6A00'], [6, -12, '#2B2B30']].forEach(([dx, dy, col], i) => {
    koi += `<g class="bk-koi" style="animation-delay:${-i * 0.7}s"><g transform="translate(${x + dx} ${74 + dy})">${e(0, 0, 9, 4, col)}${p('M-8 0 L-15 -4 L-15 4 Z', col)}${col === '#FFFFFF' ? c(2, 0, 2.6, '#FF6A00') : ''}</g></g>`;
  });
  return r(x - 300, 0, 600, 46, '#CFC6B8', 4, 'stroke="#FFFFFF" stroke-width="5" stroke-opacity=".6"') + r(x - 300, 46, 600, 72, '#8ED36F') +
    e(x, 76, 76, 26, '#9AA0A6') + e(x, 76, 68, 21, '#3F8FC0') + koi + c(x - 52, 68, 7, '#5DB866') + c(x + 48, 84, 6, '#5DB866') +
    [[x - 74, 64], [x + 70, 66], [x - 30, 98], [x + 30, 100]].map(([sx, sy]) => e(sx, sy, 8, 5, '#B8B2A8')).join('') +
    line(`M${x + 120} 102 L${x + 200} 102`, '#8A9099', 4) + [0, 1, 2, 3].map((i) => line(`M${x + 126 + i * 22} 96 L${x + 126 + i * 22} 116`, '#8A9099', 3)).join('') +
    r(x - 260, 60, 60, 46, '#B8D8F0', 4) + placeTag(x - 200, 134, '🏢 Casa da Lúcia');
}
function homeBuilding(x) {
  return r(x - 260, 0, 520, 112, '#E3B9A0', 4, 'stroke="#FFFFFF" stroke-width="5" stroke-opacity=".6"') + c(x + 160, 40, 16, '#5FA8D3') + r(x - 200, 30, 60, 40, '#5BC8E8', 6, 'stroke="#FFFFFF" stroke-width="3"') +
    placeTag(x, 134, '🏠 Nossa casa');
}

// ---------- o mundo (estático + coisas que se mexem ou batem) ----------
// res (v5.25): o Resmungo jogou bolinhas de papel de presente na ciclovia
function buildWorld(toLucia, res = false) {
  const R = rng(toLucia ? 2024 : 1225);
  // na volta o caminho é espelhado: o prédio da Lúcia fica no começo e a nossa casa no fim
  const M = (x) => (toLucia ? x : FINISH + 270 - x);
  const lights = LIGHTS.map((x) => (toLucia ? x : M(x) - 200)).sort((a, b) => a - b);
  const ciclo = CICLO.map(([a, b]) => (toLucia ? [a, b] : [M(b), M(a)])).sort((a, b) => a[0] - b[0]);
  const wall = toLucia ? WALL : [M(WALL[1]), M(WALL[0])];
  const inCiclo = (x) => ciclo.some(([a, b]) => x > a && x < b);
  const inWall = (x) => x > wall[0] && x < wall[1];
  const nearLight = (x, d = 320) => lights.some((L) => Math.abs(x - L) < d);

  // ---- fundo ----
  let bg = r(-200, 0, WORLD + 1400, 540, '#CFC8BC');
  // quarteirões de cima e de baixo
  for (let x = -200; x < WORLD + 1200;) {
    const w = 150 + R() * 190;
    if (!(x + w > wall[0] && x < wall[1]) && !(x + w > FINISH - 340 && x < FINISH + 340) && !(x + w > 0 && x < 540)) bg += roofSVG(x, 0, w - 14, 112, R);
    x += w;
  }
  for (let x = -200; x < WORLD + 1200;) {
    const w = 150 + R() * 190;
    bg += roofSVG(x, 466, w - 14, 90, R);
    x += w;
  }
  // Cemitério São João Batista: fileiras de túmulos com cruzinhas e flores, aleias, árvores e a capela
  const gx0 = (wall[0] + wall[1]) / 2;
  bg += r(wall[0], 0, wall[1] - wall[0], 100, '#DAD5C8');
  let col = 0;
  for (let x = wall[0] + 24; x < wall[1] - 40; x += 42, col++) {
    if (col % 7 === 3 || Math.abs(x + 15 - gx0) < 70) continue; // aleias e a capela
    if (col % 9 === 6) { bg += tombHouseSVG(x - 10, 34); continue; }
    bg += graveSVG(x, 6, R) + graveSVG(x + (R() < 0.5 ? 2 : -2), 54, R);
  }
  for (let x = wall[0] + 150; x < wall[1] - 60; x += 290) bg += treeSVG(x + R() * 30, 30 + R() * 40, 22 + R() * 8, R);
  bg += r(gx0 - 48, 6, 96, 84, '#EFE8DA', 4) + r(gx0 - 48, 44, 96, 4, '#D6CDBA') + r(gx0 - 14, 0, 28, 30, '#E3D9C6', 3) +
    line(`M${gx0} 4 L${gx0} 24 M${gx0 - 7} 11 L${gx0 + 7} 11`, '#8A6A3A', 3);
  const cemTag = placeTag(gx0 - 300, 134, '✝️ Cemitério São João Batista');
  bg += r(wall[0], 100, wall[1] - wall[0], 18, '#EDE6D6') + r(wall[0], 100, wall[1] - wall[0], 4, '#D6CDBA');
  const gx = (wall[0] + wall[1]) / 2;
  bg += r(gx - 50, 96, 100, 24, '#5E6670', 4) + [0, 1, 2, 3, 4, 5].map((i) => line(`M${gx - 40 + i * 16} 98 L${gx - 40 + i * 16} 118`, '#2E333A', 3)).join('');
  bg += sidewalk(118, 32) + sidewalk(430, 36);
  // asfalto, faixas e meio-fio
  bg += r(-200, ROAD_TOP, WORLD + 1400, ROAD_BOT - ROAD_TOP, '#5F6469') + r(-200, ROAD_TOP, WORLD + 1400, 4, '#D8D2C6') + r(-200, ROAD_BOT - 4, WORLD + 1400, 4, '#D8D2C6');
  bg += `<path d="M-200 243 L${WORLD + 1200} 243 M-200 337 L${WORLD + 1200} 337" stroke="#FFFFFF" stroke-width="5" stroke-dasharray="44 38" opacity=".85" fill="none"/>`;
  // ciclovias (faixa verde de baixo)
  ciclo.forEach(([a, b]) => {
    bg += r(a, 342, b - a, 84, '#3FA66B', 0, 'opacity=".92"') + line(`M${a} 344 L${b} 344`, '#FFFFFF', 4, 'stroke-dasharray="20 14"');
    for (let x = a + 140; x < b - 60; x += 420) bg += `<g transform="translate(${x} 386)" opacity=".85">${c(-16, 0, 11, 'none', 'stroke="#fff" stroke-width="3.5"')}${c(16, 0, 11, 'none', 'stroke="#fff" stroke-width="3.5"')}${line('M-16 0 L-4 -14 L10 -14 L16 0 M-4 -14 L2 0 L-16 0 M8 -20 L12 -20', '#FFFFFF', 3.5)}</g>`;
  });
  // faixas de pedestre e linha de parada nos sinais
  lights.forEach((L) => {
    bg += r(L - 8, ROAD_TOP + 4, 8, ROAD_BOT - ROAD_TOP - 8, '#FFFFFF', 0, 'opacity=".9"');
    for (let y = ROAD_TOP + 14; y < ROAD_BOT - 20; y += 30) bg += r(L + 24, y, 70, 16, '#FFFFFF', 2, 'opacity=".9"');
  });
  // árvores das calçadas
  for (let x = 80; x < WORLD + 600; x += 200 + R() * 160) if (!inWall(x) && Math.abs(x - FINISH) > 340) bg += treeSVG(x, 128 + R() * 8, 24 + R() * 10, R);
  for (let x = 160; x < WORLD + 600; x += 200 + R() * 160) bg += treeSVG(x, 452 + R() * 8, 22 + R() * 10, R);
  // banca de jornal e carrinho de pipoca
  const banca = M(1500);
  bg += r(banca - 50, 432, 100, 34, '#2E7D4F', 5) + [0, 1, 2, 3, 4].map((i) => r(banca - 44 + i * 18, 436, 14, 10, ['#FF6FA3', '#FFD23F', '#5DADE2', '#FF8A3D', '#7BD389'][i], 2)).join('');
  const pip = M(8200);
  bg += c(pip, 448, 18, '#E0213B') + c(pip, 448, 11, '#FFFFFF') + c(pip - 4, 444, 3, '#FFE7A0') + c(pip + 4, 450, 3, '#FFE7A0') + c(pip + 2, 442, 3, '#FFE7A0');
  // ponto de ônibus
  const busX = M(5200);
  bg += r(busX - 60, 436, 120, 22, '#9FD3F0', 4, 'opacity=".9"') + r(busX - 64, 434, 128, 4, '#55585E');
  // prédios do começo e do fim
  bg += toLucia ? homeBuilding(260) + luciaBuilding(FINISH + 80) : luciaBuilding(260) + homeBuilding(FINISH + 80);
  bg += cemTag; // plaquinha na calçada (por cima das árvores)

  // ---- coisas ----
  const things = [];
  const add = (o) => things.push(o);
  lights.forEach((L) => add({ type: 'light', x: L + 30, y: 128, L, state: 'red', solid: false }));
  // carros parados no sinal (andam quando abre)
  lights.forEach((L, i) => {
    add({ type: 'car', x: L - 90, y: LANES[0], vx: 150, col: i ? '#FFD23F' : '#E5533D', taxi: !!i, hw: 52, hh: 24, light: L });
    add({ type: 'car', x: L - 240, y: LANES[0], vx: 150, col: '#4A8FD8', hw: 52, hh: 24, light: L });
  });
  add({ type: 'bus', x: busX, y: LANES[2] - 4, hw: 128, hh: 30 });
  let last = '';
  for (let x = 800; x < FINISH - 600; x += 360 + R() * 170) {
    if (nearLight(x)) continue;
    if (Math.abs(x - busX) < 260) continue;
    if (inCiclo(x)) {
      // ciclovia: caminho seguro cheio de estrelinhas
      for (let k = 0; k < 3; k++) add({ type: 'star', x: x + k * 110, y: LANES[2] + Math.sin(k) * 8 });
      // v5.25: bolinha de papel de presente do Resmungo logo depois das estrelinhas (Math.random para não mudar o resto do caminho)
      if (res && Math.random() < 0.75) add({ type: 'paper', x: x + 330, y: LANES[2] + (Math.random() - 0.5) * 16, hw: 20, hh: 18, soft: true, paper: true, col: pick(Math.random, [['#E0213B', '#F2C14E'], ['#2E9E5B', '#FFFFFF'], ['#4C78E6', '#F2C14E'], ['#B58CF2', '#FFFFFF']]) });
      if (R() < 0.35) add({ type: 'puddle', x: x + 160, y: pick(R, [LANES[0], LANES[1]]), hw: 40, hh: 18, soft: true });
      continue;
    }
    const kinds = ['hole', 'hole', 'puddle', 'cones', 'cones', 'parked', 'parked', 'ped', 'ped', 'car', 'car', 'pigeons', 'moto'].filter((k) => k !== last);
    const kind = pick(R, kinds);
    last = kind;
    const lane = Math.floor(R() * 3);
    let freeLane = (lane + 1 + Math.floor(R() * 2)) % 3;
    switch (kind) {
      case 'hole': add({ type: 'hole', x, y: LANES[lane] + (R() - 0.5) * 20, hw: 28, hh: 17, svg: holeSVG(R) }); break;
      case 'puddle': add({ type: 'puddle', x, y: LANES[lane], hw: 40, hh: 18, soft: true }); break;
      case 'cones': add({ type: 'cones', x, y: LANES[lane], hw: 14, hh: 50 }); break;
      case 'parked': {
        const top = R() < 0.5;
        add({ type: 'parked', x, y: top ? 176 : 404, hw: 52, hh: 22, col: pick(R, ['#9AA3AC', '#FFFFFF', '#3B4A6B', '#7BD389', '#B58CF2']) });
        freeLane = 1;
        break;
      }
      case 'ped': add({ type: 'ped', x, y: 136, y0: 136, hw: 14, hh: 14, shirt: pick(R, ['#FF8A3D', '#7BD389', '#B58CF2', '#5DADE2', '#FF6FA3']), hair: pick(R, ['#3B2418', '#1E1A18', '#C9A15A', '#8A5A3C']), state: 'wait' }); break;
      case 'pigeons': add({ type: 'pigeons', x, y: LANES[lane], y0: LANES[lane], state: 'ground', fx: 0, fy: 0, ft: 0 }); break;
      case 'car': add({ type: 'car', x: x + 260, y: LANES[lane], vx: 120 + R() * 50, col: pick(R, ['#E5533D', '#FFFFFF', '#4A8FD8', '#2B2F3A', '#FFD23F']), taxi: R() < 0.3, hw: 52, hh: 24 }); break;
      case 'moto': add({ type: 'moto', x: x + 200, y: LANES[1], base: LANES[1], vx: 190, hw: 34, hh: 14, ph: R() * 6 }); break;
      default: break;
    }
    if (R() < 0.85) add({ type: 'star', x: x + 170, y: LANES[freeLane] });
    if (R() < 0.4) add({ type: 'star', x: x + 280, y: LANES[freeLane] });
  }
  return { bg, things, lights, inCiclo, wall };
}

function thingSVG(o) {
  switch (o.type) {
    case 'car': return carSVG(o.col, o.taxi);
    case 'parked': return carSVG(o.col);
    case 'bus': return busSVG();
    case 'moto': return motoSVG();
    case 'ped': return pedSVG(o.shirt, o.hair);
    case 'pigeons': return pigeonsSVG();
    case 'hole': return o.svg;
    case 'puddle': return puddleSVG();
    case 'cones': return conesSVG();
    case 'star': return starSVG();
    case 'light': return lightSVG();
    case 'paper': return `<g transform="scale(1.5)">${paperBallSVG(o.col[0], o.col[1])}${furTuftSVG(12, 10, 0.6)}</g>`;
    default: return '';
  }
}

const SAY_HIT = ['Opa! Cuidado! 😅', 'Ufa! Essa foi por pouco!', 'Devagar, filhota! 😬', 'Eita! Segura firme!'];
const SAY_START = ['Segura firme, filhota! 🚲', 'Capacete? Ok! Partiu! 🪖', 'Bora ver a Lúcia! 🚲'];

// ---------- a viagem ----------
// opts: { to: 'lucia' | 'casa', look, play, res (v5.25: bolinhas do Resmungo) } → Promise<{ stars, skipped, resDodged }>
export function runBike(opts) {
  const { to, look, play } = opts;
  const toLucia = to === 'lucia';
  const W = buildWorld(toLucia, !!opts.res);
  const destName = toLucia ? 'Casa da Lúcia' : 'Nossa casa';

  // celular/tablet (tela de toque) ou computador (mouse e teclado)?
  const touch = (window.matchMedia && matchMedia('(pointer: coarse)').matches) || 'ontouchstart' in window;
  const how = touch
    ? `<li>📱 Segure o celular <b>deitado, com as duas mãos</b>, e <b>gire como um volante</b> para desviar.</li>
        <li class="bk-test"><span class="bk-phone">📱</span><span class="bk-track"><b>🚲</b></span><span class="bk-test-txt">Teste agora: gire o celular e veja a bikezinha subir e descer!</span></li>
        <li>🛑 No <b>sinal vermelho</b>, segure o botão <b>FREIO</b>.</li>
        <li>🔔 Toque a <b>campainha</b> para avisar quem está distraído.</li>`
    : `<li>⬆️⬇️ Use as <b>setas do teclado</b> (ou arraste com o mouse) para desviar.</li>
        <li>🛑 No <b>sinal vermelho</b>, segure a tecla <b>espaço</b> (ou o botão FREIO).</li>
        <li>🔔 Aperte <b>B</b> (ou o botão) para tocar a campainha.</li>`;
  const el = document.createElement('div');
  el.className = 'trip bike';
  el.innerHTML = `<svg class="trip-svg bk-svg" viewBox="0 0 1100 540" preserveAspectRatio="xMidYMid slice">
      <g class="bk-world"><g class="bk-bg">${W.bg}</g><g class="bk-things">${W.things.map((o, i) =>
    `<g class="bk-thing bk-${o.type}" data-i="${i}" transform="translate(${o.x.toFixed(0)} ${o.y.toFixed(0)})">${thingSVG(o)}</g>`).join('')}</g></g>
      <g class="bk-bike" transform="translate(${BIKE_X} 290)">${bikeSVG(look)}</g>
    </svg>
    <div class="bk-top">
      <span class="bk-stars">⭐ 0</span>
      <button class="bk-skip" data-b="skip">⏩ Chegar logo</button>
    </div>
    <div class="bk-prog"><i></i><b>🚲</b><span>${toLucia ? '🏢' : '🏠'}</span></div>
    <button class="bk-btn bk-brake" data-b="brake"><span>🛑</span><small>FREIO${touch ? '' : ' (espaço)'}</small></button>
    <button class="bk-btn bk-bell" data-b="bell"><span>🔔</span><small>Trim-trim${touch ? '' : ' (B)'}</small></button>
    <div class="trip-say hidden"></div>
    <div class="bk-alert hidden"></div>
    <div class="trip-arrive bk-intro"><div class="trip-arrive-card">
      <div class="ta-icon">🚲</div><h2>${toLucia ? 'Partiu, casa da Lúcia!' : 'Partiu, nossa casa!'}</h2>
      <ul class="bk-how">
        ${how}
        <li>⭐ Pegue as estrelinhas e desvie dos buracos, carros e pessoas!</li>
      </ul>
      <button class="big-btn red" data-b="go">🪖 Pôr o capacete e partir!</button></div></div>
    <div class="trip-arrive bk-arrive hidden"><div class="trip-arrive-card"><div class="ta-icon">${toLucia ? '🏢' : '🏠'}</div>
      <h2>Chegamos${toLucia ? ' na casa da Lúcia' : ' em casa'}!</h2><p class="bk-result"></p>
      <p>${toLucia ? 'A Cereja e a Amora ficaram cuidando da nossa casa: o Tomás ainda é muito pequenininho para brincar com gatinhos. 🐾' : 'A Cereja e a Amora vieram correndo te receber! 🐾'}</p>
      <button class="big-btn red" data-b="out">🔒 Prender a bike</button></div></div>`;
  document.getElementById('app').appendChild(el);
  const $ = (s) => el.querySelector(s);
  const svgEl = $('.bk-svg');
  const world = $('.bk-world');
  const bikeG = $('.bk-bike');
  const starsEl = $('.bk-stars');
  const progFill = $('.bk-prog i');
  const progBike = $('.bk-prog b');
  const sayEl = $('.trip-say');
  const alertEl = $('.bk-alert');
  W.things.forEach((o, i) => { o.el = world.querySelector(`.bk-thing[data-i="${i}"]`); o.visible = true; });

  // estado
  let dist = 0;
  let v = 0;
  let y = 290;
  let targetY = 290;
  let braking = false;
  let stars = 0;
  let hitUntil = 0;
  let wobbleT = -9;
  let running = false;
  let done = false;
  let raf = 0;
  let last = 0;
  let tNow = 0;
  let resolveFn;
  let sayTimer = 0;
  let alertTimer = 0;
  let lightAlert = null;
  let skipped = false;
  let resDodged = 0; // v5.25: bolinhas do Resmungo que ela desviou
  const said = new Set();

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
  const screenOf = (wx, wy) => {
    const m = svgEl.getScreenCTM();
    if (!m) return { x: 0, y: 0 };
    const pt = svgEl.createSVGPoint();
    pt.x = wx - dist;
    pt.y = wy;
    const q = pt.matrixTransform(m);
    return { x: q.x, y: q.y };
  };
  const plus = (txt, wx, wy, cls = '') => {
    const s = screenOf(wx, wy);
    const lab = document.createElement('div');
    lab.className = `trip-plus ${cls}`;
    lab.textContent = txt;
    lab.style.left = `${s.x}px`;
    lab.style.top = `${s.y}px`;
    el.appendChild(lab);
    setTimeout(() => lab.remove(), 1000);
  };
  const showStars = () => { starsEl.textContent = `⭐ ${stars}`; };

  // ---------- controle: inclinar o celular ----------
  let tiltOK = false;
  let tilt = 0; // -1..1 (positivo = desce na tela)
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
    // componente da gravidade na horizontal da tela: girar o celular como volante desloca a bike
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
  // celular sem sensor de movimento: avisa que é com o dedo
  setTimeout(() => {
    if (tiltOK || !touch) return;
    const t = el.querySelector('.bk-test');
    if (t) { t.className = 'bk-test-off'; t.innerHTML = '👆 Este celular não mandou o movimento: <b>arraste o dedo</b> para cima e para baixo na tela para desviar.'; }
  }, 1800);
  const svgY = (clientY) => {
    const m = svgEl.getScreenCTM();
    if (!m) return 290;
    const pt = svgEl.createSVGPoint();
    pt.x = 0;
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
    if (ev.key === ' ') { braking = ev.type === 'keydown'; ev.preventDefault(); }
    if (ev.type === 'keydown' && (ev.key === 'b' || ev.key === 'B')) ring();
  };
  window.addEventListener('keydown', onKey);
  window.addEventListener('keyup', onKey);

  const brakeBtn = $('.bk-brake');
  const brakeOn = (ev) => { ev.preventDefault(); braking = true; brakeBtn.classList.add('on'); if (running && v > 60) play('squeak'); };
  const brakeOff = () => { braking = false; brakeBtn.classList.remove('on'); };
  brakeBtn.addEventListener('pointerdown', brakeOn);
  brakeBtn.addEventListener('pointerup', brakeOff);
  brakeBtn.addEventListener('pointerleave', brakeOff);
  brakeBtn.addEventListener('pointercancel', brakeOff);

  // ---------- campainha ----------
  function ring() {
    if (!running) return;
    play('ring');
    const bell = $('.bk-bell');
    bell.classList.remove('ding');
    void bell.offsetWidth;
    bell.classList.add('ding');
    const bx = dist + BIKE_X;
    W.things.forEach((o) => {
      if (o.type === 'ped' && o.state === 'walk' && o.x > bx - 40 && o.x < bx + 900) {
        o.state = 'back';
        o.el.classList.add('heard');
        plus('Opa, desculpa! 🙏', o.x, o.y - 30, 'say');
      }
      if (o.type === 'pigeons' && o.state === 'ground' && o.x > bx - 40 && o.x < bx + 900) flyAway(o);
    });
  }

  function flyAway(o) {
    o.state = 'fly';
    o.el.classList.add('fly');
    play('whoosh');
    plus('Pruu! 🐦', o.x, o.y - 30, 'say');
  }

  // ---------- quadro a quadro ----------
  function update(dt) {
    const bx = dist + BIKE_X; // centro da bike no mundo
    // sinais: a frente da bike (bx + 88) não passa da linha de parada enquanto estiver vermelho
    let stopFront = Infinity;
    W.things.forEach((o) => {
      if (o.type !== 'light') return;
      if (o.state === 'red') {
        const gap = o.L - (bx + 88);
        if (gap < 760 && gap > -40) {
          stopFront = Math.min(stopFront, o.L - 6);
          if (lightAlert !== o) {
            lightAlert = o;
            alert('🚦 <b>Sinal vermelho!</b> Segure o <b>FREIO</b> 🛑');
            say('Papai: Sinal vermelho! Vamos parar. 🛑');
            play('beep');
          }
          // parou sozinha antes da faixa: ganha estrelinhas; se não, o Papai freia na linha
          if (!o.held && braking && (v < 8 || gap <= 10)) {
            o.held = 'ok';
            o.greenAt = tNow + 1.6;
            stars += 3;
            showStars();
            play('reward');
            plus('Parou no sinal! +3 ⭐', bx, y - 60);
          } else if (!o.held && gap <= 10) {
            o.held = 'dad';
            o.greenAt = tNow + 2.2;
            say('Papai: Opa! Eu freei: sinal vermelho! 🛑');
            play('squeak');
          }
        }
        if (o.held && tNow >= o.greenAt) {
          o.state = 'green';
          o.el.classList.add('go');
          hideAlert();
          say('Papai: Verde! Bora! 🚲');
          play('beep');
          lightAlert = null;
        }
      }
    });
    const redHold = W.things.some((o) => o.type === 'light' && o.state === 'red' && o.held);
    // velocidade
    const want = done || redHold || braking ? 0 : SPEED;
    const acc = want < v ? (braking || redHold ? 1100 : 700) : 420;
    v = want < v ? Math.max(want, v - acc * dt) : Math.min(want, v + acc * dt);
    dist += v * dt;
    if (dist + BIKE_X + 88 > stopFront) { dist = stopFront - BIKE_X - 88; v = 0; }
    // direção
    if (!dragging) {
      if (tiltOK && neutral !== null) targetY = 291 + tilt * (Y_MAX - Y_MIN) / 2;
      if (keys.has('ArrowUp')) targetY -= 380 * dt;
      if (keys.has('ArrowDown')) targetY += 380 * dt;
      targetY = clamp(targetY, Y_MIN, Y_MAX);
    }
    const dy = targetY - y;
    y += dy * Math.min(1, dt * 7);
    // carros: param no sinal vermelho e não encostam no carro da frente (mesma faixa)
    const reds = W.things.filter((o) => o.type === 'light' && o.state === 'red').map((o) => o.L);
    const cars = W.things.filter((o) => o.type === 'car').sort((a, b) => b.x - a.x);
    cars.forEach((o, i) => {
      if (o.x > bx + 1400) return;
      let limit = Infinity;
      reds.forEach((L) => { if (L - 60 > o.x) limit = Math.min(limit, L - 64); });
      for (let j = i - 1; j >= 0; j--) if (Math.abs(cars[j].y - o.y) < 30) { limit = Math.min(limit, cars[j].x - 128); break; }
      o.x = Math.max(o.x, Math.min(o.x + o.vx * dt, limit));
    });
    W.things.forEach((o) => {
      if (o.type === 'moto') {
        if (o.x < bx + 1300) { o.x += o.vx * dt; o.y = o.base + Math.sin(tNow * 1.6 + o.ph) * 72; }
      } else if (o.type === 'ped') {
        const ahead = o.x - bx;
        if (o.state === 'wait' && ahead < 720 && ahead > 0) { o.state = 'walk'; if (!said.has('ped')) { said.add('ped'); say('Papai: Olha a moça distraída no celular! Toca a campainha! 🔔'); } }
        if (o.state === 'walk') {
          o.y += 62 * dt;
          if (o.y > 470) o.state = 'gone';
        } else if (o.state === 'back') {
          o.y -= 110 * dt;
          if (o.y <= o.y0) { o.y = o.y0; o.state = 'safe'; }
        }
      } else if (o.type === 'pigeons') {
        // a bike chegou perto: os pombos voam sozinhos (não tem batida com bichinho)
        if (o.state === 'ground' && o.x - bx < 240) flyAway(o);
        if (o.state === 'fly') {
          o.ft += dt;
          o.fx += 170 * dt;
          o.fy -= 240 * dt;
          if (o.ft > 1.6) o.state = 'gone';
        }
      }
    });
    // batidas e estrelinhas
    const hx = bx + 8;
    W.things.forEach((o) => {
      if (o.got || o.type === 'light') return;
      if (Math.abs(o.x - hx) > 260) return;
      if (o.type === 'star') {
        if (Math.abs(o.x - hx) < 78 && Math.abs(o.y - y) < 40) {
          o.got = true;
          o.el.classList.add('got');
          stars += 1;
          showStars();
          play('coin');
        }
        return;
      }
      if (!o.hw) return;
      // v5.25: bolinha do Resmungo. Passou sem encostar = estrelinha; encostar não tira nada
      if (o.paper) {
        if (!said.has('res') && o.x - hx < 420) { said.add('res'); say('Papai: Bolinhas de papel de presente na ciclovia?! Tem tufinho verde... foi o Resmungo! Desvia delas! 🎁', 3000); }
        if (!o.touched && Math.abs(o.x - hx) < o.hw + 50 && Math.abs(o.y - y) < o.hh + 22) { o.touched = true; play('pop'); plus('Ploft! 🎁', hx, y - 40); }
        if (!o.touched && hx - o.x > o.hw + 50) { o.got = true; stars += 1; resDodged += 1; showStars(); play('star'); plus('Desviou! +1 ⭐', hx, y - 40); }
        return;
      }
      if (Math.abs(o.x - hx) < o.hw + 70 && Math.abs(o.y - y) < o.hh + 20) {
        if (o.soft) {
          if (!o.splashed) { o.splashed = true; play('splash'); plus('Splash! 💦', hx, y - 40); }
          return;
        }
        if (tNow < hitUntil) return;
        hitUntil = tNow + 1.3;
        wobbleT = tNow;
        v *= 0.45;
        // empurra a bike para longe do obstáculo
        targetY = clamp(y + (y < o.y ? -70 : 70), Y_MIN, Y_MAX);
        play(o.type === 'car' || o.type === 'bus' || o.type === 'moto' ? 'horn' : 'boing');
        if (stars > 0) { stars -= 1; showStars(); plus('-1 ⭐', hx, y - 40, 'minus'); }
        say(`Papai: ${SAY_HIT[Math.floor(Math.random() * SAY_HIT.length)]}`);
      }
    });
    // falas pelo caminho
    const xs = dist + BIKE_X;
    if (!said.has('cic') && W.inCiclo(xs + 200)) { said.add('cic'); say('Papai: Oba, ciclovia! Aqui é seguro! 🚲'); }
    if (!said.has('cem') && xs > W.wall[0] + 300 && xs < W.wall[1]) { said.add('cem'); say('Papai: Olha o Cemitério São João Batista! Estamos pertinho! 🌳', 2600); }
    if (!said.has('end') && FINISH - xs < 900) { said.add('end'); say(toLucia ? 'Papai: Olha o laguinho das carpas! Chegamos! 🐟' : 'Papai: Olha a nossa rua! Chegamos! 🏠', 2600); }
    if (xs >= FINISH && !done) { done = true; setTimeout(arrive, 700); }
  }

  function render() {
    world.setAttribute('transform', `translate(${(-dist).toFixed(1)} 0)`);
    const wob = tNow - wobbleT < 0.6 ? Math.sin((tNow - wobbleT) * 30) * 14 * (1 - (tNow - wobbleT) / 0.6) : 0;
    const lean = clamp((targetY - y) * 0.25, -16, 16);
    bikeG.setAttribute('transform', `translate(${BIKE_X} ${y.toFixed(1)}) rotate(${(lean + wob).toFixed(1)})`);
    bikeG.classList.toggle('blink', tNow < hitUntil);
    W.things.forEach((o) => {
      const sx = o.x - dist;
      const vis = sx > -320 && sx < 1450 && o.state !== 'gone';
      if (vis !== o.visible) { o.visible = vis; o.el.style.display = vis ? '' : 'none'; }
      if (vis && (o.type === 'car' || o.type === 'moto' || o.type === 'ped')) {
        const rot = o.type === 'ped' ? (o.state === 'back' ? -90 : 90) : o.type === 'moto' ? Math.cos(tNow * 1.6 + o.ph) * 30 : 0;
        o.el.setAttribute('transform', `translate(${o.x.toFixed(0)} ${o.y.toFixed(0)}) rotate(${rot.toFixed(0)})`);
      }
      if (vis && o.type === 'pigeons' && o.state === 'fly') {
        o.el.setAttribute('transform', `translate(${(o.x + o.fx).toFixed(0)} ${(o.y + o.fy).toFixed(0)}) scale(${(1 + o.ft * 0.5).toFixed(2)})`);
        o.el.style.opacity = Math.max(0, 1 - o.ft / 1.6).toFixed(2);
      }
    });
    const k = clamp(dist / (FINISH - BIKE_X), 0, 1);
    progFill.style.width = `${(k * 100).toFixed(1)}%`;
    progBike.style.left = `${(k * 100).toFixed(1)}%`;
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
    // iPhone pede permissão para o sensor de movimento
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
    // o jeito que ela está segurando o celular agora vira o "reto"
    neutral = calib.length ? calib.slice(-8).reduce((s, v0) => s + v0, 0) / Math.min(8, calib.length) : 0;
    calib = [];
    alert(!touch ? '⬆️⬇️ Use as setas do teclado para desviar!' : tiltOK ? '📱 Gire o celular como um volante para desviar!' : '👆 Arraste o dedo para cima e para baixo para desviar!', 2800);
    say(`Papai: ${SAY_START[Math.floor(Math.random() * SAY_START.length)]}`);
    play('ring');
    running = true;
  }

  function arrive() {
    running = false;
    done = true;
    hideAlert();
    play('reward');
    const best = opts.best || 0;
    const medal = !skipped && stars >= BIKE_MEDAL_STARS;
    $('.bk-result').innerHTML = skipped ? 'Pulamos o caminho desta vez. 😉'
      : `Você pegou <b>⭐ ${stars}</b> estrelinha${stars === 1 ? '' : 's'}!${stars > best && best > 0 ? ' Novo recorde! 🏆' : ''}${medal ? '' : ` <small>(com ${BIKE_MEDAL_STARS} ganha uma medalha!)</small>`}`;
    $('.bk-arrive').classList.remove('hidden');
    $('.bk-btn.bk-brake').classList.add('hidden');
    $('.bk-btn.bk-bell').classList.add('hidden');
  }

  let finished = false;
  function finish() {
    if (finished) return;
    finished = true;
    cancelAnimationFrame(raf);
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
    else if (what === 'bell') ring();
    else if (what === 'skip') {
      ev.stopPropagation();
      if (done) return;
      play('whoosh');
      skipped = true;
      done = true;
      dist = FINISH - BIKE_X;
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
