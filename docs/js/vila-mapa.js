// Mapa de cima da Vila das Abóboras (v5.15): a ilha mágica vista lá do alto, flutuando nas nuvens.
// Ela toca num lugar, o avatar anda pela trilha de estrelinhas até lá e aparece "Entrar". Aí a câmera mergulha no lugar.
// Desenho próprio do jogo (ilha roxa de noite nas nuvens). Só o jeito de andar pelo mapa lembra os jogos de "mapa do mundo".
import { avatarSVG } from './avatar.js';
import { ossinhoHead } from './ossinho.js';

const W = 1100;
const H = 540;
const r = (x, y, w, h, f, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''} fill="${f}" ${extra}/>`;
const c = (cx, cy, rad, f, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${f}" ${extra}/>`;
const e = (cx, cy, rx, ry, f, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const p = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const line = (d, col, w = 2, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const T = (x, y, s, size, fill, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="middle" font-family="Arial Rounded MT Bold, Arial, sans-serif" font-weight="700" ${extra}>${s}</text>`;
function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

// os lugares do mapa. room = cômodo da cena; coreto abre direto o xilofone; portal = viajar
export const VPOINTS = {
  portal: { id: 'portal', x: 170, y: 352, name: 'Portal de Abóbora', icon: '🌀', sub: 'Voltar para casa ou viajar' },
  praca: { id: 'praca', x: 420, y: 326, name: 'Praça das Abóboras', icon: '🎃', room: 7, sub: 'A casa do Ossinho e a abóbora gigante' },
  oficina: { id: 'oficina', x: 568, y: 180, name: 'Oficina do Ossinho', icon: '🛠️', room: 22, sub: 'Onde ele faz brinquedos e anota tudo do Natal' },
  coreto: { id: 'coreto', x: 702, y: 388, name: 'Coreto da Banda', icon: '🦴', sub: 'Toque o xilofone de ossinhos!' },
  morro: { id: 'morro', x: 886, y: 244, name: 'Morro Caracol', icon: '⛰️', room: 23, sub: 'O escorregador de gelo em caracol' },
};
// trilhas (curvas com um ponto de controle)
export const VEDGES = [
  { a: 'portal', b: 'praca', cx: 290, cy: 412 },
  { a: 'praca', b: 'oficina', cx: 452, cy: 232 },
  { a: 'praca', b: 'coreto', cx: 560, cy: 432 },
  { a: 'oficina', b: 'morro', cx: 742, cy: 134 },
];
export const pointOfRoom = (room) => Object.values(VPOINTS).find((v) => v.room === room) || VPOINTS.praca;

const qp = (E, t) => {
  const A = VPOINTS[E.a];
  const B = VPOINTS[E.b];
  const u = 1 - t;
  return { x: u * u * A.x + 2 * u * t * E.cx + t * t * B.x, y: u * u * A.y + 2 * u * t * E.cy + t * t * B.y };
};
// pontos igualmente espaçados ao longo da trilha
function edgePts(E, step = 24) {
  const raw = [];
  for (let i = 0; i <= 120; i++) raw.push(qp(E, i / 120));
  const out = [raw[0]];
  let acc = 0;
  for (let i = 1; i < raw.length; i++) {
    acc += Math.hypot(raw[i].x - raw[i - 1].x, raw[i].y - raw[i - 1].y);
    if (acc >= step) { out.push(raw[i]); acc = 0; }
  }
  return { raw, dots: out };
}

// caminho de um lugar até outro (pelas trilhas abertas)
function route(from, to, isOpen) {
  const prev = { [from]: null };
  const q = [from];
  while (q.length) {
    const n = q.shift();
    if (n === to) break;
    VEDGES.forEach((E) => {
      const m = E.a === n ? E.b : E.b === n ? E.a : null;
      if (m && !(m in prev) && isOpen(m)) { prev[m] = n; q.push(m); }
    });
  }
  if (!(to in prev)) return null;
  const path = [];
  for (let n = to; n; n = prev[n]) path.unshift(n);
  return path;
}

function islandArt() {
  const R = rng(5150);
  let stars = '';
  for (let i = 0; i < 70; i++) stars += c((R() * W).toFixed(0), (R() * H).toFixed(0), (0.7 + R() * 1.7).toFixed(1), '#FFF6C9', `opacity="${(0.35 + R() * 0.6).toFixed(2)}" class="${i % 5 ? '' : 'vm-tw'}"`);
  const cloud = (x, y, s, col) => `<g transform="translate(${x} ${y}) scale(${s})">${e(0, 0, 70, 22, col)}${e(-40, 6, 44, 16, col)}${e(44, 4, 50, 18, col)}${e(10, -14, 40, 18, col)}</g>`;
  const back = [[120, 500, 1.2], [420, 520, 1.5], [760, 512, 1.3], [1010, 480, 1.1], [60, 130, 0.7], [1040, 110, 0.8]].map(([x, y, s]) => cloud(x, y, s, '#4A3D72')).join('');
  const top = 'M96 330 Q84 214 222 170 Q362 122 522 110 Q702 98 862 146 Q1012 196 1014 300 Q1006 418 826 448 Q644 478 422 470 Q206 466 126 422 Q98 396 96 330 Z';
  const under = p('M126 422 Q160 470 260 500 Q420 540 560 536 Q760 528 900 470 Q980 436 1006 360 Q1000 420 826 450 Q644 480 422 472 Q210 468 126 422 Z', '#3A2B5C') +
    p('M300 500 Q420 560 560 556 Q700 552 820 490 Q700 520 560 520 Q420 520 300 500 Z', '#2C2048');
  let deco = '';
  // aboborinhas e arvorezinhas tortas espalhadas
  [[250, 250], [330, 400], [520, 420], [640, 250], [770, 330], [960, 330], [880, 410], [220, 380], [690, 160], [470, 160]].forEach(([x, y], i) => {
    if (i % 2) deco += e(x - 5, y, 7, 6, '#FF8C1A') + e(x + 5, y, 7, 6, '#FF8C1A') + e(x, y, 8, 7, '#FF9F2E') + r(x - 1.5, y - 10, 3, 4, '#2FA35F');
    else deco += line(`M${x} ${y + 8} Q${x - 6} ${y - 6} ${x + 2} ${y - 18} Q${x + 10} ${y - 26} ${x + 4} ${y - 32}`, '#3A2E2A', 4) + c(x + 4, y - 32, 3, '#7CF29C') + c(x - 4, y - 12, 2.6, '#FFE066');
  });
  // a praça: casinhas tortas e a abóbora gigante
  const house = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${p('M-14 0 L-12 -24 L12 -22 L14 0 Z', '#4A3A6E')}${p('M-18 -22 L2 -44 L18 -20 Z', '#2A2140')}${p('M-18 -22 L2 -44 L18 -20 L14 -18 L2 -38 L-14 -19 Z', '#F2F0FF')}${r(-8, -16, 6, 7, '#FFB347', 1)}${r(4, -15, 6, 7, '#FFB347', 1)}</g>`;
  deco += house(368, 300, 1) + house(470, 296, 0.85) + house(400, 268, 0.75) + e(436, 300, 14, 12, '#FF8C1A') + e(428, 300, 9, 11, '#FF9F2E') + p('M424 290 Q432 276 446 282 Q444 288 440 290 Z', '#D9263D');
  // a oficina: casinha torta com chaminé soltando faísca
  deco += `<g transform="translate(568 156)">${p('M-26 0 L-22 -40 L24 -36 L28 0 Z', '#5A4A86')}${p('M-32 -36 L2 -70 L34 -34 Z', '#2A2140')}${p('M-32 -36 L2 -70 L34 -34 L28 -31 L2 -62 L-26 -32 Z', '#F2F0FF')}${r(10, -66, 9, 20, '#5E4B76')}${c(15, -74, 3, '#FFD23F', 'class="vm-tw"')}${c(-8, -18, 7, '#FFB347')}${r(6, -22, 10, 22, '#3A2E2A', 2)}</g>`;
  // o coreto da banda (redondinho, com notas no ar)
  deco += `<g transform="translate(702 370)">${e(0, 0, 34, 10, '#6B4A36')}${r(-26, -32, 4, 32, '#F2F0FF')}${r(22, -32, 4, 32, '#F2F0FF')}${r(-2, -34, 4, 34, '#F2F0FF')}${p('M-36 -30 Q0 -62 36 -30 Z', '#D9263D')}${c(0, -54, 4, '#F2C14E')}${T(-30, -50, '♪', 16, '#FFE066', 'class="vm-tw"')}${T(34, -44, '♫', 15, '#FFE066')}</g>`;
  // o morro caracol
  deco += `<g transform="translate(886 230)">${p('M-48 14 Q-22 -26 -6 -50 Q0 -58 6 -50 Q22 -26 48 14 Z', '#D4CFEA')}${line('M-8 -40 Q12 -34 -14 -22 Q-30 -12 22 -6 Q40 0 -30 8', '#9ED4F7', 5)}${line('M0 -56 L0 -70', '#5A3E2E', 2)}${p('M0 -70 L10 -66 L0 -62 Z', '#FF8C1A')}</g>`;
  // o portal de abóbora (redemoinho)
  deco += `<g transform="translate(170 326)">${c(0, 0, 26, '#8E5CD8', 'opacity=".35"')}<g class="vm-swirl">${c(0, 0, 20, 'none', 'stroke="#FF8C1A" stroke-width="5" stroke-dasharray="26 12"')}${c(0, 0, 12, 'none', 'stroke="#FFD23F" stroke-width="4" stroke-dasharray="14 8"')}</g>${c(0, 0, 5, '#FFF4C2')}</g>`;
  const front = [[200, 470, 0.9], [640, 494, 1.1], [980, 430, 0.8]].map(([x, y, s]) => cloud(x, y, s, '#6E5E9E')).join('');
  return r(-400, -400, W + 800, H + 800, '#241B3A') + stars + c(1000, 70, 34, '#FFF3C4') + c(988, 62, 6, '#F0E2A8') + back + under +
    p(top, '#5E4B8C') + p(top, '#E6E3F4', 'transform="translate(0 -10)"') + deco + front;
}

/**
 * Abre o mapa. opts:
 *  at: lugar onde ela está; look: roupa dela; isOpen(id); lessonsLeft(id) (para o cadeado);
 *  marks(id) → [bool,bool,bool]; oss: { at, alert }; hint: id|null; orn: { id: n }; reveal: [ids]; zoomFrom: id (vem de dentro de um lugar)
 *  play, say(text)
 * Devolve Promise { id (ou null se fechou), done() } — done() some com o mapa (chame depois de montar o lugar atrás).
 */
export function openVilaMap(opts) {
  const { look, isOpen, marks = () => [false, false, false], play = () => {}, oss = null, hint = null, orn = {}, reveal = [], lessonsLeft = () => 0 } = opts;
  let at = VPOINTS[opts.at] ? opts.at : 'portal';
  const el = document.createElement('div');
  el.className = 'trip vmap';
  const edgeSVG = VEDGES.map((E, k) => {
    const open = isOpen(E.a) && isOpen(E.b);
    const { dots } = edgePts(E);
    const isNew = open && reveal.includes(E.b);
    if (!open) return dots.map((d) => c(d.x.toFixed(1), d.y.toFixed(1), 3, '#8A7FAE', 'opacity=".55"')).join('');
    return dots.map((d, i) => `<g class="vm-dot${isNew ? ' vm-new' : ''}" style="animation-delay:${isNew ? (0.6 + i * 0.09).toFixed(2) : 0}s" transform="translate(${d.x.toFixed(1)} ${d.y.toFixed(1)})">${c(0, 0, 5.5, '#FFD23F')}${c(-1.4, -1.4, 2, '#FFF4B0')}</g>`).join('');
  }).join('');
  const nodeSVG = Object.values(VPOINTS).map((P) => {
    const open = isOpen(P.id);
    const m = P.id === 'portal' ? null : marks(P.id);
    const lw = Math.max(120, P.name.length * 8.6 + 22);
    const below = P.id !== 'oficina';
    const ly = below ? P.y + 30 : P.y - 74;
    const pumpk = (x, y, on) => (on ? e(x - 4, y, 6, 6, '#FF8C1A') + e(x + 4, y, 6, 6, '#FF8C1A') + e(x, y, 7, 6.5, '#FF9F2E') + r(x - 1, y - 9, 2.4, 4, '#2FA35F')
      : e(x, y, 8, 6.5, 'none', 'stroke="#B9A3D6" stroke-width="1.6" opacity=".8"'));
    const isNewNode = open && reveal.includes(P.id);
    return `<g class="vm-node${open ? '' : ' locked'}${isNewNode ? ' vm-newnode' : ''}" data-vp="${P.id}">
      ${hint === P.id ? c(P.x, P.y, 40, '#FFE066', 'class="vm-hint"') : ''}
      ${c(P.x, P.y + 4, 26, '#000', 'opacity=".18"')}
      ${c(P.x, P.y, 26, open ? '#FFFFFF' : '#CFC8E6', `stroke="${open ? '#FF8C1A' : '#8A7FAE'}" stroke-width="5"`)}
      ${T(P.x, P.y + 10, P.icon, 26, '#000', open ? '' : 'opacity=".45"')}
      ${open ? '' : `${c(P.x + 20, P.y - 20, 11, '#8A7FAE')}${T(P.x + 20, P.y - 15, '🔒', 12, '#fff')}`}
      ${r(P.x - lw / 2, ly, lw, m && open ? 44 : 26, '#FFFFFF', 12, 'opacity=".95"')}
      ${T(P.x, ly + 18, P.name, 14.5, '#3B2A4A')}
      ${m && open ? [0, 1, 2].map((k) => pumpk(P.x - 22 + k * 22, ly + 34, m[k])).join('') : ''}
      ${orn[P.id] ? `<g transform="translate(${P.x - 40} ${P.y - 18})">${c(0, 0, 13, '#2B2340')}${T(0, 5, '🦇', 13, '#fff')}${c(10, -10, 8, '#D9263D')}${T(10, -6, orn[P.id], 11, '#fff')}</g>` : ''}
      ${c(P.x, P.y, 46, '#fff', 'fill-opacity="0"')}
    </g>`;
  }).join('');
  const ossSVG = oss && VPOINTS[oss.at] ? `<g class="vm-oss" transform="translate(${VPOINTS[oss.at].x + 34} ${VPOINTS[oss.at].y - 30})"><g transform="scale(.2)">${ossinhoHead()}</g>${oss.alert ? `<g class="vm-alert">${c(14, -18, 10, '#D9263D')}${T(14, -13, '!', 15, '#fff')}</g>` : ''}</g>` : '';
  const P0 = VPOINTS[at];
  el.innerHTML = `<div class="vm-top"><button class="round-btn vm-close" aria-label="Fechar o mapa">✖️</button><h2>🎃 Vila das Abóboras</h2><span class="vm-pad"></span></div>
    <svg class="vm-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
      <g class="vm-world">${islandArt()}<g class="vm-edges">${edgeSVG}</g>${nodeSVG}${ossSVG}
      <g class="vm-kid" transform="translate(${P0.x} ${P0.y - 8})"><g class="vm-kid-in"><g transform="scale(.2)">${avatarSVG(look, { hit: false })}</g></g></g></g>
    </svg>
    <div class="vm-card"><div class="vm-say">Toque num lugar para ir até lá!</div><div class="vm-btns"></div></div>`;
  document.getElementById('app').appendChild(el);
  const svg = el.querySelector('.vm-svg');
  const world = el.querySelector('.vm-world');
  const kid = el.querySelector('.vm-kid');
  const say = (t) => { el.querySelector('.vm-say').innerHTML = t; };
  const btns = el.querySelector('.vm-btns');
  let walking = false;
  let finished = false;
  let raf = 0;

  // vindo de dentro de um lugar: começa com a câmera "mergulhada" nele e afasta
  if (opts.zoomFrom && VPOINTS[opts.zoomFrom]) {
    const Z = VPOINTS[opts.zoomFrom];
    world.style.transformOrigin = `${Z.x}px ${Z.y}px`;
    world.style.transform = 'scale(2.6)';
    world.style.opacity = '0';
    requestAnimationFrame(() => requestAnimationFrame(() => { world.classList.add('vm-zooming'); world.style.transform = ''; world.style.opacity = ''; }));
  }

  return new Promise((resolve) => {
    function finish(id) {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(raf);
      const done = () => { el.classList.add('bye'); setTimeout(() => el.remove(), 420); };
      if (!id) { resolve({ id: null, done }); return; }
      const P = VPOINTS[id];
      world.style.transformOrigin = `${P.x}px ${P.y}px`;
      world.classList.add('vm-zooming');
      world.style.transform = 'scale(2.6)';
      world.style.opacity = '0';
      play('whoosh');
      setTimeout(() => resolve({ id, done }), 480);
    }

    function card(id) {
      const P = VPOINTS[id];
      const label = id === 'portal' ? '✈️ Viajar' : id === 'coreto' ? '🦴 Tocar' : '▶️ Entrar';
      say(`<b>${P.icon} ${P.name}</b><br><small>${P.sub}</small>`);
      btns.innerHTML = `<button class="big-btn red vm-go">${label}</button>`;
      btns.querySelector('.vm-go').addEventListener('click', () => { play('tap'); finish(id); });
    }

    function walk(path) {
      walking = true;
      btns.innerHTML = '';
      say('Andando... 🎃');
      // junta os pontos de todas as trilhas do caminho
      const pts = [];
      for (let i = 0; i < path.length - 1; i++) {
        const E = VEDGES.find((x) => (x.a === path[i] && x.b === path[i + 1]) || (x.b === path[i] && x.a === path[i + 1]));
        let raw = edgePts(E, 999).raw;
        if (E.a !== path[i]) raw = raw.slice().reverse();
        pts.push(...(pts.length ? raw.slice(1) : raw));
      }
      const segLen = [0];
      for (let i = 1; i < pts.length; i++) segLen.push(segLen[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
      const total = segLen[segLen.length - 1];
      const speed = 260;
      const t0 = performance.now();
      const step = (now) => {
        const d = Math.min(total, ((now - t0) / 1000) * speed);
        let i = 1;
        while (i < segLen.length - 1 && segLen[i] < d) i++;
        const k = (d - segLen[i - 1]) / Math.max(0.001, segLen[i] - segLen[i - 1]);
        const x = pts[i - 1].x + (pts[i].x - pts[i - 1].x) * k;
        const y = pts[i - 1].y + (pts[i].y - pts[i - 1].y) * k;
        const bob = Math.abs(Math.sin(d / 14)) * 5;
        const face = pts[i].x < pts[i - 1].x ? -1 : 1;
        kid.setAttribute('transform', `translate(${x.toFixed(1)} ${(y - 8 - bob).toFixed(1)})`);
        kid.querySelector('.vm-kid-in').setAttribute('transform', `scale(${face} 1)`);
        if (d < total) { raf = requestAnimationFrame(step); return; }
        walking = false;
        at = path[path.length - 1];
        play('pop');
        card(at);
      };
      raf = requestAnimationFrame(step);
    }

    el.querySelectorAll('.vm-node').forEach((n) => n.addEventListener('click', () => {
      if (walking || finished) return;
      const id = n.dataset.vp;
      if (!isOpen(id)) {
        play('locked');
        const left = lessonsLeft(id);
        say(`🔒 <b>${VPOINTS[id].name}</b><br><small>Ensine mais coisas de Natal para o Ossinho para abrir este caminho!${left ? ` Faltam ${left} ${left === 1 ? 'aula' : 'aulas'}.` : ''}</small>`);
        btns.innerHTML = '';
        return;
      }
      play('tap');
      if (id === at) { card(id); return; }
      const path = route(at, id, isOpen);
      if (path) walk(path);
    }));
    el.querySelector('.vm-close').addEventListener('click', () => { play('tap'); finish(null); });
    if (opts.intro) say(opts.intro);
    else if (at !== 'portal') card(at);
    if (reveal.length) setTimeout(() => play('magic'), 600);
  });
}
