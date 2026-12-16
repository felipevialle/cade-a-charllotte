// Viagens: o mapa dos lugares e a viagem animada (de carro) entre eles.
// A viagem de verdade leva horas; aqui é tudo acelerado (a mais longa dura uns 10 segundos).
import { avatarSVG } from './avatar.js';
import { capySVG } from './beach.js';
import { CATS, catPortrait } from './cats.js';

const r = (x, y, w, h, f, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''} fill="${f}" ${extra}/>`;
const c = (cx, cy, rad, f, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${f}" ${extra}/>`;
const e = (cx, cy, rx, ry, f, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const p = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const line = (d, col, w = 2, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const T = (x, y, s, size, fill, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="middle" font-family="Fredoka, Arial Rounded MT Bold, Arial, sans-serif" font-weight="700" ${extra}>${s}</text>`;
const rng = (seed) => { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };

// ---------- destinos ----------
export const DESTINOS = {
  casa: { id: 'casa', name: 'Nossa casa', icon: '🏠', x: 560, y: 236, hours: 0, open: true },
  // pertinho de casa, em Botafogo: vai de bike, com ela na garupa (minijogo em bike.js)
  lucia: { id: 'lucia', name: 'Casa da Lúcia', sub: 'Botafogo · Rio', icon: '🏢', x: 452, y: 258, hours: 0.33, mins: 20, how: 'bike', open: true },
  praia: { id: 'praia', name: 'Casa de Praia', sub: 'Frade · Angra dos Reis', icon: '🏖️', x: 318, y: 312, hours: 4, how: 'carro', open: true },
  silvana: { id: 'silvana', name: 'Casa da vó Silvana', sub: 'Piratininga · Niterói', icon: '🏡', x: 742, y: 226, hours: 1, how: 'carro', open: false },
  rosanne: { id: 'rosanne', name: 'Casa da vó Rosanne', sub: 'Brasília', icon: '🏡', x: 250, y: 92, hours: 2, how: 'avião', open: false },
  vila: { id: 'vila', name: 'Vila das Abóboras', sub: 'um lugar mágico', icon: '🎃', x: 700, y: 74, hours: 0, how: 'magia', open: false },
  // v5.25: lá no alto do mapa, no gelo: a Fábrica de Brinquedos do Polo Norte (vai sacudindo o globo de neve, em fabrica-tarefas.js)
  fabrica: { id: 'fabrica', name: 'Fábrica de Brinquedos', sub: 'Polo Norte', icon: '🎁', x: 448, y: 40, hours: 0, how: 'globo', open: true },
};
// 8 segundos de jogo para cada hora de viagem de verdade (Casa de Praia: 4h = 32 s)
export const SECONDS_PER_HOUR = 8;
export const tripSeconds = (hours) => Math.max(4, hours * SECONDS_PER_HOUR);
const howIcon = (d) => (d.how === 'avião' ? '✈️' : d.how === 'bike' ? '🚲' : '🚗');

// ---------- mapa ----------
// opts: { vila: { open, ready, sub } } (a Vila depende do progresso da criança)
export function travelMapSVG(current, opts = {}) {
  const R = rng(7);
  let trees = '';
  for (let i = 0; i < 46; i++) {
    const x = 20 + R() * 760;
    const y = 20 + R() * 260;
    if (y > 190 + x * 0.12 && x > 420) continue;
    trees += c(x.toFixed(0), y.toFixed(0), 5 + R() * 4, R() < 0.5 ? '#4FA85A' : '#5DB866');
  }
  const coast = 'M800 214 Q760 236 724 246 Q700 262 690 284 Q676 300 650 296 Q636 270 612 266 Q600 284 584 290 Q548 300 520 318 Q470 334 430 332 Q392 334 366 344 Q330 356 300 376 Q262 398 228 420';
  const land = `M0 0 L800 0 L${coast.slice(1)} L0 420 Z`;
  const hills = [[80, 160, 90], [180, 120, 70], [360, 150, 110], [470, 120, 80], [620, 150, 90], [130, 300, 80], [420, 250, 90]]
    .map(([x, y, w]) => p(`M${x - w} ${y} Q${x} ${y - w * 0.8} ${x + w} ${y} Z`, '#3E9150', 'opacity=".45"')).join('');
  const waves = [[620, 360], [700, 330], [520, 390], [740, 390], [430, 400]].map(([x, y]) => line(`M${x} ${y} q8 -6 16 0 q8 6 16 0`, '#FFFFFF', 2.4, 'opacity=".7"')).join('');
  const roadPraia = line('M560 252 Q520 300 450 316 Q380 326 330 318', '#FFFFFF', 5, 'stroke-dasharray="2 9" opacity=".95"');
  const roadSilvana = line('M584 246 Q636 292 688 262 Q712 246 736 232', '#FFFFFF', 5, 'stroke-dasharray="2 9" opacity=".95"');
  const bridge = line('M604 266 L664 276', '#B8C6D3', 7, 'opacity=".9"');
  const roadLucia = line('M536 244 Q500 262 476 260', '#FFFFFF', 4, 'stroke-dasharray="2 7" opacity=".95"');
  const planePath = line('M548 222 Q420 40 262 86', '#FFFFFF', 3.4, 'stroke-dasharray="1 10" opacity=".95"');
  const plane = `<g transform="translate(339 77) rotate(-18)">${T(0, 10, '✈️', 26, '#fff')}</g>`;
  const island = p('M268 400 Q290 384 318 390 Q336 396 326 408 Q300 418 272 412 Z', '#5DB866') + p('M690 330 Q700 322 712 328 Q716 336 704 338 Q692 338 690 330 Z', '#5DB866');
  // ilha mágica nas nuvens (Vila das Abóboras) e a trilha de estrelinhas até ela
  const magic = `<g class="tm-magic">${c(700, 74, 78, '#B58CF2', 'opacity=".28"')}${c(700, 74, 52, '#D7B8FF', 'opacity=".3"')}
    ${p('M630 96 L770 96 Q752 136 700 148 Q648 136 630 96 Z', '#6B4E8A')}${p('M646 112 L756 112 Q740 132 700 140 Q660 132 646 112 Z', '#55396F')}${p('M630 96 L770 96 L762 88 L638 88 Z', '#5DB866')}
    ${e(620, 100, 30, 11, '#FFFFFF', 'opacity=".95"')}${e(782, 98, 28, 10, '#FFFFFF', 'opacity=".95"')}${e(700, 150, 46, 9, '#FFFFFF', 'opacity=".9"')}
    ${c(614, 62, 12, '#FFF4C2')}${c(620, 58, 10, '#C9A6F5')}${T(780, 132, '✦', 14, '#FFF4C2')}${T(760, 70, '✦', 11, '#FFF4C2')}${T(604, 112, '🦇', 15, '#000')}${T(790, 84, '🦇', 13, '#000')}
    ${line('M566 222 Q620 170 676 118', '#FFD23F', 4, 'stroke-dasharray="1 10" opacity=".95"')}${T(624, 172, '✨', 16, '#000')}</g>`;
  // o Polo Norte (v5.25): gelo no alto do mapa e uma aurora
  const polo = `<g class="tm-polo">${line('M300 30 Q380 4 448 22 Q520 40 600 12', '#7CF0C0', 7, 'opacity=".45"')}${line('M310 44 Q392 18 450 36 Q520 52 590 26', '#B89CFF', 5, 'opacity=".4"')}
    ${p('M330 0 L566 0 L566 16 Q540 30 506 24 Q476 38 446 28 Q414 40 384 26 Q356 34 330 18 Z', '#F4FBFF', 'stroke="#D6E8F5" stroke-width="2"')}
    ${T(356, 18, '❄', 13, '#9CC7EE')}${T(546, 16, '❄', 12, '#9CC7EE')}${T(520, 62, '✦', 11, '#FFFFFF')}</g>`;
  const pins = Object.values(DESTINOS).map((d) => {
    const here = d.id === current;
    const o = opts[d.id] || {};
    const open = o.open != null ? o.open : d.open;
    const attrs = here ? 'class="tm-pin here"' : open ? `class="tm-pin${o.ready ? ' ready' : ''}" data-answer="${d.id}"` : `class="tm-pin locked" data-locked-pin="${d.id}"`;
    const below = d.id !== 'vila' && (d.y < 150 || d.id === 'casa');
    const ly = below ? d.y + 46 : d.y - 66;
    const sub = o.sub || (d.how === 'globo' ? '❄️ globo de neve' : d.how === 'magia' ? `🪄 mágica${open ? '' : ' · 🔒'}` : d.hours ? `${howIcon(d)} ${d.mins ? `${d.mins} min` : `${d.hours}h`}${open ? '' : ' · 🔒'}` : '');
    const w = Math.max(116, d.name.length * 9.2 + 24);
    const lx = Math.max(w / 2 + 6, Math.min(800 - w / 2 - 6, d.x));
    return `<g ${attrs}>
      ${c(d.x, d.y, 26, here ? '#FFE66D' : '#FFFFFF', `stroke="${here ? '#E0A800' : open ? (d.how === 'magia' ? '#8E5CD8' : d.how === 'globo' ? '#2E7BD6' : '#D9263D') : '#9AA7B4'}" stroke-width="4"`)}
      ${T(d.x, d.y + 10, d.icon, 26, '#000')}
      ${open ? '' : `${c(d.x + 20, d.y - 20, 11, '#9AA7B4')}${T(d.x + 20, d.y - 15, '🔒', 13, '#fff')}`}
      ${r(lx - w / 2, ly, w, sub || here ? 40 : 26, '#FFFFFF', 12, 'stroke="#E9DED0" stroke-width="2" opacity=".96"')}
      ${T(lx, ly + 18, d.name, 15, '#3B2A2A')}
      ${here ? T(lx, ly + 34, '📍 você está aqui', 11.5, '#D9263D') : sub ? T(lx, ly + 34, sub, 11.5, '#6B5A50') : ''}
      ${o.novo && !here ? `<g transform="translate(${d.x - 34} ${d.y + 26}) rotate(-10)">${r(-22, -10, 44, 19, '#D9263D', 7, 'stroke="#fff" stroke-width="2"')}${T(0, 5, 'NOVO', 12, '#FFFFFF')}</g>` : ''}
      ${c(d.x, d.y, 44, '#fff', 'fill-opacity="0"')}
    </g>`;
  }).join('');
  return `<svg class="travel-map" viewBox="0 0 800 420" preserveAspectRatio="xMidYMid meet">
    ${r(0, 0, 800, 420, '#7CC8F0')}${waves}${p(land, '#7BC96F')}${hills}${trees}${island}
    ${line(coast, '#F2E3B3', 6, 'opacity=".8"')}
    ${polo}${roadPraia}${bridge}${roadSilvana}${roadLucia}${planePath}${plane}${magic}
    ${T(700, 404, 'Oceano Atlântico', 15, '#FFFFFF', 'opacity=".85"')}
    ${pins}
  </svg>`;
}

// ---------- paisagem da viagem ----------
function cowSVG(x, y, s) {
  return `<g transform="translate(${x} ${y}) scale(${s})">${e(0, -26, 30, 17, '#FFFFFF')}${e(-10, -30, 9, 7, '#2A2A30')}${e(12, -22, 8, 6, '#2A2A30')}
    ${r(-22, -14, 7, 16, '#FFFFFF', 3)}${r(-8, -14, 7, 16, '#FFFFFF', 3)}${r(8, -14, 7, 16, '#FFFFFF', 3)}${r(18, -14, 7, 16, '#FFFFFF', 3)}
    ${e(34, -36, 13, 10, '#FFFFFF')}${e(42, -32, 8, 6, '#F7B6CF')}${c(32, -40, 2, '#222')}${p('M26 -46 L22 -54 L30 -47 Z', '#E9E0D0')}${line('M-30 -30 Q-38 -24 -36 -14', '#FFFFFF', 3)}</g>`;
}
function boatSVG(x, y, s, col = '#FFFFFF') {
  return `<g transform="translate(${x} ${y}) scale(${s})">${p('M-46 -10 L46 -10 L36 6 L-38 6 Z', col)}${r(-22, -26, 40, 16, '#FFFFFF', 4, 'stroke="#D6E4EE" stroke-width="1.5"')}
    ${r(-16, -22, 10, 7, '#5DADE2', 2)}${r(-2, -22, 10, 7, '#5DADE2', 2)}${line('M-38 4 L36 4', '#2E5BD6', 3)}</g>`;
}
function sailSVG(x, y, s) {
  return `<g transform="translate(${x} ${y}) scale(${s})">${p('M-26 0 L26 0 L20 10 L-20 10 Z', '#D9263D')}${line('M0 0 L0 -56', '#8C5A3C', 2.4)}${p('M2 -54 L28 -6 L2 -6 Z', '#FFFFFF')}${p('M-2 -46 L-22 -6 L-2 -6 Z', '#FFE3B3')}</g>`;
}
function palmSVG(x, y, s) {
  const leaf = (a) => `<path d="M0 0 Q22 -14 46 4 Q22 -4 0 0 Z" fill="#3FA66B" transform="rotate(${a})"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">${line('M0 0 Q-6 -60 6 -120', '#A0703F', 9)}${line('M-3 -30 L5 -32 M-4 -60 L5 -62 M0 -90 L8 -92', '#7E5530', 2)}
    <g transform="translate(6 -120)">${[-160, -120, -70, -20, 20, 200].map(leaf).join('')}${c(-3, 4, 5, '#7E5530')}${c(6, 6, 5, '#7E5530')}</g></g>`;
}
function treeSVG(x, y, s) {
  return `<g transform="translate(${x} ${y}) scale(${s})">${r(-5, -30, 10, 30, '#8C5A3C', 3)}${c(0, -48, 26, '#4FA85A')}${c(-16, -36, 16, '#5DB866')}${c(16, -38, 17, '#3FA66B')}</g>`;
}
function buildingSVG(x, w, h, col, R) {
  let s = r(x, 430 - h, w, h, col, 4);
  for (let yy = 430 - h + 14; yy < 412; yy += 22) for (let xx = x + 10; xx < x + w - 16; xx += 22) s += r(xx, yy, 12, 12, R() < 0.3 ? '#FFE9A8' : '#CFE8F7', 2);
  return s;
}

function thing(kind, svg, x, y) {
  return `<g class="tr-thing" data-kind="${kind}">${svg}${c(x, y, 46, '#fff', 'fill-opacity="0"')}</g>`;
}

// faixa de paisagem: u = 0 (saída) → 1 (chegada)
function stripSVG(toBeach, R, MID) {
  const at = (u) => 550 + u * MID; // posição na camada do meio que fica no centro da tela em u
  const section = (u) => {
    const uu = toBeach ? u : 1 - u;
    return uu < 0.24 ? 'city' : uu < 0.56 ? 'hills' : 'coast';
  };
  let back = '';
  let mid = '';
  // chão de fundo de cada trecho
  for (let x = -200; x < MID + 1400; x += 100) {
    const u = Math.max(0, Math.min(1, (x - 550) / MID));
    const sec = section(u);
    if (sec === 'coast') back += r(x, 300, 101, 100, '#4FB3D9') + (R() < 0.4 ? line(`M${x + 20} ${330 + R() * 50} q8 -5 16 0 q8 5 16 0`, '#FFFFFF', 2.2, 'opacity=".7"') : '');
    else back += p(`M${x} 430 L${x} ${330 + (sec === 'city' ? 40 : 10 * Math.sin(x / 90))} Q${x + 50} ${300 + (sec === 'city' ? 40 : 24 * Math.cos(x / 130))} ${x + 101} ${330 + (sec === 'city' ? 40 : 10 * Math.sin((x + 100) / 90))} L${x + 101} 430 Z`, sec === 'city' ? '#9FD08F' : '#7BC96F');
    if (sec === 'coast') back += r(x, 398, 101, 32, '#8ED36F');
  }
  let x = 0;
  while (x < MID + 1300) {
    const u = Math.max(0, Math.min(1, (x - 550) / MID));
    const sec = section(u);
    if (sec === 'city') {
      const w = 70 + R() * 70;
      mid += buildingSVG(x, w, 90 + R() * 130, ['#F4C7A1', '#C9D6E3', '#F7E1A8', '#E8B4C8', '#D4E8D0'][Math.floor(R() * 5)], R);
      x += w + 8 + R() * 20;
    } else if (sec === 'hills') {
      const k = R();
      if (k < 0.32) mid += thing('cow', cowSVG(x, 404 + R() * 14, 0.9), x + 8, 380);
      else if (k < 0.7) mid += treeSVG(x, 404 + R() * 10, 0.8 + R() * 0.4);
      else mid += treeSVG(x, 396, 0.6);
      x += 110 + R() * 90;
    } else {
      const k = R();
      if (k < 0.3) mid += thing('boat', R() < 0.5 ? boatSVG(x, 352 + R() * 30, 0.8) : sailSVG(x, 364 + R() * 20, 0.9), x, 340);
      else if (k < 0.55) mid += thing('capy', capySVG({ x, y: 424, s: 0.48, dir: R() < 0.5 ? 1 : -1, baby: R() < 0.3 }), x, 400);
      else mid += palmSVG(x, 428, 0.7 + R() * 0.3);
      x += 120 + R() * 90;
    }
  }
  return { back, mid };
}

function nearSVG(toBeach, R, NEAR) {
  let s = '';
  for (let x = 0; x < NEAR + 1200; x += 140 + R() * 60) {
    const u = Math.max(0, Math.min(1, (x - 550) / NEAR));
    const uu = toBeach ? u : 1 - u;
    if (uu > 0.56 && R() < 0.5) s += palmSVG(x, 436, 0.9 + R() * 0.3);
    else s += r(x, 404, 6, 34, '#FFFFFF', 2) + r(x, 404, 6, 8, '#D9263D', 2);
  }
  // placas
  const sign = (x, text, col = '#2FA35F') => `<g>${r(x - 4, 360, 8, 76, '#9AA7B4', 3)}${r(x - 90, 326, 180, 44, col, 8, 'stroke="#FFFFFF" stroke-width="4"')}${T(x, 355, text, 19, '#FFFFFF')}</g>`;
  s += sign(550 + 0.3 * NEAR, toBeach ? 'Rio-Santos →' : 'Rio →');
  s += sign(550 + 0.62 * NEAR, toBeach ? 'Angra dos Reis 🌴' : 'Mangaratiba');
  s += sign(550 + 0.985 * NEAR, toBeach ? 'Bem-vindos ao Frade!' : 'Chegamos em casa! 🏠', '#D9263D');
  s += sign(550 + 0.15 * NEAR, toBeach ? 'Praias →' : 'Rio →', '#2E8CB8');
  s += sign(550 + 0.8 * NEAR, toBeach ? 'Frade · 15 km' : 'Rio · 60 km');
  return s;
}

// túnel na serra, no meio da viagem: escurece tudo (até o carro) enquanto ela passa por dentro
function tunnelSVG(NEAR) {
  const x0 = Math.round(550 + 0.5 * NEAR);
  const len = 1100;
  const x1 = x0 + len;
  let lamps = '';
  for (let x = x0 + 60; x < x1 - 30; x += 110) lamps += e(x, 312, 14, 5, '#FFE066') + e(x, 318, 34, 10, '#FFE066', 'opacity=".25"');
  const arch = (x) => `${p(`M${x - 70} 560 L${x - 70} 330 Q${x - 70} 250 ${x} 250 Q${x + 70} 250 ${x + 70} 330 L${x + 70} 560 L${x + 46} 560 L${x + 46} 334 Q${x + 46} 274 ${x} 274 Q${x - 46} 274 ${x - 46} 334 L${x - 46} 560 Z`, '#9AA1AA')}`;
  return `${p(`M${x0 - 260} 300 Q${x0 - 160} 70 ${x0 + 120} 90 Q${x0 + 420} 20 ${x0 + 700} 80 Q${x1 + 100} 60 ${x1 + 260} 300 Z`, '#5E8A5A')}
    ${p(`M${x0 - 160} 300 Q${x0 + 200} 150 ${x0 + 520} 170 Q${x1 - 100} 150 ${x1 + 160} 300 Z`, '#6E9C68')}
    ${r(x0, 274, len, 300, '#24232B', 0, 'opacity=".95"')}${lamps}${arch(x0)}${arch(x1)}
    ${r(x0 - 70, 236, 140, 22, '#7E858F', 4)}`;
}

// o carro da família (v5.9): um SUV quadradão, de teto preto e farol redondo, de lado e indo para a direita.
// opts: cats (a Cereja e a Amora na janela de trás), luggage (malas no rack do teto), body (cor da lataria).
export function carSVG(look, { cats = true, luggage = true, body = '#3FA7D6', dark = '#2E8CB8' } = {}) {
  const ink = '#1E1F24';
  const kid = `<g clip-path="url(#trWinB)"><g transform="translate(506 494) scale(.38)">${avatarSVG(look, { hit: false })}</g></g>`;
  // o pai dirigindo (camiseta verde)
  const dad = `<g clip-path="url(#trWinF)">${r(578, 434, 38, 30, '#4E9A50', 11)}${c(598, 420, 15, '#E8B48C')}${p('M583 418 Q584 402 599 402 Q614 402 614 416 Q606 408 598 412 Q590 408 583 418 Z', '#4A3426')}
    ${e(588, 421, 3, 4.5, '#D9A07A')}${p('M612 416 Q619 421 612 425 Z', '#D9A07A')}${c(605, 418, 1.8, '#2A1A10')}${line('M602 413 L608 412', '#4A3426', 1.6)}${line('M604 428 Q608 430 611 427', '#8A4A3A', 1.4)}
    ${e(630, 430, 3.5, 13, 'none', 'stroke="#2A2A30" stroke-width="3.5" transform="rotate(-16 630 430)"')}${c(625, 436, 4, '#E8B48C')}</g>`;
  // as gatinhas no banco de trás: o desenho do jogo, nunca emoji
  const pc = (cat, x) => catPortrait(cat).replace('<svg ', `<svg x="${x}" y="414" width="30" height="36" `);
  const catWin = cats ? `<g clip-path="url(#trWinT)">${pc(CATS.find((k) => k.id === 'cereja'), 410)}${pc(CATS.find((k) => k.id === 'amora'), 432)}</g>` : '';
  const wheel = (x) => `<g class="tr-wheel" data-x="${x}">${c(x, 496, 26, '#2A2A30')}${c(x, 496, 15, '#C9D1DA')}${c(x, 496, 5, '#8A96A3')}${r(x - 2, 482, 4, 28, '#9AA7B4', 1)}${r(x - 14, 494, 28, 4, '#9AA7B4', 1)}</g>`;
  const arch = (x) => p(`M${x - 38} 494 L${x - 36} 484 Q${x - 30} 456 ${x} 454 Q${x + 30} 456 ${x + 36} 484 L${x + 38} 494 Z`, ink);
  const bags = luggage ? `${r(446, 362, 60, 22, '#F2C14E', 5)}${line('M452 373 L500 373', '#D9A400', 2)}${r(512, 366, 50, 18, '#E06C5A', 5)}` : '';
  return `<g class="tr-car"><g class="tr-bob">
    <defs><clipPath id="trWinB"><path d="M468 448 L468 400 L544 400 L544 448 Z"/></clipPath>
      <clipPath id="trWinF"><path d="M552 448 L552 400 L628 400 Q636 400 640 406 L660 448 Z"/></clipPath>
      <clipPath id="trWinT"><path d="M408 448 L408 406 Q408 400 414 400 L460 400 L460 448 Z"/></clipPath></defs>
    ${e(556, 520, 180, 6, '#000', 'opacity=".18"')}
    ${bags}${r(420, 382, 206, 5, ink, 2)}${r(428, 384, 6, 8, ink, 1)}${r(612, 384, 6, 8, ink, 1)}
    ${p('M398 486 L396 410 Q396 392 414 390 L630 390 Q642 390 648 398 L674 448 L702 452 Q716 454 716 468 L716 484 Q716 494 706 494 L406 494 Q398 494 398 486 Z', body)}
    ${p('M398 468 L716 468 L716 484 Q716 494 706 494 L406 494 Q398 494 398 486 Z', dark)}
    ${r(404, 388, 238, 10, ink, 5)}
    ${p('M408 448 L408 406 Q408 400 414 400 L460 400 L460 448 Z', '#CFEAFB')}${r(468, 400, 76, 48, '#CFEAFB', 3)}${p('M552 448 L552 400 L628 400 Q636 400 640 406 L660 448 Z', '#CFEAFB')}
    ${catWin}${kid}${dad}
    ${r(460, 398, 8, 52, ink)}${r(544, 398, 8, 52, ink)}${line('M640 402 L662 450', ink, 4)}
    ${line('M548 452 L548 490 M464 452 L464 490', dark, 2.4)}${r(522, 458, 16, 4, ink, 2)}${r(604, 458, 16, 4, ink, 2)}
    ${p('M640 420 L654 414 Q660 414 660 420 L658 428 L642 428 Z', ink)}
    ${r(404, 480, 300, 14, ink, 4)}${arch(462)}${arch(652)}${r(690, 474, 28, 20, ink, 6)}${r(392, 472, 18, 22, ink, 5)}
    ${c(704, 462, 9, '#FFF4C2', `stroke="${ink}" stroke-width="3"`)}${r(712, 466, 5, 8, ink, 1)}${r(396, 418, 8, 24, '#E8453C', 3)}
  </g>${wheel(462)}${wheel(652)}</g>`;
}

// ---------- portal de abóbora (para a Vila e de volta) ----------
/** Mostra o portal e a criança sendo sugada. Devolve uma Promise com close(): chame depois de trocar de lugar. */
export function runPortal({ look, play }) {
  const R = rng(91);
  const cols = ['#FF8C1A', '#B58CF2', '#FFD23F', '#8E5CD8', '#FF6B3D', '#C9A6F5'];
  let rings = '';
  for (let i = 0; i < 6; i++) {
    rings += `<g class="pt-ring" style="animation-duration:${(1.1 + i * 0.32).toFixed(2)}s;animation-direction:${i % 2 ? 'reverse' : 'normal'}">` +
      `<circle cx="550" cy="270" r="${44 + i * 27}" fill="none" stroke="${cols[i]}" stroke-width="${12 - i}" stroke-dasharray="${70 + i * 24} ${34 + i * 12}" stroke-linecap="round" opacity="${(0.95 - i * 0.1).toFixed(2)}"/></g>`;
  }
  let stars = '';
  for (let i = 0; i < 34; i++) stars += `<circle class="pt-star" cx="${(R() * 1100).toFixed(0)}" cy="${(R() * 540).toFixed(0)}" r="${(1.2 + R() * 2.4).toFixed(1)}" fill="#FFF4C2" style="animation-delay:${(R() * 2).toFixed(2)}s"/>`;
  let bats = '';
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.3;
    bats += `<text class="pt-bat" x="550" y="282" font-size="30" text-anchor="middle" style="--dx:${(Math.cos(a) * 620).toFixed(0)}px;--dy:${(Math.sin(a) * 340).toFixed(0)}px;animation-delay:${(0.5 + i * 0.08).toFixed(2)}s">🦇</text>`;
  }
  const el = document.createElement('div');
  el.className = 'portal';
  el.innerHTML = `<svg class="pt-svg" viewBox="0 0 1100 540" preserveAspectRatio="xMidYMid slice">
      ${stars}
      <g class="pt-portal">${c(550, 270, 210, '#8E5CD8', 'opacity=".18"')}${c(550, 270, 120, '#FF8C1A', 'opacity=".22"')}${rings}${c(550, 270, 34, '#FFE9A8')}${c(550, 270, 20, '#FFFFFF')}</g>
      <g class="pt-kid"><g transform="translate(550 470) scale(.95)">${avatarSVG(look, { hit: false })}</g></g>
      ${bats}
    </svg>
    <div class="pt-words">✨ Abóbora, abóbora, me leva! ✨</div>
    <div class="pt-flash"></div>`;
  document.getElementById('app').appendChild(el);
  play('magic');
  setTimeout(() => play('whoosh'), 650);
  setTimeout(() => play('bones'), 1500);
  return new Promise((resolve) => {
    setTimeout(() => resolve(() => {
      el.classList.add('bye');
      setTimeout(() => el.remove(), 600);
    }), 2300);
  });
}

// respostas do pai: começo, meio e fim da viagem
const ASK_START = ['Acabamos de sair! 😄', 'Ainda falta bastante!', 'Vamos contar as vaquinhas?', 'Põe uma música no rádio!'];
const ASK_MID = ['Ainda não! 😄', 'Só mais três músicas!', 'Olha que paisagem bonita!', 'Conta as capivaras pela janela!', 'Já, já!', 'Paciência, filhota! 😉', 'Falta menos do que antes!', 'Quem achar um barco primeiro ganha!'];
const ASK_END = ['Falta pouquinho!', 'Quase lá!', 'Já dá para ver o mar!', 'Estamos chegando! 🎉'];
const RADIO = ['jingle', 'deck', 'wewish', 'joy', 'godrest', 'hark', 'noel'];

/**
 * Viagem animada. opts: { to, from, look, play, playSong, stopSong, SONG_BOOK }
 * Devolve uma Promise com { counts } quando a criança desce do carro.
 */
export function runTrip(opts) {
  const { to, look, play, playSong, stopSong, SONG_BOOK } = opts;
  const toBeach = to === 'praia';
  const dest = DESTINOS[to];
  const hours = toBeach ? DESTINOS.praia.hours : DESTINOS[opts.from].hours || 4;
  const D = tripSeconds(hours);
  const R = rng(toBeach ? 41 : 43);
  // as camadas andam mais quanto mais longa for a viagem (a velocidade fica parecida)
  const MID = Math.round(300 * D);
  const NEAR = Math.round(500 * D);
  const FAR = Math.round(90 * D);
  const CLOUD = Math.round(26 * D);
  const { back, mid } = stripSVG(toBeach, R, MID);
  const near = nearSVG(toBeach, R, NEAR);
  const tunnel = tunnelSVG(NEAR);
  let far = '';
  for (let x = -100; x < FAR + 1400; x += 220) far += p(`M${x} 330 Q${x + 110} ${190 + (x % 3) * 30} ${x + 230} 330 Z`, '#9DBBD0');
  for (let x = -40; x < FAR + 1400; x += 170) far += p(`M${x} 330 Q${x + 85} ${240 + (x % 4) * 14} ${x + 180} 330 Z`, '#86A9C2');
  let clouds = '';
  for (let x = 0; x < CLOUD + 1500; x += 260) clouds += `<g opacity=".95">${e(x + 60, 70 + (x % 3) * 26, 46, 18, '#FFFFFF')}${e(x + 90, 58 + (x % 3) * 26, 30, 18, '#FFFFFF')}</g>`;

  const el = document.createElement('div');
  el.className = 'trip';
  el.innerHTML = `<svg class="trip-svg" viewBox="0 0 1100 540" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id="trSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FD0F5"/><stop offset="1" stop-color="#DDF2FF"/></linearGradient></defs>
      ${r(0, 0, 1100, 540, 'url(#trSky)')}${c(940, 86, 40, '#FFE66D')}${c(940, 86, 56, '#FFE66D', 'opacity=".25"')}
      <g class="tr-clouds">${clouds}</g><g transform="translate(0 -78)"><g class="tr-far">${far}</g><g class="tr-mid">${back}${mid}</g>
      ${r(0, 430, 1100, 120, '#6E7378')}${r(0, 430, 1100, 6, '#F2F2F2')}${r(0, 522, 1100, 6, '#F2F2F2')}
      <path class="tr-dash" d="M-200 478 L1300 478" stroke="#FFE066" stroke-width="6" stroke-dasharray="46 40" fill="none"/>
      <g class="tr-near">${near}</g>
      ${carSVG(look)}
      <g class="tr-tunnel">${tunnel}</g>
      ${r(0, 528, 1100, 220, toBeach ? '#8ED36F' : '#9FD08F')}${line('M0 560 L1100 560', '#7BC06A', 4, 'opacity=".5"')}</g>
    </svg>
    <div class="trip-top"><span class="trip-clock"></span><span class="trip-count"></span></div>
    <div class="trip-say hidden"></div>
    <div class="trip-nap"><span>💤</span></div>
    <div class="trip-btns">
      <button class="big-btn gold" data-t="ask">🙋 Já chegamos?</button>
      <button class="big-btn blue" data-t="radio">📻 Rádio</button>
      <button class="big-btn grey" data-t="nap">😴 Cochilar</button>
    </div>
    <div class="trip-arrive hidden"><div class="trip-arrive-card"><div class="ta-icon">${dest.icon}</div><h2>Chegamos${toBeach ? ' na Casa de Praia' : to === 'lucia' ? ' na casa da Lúcia' : ' em casa'}!</h2>
      <p>${toBeach ? 'Sol, mar, capivaras e sorvete! A Cereja e a Amora vieram junto. 🐾' : to === 'lucia' ? 'A Cereja e a Amora ficaram em casa: o Tomás ainda é muito pequenininho para gatinhos. 🐾' : 'Que viagem boa! A Cereja e a Amora já estão correndo pela casa. 🐾'}</p>
      <button class="big-btn red" data-t="out">🚪 Descer do carro</button></div></div>`;
  document.getElementById('app').appendChild(el);
  const $ = (s) => el.querySelector(s);
  const layers = { clouds: $('.tr-clouds'), far: $('.tr-far'), mid: $('.tr-mid'), near: $('.tr-near'), dash: $('.tr-dash'), bob: $('.tr-bob'), tunnel: $('.tr-tunnel') };
  const wheels = [...el.querySelectorAll('.tr-wheel')];
  const counts = { cow: 0, capy: 0, boat: 0 };
  const clock = $('.trip-clock');
  const countEl = $('.trip-count');
  const say = $('.trip-say');
  let sayTimer = 0;
  let radioN = -1;
  let t0 = performance.now();
  let k = 0;
  let raf = 0;
  let done = false;
  let resolveFn;

  const fmt = (h) => {
    const mins = Math.max(0, Math.round((h * 60) / 10) * 10);
    return mins >= 60 ? `${Math.floor(mins / 60)}h${String(mins % 60).padStart(2, '0')}` : `${mins} min`;
  };
  const showCounts = () => {
    countEl.innerHTML = `🐄 ${counts.cow} · <span class="capy-ico">capivaras</span> ${counts.capy} · ⛵ ${counts.boat}`;
  };
  showCounts();
  const speak = (txt) => {
    clearTimeout(sayTimer);
    say.textContent = txt;
    say.classList.remove('hidden');
    sayTimer = setTimeout(() => say.classList.add('hidden'), 2200);
  };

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
    layers.tunnel.setAttribute('transform', `translate(${(-k * NEAR).toFixed(1)} 0)`);
    layers.dash.setAttribute('stroke-dashoffset', (k * NEAR).toFixed(1));
    layers.bob.setAttribute('transform', `translate(0 ${(Math.sin(now / 70) * 1.4).toFixed(2)})`);
    const ang = ((k * NEAR) / (2 * Math.PI * 24)) * 360;
    wheels.forEach((w) => w.setAttribute('transform', `rotate(${ang.toFixed(0)} ${w.dataset.x} 496)`));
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
    r0({ counts });
  }

  el.addEventListener('pointerdown', (ev) => {
    const th = ev.target.closest && ev.target.closest('.tr-thing');
    if (th && !th.classList.contains('got')) {
      th.classList.add('got');
      const kind = th.dataset.kind;
      counts[kind] += 1;
      showCounts();
      play(kind === 'cow' ? 'boing' : kind === 'boat' ? 'splash' : 'pop');
      const lab = document.createElement('div');
      lab.className = 'trip-plus';
      lab.textContent = `+1 ${kind === 'cow' ? '🐄' : kind === 'boat' ? '⛵' : '🐾'}`;
      lab.style.left = `${ev.clientX}px`;
      lab.style.top = `${ev.clientY}px`;
      el.appendChild(lab);
      setTimeout(() => lab.remove(), 1000);
    }
  });
  el.querySelectorAll('[data-t]').forEach((b) => b.addEventListener('click', () => {
    const what = b.dataset.t;
    if (what === 'ask') {
      play('tap');
      const list = k < 0.25 ? ASK_START : k < 0.82 ? ASK_MID : ASK_END;
      speak(`Papai: ${list[Math.floor(Math.random() * list.length)]}`);
    } else if (what === 'radio') {
      radioN = (radioN + 1) % RADIO.length;
      const id = RADIO[radioN];
      playSong(id, { gain: 0.07 });
      speak(`📻 ${SONG_BOOK[id].name}`);
    } else if (what === 'nap') {
      if (done || el.classList.contains('napping')) return;
      play('yawn');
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
