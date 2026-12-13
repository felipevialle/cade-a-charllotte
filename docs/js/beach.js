// Casa de Praia: as brincadeiras (capivaras, churrasco, sorvete, piscina, castelo de areia,
// conchas, garrafa com mensagem, lancha, binóculo, camas, noite com a constelação do Jack...).
// O main.js entrega as ferramentas dele em `api` (jogador, som, balõezinhos, estado salvo).
import { RW, starPath } from './art.js';

const r = (x, y, w, h, f, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''} fill="${f}" ${extra}/>`;
const c = (cx, cy, rad, f, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${f}" ${extra}/>`;
const e = (cx, cy, rx, ry, f, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const p = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const line = (d, col, w = 2, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const T = (x, y, s, size, fill, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="middle" font-family="Fredoka, Arial Rounded MT Bold, Arial, sans-serif" font-weight="700" ${extra}>${s}</text>`;
const pickOne = (a) => a[Math.floor(Math.random() * a.length)];

// cômodos da Casa de Praia
export const BQ = 8; // quarto dela
export const BS = 9; // suíte
export const BSA = 10; // sala
export const BM = 11; // marina / gramado
export const BP = 12; // piscina + sorveteria
export const BPR = 13; // praia
const X = (room, lx) => room * RW + lx;

// ---------- capivara (também aparece na viagem) ----------
export function capySVG({ x = 0, y = 0, s = 1, dir = 1, baby = false, bird = false, cls = '' }) {
  const fur = baby ? '#B07A4C' : '#9C6B43';
  const dark = baby ? '#93623A' : '#7E5233';
  const head = baby ? '#B8835A' : '#A67348';
  const leg = (lx) => `<g class="cp-leg">${r(lx, -16, 12, 18, dark, 5)}</g>`;
  return `<g class="capy ${cls}" transform="translate(${x} ${y}) scale(${(dir * s).toFixed(3)} ${s.toFixed(3)})">
    ${e(0, 1, 46, 7, '#000', 'opacity=".12"')}
    ${leg(-34)}${leg(-14)}${leg(14)}${leg(30)}
    ${e(0, -34, 48, 29, fur)}${e(-6, -22, 38, 14, dark, 'opacity=".35"')}${e(-14, -46, 20, 8, '#B88A5E', 'opacity=".35"')}
    <g class="cp-head">
      ${p('M28 -56 Q28 -74 46 -74 L66 -72 Q84 -70 84 -52 L84 -40 Q84 -28 72 -28 L42 -28 Q28 -30 28 -44 Z', head)}
      ${r(66, -62, 20, 30, dark, 9)}${e(80, -55, 1.8, 2.4, '#2A1A10')}
      <g class="cp-eo">${c(54, -60, 3.4, '#2A1A10')}${c(55.2, -61.2, 1.1, '#FFFFFF')}</g>
      <g class="cp-ec">${line('M50 -60 Q54 -56 58 -60', '#2A1A10', 2.2)}</g>
      ${e(40, -73, 6, 5, dark)}${line('M72 -36 Q78 -34 82 -38', '#2A1A10', 1.4)}
      ${bird ? `<g class="cp-bird">${e(50, -80, 9, 6, '#F2C14E')}${c(58, -84, 4.6, '#F2C14E')}${p('M62 -85 L68 -84 L62 -82 Z', '#E8762B')}${c(59.5, -85.5, 1, '#222')}${p('M42 -80 L34 -84 L40 -76 Z', '#D9A400')}</g>` : ''}
    </g>
    ${c(0, -34, 52, '#fff', 'fill-opacity="0" class="cp-hit"')}
  </g>`;
}

function crabSVG() {
  return `<g class="bp-crab-in">${e(0, -10, 16, 10, '#E8553D')}${c(-6, -20, 3.6, '#FFFFFF')}${c(6, -20, 3.6, '#FFFFFF')}${c(-6, -20, 1.8, '#222')}${c(6, -20, 1.8, '#222')}
    ${line('M-14 -6 L-24 0 M-15 -10 L-26 -6 M14 -6 L24 0 M15 -10 L26 -6', '#C9402B', 2.6)}
    ${p('M-16 -14 Q-30 -24 -24 -32 Q-18 -26 -22 -20 Z', '#E8553D')}${p('M16 -14 Q30 -24 24 -32 Q18 -26 22 -20 Z', '#E8553D')}
    ${line('M-4 -6 Q0 -3 4 -6', '#8E2A1C', 1.4)}${c(0, -12, 26, '#fff', 'fill-opacity="0"')}</g>`;
}

const SHELLS = [
  { id: 'rosa', name: 'Concha rosa', svg: () => p('M0 -2 L-12 -16 Q0 -26 12 -16 Z', '#F7A6C8') + line('M0 -2 L-6 -18 M0 -2 L0 -21 M0 -2 L6 -18', '#E07FA6', 1.4) },
  { id: 'caramujo', name: 'Caramujo', svg: () => e(0, -9, 11, 8, '#E9C79A') + line('M-6 -9 Q0 -16 6 -9 Q0 -4 -2 -9', '#B98250', 1.8) },
  { id: 'estrela', name: 'Estrela-do-mar', svg: () => p(starPath(0, -11, 13, 6), '#FF9A3C') + c(0, -11, 2.4, '#FFD08A') },
  { id: 'buzio', name: 'Búzio', svg: () => e(0, -9, 8, 11, '#FFF4E0', 'stroke="#D9C2A0" stroke-width="1.2"') + line('M0 -18 L0 0', '#C9A57A', 1.6) },
  { id: 'vieira', name: 'Vieira', svg: () => p('M0 0 L-13 -12 Q0 -24 13 -12 Z', '#FFD8A8') + line('M0 0 L-9 -14 M0 0 L-3 -17 M0 0 L3 -17 M0 0 L9 -14', '#E0A86A', 1.2) },
  { id: 'mexilhao', name: 'Mexilhão', svg: () => e(0, -8, 12, 6, '#3B3F6B', 'transform="rotate(-20 0 -8)"') + e(-2, -9, 6, 2.4, '#7B82C4', 'opacity=".6" transform="rotate(-20 -2 -9)"') },
];

const FLAVORS = [
  { id: 'morango', name: 'Morango', c: '#FF8FB0', icon: '🍓' },
  { id: 'chocolate', name: 'Chocolate', c: '#8B5A3C', icon: '🍫' },
  { id: 'creme', name: 'Creme', c: '#FFF1C9', icon: '🍦' },
  { id: 'limao', name: 'Limão', c: '#B8E986', icon: '🍋' },
  { id: 'acai', name: 'Açaí', c: '#7B3F8C', icon: '🫐' },
  { id: 'flocos', name: 'Flocos', c: '#FFFFFF', icon: '🍪' },
];
const TOPS = [
  { id: 'nada', name: 'Sem nada', icon: '✖️' },
  { id: 'granulado', name: 'Granulado', icon: '🌈' },
  { id: 'calda', name: 'Calda', icon: '🍫' },
  { id: 'cereja', name: 'Cereja', icon: '🍒' },
];

// sorvete com origem na mão (desenhado para cima)
export function icecreamSVG(ic, s = 1) {
  let g = '';
  if (ic.base === 'copinho') g += p('M-14 -6 L14 -6 L10 14 L-10 14 Z', '#FF6FA3') + r(-15, -9, 30, 5, '#FFFFFF', 2) + line('M-8 0 L8 0', '#FFFFFF', 1.6, 'opacity=".6"');
  else g += p('M-12 -6 L12 -6 L0 22 Z', '#E8B66A') + line('M-8 -2 L4 16 M8 -2 L-4 16 M-4 -6 L6 8 M4 -6 L-6 8', '#C98F3E', 1.2);
  ic.scoops.forEach((id, i) => {
    const f = FLAVORS.find((x) => x.id === id) || FLAVORS[0];
    const y = -14 - i * 15;
    g += c(0, y, 13, f.c, 'stroke="rgba(0,0,0,.08)" stroke-width="1"') + c(-4, y - 4, 3.4, '#FFFFFF', 'opacity=".45"');
    if (id === 'flocos') g += c(-4, y + 2, 1.6, '#4A3426') + c(5, y - 3, 1.6, '#4A3426') + c(2, y + 5, 1.4, '#4A3426');
  });
  const topY = -14 - (Math.max(1, ic.scoops.length) - 1) * 15 - 12;
  if (ic.top === 'granulado') ['#FF5C7A', '#FFD23F', '#5DADE2', '#7BD389', '#B58CF2', '#FF9A3C'].forEach((col, i) => { g += r(-8 + i * 3, topY + 2 + (i % 2) * 5, 4, 1.8, col, 1); });
  if (ic.top === 'calda') g += p(`M-12 ${topY + 8} Q0 ${topY - 2} 12 ${topY + 8} L12 ${topY + 14} Q8 ${topY + 20} 6 ${topY + 12} Q0 ${topY + 18} -4 ${topY + 12} Q-8 ${topY + 18} -12 ${topY + 12} Z`, '#5A3420');
  if (ic.top === 'cereja') g += c(0, topY - 2, 5, '#D9263D') + line(`M0 ${topY - 6} Q3 ${topY - 14} 8 ${topY - 16}`, '#3F8A3F', 1.6) + c(-1.6, topY - 3.6, 1.4, '#FFFFFF', 'opacity=".6"');
  return `<g transform="scale(${s})">${g}</g>`;
}

const FOODS = {
  alho: { name: 'Pão de alho', raw: () => e(0, -8, 16, 8, '#F2D9A6') + e(0, -11, 11, 3, '#FFFFFF', 'opacity=".8"'), cooked: () => e(0, -8, 16, 8, '#D99A55') + e(0, -11, 11, 3, '#FFF4CC') + line('M-8 -4 L-4 -12 M0 -4 L4 -12 M8 -4 L10 -9', '#8C5A2C', 1.6) },
  queijo: { name: 'Queijo coalho', raw: () => r(-2, -2, 4, 14, '#C9A06A', 1) + r(-12, -16, 24, 14, '#FFF4D6', 3), cooked: () => r(-2, -2, 4, 14, '#C9A06A', 1) + r(-12, -16, 24, 14, '#F2C46B', 3) + line('M-8 -14 L-4 -4 M0 -14 L4 -4 M6 -14 L9 -7', '#A8642A', 1.6) },
  milho: { name: 'Milho', raw: () => e(0, -8, 17, 7, '#FFE58A') + p('M14 -8 Q26 -14 30 -6 Q22 -4 14 -6 Z', '#9AD07A'), cooked: () => e(0, -8, 17, 7, '#F7C845') + [-10, -4, 2, 8].map((x) => c(x, -9, 1.8, '#D9952B')).join('') + p('M14 -8 Q26 -14 30 -6 Q22 -4 14 -6 Z', '#7FB861') },
};

const BOTTLE_NOTES = [
  'Ahoy, marujinha! Quem achar esta garrafa ganha um abraço de capivara (bem fofinho). Assinado: Charllotte 🧝‍♀️',
  'Psiu! Ontem à noite eu vi uma tartaruga dando tchauzinho para o Jack lá no céu. Será que você vê também? 🐢⭐',
  'Mensagem do Polo Norte: o Papai Noel também ama praia, mas só de gorro e protetor solar! 🎅🧴',
  'Desafio da Charllotte: monte um castelo de areia com 5 andares e dê um nome para ele! 🏰',
  'Sabia? As capivaras adoram cochilar no sol depois do almoço. Igualzinho a mim! 😴',
  'Se você achou esta garrafa, faça um pedido para o mar. O mar guarda segredos muito bem! 🌊💙',
];

const SEE = [
  { id: 'capi', name: 'uma capivara', icon: '🐾' },
  { id: 'garca', name: 'uma garça branca', icon: '🪶' },
  { id: 'lancha', name: 'uma lancha correndo', icon: '🚤' },
  { id: 'tartaruga', name: 'uma tartaruga', icon: '🐢' },
  { id: 'gaivota', name: 'uma gaivota', icon: '🕊️' },
];

const BOOTH_LINES = ['Bom dia! Hoje passou uma família de capivaras por aqui! 🐾', 'Olá! Cuidado com o sol: passe protetor! 🧴', 'Bem-vindos ao Frade! A Rochinha já abriu! 🍦', 'Psiu... vi uma elfa de gorro vermelho correndo por aí! 🤫',
  'O mar está calminho hoje, bom para um mergulho! 🌊', 'Uma capivara quis entrar, mas não estava na lista! 😄', 'Bom passeio! Não esquece o chapéu! 👒', 'Hoje passou um barquinho com o Papai Noel dentro! ⛵'];

// ---------- piscina (coordenadas do cômodo) ----------
const POOL = { yb: 346, yf: 420, xb0: 250, xb1: 750, xf0: 230, xf1: 770 };
const poolX = (y) => { const k = (y - POOL.yb) / (POOL.yf - POOL.yb); return [POOL.xb0 + (POOL.xf0 - POOL.xb0) * k, POOL.xb1 + (POOL.xf1 - POOL.xb1) * k]; };
const inPool = (lx, ly) => { if (ly < POOL.yb || ly > POOL.yf + 6) return false; const [a, b] = poolX(Math.min(ly, POOL.yf)); return lx > a && lx < b; };
const SWIM_S = 0.8;
const SWIM_DROP = 72; // pés ficam 72 abaixo da linha d'água
const FLOATS = [null, 'rosquinha', 'unicornio', 'flamingo'];

function floatFront(kind, x, y) {
  if (!kind) return '';
  const ring = { rosquinha: '#FF8FB0', unicornio: '#FFFFFF', flamingo: '#FF7FA8' }[kind];
  let s = p(`M${x - 40} ${y} Q${x - 40} ${y + 18} ${x} ${y + 18} Q${x + 40} ${y + 18} ${x + 40} ${y} Q${x + 30} ${y + 8} ${x} ${y + 8} Q${x - 30} ${y + 8} ${x - 40} ${y} Z`, ring, 'stroke="rgba(0,0,0,.08)" stroke-width="1.5"');
  if (kind === 'rosquinha') ['#FFD23F', '#5DADE2', '#FFFFFF', '#7BD389', '#B58CF2'].forEach((col, i) => { s += r(x - 28 + i * 13, y + 9 + (i % 2) * 3, 6, 2.4, col, 1); });
  if (kind === 'unicornio') s += p(`M${x + 36} ${y + 4} Q${x + 44} ${y - 30} ${x + 58} ${y - 34} Q${x + 66} ${y - 30} ${x + 60} ${y - 22} Q${x + 50} ${y - 20} ${x + 46} ${y + 6} Z`, '#FFFFFF') +
    p(`M${x + 58} ${y - 34} L${x + 64} ${y - 50} L${x + 62} ${y - 33} Z`, '#FFD23F') + c(x + 56, y - 28, 1.6, '#333') + p(`M${x + 44} ${y - 26} Q${x + 36} ${y - 18} ${x + 40} ${y - 6}`, 'none', 'stroke="#B58CF2" stroke-width="4"');
  if (kind === 'flamingo') s += p(`M${x + 36} ${y + 4} Q${x + 40} ${y - 30} ${x + 52} ${y - 36} Q${x + 62} ${y - 38} ${x + 60} ${y - 28} Q${x + 50} ${y - 28} ${x + 46} ${y + 6} Z`, '#FF7FA8') +
    p(`M${x + 60} ${y - 32} L${x + 68} ${y - 28} L${x + 60} ${y - 26} Z`, '#2A2A30') + c(x + 55, y - 33, 1.5, '#333');
  return s;
}

/**
 * api: { svg, state, save, G, player(), cats(), play, playSong, stopSong, floatLabel, burst, toast, openModal, svgToClient, clientToSvg,
 *        speechAt, bumpStat, actorsLayer, depthSort, headClient, keyOf, avatarSVG, look(), setNight, unlockItem, clampGround }
 */
export function initBeach(api) {
  const st = () => {
    api.state.beach = api.state.beach || {};
    const b = api.state.beach;
    b.hearts = b.hearts || [];
    b.shells = b.shells || {};
    b.castle = b.castle || {};
    b.bottle = b.bottle || {};
    return b;
  };
  let active = false;
  let raf = 0;
  let last = 0;
  let capys = [];
  let crab = null;
  let rings = [];
  let foods = [];
  let night = false;
  let printsG = null;
  let lastPrint = null;
  let swim = null; // { ov, yw, x, tx, tyw, float, then }
  let icecream = null; // { comp, t0, timer }
  let tipCapy = false;
  const P = () => api.player();
  const G = () => api.G;
  const here = () => G().loc === 'praia';
  const roomOf = (x) => Math.floor(x / RW);
  const say = (txt, x, y) => { const pt = api.svgToClient(x, y); api.floatLabel(txt, pt.x, pt.y); };
  const sayHead = (txt) => { const h = api.headClient(); api.floatLabel(txt, h.x, h.y); };
  const burstAt = (x, y, chars, n = 10) => { const pt = api.svgToClient(x, y); api.burst(pt.x, pt.y, chars, n); };
  const layer = () => api.actorsLayer();
  const addActor = (html, y, cls = '') => {
    layer().insertAdjacentHTML('beforeend', `<g class="bp-actor ${cls}">${html}</g>`);
    const el = layer().lastElementChild;
    el.__y = y;
    return el;
  };

  // ======================= montagem =======================
  function setup() {
    teardown();
    if (!here()) return;
    active = true;
    const b = st();
    // corações do quarto com as cores escolhidas
    b.hearts.forEach((col, i) => { const h = api.svg.querySelector(`[data-toy="heart${i}"] .hfill`); if (h && col) h.setAttribute('fill', col); });
    // castelo de areia e garrafa do dia
    const k = api.keyOf(G().day);
    showCastle(b.castle[k] || 0);
    const mound = api.svg.querySelector('[data-toy="mound"]');
    if (mound) mound.setAttribute('display', b.bottle[k] ? 'none' : 'inline');
    // coisas pequenas ganham uma área de toque maior (dedinho de criança)
    ['mound', 'frog', 'binoculars', 'hat', 'fruitbowl', 'cart', 'ac'].forEach((name) => {
      const el = api.svg.querySelector(`[data-toy="${name}"]`);
      if (!el || el.querySelector('.bp-hit')) return;
      try {
        const bb = el.getBBox();
        const rad = Math.max(34, Math.min(60, Math.max(bb.width, bb.height) / 2 + 10));
        el.insertAdjacentHTML('beforeend', `<circle class="bp-hit" cx="${(bb.x + bb.width / 2).toFixed(1)}" cy="${(bb.y + bb.height / 2).toFixed(1)}" r="${rad.toFixed(0)}" fill="#fff" fill-opacity="0"/>`);
      } catch { /* */ }
    });
    // pegadas na areia
    layer().insertAdjacentHTML('afterbegin', '<g class="bp-prints" pointer-events="none"></g>');
    printsG = layer().firstElementChild;
    printsG.__y = -5;
    spawnCapys();
    spawnCrab();
    spawnShells();
    spawnRings();
    const hr = new Date().getHours();
    setNightMode(hr >= 19 || hr < 6, true);
    last = performance.now();
    start();
  }

  function teardown() {
    active = false;
    cancelAnimationFrame(raf);
    capys = [];
    crab = null;
    rings = [];
    foods = [];
    swim = null;
    printsG = null;
    const n = api.svg.querySelector('#bnight');
    if (n) n.innerHTML = '';
    night = false;
  }

  function start() {
    if (!active) return;
    cancelAnimationFrame(raf);
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }
  function stop() { cancelAnimationFrame(raf); }

  // ======================= capivaras =======================
  const LAWN = { x0: X(BM, 320), x1: X(BM, 1040), y0: 446, y1: 516 };
  function spawnCapys() {
    const mk = (id, x, y, s, baby, bird) => {
      const el = addActor(capySVG({ s: 1, baby, bird }), y, 'bp-capy');
      el.dataset.capy = id;
      return { id, x, y, s, baby, bird, dir: 1, el, state: 'graze', tx: x, ty: y, until: performance.now() + 2000 + Math.random() * 3000, inner: el.firstElementChild };
    };
    const mom = mk('mae', X(BM, 640), 486, 0.62, false, false);
    capys = [mom, mk('f1', X(BM, 560), 496, 0.36, true, false), mk('f2', X(BM, 520), 482, 0.34, true, false), mk('f3', X(BM, 476), 500, 0.35, true, false),
      mk('pai', X(BM, 880), 470, 0.66, false, true)];
    capys.forEach((cp, i) => { cp.leader = cp.baby ? mom : null; cp.slot = i; placeCapy(cp); });
  }
  function placeCapy(cp) {
    cp.el.__y = cp.y;
    cp.inner.setAttribute('transform', `translate(${cp.x.toFixed(1)} ${cp.y.toFixed(1)}) scale(${(cp.dir * cp.s).toFixed(3)} ${cp.s.toFixed(3)})`);
    cp.inner.style.opacity = cp.gone ? 0 : 1;
  }
  function setCapyState(cp, s) {
    if (cp.state === s) return;
    cp.inner.classList.remove(cp.state);
    cp.state = s;
    cp.inner.classList.add(s);
  }
  function capyTick(cp, dt, now) {
    if (cp.hop) {
      const k = Math.min(1, (now - cp.hop.t0) / 650);
      cp.x = cp.hop.x0 + (cp.hop.x1 - cp.hop.x0) * k;
      cp.y = cp.hop.y0 + (cp.hop.y1 - cp.hop.y0) * k - Math.sin(Math.PI * k) * 60;
      if (k >= 1) {
        cp.hop = null;
        cp.gone = true;
        burstAt(cp.x, cp.y - 20, ['💦', '💧', '🌊'], 8);
        if (roomOf(P().x) === BM) api.play('splash');
        cp.until = now + 9000 + Math.random() * 3000;
      }
      placeCapy(cp);
      return;
    }
    if (cp.gone) {
      if (now > cp.until) {
        cp.gone = false;
        cp.fleeing = false;
        cp.x = LAWN.x0 - 120 - cp.slot * 40;
        cp.y = LAWN.y0 + 20 + Math.random() * 40;
        cp.tx = LAWN.x0 + 120 + Math.random() * 300;
        cp.ty = cp.y;
        setCapyState(cp, 'walk');
      }
      placeCapy(cp);
      return;
    }
    if (cp.fleeing) {
      cp.tx = cp.fleeX;
      cp.ty = LAWN.y0 - 10;
    } else if (cp.leader && !cp.leader.gone && !cp.leader.fleeing) {
      const L = cp.leader;
      const off = 56 + (cp.slot - 1) * 40;
      cp.tx = L.x - L.dir * off * (L.s / 0.62);
      cp.ty = L.y + (cp.slot % 2 ? 10 : -6);
    }
    const dx = cp.tx - cp.x;
    const dy = cp.ty - cp.y;
    const dist = Math.hypot(dx, dy);
    const speed = cp.fleeing ? 170 : cp.leader ? 46 : 26;
    if (cp.state === 'walk' || cp.fleeing || (cp.leader && dist > 24)) {
      if (dist < 3) {
        if (cp.fleeing) {
          cp.hop = { x0: cp.x, y0: cp.y, x1: cp.x + cp.dir * 20, y1: 330, t0: now };
          cp.el.__y = 300;
        } else if (!cp.leader) {
          setCapyState(cp, Math.random() < 0.7 ? 'graze' : 'sit');
          cp.until = now + 3000 + Math.random() * 4000;
        } else setCapyState(cp, 'graze');
      } else {
        setCapyState(cp, 'walk');
        const step = Math.min(dist, speed * dt);
        cp.x += (dx / dist) * step;
        cp.y += (dy / dist) * step * 0.7;
        if (Math.abs(dx) > 1.5) cp.dir = dx > 0 ? 1 : -1;
      }
    } else if (!cp.leader && now > cp.until && !cp.petting) {
      cp.tx = LAWN.x0 + Math.random() * (LAWN.x1 - LAWN.x0);
      cp.ty = LAWN.y0 + Math.random() * (LAWN.y1 - LAWN.y0);
      setCapyState(cp, 'walk');
    } else if (cp.leader && dist <= 24 && cp.state === 'walk') setCapyState(cp, 'graze');
    placeCapy(cp);
  }
  function scareCapys() {
    capys.forEach((cp) => {
      if (cp.gone || cp.fleeing || cp.hop) return;
      cp.fleeing = true;
      cp.fleeX = Math.max(LAWN.x0 + 40, Math.min(LAWN.x1 - 40, cp.x + (Math.random() - 0.5) * 120));
      cp.inner.classList.remove('happy');
    });
    api.play('squeak');
    say('As capivaras se assustaram e pularam na água! 💦', P().x, P().y - 230);
  }
  function petCapy(cp) {
    if (!cp || cp.gone || cp.fleeing) return;
    const pl = P();
    const side = pl.x < cp.x ? -1 : 1;
    if (!tipCapy) {
      tipCapy = true;
      api.toast('🐾 Chegue devagarinho! Se você <b>correr</b>, as capivaras pulam na água.<br><small>(Dois toques rápidos no chão = correr)</small>', 4200);
    }
    pl.walkTo(cp.x + side * (70 + 60 * cp.s), api.clampGround(cp.y + 4), () => {
      if (cp.gone || cp.fleeing) return;
      pl.face(cp.x - pl.x);
      pl.doAct('pet');
      cp.petting = true;
      cp.inner.classList.add('happy');
      setCapyState(cp, 'sit');
      cp.until = performance.now() + 4000;
      api.play('capy');
      burstAt(cp.x + cp.dir * 30 * cp.s, cp.y - 70 * cp.s, ['💖', '🐾', '💕'], 8);
      say(pickOne(['Ela gostou! 💖', 'Que fofura! 🥰', 'Capivara feliz! 😊', 'Hmmm, carinho bom...']), cp.x, cp.y - 90 * cp.s);
      api.bumpStat('capy');
      setTimeout(() => { cp.petting = false; cp.inner.classList.remove('happy'); }, 3600);
    });
  }
  function birdFly(cp) {
    const b = cp.inner.querySelector('.cp-bird');
    if (!b || b.classList.contains('fly')) return;
    b.classList.add('fly');
    api.play('tweet');
    setTimeout(() => b.classList.remove('fly'), 7000);
  }

  // ======================= caranguejo =======================
  function spawnCrab() {
    const el = addActor(`<g class="bp-crab">${crabSVG()}</g>`, 450, 'bp-crabA');
    crab = { el, inner: el.firstElementChild, x: X(BPR, 760), y: 352, dir: 1, hideUntil: 0 };
    placeCrab();
  }
  function placeCrab() {
    if (!crab) return;
    crab.el.__y = crab.y;
    crab.inner.setAttribute('transform', `translate(${crab.x.toFixed(1)} ${crab.y}) scale(.9)`);
  }
  function crabTick(dt, now) {
    if (!crab) return;
    if (crab.hideUntil) {
      if (now > crab.hideUntil) { crab.hideUntil = 0; crab.inner.classList.remove('hide'); crab.x = X(BPR, 600 + Math.random() * 420); }
      return;
    }
    crab.x += crab.dir * 34 * dt;
    if (crab.x > X(BPR, 1050)) crab.dir = -1;
    if (crab.x < X(BPR, 560)) crab.dir = 1;
    placeCrab();
  }

  // ======================= conchas =======================
  let shellEls = [];
  function spawnShells() {
    shellEls = [];
    const used = [];
    SHELLS.forEach((sh, i) => {
      let x;
      let y;
      for (let tries = 0; tries < 20; tries++) {
        x = X(BPR, 110 + Math.random() * 930);
        y = 452 + Math.random() * 62;
        const lx = x - X(BPR, 0);
        if ((lx > 280 && lx < 510) || (lx > 660 && lx < 890) || (lx > 920 && lx < 1040)) continue; // castelo, canga e montinho
        if (used.every(([ux, uy]) => Math.hypot(ux - x, uy - y) > 90)) break;
      }
      used.push([x, y]);
      const el = addActor(`<g class="bp-shell" data-shell="${i}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">${sh.svg()}${c(0, -10, 22, '#fff', 'fill-opacity="0"')}</g>`, y);
      shellEls.push(el);
    });
  }
  function pickShell(el) {
    const g = el.querySelector('.bp-shell') || el;
    const i = +g.dataset.shell;
    const sh = SHELLS[i];
    const m = /translate\(([-\d.]+) ([-\d.]+)\)/.exec(g.getAttribute('transform'));
    const x = +m[1];
    const y = +m[2];
    const pl = P();
    pl.walkTo(x + (pl.x < x ? -40 : 40), api.clampGround(y + 4), () => {
      pl.face(x - pl.x);
      pl.doAct('dig', { dur: 0.9 });
      setTimeout(() => {
        const host = g.closest('.bp-actor');
        if (host) host.remove();
        api.play('sparkle');
        const b = st();
        b.shells[sh.id] = (b.shells[sh.id] || 0) + 1;
        api.save();
        api.bumpStat('shells');
        const kinds = SHELLS.filter((s2) => b.shells[s2.id]).length;
        say(`🐚 ${sh.name}!`, x, y - 60);
        if (kinds === SHELLS.length && !b.allShells) {
          b.allShells = true;
          api.save();
          setTimeout(() => api.toast('🐚 Coleção completa! Você achou os 6 tipos de conchas! 🎉', 3800), 600);
        } else setTimeout(() => api.toast(`🐚 Coleção de conchas: <b>${kinds} de ${SHELLS.length}</b> tipos`, 2400), 500);
      }, 700);
    });
  }

  // ======================= castelo e garrafa =======================
  function showCastle(n) {
    for (let i = 1; i <= 5; i++) {
      const g = api.svg.querySelector(`[data-toy="sandcastle"] .sc${i}`);
      if (g) g.setAttribute('display', i <= n ? 'inline' : 'none');
    }
  }
  function buildCastle() {
    const b = st();
    const k = api.keyOf(G().day);
    const n = b.castle[k] || 0;
    const pl = P();
    if (pl.act === 'dig') return; // ainda cavando a etapa anterior
    pl.walkTo(X(BPR, 520), 458, () => {
      pl.face(-1);
      if (n >= 5) {
        api.play('sparkle');
        burstAt(X(BPR, 390), 380, ['🏰', '✨', '🐚'], 10);
        sayHead('Que castelo lindo! 🏰');
        return;
      }
      pl.doAct('dig', {
        then: () => {
          b.castle[k] = n + 1;
          api.save();
          showCastle(n + 1);
          api.play('puff');
          burstAt(X(BPR, 390), 410, ['✨', '🟫', '⭐'], 8);
          if (n + 1 === 5) {
            api.play('reward');
            burstAt(X(BPR, 390), 360, ['🏰', '🎉', '⭐', '🐚'], 16);
            sayHead('Castelo pronto! 🏰');
            api.bumpStat('castles');
          } else sayHead(['Primeiro o montinho!', 'Uma torre!', 'Mais uma torre!', 'A muralha!'][n]);
        },
      });
    });
  }
  async function digBottle() {
    const b = st();
    const k = api.keyOf(G().day);
    const pl = P();
    pl.walkTo(X(BPR, 900), 482, () => {
      pl.face(1);
      pl.doAct('dig', {
        then: async () => {
          if (b.bottle[k]) return;
          b.bottle[k] = true;
          api.save();
          const mound = api.svg.querySelector('[data-toy="mound"]');
          if (mound) mound.setAttribute('display', 'none');
          api.play('magic');
          burstAt(X(BPR, 980), 440, ['🍾', '✨', '📜'], 10);
          const note = BOTTLE_NOTES[(G().day + Object.keys(b.bottle).length) % BOTTLE_NOTES.length];
          await api.openModal(`<div class="bottle-card"><div class="bottle-ico">🍾</div><h2>Uma garrafa com mensagem!</h2><p class="bottle-note">${note}</p>
            <button class="big-btn red" data-answer="ok">Que legal!</button></div>`, 'paper');
        },
      });
    });
  }

  // ======================= piscina =======================
  function spawnRings() {
    rings = [];
    const cols = ['#FF5C7A', '#FFD23F', '#5DADE2', '#7BD389', '#B58CF2'];
    cols.forEach((col, i) => {
      const ly = 360 + Math.random() * 48;
      const [a, bb] = poolX(ly);
      const lx = a + 40 + ((bb - a - 80) * (i + Math.random() * 0.6)) / 5;
      const x = X(BP, lx);
      const el = addActor(`<g class="bp-ring" data-ring="${i}" transform="translate(${x.toFixed(1)} ${ly.toFixed(1)})">${e(0, 0, 13, 5, 'none', `stroke="${col}" stroke-width="4.5" opacity=".75"`)}${e(0, 0, 24, 14, '#fff', 'fill-opacity="0"')}</g>`, ly - 40);
      rings.push({ i, x, y: ly, el });
    });
  }
  function waterSVG(lx, yw, kind) {
    const [a, b] = poolX(yw);
    const off = X(BP, 0);
    const [fa, fb] = [POOL.xf0, POOL.xf1];
    let s = p(`M${a} ${yw} L${b} ${yw} L${fb} ${POOL.yf} L${fa} ${POOL.yf} Z`, '#5CC8E0', 'opacity=".93"');
    s += line(`M${a + 20} ${yw + 14} L${b - 30} ${yw + 14} M${a + 60} ${yw + 30} L${b - 80} ${yw + 30}`, '#BDF0FA', 2.4, 'opacity=".6" stroke-dasharray="26 18"');
    s += r(fa - 10, POOL.yf, fb - fa + 20, 12, '#F4F2EC', 3) + r(fa - 10, POOL.yf + 10, fb - fa + 20, 3, '#000', 0, 'opacity=".06"');
    s += e(lx, yw + 2, 34, 7, 'none', 'stroke="#FFFFFF" stroke-width="2.4" opacity=".85"');
    s += floatFront(kind, lx, yw);
    return `<g transform="translate(${off} 0)">${s}</g>`;
  }
  function renderWater() {
    if (!swim) return;
    const lx = swim.x - X(BP, 0);
    swim.ov.innerHTML = waterSVG(lx, swim.yw, FLOATS[swim.float]);
    swim.ov.__y = 701 + swim.yw;
  }
  function clampSwim(lx, yw) {
    const y = Math.max(362, Math.min(408, yw));
    const [a, b] = poolX(y);
    return [Math.max(a + 40, Math.min(b - 40, lx)), y];
  }
  function startSwim(lx, yw) {
    const pl = P();
    const [x0, y0] = clampSwim(lx, yw);
    const ov = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    ov.setAttribute('class', 'overlay');
    ov.setAttribute('pointer-events', 'none');
    layer().appendChild(ov);
    swim = { ov, x: X(BP, x0), yw: y0, tx: X(BP, x0), tyw: y0, float: swim && swim.float ? swim.float : 0 };
    renderWater();
    pl.doAct('swim', {
      at: [swim.x, swim.yw + SWIM_DROP], s: SWIM_S, z: 700 + swim.yw, face: pl.dir, stand: [swim.x, 446],
      update: (t, A) => {
        if (!swim) return;
        const dt = Math.min(0.25, Math.max(0, t - (swim.lastT ?? t)));
        swim.lastT = t;
        const dx = swim.tx - swim.x;
        const dy = swim.tyw - swim.yw;
        const d = Math.hypot(dx, dy);
        if (d > 1.5) {
          const step = Math.min(d, 130 * dt);
          swim.x += (dx / d) * step;
          swim.yw += (dy / d) * step;
          if (Math.abs(dx) > 2) pl.face(dx);
          renderWater();
          A.z = 700 + swim.yw;
        } else if (swim.then) { const fn = swim.then; swim.then = null; fn(); }
        A.at = [swim.x, swim.yw + SWIM_DROP];
        A.stand = [swim.x, 446];
      },
      onEnd: () => { if (swim) { swim.ov.remove(); swim = null; } pl.fade(1); },
    });
    api.depthSort(layer());
  }
  function jumpIn(lx) {
    const pl = P();
    const [x0, yw] = clampSwim(lx, 390);
    const sx = X(BP, x0);
    pl.walkTo(sx, 444, () => {
      pl.face(1);
      const A0 = [sx, 444];
      const B0 = [sx, yw + SWIM_DROP];
      api.play('whoosh');
      pl.doAct('cannon', {
        at: [...A0], s: SWIM_S, z: 900,
        update: (t, A) => {
          const k = Math.max(0, Math.min(1, t / 0.9));
          A.at = [A0[0], A0[1] + (B0[1] - A0[1]) * k - Math.sin(Math.PI * k) * 120];
        },
        then: () => {
          api.play('splash');
          setTimeout(() => api.play('splash'), 120);
          burstAt(sx, yw, ['💦', '💧', '🌊', '💦'], 14);
          sayHead('Bomba! 💦');
          startSwim(x0, yw);
          if (!st().swimTip) { st().swimTip = true; api.save(); api.toast('🏊 Toque na água para nadar, nas argolas para mergulhar e em você para trocar a boia!', 4400); }
        },
      });
    });
  }
  function swimTo(lx, ly, then) {
    if (!swim) return;
    const [x, yw] = clampSwim(lx, ly);
    swim.tx = X(BP, x);
    swim.tyw = yw;
    swim.then = then || null;
  }
  function climbOut(then) {
    if (!swim) { if (then) then(); return; }
    const lx = swim.x - X(BP, 0);
    swimTo(lx, 408, () => {
      const pl = P();
      api.play('splash');
      pl.endAct();
      pl.teleport(swim ? swim.x : pl.x, 446);
      if (then) then();
    });
  }
  function dive(then) {
    const pl = P();
    api.play('bubble');
    pl.fade(0.18);
    burstAt(swim ? swim.x : pl.x, swim ? swim.yw - 10 : pl.y - 60, ['🫧', '🫧', '💧'], 6);
    setTimeout(() => { pl.fade(1); if (then) then(); }, 900);
  }
  function grabRing(ring) {
    const lx = ring.x - X(BP, 0);
    swimTo(lx, ring.y, () => dive(() => {
      if (!ring.el.isConnected) return;
      ring.el.remove();
      rings = rings.filter((rg) => rg !== ring);
      api.play('pop');
      const left = rings.length;
      sayHead(left ? `Argola! ${5 - left}/5` : 'Todas as argolas! 🎉');
      if (!left) {
        api.play('reward');
        burstAt(ring.x, ring.y - 80, ['🎉', '💦', '⭐', '🏅'], 16);
        api.bumpStat('rings');
        setTimeout(() => { if (active) spawnRings(); }, 6000);
      }
    }));
  }

  // ======================= churrasco =======================
  function startGrill() {
    const pl = P();
    if (foods.length) { sayHead(foods.some((f) => f.ready) ? 'Toque na comida pronta! 😋' : 'Está assando... ⏳'); return; }
    pl.walkTo(X(BM, 300), 452, () => {
      pl.face(-1);
      pl.doAct('grill');
      api.play('crackle');
      ['alho', 'queijo', 'milho'].forEach((id, i) => {
        const x = X(BM, 105 + i * 46);
        const y = 292;
        const el = addActor(`<g class="bp-food" data-food="${id}" transform="translate(${x} ${y})"><g class="fd-raw">${FOODS[id].raw()}</g><g class="fd-ck">${FOODS[id].cooked()}</g>
          <g class="fd-smoke">${c(-4, -22, 6, '#FFFFFF')}${c(4, -32, 7, '#FFFFFF')}</g>${c(0, -8, 24, '#fff', 'fill-opacity="0"')}</g>`, 300);
        const f = { id, x, y, el, ready: false };
        foods.push(f);
        requestAnimationFrame(() => el.firstElementChild && el.firstElementChild.classList.add('cooking'));
        setTimeout(() => {
          if (!el.isConnected) return;
          f.ready = true;
          el.firstElementChild.classList.add('ready');
          if (i === 2 && roomOf(P().x) === BM) { api.play('sparkle'); say('Prontinho! 🔥', X(BM, 150), 240); }
        }, 5200 + i * 500);
      });
      setTimeout(() => sayHead('Churrasco! 🔥'), 400);
    });
  }
  function eatFood(f) {
    if (!f.ready) { sayHead('Ainda está assando... ⏳'); return; }
    const pl = P();
    pl.walkTo(X(BM, 300), 452, () => {
      f.el.remove();
      foods = foods.filter((x) => x !== f);
      pl.face(-1);
      pl.doAct('munch', {
        tool: `<g transform="translate(0 -6)">${FOODS[f.id].cooked()}</g>`,
        then: () => { burstAt(pl.x, pl.y - 200, ['😋', '💖', '🔥'], 8); sayHead(`Hmmm, ${FOODS[f.id].name.toLowerCase()}!`); },
      });
      [300, 1000, 1700].forEach((ms) => setTimeout(() => api.play('nham'), ms));
    });
  }

  // ======================= sorvete =======================
  async function openIcecream() {
    const pl = P();
    const comp = { base: 'casquinha', scoops: ['morango'], top: 'granulado' };
    const prev = () => `<svg viewBox="-55 -130 110 180">${icecreamSVG(comp, 2)}</svg>`;
    const btn = (g, it, on) => `<button class="icb-b ${on ? 'on' : ''}" data-g="${g}" data-v="${it.id}" ${it.c ? `style="--dot:${it.c}"` : ''}>${it.c ? '<i></i>' : ''}<span>${it.icon || ''}</span>${it.name}</button>`;
    const html = () => `<div class="icb"><h2>🍦 Sorveteria Rochinha</h2>
      <div class="icb-row"><div class="icb-prev">${prev()}</div><div class="icb-opts">
        <p>1. Casquinha ou copinho?</p><div class="icb-btns">${[{ id: 'casquinha', name: 'Casquinha', icon: '🍦' }, { id: 'copinho', name: 'Copinho', icon: '🥤' }].map((it) => btn('base', it, comp.base === it.id)).join('')}</div>
        <p>2. Sabores (até 3 bolas) <button class="icb-mini" data-g="clear">↩️ Recomeçar</button></p><div class="icb-btns">${FLAVORS.map((f) => btn('flavor', f, false)).join('')}</div>
        <p>3. Cobertura</p><div class="icb-btns">${TOPS.map((t) => btn('top', t, comp.top === t.id)).join('')}</div>
      </div></div>
      <div class="row"><button class="big-btn grey" data-answer="no">Agora não</button><button class="big-btn red" data-answer="ok">Quero esse! 🍦</button></div></div>`;
    const promise = api.openModal(html(), 'wide icb-modal');
    const card = document.querySelector('#modal-card');
    const refresh = () => {
      card.querySelector('.icb-prev').innerHTML = prev();
      card.querySelectorAll('.icb-b[data-g="base"]').forEach((b) => b.classList.toggle('on', b.dataset.v === comp.base));
      card.querySelectorAll('.icb-b[data-g="top"]').forEach((b) => b.classList.toggle('on', b.dataset.v === comp.top));
    };
    card.querySelectorAll('[data-g]').forEach((b) => b.addEventListener('click', () => {
      const g = b.dataset.g;
      api.play('pop');
      if (g === 'base') comp.base = b.dataset.v;
      if (g === 'top') comp.top = b.dataset.v;
      if (g === 'clear') comp.scoops = [];
      if (g === 'flavor') { if (comp.scoops.length >= 3) comp.scoops.shift(); comp.scoops.push(b.dataset.v); }
      refresh();
    }));
    const a = await promise;
    if (a !== 'ok') return;
    if (!comp.scoops.length) comp.scoops = ['creme'];
    giveIcecream(comp);
    const b = st();
    b.flavors = b.flavors || {};
    comp.scoops.forEach((f) => { b.flavors[f] = true; });
    api.save();
    api.bumpStat('icecream');
    void pl;
  }
  function giveIcecream(comp) {
    const pl = P();
    if (pl.held) api.dropHeld();
    pl.hold({ id: '_sorvete', kind: 'icecream', name: 'Sorvete' }, icecreamSVG(comp, 0.95));
    api.play('reward');
    sayHead('🍦 Oba, sorvete!');
    clearInterval(icecream && icecream.timer);
    const t0 = performance.now();
    icecream = { comp, t0, timer: setInterval(() => {
      if (!pl.held || pl.held.id !== '_sorvete') { clearInterval(icecream.timer); icecream = null; return; }
      const secs = (performance.now() - t0) / 1000;
      const hp = pl.handPoint();
      if (secs > 26) {
        clearInterval(icecream.timer);
        icecream = null;
        pl.hold(null);
        api.play('nope');
        sayHead('Ops! Derreteu tudo! 😅');
        burstAt(hp.x, hp.y, ['💧', '🍦', '💦'], 8);
        return;
      }
      if (secs > 6) say('💧', hp.x + (Math.random() - 0.5) * 16, hp.y + 10);
      if (secs > 16 && Math.random() < 0.4) sayHead('Está derretendo! 🥵');
    }, 2600) };
  }
  function eatIcecream() {
    const pl = P();
    if (!pl.held || pl.held.id !== '_sorvete') return false;
    pl.doAct('munch', { then: () => { pl.hold(null); burstAt(pl.x, pl.y - 200, ['😋', '🍦', '💖'], 10); sayHead('Hmmm, que gelado! 🍦'); } });
    [300, 1000, 1700].forEach((ms) => setTimeout(() => api.play('nham'), ms));
    if (icecream) { clearInterval(icecream.timer); icecream = null; }
    return true;
  }

  // ======================= passeio de lancha =======================
  async function boatRide() {
    const pl = P();
    pl.walkTo(X(BM, 900), 452, async () => {
      pl.face(1);
      api.play('splash');
      const kid = `<g transform="translate(418 304) scale(.3)">${api.avatarSVG(api.look(), { hit: false })}</g>`;
      const html = `<div class="ride"><h2>🚤 Passeio de lancha pela baía</h2>
        <div class="ride-stage"><svg class="ride-svg" viewBox="0 0 800 380" preserveAspectRatio="xMidYMid meet">
          <defs><linearGradient id="rdSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9AD8F7"/><stop offset="1" stop-color="#E4F6FF"/></linearGradient></defs>
          ${r(0, 0, 800, 380, 'url(#rdSky)')}${c(690, 70, 34, '#FFE66D')}
          ${p('M0 190 Q90 120 180 170 Q260 110 360 168 Q470 100 560 160 Q660 120 800 170 L800 200 L0 200 Z', '#7FA6BF')}
          ${p('M60 200 Q140 150 230 196 Z', '#4FA85A')}${p('M520 200 Q600 140 700 198 Z', '#5DB866')}
          ${r(0, 196, 800, 190, '#3FA9C9')}${[[100, 240], [300, 300], [520, 260], [680, 330], [180, 340]].map(([x, y]) => line(`M${x} ${y} q10 -6 20 0 q10 6 20 0`, '#BDEFFF', 2.4, 'opacity=".7"')).join('')}
          <g class="ride-sea"></g>
          <g class="ride-boat">${kid}${p('M300 280 L440 280 L420 312 L318 312 Z', '#FFFFFF')}${r(318, 250, 70, 32, '#FFFFFF', 8, 'stroke="#D6E4EE" stroke-width="2"')}
            ${r(328, 258, 16, 12, '#5DADE2', 3)}${r(352, 258, 16, 12, '#5DADE2', 3)}${line('M306 304 L432 304', '#D9263D', 4)}${line('M300 296 Q280 300 262 292', '#FFFFFF', 4, 'opacity=".8"')}</g>
        </svg></div>
        <p class="ride-count">Toque nos golfinhos 🐬 e nas tartarugas 🐢 que aparecerem!</p>
        <button class="big-btn red" data-answer="ok">Voltar para o píer</button></div>`;
      const pr = api.openModal(html, 'wide ride-modal');
      const card = document.querySelector('#modal-card');
      const sea = card.querySelector('.ride-sea');
      const count = { golfinho: 0, tartaruga: 0 };
      const countEl = card.querySelector('.ride-count');
      let n = 0;
      const spawn = () => {
        if (!card.isConnected || !sea.isConnected) return;
        const kind = n % 3 === 2 ? 'tartaruga' : 'golfinho';
        n += 1;
        const x = 80 + Math.random() * 620;
        const y = 236 + Math.random() * 100;
        const svgNS = 'http://www.w3.org/2000/svg';
        const g = document.createElementNS(svgNS, 'g');
        g.setAttribute('class', `ride-${kind}`);
        g.setAttribute('transform', `translate(${x.toFixed(0)} ${y.toFixed(0)})`);
        g.innerHTML = kind === 'golfinho'
          ? `<g class="rd-in">${p('M-30 0 Q-10 -30 26 -12 Q34 -8 40 -10 L36 -4 Q20 6 -30 0 Z', '#7D97AD')}${p('M-4 -18 L2 -30 L8 -16 Z', '#6A8499')}${p('M-30 0 L-42 -8 L-40 6 Z', '#6A8499')}${c(24, -14, 1.8, '#222')}${e(4, -6, 14, 4, '#C9D8E4', 'opacity=".7"')}</g>${c(0, -10, 40, '#fff', 'fill-opacity="0"')}`
          : `<g class="rd-in">${e(0, 0, 26, 12, '#5E8B5A')}${p('M-18 -4 L-6 -10 L6 -10 L18 -4 L6 2 L-6 2 Z', '#7FAE6E', 'opacity=".8"')}${e(28, -6, 9, 7, '#8DBA7A')}${c(32, -8, 1.6, '#222')}</g>${c(0, -4, 36, '#fff', 'fill-opacity="0"')}`;
        g.addEventListener('pointerdown', () => {
          if (g.classList.contains('got')) return;
          g.classList.add('got');
          count[kind] += 1;
          api.play(kind === 'golfinho' ? 'splash' : 'pop');
          countEl.textContent = `🐬 ${count.golfinho} golfinhos · 🐢 ${count.tartaruga} tartarugas`;
        });
        sea.appendChild(g);
        setTimeout(() => g.remove(), 2600);
        setTimeout(spawn, 1100 + Math.random() * 700);
      };
      setTimeout(spawn, 700);
      await pr;
      sea.innerHTML = '';
      const tot = count.golfinho + count.tartaruga;
      if (tot) api.toast(`🚤 Que passeio! Você viu <b>${count.golfinho}</b> golfinhos e <b>${count.tartaruga}</b> tartarugas!`, 3400);
    });
  }

  // ======================= binóculo: "Eu vejo..." =======================
  function seeSceneSVG() {
    const things = {
      capi: `<g transform="translate(250 300)">${capySVG({ s: 0.42 })}</g>`,
      garca: `<g transform="translate(560 262)">${line('M0 0 L-4 30 M6 0 L8 30', '#E0A800', 2)}${e(2, -12, 14, 9, '#FFFFFF')}${line('M12 -16 Q22 -38 18 -44', '#FFFFFF', 4)}${c(18, -46, 5, '#FFFFFF')}${p('M22 -47 L36 -44 L22 -43 Z', '#E0A800')}</g>`,
      lancha: `<g class="see-boat" transform="translate(380 214)">${p('M-30 0 L30 0 L22 10 L-24 10 Z', '#FFFFFF')}${r(-12, -10, 22, 10, '#FFFFFF', 3)}${line('M-40 8 Q-56 10 -70 6', '#FFFFFF', 3, 'opacity=".8"')}</g>`,
      tartaruga: `<g transform="translate(624 236)">${e(0, 0, 14, 5, '#5E8B5A')}${e(16, -4, 6, 5, '#8DBA7A')}${c(18, -6, 1.2, '#222')}${e(2, 3, 22, 3, '#BDEFFF', 'opacity=".6"')}</g>`,
      gaivota: `<g transform="translate(260 80)">${line('M-16 0 Q-8 -10 0 0 Q8 -10 16 0', '#FFFFFF', 3.4)}</g>`,
    };
    const hits = Object.keys(things).map((id) => {
      const m = /translate\((\d+) (\d+)\)/.exec(things[id]);
      return `<g class="see-hit" data-see="${id}">${things[id]}${c(+m[1], +m[2] - 10, 36, '#fff', 'fill-opacity="0"')}</g>`;
    }).join('');
    return `<svg class="see-svg" viewBox="0 0 800 360" preserveAspectRatio="xMidYMid meet">
      <defs><clipPath id="seeClip"><circle cx="270" cy="180" r="190"/><circle cx="530" cy="180" r="190"/></clipPath></defs>
      ${r(0, 0, 800, 360, '#1C1A22')}
      <g clip-path="url(#seeClip)">
        ${r(0, 0, 800, 200, '#A8DDF7')}${p('M0 170 Q100 90 200 150 Q300 80 420 140 Q540 70 640 140 Q720 110 800 150 L800 200 L0 200 Z', '#7FA6BF')}
        ${r(0, 196, 800, 74, '#3FA9C9')}${line('M60 230 q10 -5 20 0 q10 5 20 0 M460 250 q10 -5 20 0 q10 5 20 0', '#BDEFFF', 2)}
        ${p('M0 262 Q400 250 800 262 L800 360 L0 360 Z', '#7BC96F')}${r(0, 262, 800, 10, '#2F7D3E', 0, 'opacity=".5"')}
        ${line('M160 330 Q156 280 170 236', '#A0703F', 7)}${[-150, -100, -40, 20, 200].map((a) => `<path d="M170 236 Q192 222 216 240 Q192 232 170 236 Z" fill="#3FA66B" transform="rotate(${a} 170 236)"/>`).join('')}
        ${hits}
      </g>
      ${c(270, 180, 190, 'none', 'stroke="#2A2730" stroke-width="10"')}${c(530, 180, 190, 'none', 'stroke="#2A2730" stroke-width="10"')}
    </svg>`;
  }
  async function binoculars() {
    const pl = P();
    pl.walkTo(X(BSA, 760), 452, async () => {
      pl.face(1);
      pl.doAct('look', { dur: 2 });
      api.play('click');
      const order = [...SEE].sort(() => Math.random() - 0.5).slice(0, 4);
      let i = 0;
      const pr = api.openModal(`<div class="see"><h2>🔭 Eu vejo, eu vejo...</h2><p class="see-ask"></p>${seeSceneSVG()}
        <button class="big-btn grey" data-answer="ok">Fechar</button></div>`, 'wide see-modal');
      const card = document.querySelector('#modal-card');
      const ask = card.querySelector('.see-ask');
      const show = () => { ask.innerHTML = i < order.length ? `Eu vejo... <b>${order[i].name}</b>! ${order[i].icon} <small>(${i + 1}/${order.length})</small>` : '🎉 Você achou tudo! Que olhos de águia! 🦅'; };
      show();
      card.querySelectorAll('.see-hit').forEach((g) => g.addEventListener('pointerdown', () => {
        if (i >= order.length) return;
        if (g.dataset.see === order[i].id) {
          api.play('sparkle');
          g.classList.add('found');
          i += 1;
          show();
          if (i >= order.length) { api.play('reward'); api.bumpStat('binoculars'); }
        } else {
          api.play('nope');
          ask.innerHTML = `Hmm, não é esse! Procure <b>${order[i].name}</b> 🔍`;
        }
      }));
      await pr;
    });
  }

  // ======================= camas =======================
  function sleepSpot(spot) {
    const pl = P();
    api.play('yawn');
    const room = spot.room;
    const off = room * RW;
    const blanket = spot.blanket === 'S'
      ? `<g transform="translate(${off} 0)">${r(spot.cover[0], spot.cover[1], spot.cover[2], spot.cover[3], '#FFFFFF', 12)}${r(spot.cover[0] + 30, spot.cover[1], spot.cover[2] - 60, spot.cover[3], '#9AA2AC', 6, 'opacity=".9"')}</g>`
      : `<g transform="translate(${off} 0)">${r(spot.cover[0], spot.cover[1], spot.cover[2], spot.cover[3], '#6FAFAA', 12)}${r(spot.cover[0], spot.cover[1] + spot.cover[3] - 8, spot.cover[2], 8, '#5E9E9A', 4)}${line(`M${spot.cover[0] + 6} ${spot.cover[1] + spot.cover[3]} l0 6 M${spot.cover[0] + 26} ${spot.cover[1] + spot.cover[3]} l0 6 M${spot.cover[0] + 46} ${spot.cover[1] + spot.cover[3]} l0 6`, '#5E9E9A', 2)}</g>`;
    const ov = api.addOverlaySVG(blanket, spot.z + 1);
    api.setNight(room, true);
    pl.doAct('sleep', { stand: spot.stand, z: spot.z, s: spot.s || 0.84, at: spot.lie, onEnd: () => { ov.remove(); api.setNight(room, false); api.releaseCats(); } });
    setTimeout(() => {
      const cats = api.cats();
      if (!pl || pl.act !== 'sleep' || !cats) return;
      // soneca especial com o Jack (v5.10): voltinhas, ronrom e balão de sonho
      api.catNap(off + spot.catAt[0], spot.catAt[1], spot.z + 2, 'sleep', [off + spot.catAt[0] - 28, spot.catAt[1] - 120]);
    }, 1200);
  }
  function bedJump() {
    const pl = P();
    const A0 = [X(BQ, 430), 296];
    const B0 = [X(BQ, 810), 296];
    pl.walkTo(X(BQ, 430), 452, () => {
      api.play('boing');
      let lastB = -1;
      pl.doAct('bounce', {
        at: [...A0], s: 0.76, z: 460, dur: 6.4, stand: [X(BQ, 620), 452],
        update: (t0, A) => {
          // pula 2x na cama A, voa para a B, pula 2x, volta
          const t = Math.max(0, t0);
          const seg = Math.floor(t / 0.8);
          const k = (t % 0.8) / 0.8;
          const plan = [A0, A0, 'AB', B0, B0, 'BA', A0, A0];
          const step = plan[Math.min(seg, plan.length - 1)];
          let x;
          let base;
          if (step === 'AB' || step === 'BA') {
            const [from, to] = step === 'AB' ? [A0, B0] : [B0, A0];
            x = from[0] + (to[0] - from[0]) * k;
            base = from[1];
            pl.face(to[0] - from[0]);
          } else { x = step[0]; base = step[1]; }
          A.at = [x, base - Math.sin(Math.PI * k) * (typeof step === 'string' ? 120 : 64)];
          if (seg !== lastB) { lastB = seg; api.play('boing'); }
        },
        then: () => { sayHead('Iuhuuu! 🛏️'); burstAt(X(BQ, 620), 260, ['⭐', '💖', '✨'], 10); },
      });
    });
  }

  // ======================= noite na praia =======================
  // gatinho sentado olhando para a esquerda: orelhas, cabeça, costas, rabo, patinhas e a estrela da coleira
  const JACK_OUTLINE = [[0, 0], [12, 12], [26, 0], [32, 24], [58, 36], [78, 62], [74, 88], [16, 88], [4, 58], [0, 34]];
  const JACK_TAIL = [[78, 62], [100, 52], [110, 28]];
  const JACK_COLLAR = [14, 44];
  function nightSVG() {
    const x0 = X(BM, 0);
    const W = RW * 3;
    let s = `<rect class="bp-nightveil" x="${x0}" y="-900" width="${W}" height="2100" fill="#0E1838" opacity=".52" pointer-events="none"/>`;
    for (let i = 0; i < 70; i++) {
      const x = x0 + Math.random() * W;
      const y = -10 + Math.random() * 160;
      s += `<path d="${starPath(x, y, 3 + Math.random() * 3, 1.3)}" fill="#FFF6B0" class="glowstar" style="animation-delay:${(Math.random() * 2).toFixed(2)}s" pointer-events="none"/>`;
    }
    // lua (toque = amanhecer)
    [BM, BP, BPR].forEach((rm) => {
      const mx = X(rm, rm === BPR ? 900 : 990);
      s += `<g class="bp-moon">${c(mx, 70, 30, '#FFF4C2')}${c(mx + 12, 62, 26, '#0E1838', 'opacity=".55"')}${c(mx - 8, 78, 4, '#EDE2A8')}${c(mx, 70, 44, '#fff', 'fill-opacity="0"')}</g>`;
    });
    // constelação do Jack (gatinho sentado, com coleira de estrela)
    const jx = X(BPR, 300);
    const jy = 22;
    const K = 1.45;
    const P2 = ([a, b]) => [jx + a * K, jy + b * K];
    const pts = JACK_OUTLINE.map(P2);
    const tail = JACK_TAIL.map(P2);
    const col = P2(JACK_COLLAR);
    const path = (arr, close) => arr.map(([a, b], i) => `${i ? 'L' : 'M'}${a.toFixed(1)} ${b.toFixed(1)}`).join(' ') + (close ? ' Z' : '');
    const star = ([a, b], big, i) => `<path d="${starPath(a, b, big ? 7.5 : 4.6, big ? 3.2 : 2)}" fill="${big ? '#FFD23F' : '#FFFBE0'}" class="glowstar" style="animation-delay:${(i * 0.17).toFixed(2)}s"/>`;
    s += `<g class="bp-jack">${line(path(pts, true), '#FFF6B0', 1.8, 'opacity=".5"')}${line(path(tail, false), '#FFF6B0', 1.8, 'opacity=".5"')}
      ${pts.map((q, i) => star(q, false, i)).join('')}${tail.slice(1).map((q, i) => star(q, false, i + 10)).join('')}${star(col, true, 13)}
      ${c(jx + 55 * K, jy + 45 * K, 100, '#fff', 'fill-opacity="0"')}</g>`;
    // vagalumes perto da sebe
    for (let i = 0; i < 14; i++) s += `<circle class="bp-firefly" cx="${(X(BM, 60) + Math.random() * 1000).toFixed(0)}" cy="${(300 + Math.random() * 60).toFixed(0)}" r="2.6" fill="#E9FF8A" style="animation-delay:${(Math.random() * 3).toFixed(2)}s" pointer-events="none"/>`;
    return s;
  }
  function setNightMode(on, silent = false) {
    night = on;
    let g = api.svg.querySelector('#bnight');
    if (!g) {
      const veil = api.svg.querySelector('#veil');
      if (veil) veil.insertAdjacentHTML('afterend', '<g id="bnight"></g>');
      g = api.svg.querySelector('#bnight');
    }
    if (!g) return;
    g.innerHTML = on ? nightSVG() : '';
    api.svg.querySelectorAll('.bp-sun').forEach((el) => el.setAttribute('visibility', on ? 'hidden' : 'visible'));
    if (!silent) {
      api.play(on ? 'magic' : 'tweet');
      if (on && !st().jackTip) {
        st().jackTip = true;
        api.save();
        setTimeout(() => api.toast('🌙 Olhe o céu da praia... tem uma constelação diferente lá em cima! ⭐', 4000), 900);
      }
    }
  }

  // ======================= laço principal =======================
  function tick(now) {
    if (!active) return;
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
    last = now;
    const pl = P();
    if (pl && capys.length) {
      if (pl.running && roomOf(pl.x) === BM && capys.some((cp) => !cp.gone && !cp.fleeing && Math.hypot(cp.x - pl.x, cp.y - pl.y) < 260)) scareCapys();
      capys.forEach((cp) => capyTick(cp, dt, now));
    }
    crabTick(dt, now);
    // pegadas na areia (as ondinhas apagam)
    if (pl && printsG && roomOf(pl.x) === BPR && pl.mode === 'walk' && pl.y > 446) {
      if (!lastPrint || Math.hypot(pl.x - lastPrint[0], pl.y - lastPrint[1]) > 30) {
        lastPrint = [pl.x, pl.y, !(lastPrint && lastPrint[2])];
        const side = lastPrint[2] ? -6 : 6;
        printsG.insertAdjacentHTML('beforeend', `<ellipse class="bp-print" cx="${(pl.x + side).toFixed(1)}" cy="${(pl.y + 2).toFixed(1)}" rx="6" ry="3.2" fill="#C9A66B"/>`);
        const n = printsG.lastElementChild;
        setTimeout(() => n.remove(), 4200);
      }
    }
    raf = requestAnimationFrame(tick);
  }

  // ======================= toques =======================
  // atores da praia e a água da piscina (antes dos móveis)
  function tap(target, cx, cy) {
    if (!active || !here()) return false;
    const pl = P();
    const capyEl = target.closest('.bp-capy');
    if (capyEl) {
      const cp = capys.find((k) => k.el === capyEl);
      if (cp && cp.bird && target.closest('.cp-bird')) { birdFly(cp); return true; }
      petCapy(cp);
      return true;
    }
    if (target.closest('.bp-crab')) {
      if (crab && !crab.hideUntil) {
        crab.inner.classList.add('hide');
        crab.hideUntil = performance.now() + 5000;
        api.play('squeak');
        say('O caranguejo se escondeu! 🦀', crab.x, crab.y - 50);
      }
      return true;
    }
    const sh = target.closest('.bp-shell');
    if (sh) { pickShell(sh); return true; }
    const food = target.closest('.bp-food');
    if (food) { const f = foods.find((x) => x.el.contains(food)); if (f) eatFood(f); return true; }
    if (target.closest('.bp-moon')) { setNightMode(false); return true; }
    if (target.closest('.bp-jack')) {
      api.play('purr');
      const jx = X(BPR, 380);
      burstAt(jx, 80, ['⭐', '💛', '✨', '🐾'], 14);
      api.speechAt('⭐ É o Jack! Ele está brilhando lá no céu, cuidando de você. 💛', jx, 110, 40);
      api.bumpStat('jackStars');
      return true;
    }
    const ringEl = target.closest('.bp-ring');
    const pt = api.clientToSvg(cx, cy);
    const lx = pt.x - X(BP, 0);
    const inThisPool = roomOf(pt.x) === BP && inPool(lx, pt.y);
    if (ringEl) {
      const ring = rings.find((rg) => rg.el.contains(ringEl));
      if (!ring) return true;
      if (swim) grabRing(ring);
      else { api.toast('🤿 Pule na piscina para pegar as argolas!', 2400); jumpIn(ring.x - X(BP, 0)); }
      return true;
    }
    if (swim) {
      // nadando: toque na água = nadar até lá; fora da água = sair
      if (inThisPool) { swimTo(lx, pt.y); return true; }
      if (target.closest('.toy, .ctr') && roomOf(pt.x) !== BP) return false;
      climbOut(() => { if (roomOf(pt.x) === BP && pt.y > 430) pl.walkTo(pt.x, api.clampGround(pt.y)); });
      return true;
    }
    if (inThisPool && !target.closest('.ctr')) { jumpIn(lx); return true; }
    return false;
  }

  // brinquedos da praia (depois do "boing" do main). true = já cuidou de tudo
  function toy(name, el, cx, cy) {
    if (!here()) return false;
    switch (name) {
      case 'grill': startGrill(); return true;
      case 'yacht1':
      case 'yacht2': api.play('horn'); say('📯 Fom fom!', api.clientToSvg(cx, cy).x, api.clientToSvg(cx, cy).y - 40); return true;
      case 'lancha': boatRide(); return true;
      case 'booth': { const pt = api.clientToSvg(cx, cy); api.speechAt(`Porteiro: ${pickOne(BOOTH_LINES)}`, pt.x, pt.y - 40, 30); return true; }
      case 'sun': setNightMode(true); return true;
      case 'sandcastle': buildCastle(); return true;
      case 'mound': digBottle(); return true;
      case 'palmP': { api.play('boing'); const pt = api.clientToSvg(cx, cy); say('🥥 Tum! Caiu um coco!', pt.x, pt.y); return true; }
      case 'icecream': P().walkTo(X(BP, 900), 452, () => { P().face(1); openIcecream(); }); return true;
      case 'binoculars': binoculars(); return true;
      case 'fruitbowl': {
        const pl = P();
        pl.walkTo(X(BSA, 880), 456, () => {
          pl.face(1);
          const fruit = pickOne([
            { n: 'banana', svg: p('M-10 -4 Q0 -22 14 -16 Q2 -12 -6 2 Z', '#FFD43B') + c(14, -16, 2, '#6B4A1E') },
            { n: 'maçã', svg: c(0, -8, 9, '#E74C3C') + line('M0 -16 L1 -21', '#6B3E1E', 2) },
            { n: 'uva', svg: [[0, -14], [-5, -8], [5, -8], [0, -2], [-4, 3], [4, 3]].map(([a, b]) => c(a, b, 4, '#8E5CD8')).join('') },
          ]);
          pl.doAct('munch', { tool: fruit.svg, then: () => sayHead(`Hmmm, ${fruit.n}! 😋`) });
          [300, 1000, 1700].forEach((ms) => setTimeout(() => api.play('nham'), ms));
        });
        return true;
      }
      case 'tv': {
        el.classList.toggle('tv-on');
        if (el.classList.contains('tv-on')) { const pt = api.clientToSvg(cx, cy); say('📺 Desenho animado!', pt.x, pt.y - 30); }
        return true;
      }
      case 'frog': { api.play('ribbit'); const pt = api.clientToSvg(cx, cy); say('🐸 Croac!', pt.x, pt.y - 30); return true; }
      case 'monet': {
        el.classList.add('alive');
        api.play('tweet');
        const pt = api.clientToSvg(cx, cy);
        say('🐸 O quadro ganhou vida!', pt.x, pt.y);
        clearTimeout(el.__alive);
        el.__alive = setTimeout(() => el.classList.remove('alive'), 9000);
        return true;
      }
      case 'hat': {
        const pl = P();
        const pt = api.clientToSvg(cx, cy);
        pl.walkTo(pt.x, 456, () => {
          pl.doAct('reach', {
            then: () => {
              if (!api.state.unlocks.palha) {
                api.state.unlocks.palha = true;
                api.save();
                api.play('reward');
                api.toast('👒 Você ganhou o <b>chapéu de palha</b>! Ele está no provador.', 3600);
              } else sayHead('👒 Que chapéu lindo!');
            },
          });
        });
        return true;
      }
      case 'ac': {
        el.classList.toggle('ac-on');
        const pt = api.clientToSvg(cx, cy);
        say(el.classList.contains('ac-on') ? '❄️ Brrr, que geladinho!' : 'Ar desligado', pt.x, pt.y + 40);
        return true;
      }
      default: break;
    }
    if (/^heart\d$/.test(name)) {
      const i = +name.slice(5);
      const pal = ['#E5533D', '#3FA66B', '#F2C14E', '#2B3A67', '#FF7FA8', '#9B6BE0', '#FF9A3C', '#5DADE2'];
      const h = el.querySelector('.hfill');
      if (!h) return true;
      const cur = (h.getAttribute('fill') || '').toUpperCase();
      const next = pal[(pal.findIndex((x) => x.toUpperCase() === cur) + 1) % pal.length];
      h.setAttribute('fill', next);
      const b = st();
      b.hearts[i] = next;
      api.save();
      return true;
    }
    if (/^towel[AB]$/.test(name)) {
      const states = ['', 'swan', 'ele'];
      const cur = el.classList.contains('swan') ? 1 : el.classList.contains('ele') ? 2 : 0;
      el.classList.remove('swan', 'ele');
      const nx = (cur + 1) % 3;
      if (states[nx]) el.classList.add(states[nx]);
      api.play('magic');
      const pt = api.clientToSvg(cx, cy);
      burstAt(pt.x, pt.y, ['✨', '🦢', '🐘'], 8);
      say(nx === 1 ? 'Virou um cisne! 🦢' : nx === 2 ? 'Virou um elefante! 🐘' : 'Toalhas enroladinhas', pt.x, pt.y - 30);
      return true;
    }
    void cx;
    return false;
  }

  // lugares de ação da praia (camas, espreguiçadeira, canga)
  function spot(sp) {
    if (sp.act === 'bsleep') { sleepSpot(sp); return true; }
    if (sp.act === 'sunbathe') {
      const pl = P();
      pl.doAct('sunbathe', { at: sp.lie, s: sp.s || 0.8, z: sp.z, stand: sp.stand });
      setTimeout(() => sayHead(pickOne(['😎 Que solzinho bom!', '☀️ Hora de pegar um sol!', '😌 Relaxando...'])), 400);
      return true;
    }
    return false;
  }

  function bubbleItems() {
    const pl = P();
    if (!here() || !pl) return [];
    if (roomOf(pl.x) === BQ) return [{ id: 'bedjump', icon: '🛏️', label: 'Pular nas camas' }];
    return [];
  }
  function bubbleAction(id) {
    if (id === 'bedjump') { bedJump(); return true; }
    if (id === 'float') {
      if (!swim) return true;
      swim.float = (swim.float + 1) % FLOATS.length;
      renderWater();
      api.play('pop');
      sayHead(['Sem boia!', 'Boia de rosquinha! 🍩', 'Boia de unicórnio! 🦄', 'Boia de flamingo! 🦩'][swim.float]);
      return true;
    }
    if (id === 'dive') { if (swim) dive(); return true; }
    if (id === 'out') { climbOut(); return true; }
    return false;
  }
  // atalhos do balão (ela vai sozinha até lá)
  function ctx(id) {
    const pl = P();
    if (id === 'bedjump') { bedJump(); return true; }
    if (id === 'capy') {
      const live = capys.filter((k) => !k.gone && !k.fleeing);
      if (!live.length) { sayHead('As capivaras foram nadar! Já voltam 🐾'); return true; }
      live.sort((a, b) => Math.abs(a.x - pl.x) - Math.abs(b.x - pl.x));
      petCapy(live[0]);
      return true;
    }
    if (id === 'pool') { jumpIn(Math.max(300, Math.min(700, pl.x - X(BP, 0)))); return true; }
    if (id === 'shell') {
      const els = [...api.svg.querySelectorAll('.bp-shell')];
      if (!els.length) { sayHead('Já peguei todas as conchas daqui! 🐚'); return true; }
      const pos = (g) => { const m = /translate\(([-\d.]+) ([-\d.]+)\)/.exec(g.getAttribute('transform')); return m ? Math.abs(+m[1] - pl.x) : 1e9; };
      els.sort((a, b) => pos(a) - pos(b));
      pickShell(els[0]);
      return true;
    }
    return false;
  }
  function swimBubbleItems() {
    return [{ id: 'float', icon: '🛟', label: 'Boia' }, { id: 'dive', icon: '🤿', label: 'Mergulhar' }, { id: 'out', icon: '🪜', label: 'Sair' }];
  }

  return {
    setup, teardown, start, stop, tap, toy, spot, bubbleItems, bubbleAction, swimBubbleItems, eatIcecream, ctx,
    get swimming() { return !!swim; },
    get night() { return night; },
  };
}
