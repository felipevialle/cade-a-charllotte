// v5.8: modo decorar. Ela coloca enfeites em qualquer cômodo de qualquer lugar (nunca mexe nos móveis).
// Cada enfeite fica salvo em state.decor[cômodo] = [{ id, x, y, s, r }] (coordenadas do cômodo).
import { pinballOrnSVG } from './pinball-cab.js';
import { pinVilaOrnSVG } from './pinball-vila.js';
import { trenoOrnSVG } from './natal-art.js';
import { ossOrnSVG } from './ossinho.js';
import { chainOrnSVG } from './contagem.js';

const r = (x, y, w, h, fill, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${extra}/>`;
const c = (cx, cy, rr, fill, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="${fill}" ${extra}/>`;
const e = (cx, cy, rx, ry, fill, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
const p = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
const ln = (d, stroke, w, extra = '') => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
function starPath(cx, cy, R, ri) {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? ri : R;
    const a = (-90 + i * 36) * (Math.PI / 180);
    d += `${i ? 'L' : 'M'}${(cx + Math.cos(a) * rad).toFixed(1)} ${(cy + Math.sin(a) * rad).toFixed(1)} `;
  }
  return `${d}Z`;
}
const EMOJI = 'font-family="Noto Color Emoji, Apple Color Emoji, Segoe UI Emoji, sans-serif"';
const quad = ([x0, y0], [x1, y1], [x2, y2], t) => [(1 - t) ** 2 * x0 + 2 * (1 - t) * t * x1 + t * t * x2, (1 - t) ** 2 * y0 + 2 * (1 - t) * t * y1 + t * t * y2];

function bow(col = '#D9263D', dark = '#B5172C') {
  return p('M0 0 Q-15 -13 -12 3 Z', col) + p('M0 0 Q15 -13 12 3 Z', col) + p('M-2 0 L-7 13 L-2 10 Z', dark) + p('M2 0 L7 13 L2 10 Z', dark) + c(0, 0, 3.4, dark);
}
function wreath() {
  let s = '';
  for (let k = 0; k < 16; k++) {
    const a = (k / 16) * Math.PI * 2;
    s += c((Math.cos(a) * 24).toFixed(1), (Math.sin(a) * 24).toFixed(1), 10, k % 2 ? '#2FA35F' : '#24894F');
  }
  s += [[-14, -18], [18, -12], [-21, 8], [6, -24], [22, 10]].map(([x, y]) => c(x, y, 3.6, '#D9263D')).join('');
  return s + `<g transform="translate(0 24) scale(1.5)">${bow()}</g>`;
}
function bulbsLine(a, b, d, n) {
  const cols = ['#FFE66D', '#FF5C7A', '#5DADE2', '#7CF29C', '#FFB347'];
  let s = ln(`M${a} Q${b} ${d}`, '#3F3A5A', 2);
  for (let i = 0; i < n; i++) {
    const [x, y] = quad(a, b, d, (i + 0.5) / n);
    s += r(x - 2, y - 1, 4, 5, '#3F3A5A', 1) + `<ellipse class="bulb" cx="${x.toFixed(1)}" cy="${(y + 9).toFixed(1)}" rx="4.6" ry="6.5" fill="${cols[i % 5]}" style="animation-delay:${(i % 4) * 0.3}s"/>`;
  }
  return `<g class="lights-on">${s}</g>`;
}
function bunting() {
  const cols = ['#D9263D', '#F2C14E', '#2FA35F', '#3E7CE0', '#FF6FA3', '#9B6BF2', '#FF8C1A'];
  const a = [-80, -14];
  const b = [0, 12];
  const d = [80, -14];
  let s = ln(`M${a} Q${b} ${d}`, '#8C5A3C', 2);
  for (let i = 0; i < 7; i++) {
    const [x, y] = quad(a, b, d, (i + 0.5) / 7);
    s += p(`M${(x - 9).toFixed(1)} ${(y - 1).toFixed(1)} L${(x + 9).toFixed(1)} ${(y - 1).toFixed(1)} L${x.toFixed(1)} ${(y + 20).toFixed(1)} Z`, cols[i]);
  }
  return s;
}
function bell(x, y, rot) {
  return `<g transform="translate(${x} ${y}) rotate(${rot})">${p('M-12 8 Q-12 -14 0 -14 Q12 -14 12 8 Z', '#F2C14E')}${r(-14, 6, 28, 6, '#E0A92E', 3)}${c(0, 14, 3.6, '#C2922A')}${c(-5, -6, 2.4, '#fff', 'opacity=".6"')}</g>`;
}

export const DECOR_ITEMS = [
  { id: 'guirlanda', name: 'Guirlanda', svg: wreath(), hit: 38 },
  { id: 'meia', name: 'Meia', hit: 32, svg: ln('M10 -30 Q18 -40 12 -44', '#8C5A3C', 2) + p('M-10 -26 L12 -26 L12 10 Q12 26 -4 26 L-20 26 Q-30 26 -30 17 Q-30 8 -20 8 L-10 8 Z', '#D9263D') +
    p('M-30 17 Q-30 8 -20 8 L-16 8 L-16 26 L-20 26 Q-30 26 -30 17 Z', '#2FA35F') + r(-10, -4, 22, 5, '#F2C14E') + r(-13, -36, 28, 12, '#FFFFFF', 6) },
  { id: 'bola', name: 'Bolona', hit: 28, svg: c(0, -33, 4, 'none', 'stroke="#C2922A" stroke-width="2"') + r(-5, -30, 10, 8, '#C2922A', 2) + c(0, 0, 24, '#D9263D') +
    p('M-23 -6 Q0 3 23 -6 L23 4 Q0 13 -23 4 Z', '#F2C14E') + c(-12, 0, 2, '#D9263D') + c(0, 4, 2, '#D9263D') + c(12, 0, 2, '#D9263D') + c(-9, -11, 5, '#fff', 'opacity=".55"') },
  { id: 'laco', name: 'Laço', hit: 32, svg: `<g transform="scale(2.4)">${bow()}</g>` },
  { id: 'boneco', name: 'Boneco de neve', hit: 38, svg: c(0, 14, 20, '#FFFFFF', 'stroke="#D6E4F0" stroke-width="2"') + c(0, -16, 14, '#FFFFFF', 'stroke="#D6E4F0" stroke-width="2"') +
    r(-14, -32, 28, 5, '#333', 2) + r(-9, -48, 18, 17, '#333', 3) + r(-9, -37, 18, 3.5, '#D9263D') + c(-5, -18, 1.9, '#333') + c(5, -18, 1.9, '#333') +
    p('M0 -14 L13 -12 L0 -10 Z', '#FF8C1A') + r(-14, -5, 28, 6, '#D9263D', 3) + r(5, -3, 6, 15, '#D9263D', 2) + c(0, 9, 2.2, '#333') + c(0, 19, 2.2, '#333') },
  { id: 'vela', name: 'Vela', hit: 32, svg: c(0, -30, 16, '#FFE66D', 'opacity=".25"') + e(0, 25, 19, 5, '#F2C14E') + r(-9, -16, 18, 40, '#D9263D', 4) + r(-9, -16, 6, 40, '#fff', 3, 'opacity=".22"') +
    r(-1, -22, 2, 6, '#333') + e(0, -30, 6, 10, '#FFB300') + e(0, -28, 3, 6, '#FFE66D') +
    e(-12, 22, 9, 4.5, '#2FA35F', 'transform="rotate(-20 -12 22)"') + e(12, 22, 9, 4.5, '#2FA35F', 'transform="rotate(20 12 22)"') + c(0, 21, 3, '#D9263D') },
  { id: 'bengala', name: 'Bengala', hit: 32, svg: ln('M8 34 L8 -14 Q8 -32 -8 -32 Q-22 -32 -22 -18', '#FFFFFF', 10) + ln('M8 34 L8 -14 Q8 -32 -8 -32 Q-22 -32 -22 -18', '#E0213B', 10, 'stroke-dasharray="7 7" stroke-linecap="butt"') },
  { id: 'pisca', name: 'Pisca-pisca', hit: 60, wide: true, svg: bulbsLine([-80, -12], [0, 16], [80, -12], 9) },
  { id: 'bandeiras', name: 'Bandeirinhas', hit: 60, wide: true, svg: bunting() },
  { id: 'estrela', name: 'Estrela', hit: 30, svg: c(0, 0, 32, '#FFE66D', 'opacity=".25"') + p(starPath(0, 0, 27, 11.5), '#FFD23F', 'stroke="#F2A900" stroke-width="3" stroke-linejoin="round"') + c(-6, -7, 3.5, '#fff', 'opacity=".7"') },
  { id: 'sinos', name: 'Sinos', hit: 32, svg: bell(-10, 8, 14) + bell(12, 10, -14) + `<g transform="translate(0 -12) scale(1.4)">${bow('#2FA35F', '#1F7A45')}</g>` },
  { id: 'floco', name: 'Floco de neve', hit: 30, svg: ['0', '60', '120'].map((a) => `<g transform="rotate(${a})">${ln('M0 -28 L0 28 M0 -18 L-7 -24 M0 -18 L7 -24 M0 18 L-7 24 M0 18 L7 24', '#8FD3FF', 4)}</g>`).join('') + c(0, 0, 5, '#D8F1FF') },
  { id: 'presente', name: 'Presentinho', hit: 28, svg: r(-20, -12, 40, 32, '#2E5BD6', 4) + r(-4, -12, 8, 32, '#F2C14E') + r(-20, 0, 40, 7, '#F2C14E') + `<g transform="translate(0 -12) scale(1.2)">${bow('#F2C14E', '#C9962A')}</g>` },
  { id: 'pinheiro', name: 'Pinheirinho', hit: 34, svg: p('M-14 22 L14 22 L10 38 L-10 38 Z', '#D9263D') + p('M0 -30 L22 0 L-22 0 Z', '#2FA35F') + p('M0 -14 L26 18 L-26 18 Z', '#2FA35F') +
    c(-8, 8, 3, '#F2C14E') + c(9, 12, 3, '#D9263D') + c(2, -6, 3, '#3E7CE0') + p(starPath(0, -32, 8, 3.5), '#FFD23F') },
  { id: 'baloes', name: 'Balões', hit: 38, svg: ln('M-14 -6 Q-8 20 0 36 M14 -10 Q8 20 0 36 M0 -18 L0 36', '#8A7B6E', 1.5) +
    e(-16, -20, 13, 16, '#FF5C7A') + e(16, -24, 13, 16, '#5DADE2') + e(0, -32, 13, 16, '#F2C14E') + c(-20, -26, 3, '#fff', 'opacity=".5"') + c(-4, -38, 3, '#fff', 'opacity=".5"') + c(12, -30, 3, '#fff', 'opacity=".5"') },
  { id: 'azevinho', name: 'Azevinho', hit: 28, svg: p('M0 0 Q-10 -6 -26 -2 Q-22 -8 -24 -14 Q-16 -10 -10 -16 Q-8 -8 0 0 Z', '#2FA35F') + p('M0 0 Q10 -6 26 -2 Q22 -8 24 -14 Q16 -10 10 -16 Q8 -8 0 0 Z', '#24894F') +
    p('M0 0 Q-6 10 -2 26 Q-8 22 -14 24 Q-10 16 -16 10 Q-8 8 0 0 Z', '#2FA35F') + c(-3, -3, 5, '#D9263D') + c(5, -1, 5, '#D9263D') + c(1, 5, 5, '#E0213B') + c(-4, -5, 1.5, '#fff', 'opacity=".6"') },
  { id: 'quadro', name: 'Desenho', hit: 34, svg: r(-30, -24, 60, 48, '#C98B55', 5) + r(-24, -18, 48, 36, '#FFFFFF', 2) + c(13, -9, 5, '#FFD23F') +
    p('M-16 12 L-16 0 L-8 -8 L0 0 L0 12 Z', '#D9263D') + r(-11, 4, 5, 8, '#8C5A3C') + r(-24, 12, 48, 6, '#7CCF7A') + p('M6 12 L12 -2 L18 12 Z', '#2FA35F') },
  { id: 'biscoito', name: 'Biscoitão', hit: 30, svg: ln('M-12 2 L-24 -4 M12 2 L24 -4 M-7 24 L-14 36 M7 24 L14 36', '#B87333', 9) + e(0, 10, 14, 18, '#B87333') + c(0, -16, 13, '#B87333') +
    c(-4.5, -18, 2, '#fff') + c(4.5, -18, 2, '#fff') + ln('M-5 -11 Q0 -7 5 -11', '#fff', 1.8) + c(0, 4, 2.6, '#D9263D') + c(0, 14, 2.6, '#2FA35F') + ln('M-10 30 L-14 30 M10 30 L14 30', '#fff', 1.6) },
];
// especiais: um novo a cada missão secreta cumprida
export const DECOR_SPECIALS = ['🦌', '🎅', '🍭', '🐍', '🧸', '🦄', '🌈', '🎠', '🛷', '🧁', '🪅', '👑'].map((icon, i) => ({
  id: `sp${i}`, name: 'Especial', special: true, icon, hit: 30,
  svg: `<text x="0" y="2" font-size="54" text-anchor="middle" dominant-baseline="central" ${EMOJI}>${icon}</text>`,
}));
// v5.11: o enfeite de pinball (como o enfeite de árvore da máquina): ganha com 10.000 pontos no pinball do sótão
export const DECOR_PIN = { id: 'spPin', name: 'Pinball', special: true, pin: true, hit: 40, svg: pinballOrnSVG() };
// v5.22: a mesinha da Vila (10.000 pontos numa partida na mesa da Vila)
export const DECOR_PINV = { id: 'spPinV', name: 'Mesa da Vila', special: true, pinv: true, hit: 40, svg: pinVilaOrnSVG() };
// v5.12: o enfeite de trenó, presente do Papai Noel na manhã de Natal
export const DECOR_TRENO = { id: 'spTreno', name: 'Trenó', special: true, xmas: true, wide: true, hit: 44, svg: trenoOrnSVG() };
// v5.13: presentes da Charllotte por juntar medalhas (5, 15, 25 e 35 medalhas); prize = quantas medalhas
function medalOrn(x, y, rr, col = '#F2C14E', dark = '#C99400', rib = ['#2E5BD6', '#E0213B']) {
  return p(`M${x - rr * 0.55} ${y - rr * 2.1} L${x - rr * 0.1} ${y - rr * 0.6} L${x + rr * 0.1} ${y - rr * 0.6} L${x - rr * 0.15} ${y - rr * 2.1} Z`, rib[0]) +
    p(`M${x + rr * 0.55} ${y - rr * 2.1} L${x + rr * 0.1} ${y - rr * 0.6} L${x - rr * 0.1} ${y - rr * 0.6} L${x + rr * 0.15} ${y - rr * 2.1} Z`, rib[1]) +
    c(x, y, rr, col, `stroke="${dark}" stroke-width="${(rr / 7).toFixed(1)}"`) + p(starPath(x, y, rr * 0.55, rr * 0.23), dark, 'opacity=".55"') + c(x - rr * 0.35, y - rr * 0.35, rr * 0.18, '#fff', 'opacity=".7"');
}
function podium() {
  return r(-36, -4, 24, 30, '#C0C6CF', 3) + r(-12, -18, 24, 44, '#F2C14E', 3) + r(12, 6, 24, 20, '#CD7F32', 3) + r(-38, 24, 76, 6, '#8C5A3C', 2) +
    `<text x="-24" y="16" font-size="15" font-weight="700" text-anchor="middle" fill="#fff" font-family="Arial, sans-serif">2</text>` +
    `<text x="0" y="6" font-size="17" font-weight="700" text-anchor="middle" fill="#fff" font-family="Arial, sans-serif">1</text>` +
    `<text x="24" y="21" font-size="13" font-weight="700" text-anchor="middle" fill="#fff" font-family="Arial, sans-serif">3</text>` +
    p(starPath(0, -30, 10, 4.2), '#FFD23F', 'stroke="#F2A900" stroke-width="2" stroke-linejoin="round"');
}
function medalBunting() {
  const a = [-80, -16];
  const b = [0, 10];
  const d = [80, -16];
  let s = ln(`M${a} Q${b} ${d}`, '#8C5A3C', 2);
  const cols = [['#CD7F32', '#9C5A1E'], ['#F2C14E', '#C99400'], ['#C0C6CF', '#8E96A3']];
  for (let i = 0; i < 6; i++) {
    const [x, y] = quad(a, b, d, (i + 0.5) / 6);
    const [col, dark] = cols[i % 3];
    s += medalOrn(+x.toFixed(1), +(y + 15).toFixed(1), 7, col, dark, i % 2 ? ['#E0213B', '#2E5BD6'] : ['#2FA35F', '#F2C14E']);
  }
  return s;
}
export const DECOR_PRIZES = [
  { id: 'mdMedalhao', name: 'Medalhão', prize: 5, special: true, hit: 34, svg: medalOrn(0, 10, 22) },
  { id: 'mdTrofeu', name: 'Troféu', prize: 15, special: true, hit: 34, svg: p('M-20 -28 L20 -28 Q20 6 0 10 Q-20 6 -20 -28 Z', '#F2C14E', 'stroke="#C99400" stroke-width="2.5"') +
    ln('M-20 -22 Q-34 -22 -30 -8 Q-27 2 -14 2 M20 -22 Q34 -22 30 -8 Q27 2 14 2', '#E0A21B', 4) + r(-4, 9, 8, 12, '#E0A21B') + r(-15, 20, 30, 10, '#8C5A3C', 3) +
    r(-9, 23, 18, 4, '#F2C14E', 1) + p(starPath(0, -12, 8, 3.4), '#FFF1B8') + e(-11, -20, 3, 6, '#fff', 'opacity=".5"') },
  { id: 'mdFita', name: 'Fita de campeã', prize: 25, special: true, wide: true, hit: 60, svg: medalBunting() },
  { id: 'mdPodio', name: 'Pódio', prize: 35, special: true, hit: 38, svg: podium() },
];
// v5.15: o enfeite do Ossinho, presente dele na manhã de Natal (se a Vila já abriu)
export const DECOR_OSS = { id: 'spOss', name: 'Ossinho', special: true, oss: true, hit: 40, svg: ossOrnSVG() };
// v5.23: a corrente de papel da contagem para o Natal (chega quando ela puxa o último elo)
export const DECOR_CORRENTE = { id: 'spCorrente', name: 'Corrente', special: true, chain: true, wide: true, hit: 60, svg: chainOrnSVG() };
const ALL = [...DECOR_ITEMS, ...DECOR_SPECIALS, DECOR_PIN, DECOR_PINV, DECOR_TRENO, DECOR_OSS, ...DECOR_PRIZES, DECOR_CORRENTE];
const byId = (id) => ALL.find((d) => d.id === id);
export const MAX_DECOR = 20;

// desenha os enfeites de um cômodo; ghost = ponto (do cômodo) onde a Charllotte está escondida
export function decorLayerInner(list = [], { ghost = null, editing = false, sel = -1 } = {}) {
  return list.map((it, i) => {
    const def = byId(it.id);
    if (!def) return '';
    const near = ghost && Math.hypot(it.x - ghost.x, it.y - ghost.y) < (def.hit + 50) * (it.s || 1);
    return `<g class="dc${near ? ' ghost' : ''}" data-i="${i}" transform="translate(${it.x} ${it.y}) rotate(${it.r || 0}) scale(${it.s || 1})">${def.svg}` +
      (editing ? `<circle class="dc-hit" r="${def.hit}" fill="#fff" fill-opacity="0"/>` : '') +
      (editing && i === sel ? `<circle class="dc-ring" r="${def.hit + 6}" fill="none" stroke="#fff" stroke-width="${6 / (it.s || 1)}"/><circle class="dc-ring" r="${def.hit + 6}" fill="none" stroke="#D9263D" stroke-width="${3 / (it.s || 1)}" stroke-dasharray="7 5"/>` : '') + '</g>';
  }).join('');
}

// o modo de edição: barra de cima (cômodo, ferramentas, pronto) e bandeja de enfeites embaixo
export function openDecorMode(api) {
  return new Promise((resolve) => {
    let room = api.room();
    let sel = -1;
    let tab = 'orn';
    let drag = null;
    let added = 0;
    const touched = new Set([room]);
    const ui = document.createElement('div');
    ui.className = 'decor-ui';
    ui.innerHTML = `<div class="dc-catch"></div>
      <div class="dc-top">
        <button class="dc-btn" data-nav="-1" aria-label="Cômodo anterior">◀</button>
        <div class="dc-room"><b></b><small></small></div>
        <button class="dc-btn" data-nav="1" aria-label="Próximo cômodo">▶</button>
        <div class="dc-tools"><button class="dc-btn" data-t="small" aria-label="Diminuir">➖</button><button class="dc-btn" data-t="big" aria-label="Aumentar">➕</button>
          <button class="dc-btn" data-t="rot" aria-label="Girar">↻</button><button class="dc-btn" data-t="del" aria-label="Tirar">🗑️</button></div>
        <button class="big-btn green dc-done">✅ Pronto</button>
      </div>
      <div class="dc-tray"><div class="dc-tabs"><button data-tab="orn">🎄</button><button data-tab="sp">⭐</button></div><div class="dc-items"></div></div>`;
    api.stage.appendChild(ui);
    api.game.classList.add('decor-mode');
    const $ = (s) => ui.querySelector(s);
    const catchEl = $('.dc-catch');
    let list = api.list(room).map((it) => ({ ...it }));
    const layer = () => api.svg.querySelector(`[data-decor="${room}"]`);
    const draw = () => { const g = layer(); if (g) g.innerHTML = decorLayerInner(list, { editing: true, sel }); };
    const commit = () => api.setList(room, list.map((it) => ({ ...it })));
    function drawTop() {
      $('.dc-room b').textContent = api.roomLabel(room);
      $('.dc-room small').textContent = `${list.length}/${MAX_DECOR} enfeites`;
      ui.querySelectorAll('[data-nav]').forEach((b) => { b.disabled = !api.canGo(room + +b.dataset.nav); });
      $('.dc-tools').classList.toggle('off', sel < 0);
    }
    function drawTray() {
      ui.querySelectorAll('.dc-tabs button').forEach((b) => b.classList.toggle('on', b.dataset.tab === tab));
      const n = api.specials();
      const trenoOk = !!(api.trenoOrn && api.trenoOrn());
      const ossOk = !!(api.ossOrn && api.ossOrn());
      const chainOk = !!(api.chainOrn && api.chainOrn());
      const prizeOk = (d) => !!(api.prizeOrn && api.prizeOrn(d));
      // os presentes de Natal (trenó, Ossinho e a corrente), quando liberados, vêm primeiro (o índice das missões continua o mesmo)
      const items = (tab === 'orn' ? DECOR_ITEMS : [...DECOR_SPECIALS, DECOR_PIN, DECOR_PINV, DECOR_TRENO, DECOR_OSS, DECOR_CORRENTE]).map((d, i) => [d, i]);
      if (tab !== 'orn') {
        const front = items.filter(([d]) => (d.chain && chainOk) || (d.xmas && trenoOk) || (d.oss && ossOk));
        const rest = items.filter((it) => !front.includes(it));
        items.splice(0, items.length, ...front, ...rest);
        // v5.13: os presentes das medalhas que ela já ganhou vêm primeiro; os que faltam, no fim
        const got = DECOR_PRIZES.filter(prizeOk);
        items.unshift(...got.map((d) => [d, -1]));
        items.push(...DECOR_PRIZES.filter((d) => !prizeOk(d)).map((d) => [d, -1]));
      }
      $('.dc-items').innerHTML = items.map(([d, i]) => {
        const locked = d.special && (d.prize ? !prizeOk(d) : d.pin ? !(api.pinOrn && api.pinOrn()) : d.pinv ? !(api.pinVOrn && api.pinVOrn()) : d.chain ? !chainOk : d.xmas ? !trenoOk : d.oss ? !ossOk : i >= n);
        const vb = d.wide ? '-90 -45 180 90' : '-45 -45 90 90';
        return `<button class="dc-it${locked ? ' locked' : ''}" data-id="${d.id}">${locked ? '<span class="dc-lock">🔒</span>' : `<svg viewBox="${vb}" aria-hidden="true">${d.svg}</svg>`}<small>${locked ? (d.prize ? `🏅 ${d.prize} medalhas` : d.pin ? '🎰 Pinball' : d.pinv ? '🎃 Pinball' : d.chain ? '🔗 Dia 24' : d.xmas ? '🎅 Natal' : d.oss ? '🎃 Natal' : `Missão ${i + 1}`) : d.name}</small></button>`;
      }).join('');
      $('.dc-items').querySelectorAll('.dc-it').forEach((b) => b.addEventListener('click', () => {
        if (b.classList.contains('locked')) {
          api.play('locked');
          const pz = DECOR_PRIZES.find((d) => d.id === b.dataset.id);
          api.toast(pz && api.prizeHint ? api.prizeHint(pz) : b.dataset.id === DECOR_PIN.id && api.pinHint ? api.pinHint() : b.dataset.id === DECOR_PINV.id && api.pinVHint ? api.pinVHint() : b.dataset.id === DECOR_TRENO.id && api.trenoHint ? api.trenoHint() : b.dataset.id === DECOR_OSS.id && api.ossHint ? api.ossHint() : b.dataset.id === DECOR_CORRENTE.id && api.chainHint ? api.chainHint() : api.specialHint(), 3800);
          return;
        }
        add(b.dataset.id);
      }));
    }
    function add(id) {
      if (list.length >= MAX_DECOR) { api.play('nope'); api.toast(`Este cômodo já tem ${MAX_DECOR} enfeites! Tire algum para pôr outro. 😉`, 3200); return; }
      const sr = api.stage.getBoundingClientRect();
      const pt = api.clientToSvg(sr.left + sr.width / 2 + (Math.random() - 0.5) * 80, sr.top + sr.height * 0.38 + (Math.random() - 0.5) * 40);
      list.push({ id, x: clampX(pt.x - room * api.RW), y: clampY(pt.y), s: 1, r: 0 });
      sel = list.length - 1;
      added++;
      api.play('pop');
      commit();
      draw();
      drawTop();
    }
    const clampX = (x) => Math.round(Math.max(24, Math.min(api.RW - 24, x)));
    const clampY = (y) => Math.round(Math.max(24, Math.min(api.RH - 16, y)));
    function setRoom(n) {
      if (!api.canGo(n)) return;
      commit();
      api.render(room);
      sel = -1;
      room = n;
      touched.add(n);
      api.goRoom(n);
      list = api.list(room).map((it) => ({ ...it }));
      api.play('whoosh');
      draw();
      drawTop();
    }
    catchEl.addEventListener('pointerdown', (ev) => {
      ev.stopPropagation();
      const hit = document.elementsFromPoint(ev.clientX, ev.clientY).find((n) => n.classList && n.classList.contains('dc-hit') && n.closest(`[data-decor="${room}"]`));
      if (!hit) { if (sel >= 0) { sel = -1; draw(); drawTop(); } return; }
      sel = +hit.closest('.dc').dataset.i;
      const it = list[sel];
      const pt = api.clientToSvg(ev.clientX, ev.clientY);
      drag = { id: ev.pointerId, dx: it.x - (pt.x - room * api.RW), dy: it.y - pt.y, moved: false };
      try { catchEl.setPointerCapture(ev.pointerId); } catch { /* */ }
      api.play('tap');
      draw();
      drawTop();
    });
    catchEl.addEventListener('pointermove', (ev) => {
      ev.stopPropagation();
      if (!drag || ev.pointerId !== drag.id || sel < 0) return;
      const pt = api.clientToSvg(ev.clientX, ev.clientY);
      const it = list[sel];
      it.x = clampX(pt.x - room * api.RW + drag.dx);
      it.y = clampY(pt.y + drag.dy);
      drag.moved = true;
      const g = layer() && layer().querySelector(`.dc[data-i="${sel}"]`);
      if (g) g.setAttribute('transform', `translate(${it.x} ${it.y}) rotate(${it.r || 0}) scale(${it.s || 1})`);
    });
    const end = (ev) => { ev.stopPropagation(); if (drag && drag.moved) commit(); drag = null; };
    catchEl.addEventListener('pointerup', end);
    catchEl.addEventListener('pointercancel', end);
    ui.querySelectorAll('[data-nav]').forEach((b) => b.addEventListener('click', () => setRoom(room + +b.dataset.nav)));
    ui.querySelectorAll('.dc-tabs button').forEach((b) => b.addEventListener('click', () => { api.play('tap'); tab = b.dataset.tab; drawTray(); }));
    ui.querySelectorAll('[data-t]').forEach((b) => b.addEventListener('click', () => {
      if (sel < 0) { api.toast('Toque primeiro num enfeite 😉', 2000); return; }
      const it = list[sel];
      const k = b.dataset.t;
      if (k === 'small') it.s = Math.max(0.5, +((it.s || 1) - 0.2).toFixed(2));
      if (k === 'big') it.s = Math.min(2.2, +((it.s || 1) + 0.2).toFixed(2));
      if (k === 'rot') it.r = ((it.r || 0) + 15) % 360;
      if (k === 'del') { list.splice(sel, 1); sel = -1; api.play('whoosh'); } else api.play('tap');
      commit();
      draw();
      drawTop();
    }));
    $('.dc-done').addEventListener('click', () => {
      commit();
      api.play('sparkle');
      ui.remove();
      api.game.classList.remove('decor-mode');
      touched.forEach((i) => api.render(i));
      resolve({ added });
    });
    draw();
    drawTop();
    drawTray();
  });
}
