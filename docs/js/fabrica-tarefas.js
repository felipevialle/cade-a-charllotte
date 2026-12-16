// Fábrica de Brinquedos (v5.25): as tarefas de Chefe da semana (17 a 24/12) e a viagem pelo globo de neve.
// Cada tarefa é uma tela cheia (div.trip.fbtask) de toques simples; ela nunca perde, só termina.
// O dia 18 (aprovar um brinquedo) abre a montagem (fabrica-montagem.js), por isso não está aqui.
// A Mamãe Noel e o Papai Noel não aparecem; o trenó fica sempre embaixo da lona (só a pontinha dourada aparece).
import { KIT } from './art.js';
import { elfSVG, LILA, BIJU, RENAS, flagArt, flagSVG } from './fabrica-rooms.js';
import { giftSVG, giftDefs } from './xmas.js';

const { r, c, e, p, txt, starPath } = KIT;
export const TAREFAS = {
  17: { name: 'Separar as cartinhas', icon: '📮' },
  18: { name: 'Aprovar um brinquedo', icon: '🔧' },
  19: { name: 'Embrulhar os presentes', icon: '🎁' },
  20: { name: 'Dar cenoura às renas', icon: '🦌' },
  21: { name: 'Decorar os biscoitos', icon: '🍪' },
  22: { name: 'Polir o trenó', icon: '🛷' },
  23: { name: 'Traçar a rota do trenó', icon: '🗺️' },
  24: { name: 'Carregar o saco', icon: '🎄' },
};
const EMOJI = "font-family=\"'Noto Color Emoji','Apple Color Emoji','Segoe UI Emoji',sans-serif\"";
const em = (x, y, ch, size) => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" dominant-baseline="central" ${EMOJI}>${ch}</text>`;
const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

let cssOn = false;
const CSS = `
.trip.fbtask{background:radial-gradient(circle at 50% 30%,#FFF6E6,#F4D9BD);display:flex;flex-direction:column;touch-action:manipulation}
.trip.fbtask.cold{background:radial-gradient(circle at 50% 30%,#F4FBFF,#C9E3F4)}
.fbt-top{display:flex;align-items:center;gap:8px;padding:calc(var(--st,0px) + 6px) 10px 2px;padding-left:max(10px,env(safe-area-inset-left))}
.fbt-top h2{margin:0;font-size:19px;color:var(--red);white-space:nowrap}
.fbt-top p{margin:0;flex:1;font-weight:600;font-size:15px;line-height:1.15}
.fbt-top button{border:0;background:#fff;border-radius:14px;padding:6px 12px;font:600 15px Fredoka,Arial,sans-serif;color:var(--ink);box-shadow:0 3px 0 rgba(0,0,0,.12)}
.fbt-svg{flex:1;width:100%;min-height:0;display:block;touch-action:none}
.fbt-svg .tt{cursor:pointer}
.fbt-svg .mv{transition:transform .55s cubic-bezier(.45,.05,.4,1)}
.fbt-svg .sel{filter:drop-shadow(0 0 6px #FFD23F) drop-shadow(0 0 3px #FFD23F)}
.fbt-svg .shake{animation:fbtShake .35s}
.fbt-svg .pulse{animation:fbtPulse .9s infinite;transform-box:fill-box;transform-origin:center}
.fbt-svg .bump{animation:fbtBump .4s;transform-box:fill-box;transform-origin:50% 100%}
@keyframes fbtShake{0%,100%{translate:0}25%{translate:-6px 0}75%{translate:6px 0}}
@keyframes fbtPulse{0%,100%{scale:1}50%{scale:1.25}}
@keyframes fbtBump{0%,100%{scale:1}40%{scale:1.12 .92}70%{scale:.96 1.06}}
.fbt-done{position:absolute;inset:0;display:grid;place-items:center;background:rgba(255,246,224,.82);animation:popin .35s cubic-bezier(.34,1.56,.64,1)}
.fbt-done div{text-align:center}.fbt-done h2{margin:0;color:var(--red);font-size:26px}.fbt-done p{margin:4px 0 10px;font-weight:600}
.fbt-done svg{width:96px;height:118px}
.trip.fbglobe{background:radial-gradient(circle at 50% 40%,#2B4B86,#0E1A3A 75%);display:flex;flex-direction:column;align-items:center;touch-action:manipulation}
.fbg-top{color:#fff;text-align:center;padding:calc(var(--st,0px) + 8px) 12px 0}
.fbg-top h2{margin:0;color:#FFE08A;font-size:21px}.fbg-top p{margin:2px 0 0;font-weight:600}
.fbg-svg{flex:1;width:100%;min-height:0;display:block}
.fbg-globe{transform-box:fill-box;transform-origin:50% 100%}
.fbg-globe.shake{animation:fbgShake .32s}
@keyframes fbgShake{0%,100%{rotate:0deg}25%{rotate:-7deg}75%{rotate:7deg}}
.fbg-btns{display:flex;gap:10px;padding:0 10px calc(var(--sb,0px) + 10px)}
.fbg-btns button{border:0;border-radius:18px;padding:10px 18px;font:700 18px Fredoka,Arial,sans-serif;background:#fff;color:var(--ink);box-shadow:0 4px 0 rgba(0,0,0,.25)}
.fbg-btns button.go{background:var(--red);color:#fff}
.fbg-snow{position:absolute;inset:0;pointer-events:none;background:#fff;opacity:0;transition:opacity .25s}
.fbg-flake{position:absolute;top:-20px;color:#fff;pointer-events:none;animation:fbgFall linear forwards;text-shadow:0 0 4px rgba(150,190,255,.8)}
@keyframes fbgFall{to{translate:0 115vh}}
`;
function addCSS() {
  if (cssOn) return;
  cssOn = true;
  const s = document.createElement('style');
  s.textContent = CSS;
  document.head.appendChild(s);
}

// ---------- a tela de uma tarefa ----------
function shell({ title, hint, cold = false, sfx }) {
  addCSS();
  const el = document.createElement('div');
  el.className = `trip fbtask${cold ? ' cold' : ''}`;
  el.innerHTML = `<div class="fbt-top"><h2>${title}</h2><p class="fbt-hint">${hint}</p><button class="fbt-out">Sair</button></div><svg class="fbt-svg" viewBox="0 0 800 420" preserveAspectRatio="xMidYMid meet"></svg>`;
  document.getElementById('app').appendChild(el);
  const svg = el.querySelector('svg');
  let resolve;
  const done = new Promise((res) => { resolve = res; });
  const close = (ok) => {
    el.classList.add('bye');
    setTimeout(() => el.remove(), 380);
    resolve(ok);
  };
  el.querySelector('.fbt-out').addEventListener('click', () => { sfx('tap'); close(false); });
  return {
    el, svg, done,
    hint: (h) => { el.querySelector('.fbt-hint').innerHTML = h; },
    // toque num alvo (procura o .tt mais perto do dedo)
    onTap(fn) {
      svg.addEventListener('pointerdown', (ev) => {
        const t = ev.target.closest('.tt');
        if (t) fn(t, ev);
      });
    },
    // fim: os elfos fazem festa e a tela fecha com "true"
    async finish(msg) {
      sfx('reward');
      await sleep(250);
      const d = document.createElement('div');
      d.className = 'fbt-done';
      d.innerHTML = `<div><svg viewBox="-60 -165 120 175" aria-hidden="true">${elfSVG(KIT, { ...LILA, pose: 'cheer', prop: null })}</svg><svg viewBox="-60 -165 120 175" aria-hidden="true">${elfSVG(KIT, { ...BIJU, pose: 'cheer' })}</svg>
        <h2>⭐ Tarefa cumprida, Chefe!</h2><p>${msg}</p><button class="big-btn red">Viva! 🎉</button></div>`;
      el.appendChild(d);
      d.querySelector('button').addEventListener('click', () => { sfx('tap'); close(true); });
    },
    close,
  };
}
// move um grupo SVG (com transição de CSS)
function moveTo(g, x, y, extra = '') { g.style.transform = `translate(${x}px, ${y}px)${extra}`; }
function shake(g) { g.classList.remove('shake'); void g.getBBox(); g.classList.add('shake'); }
function bump(g) { g.classList.remove('bump'); void g.getBBox(); g.classList.add('bump'); }

// ---------- 17: separar as cartinhas (selo da mesma cor que o tubo) ----------
const TUBES = [
  { id: 'r', col: '#D9263D', name: 'vermelho', x: 200 },
  { id: 'b', col: '#2E7BD6', name: 'azul', x: 400 },
  { id: 'g', col: '#2FA35F', name: 'verde', x: 600 },
];
function envelope(col, flag) {
  return `${r(-40, -27, 80, 54, '#FFFFFF', 4, 'stroke="#D6CFC2" stroke-width="2"')}${p('M-40 -27 L0 4 L40 -27', 'none', 'stroke="#D6CFC2" stroke-width="2"')}${r(16, -22, 18, 20, col, 2, 'stroke="#fff" stroke-width="2"')}${flagArt(flag, -32, 0, 27)}`;
}
async function t17(T, o) {
  let s = `${r(-400, 330, 1600, 170, '#C99A66')}${r(-400, 330, 1600, 8, '#A87A4A')}`;
  TUBES.forEach((tb) => {
    s += `<g class="tt" data-tube="${tb.id}">${r(tb.x - 56, 10, 112, 200, '#DDF2FF', 26, `stroke="${tb.col}" stroke-width="8" opacity=".9"`)}${r(tb.x - 70, 196, 140, 40, tb.col, 12)}${txt(tb.x, 224, tb.name.toUpperCase(), 18, '#fff')}<g class="fill" data-n="0"></g></g>`;
  });
  const L = [['r', 'jp'], ['b', 'us'], ['g', 'gb'], ['r', 'fr'], ['b', 'cl']];
  L.forEach(([col, flag], i) => {
    const tb = TUBES.find((x) => x.id === col);
    s += `<g class="tt mv letter" data-col="${col}" data-i="${i}" style="transform:translate(${110 + i * 145}px, 336px) scale(1.35)">${envelope(tb.col, flag)}</g>`;
  });
  T.svg.innerHTML = s;
  let sel = null;
  let left = L.length;
  T.onTap((t) => {
    if (t.classList.contains('letter')) {
      if (t.dataset.done) return;
      T.svg.querySelectorAll('.letter.sel').forEach((x) => x.classList.remove('sel'));
      sel = t;
      t.classList.add('sel');
      o.sfx('page');
      T.hint('Agora toque no <b>tubo</b> da mesma cor do selo! ⬆️');
      return;
    }
    if (!t.dataset.tube) return;
    if (!sel) { o.sfx('tap'); T.hint('Primeiro escolha uma <b>cartinha</b> lá embaixo! ⬇️'); return; }
    if (sel.dataset.col !== t.dataset.tube) { o.sfx('nope'); shake(sel); T.hint('Hmm, olhe a cor do <b>selo</b> da cartinha! 🔍'); return; }
    const tb = TUBES.find((x) => x.id === t.dataset.tube);
    const fill = t.querySelector('.fill');
    const n = +fill.dataset.n;
    sel.classList.remove('sel');
    sel.dataset.done = '1';
    moveTo(sel, tb.x, 170 - n * 34, ' scale(.85)');
    fill.dataset.n = n + 1;
    o.sfx('whoosh');
    sel = null;
    left -= 1;
    if (left <= 0) setTimeout(() => T.finish('Todas as cartinhas foram para o tubo certo. Os elfos já estão lendo!'), 700);
    else T.hint(`Muito bem! Falta${left === 1 ? '' : 'm'} ${left}. Escolha outra cartinha.`);
  });
  T.hint('Toque numa <b>cartinha</b> e depois no <b>tubo</b> da mesma cor do selo!');
  return T.done;
}

// ---------- 19: embrulhar (papel, fita, laço: 3 toques em cada caixa) ----------
const WRAP = [['red', '#F2C14E', '🧸'], ['blue', '#FFFFFF', '🚗'], ['green', '#D9263D', '🤖'], ['gold', '#D9263D', '🦖']];
function wrapBox([paper, ribbon, icon], step) {
  if (step === 0) return `${giftSVG({ box: 'quad' }, 0, 0, { pre: 'fbt' })}${em(0, -82, icon, 34)}`;
  if (step === 1) return giftSVG({ box: 'quad', paper }, 0, 0, { pre: 'fbt' });
  if (step === 2) return giftSVG({ box: 'quad', paper, ribbon }, 0, 0, { pre: 'fbt' });
  return `${giftSVG({ box: 'quad', paper, ribbon }, 0, 0, { pre: 'fbt' })}${p(starPath(0, -96, 12, 5), '#FFD23F', 'stroke="#C9962E" stroke-width="2"')}`;
}
async function t19(T, o) {
  let s = giftDefs('fbt') + r(-400, 300, 1600, 200, '#B9D8EE') + r(-400, 300, 1600, 8, '#9CC2DF');
  WRAP.forEach((w, i) => { s += `<g class="tt mv box" data-i="${i}" data-step="0" style="transform:translate(${130 + i * 180}px, 320px) scale(1.5)">${wrapBox(w, 0)}</g>`; });
  T.svg.innerHTML = s;
  const steps = ['🎁 papel!', '🎀 fita!', '⭐ laço!'];
  let left = WRAP.length;
  T.onTap((t) => {
    const st = +t.dataset.step;
    if (st >= 3) return;
    const i = +t.dataset.i;
    t.dataset.step = st + 1;
    t.innerHTML = wrapBox(WRAP[i], st + 1);
    bump(t);
    o.sfx(st === 0 ? 'page' : st === 1 ? 'pop' : 'gift');
    T.hint(`${steps[st]} ${st < 2 ? 'Toque de novo!' : 'Pronto!'}`);
    if (st + 1 === 3) { left -= 1; if (left <= 0) setTimeout(() => T.finish('Quatro presentes embrulhadinhos, com papel, fita e laço!'), 500); }
  });
  T.hint('Toque em cada caixa <b>3 vezes</b>: papel, fita e laço! 🎁');
  return T.done;
}

// ---------- 20: cenoura para as renas ----------
function renaHead(name, hungry) {
  const fur = '#AE7444';
  return `${p('M-34 -86 L-50 -126 L-40 -122 L-48 -146 L-30 -118 L-36 -96 Z', '#7A5230')}${p('M34 -86 L50 -126 L40 -122 L48 -146 L30 -118 L36 -96 Z', '#7A5230')}
    ${e(-38, -78, 12, 7, fur)}${e(38, -78, 12, 7, fur)}${e(0, -62, 36, 40, fur)}${e(0, -32, 24, 18, '#C99062')}
    ${c(-13, -70, 5, '#3B2A2A')}${c(13, -70, 5, '#3B2A2A')}${c(-11, -72, 1.6, '#fff')}${c(15, -72, 1.6, '#fff')}
    ${e(0, -40, 10, 7, '#3B2A2A')}${p('M-9 -24 Q0 -17 9 -24', 'none', 'stroke="#3B2A2A" stroke-width="2.5" stroke-linecap="round"')}
    ${r(-36, -14, 72, 10, '#D9263D', 4)}${c(0, -6, 6, '#F2C14E', 'stroke="#C9962E"')}
    ${r(-44, 6, 88, 26, '#FFF6E0', 8, 'stroke="#C9962E" stroke-width="2"')}${txt(0, 24, name, 17, '#7A5230')}
    <g class="want">${hungry ? `${r(52, -150, 58, 34, '#fff', 14, 'stroke="#E5D6BD" stroke-width="2"')}${em(72, -133, '🥕', 18)}${txt(96, -127, `×${hungry}`, 15, '#D9263D')}` : em(80, -134, '💖', 26)}</g>`;
}
async function t20(T, o) {
  const want = [2, 1, 3, 2];
  let s = r(-400, 260, 1600, 240, '#E9D8B4') + r(-400, 260, 1600, 10, '#CDB68C');
  for (let k = 0; k < 9; k++) s += p(`M${k * 100 + 10} 300 l18 -6 l8 10 l-14 8 Z`, '#D7BE7A', 'opacity=".7"');
  RENAS.forEach((n, i) => { s += `<g class="tt rena" data-i="${i}" style="transform:translate(${115 + i * 190}px, 250px)"><g class="hd">${renaHead(n, want[i])}</g></g>`; });
  s += `<g style="transform:translate(400px, 380px)">${e(0, 0, 70, 22, '#B07F45')}${r(-62, -26, 124, 26, '#C9965A', 8)}${[-40, -16, 8, 32].map((x) => `<g transform="translate(${x} -30) rotate(${x / 2})">${em(0, 0, '🥕', 26)}</g>`).join('')}</g>`;
  s += '<g class="fly"></g>';
  T.svg.innerHTML = s;
  let left = want.reduce((a, b) => a + b, 0);
  T.onTap(async (t) => {
    const i = +t.dataset.i;
    if (!want[i]) { o.sfx('tap'); T.hint(`${RENAS[i]} já está cheinha! 💖 Dê cenoura para as outras.`); return; }
    want[i] -= 1;
    left -= 1;
    const fly = T.svg.querySelector('.fly');
    const cg = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    cg.classList.add('mv');
    cg.innerHTML = em(0, 0, '🥕', 30);
    cg.style.transform = 'translate(400px, 350px)';
    fly.appendChild(cg);
    o.sfx('whoosh');
    void cg.getBBox();
    requestAnimationFrame(() => moveTo(cg, 115 + i * 190, 222));
    await sleep(520);
    cg.remove();
    o.sfx('nham');
    t.querySelector('.hd').innerHTML = renaHead(RENAS[i], want[i]);
    bump(t);
    if (left <= 0) setTimeout(() => T.finish(`${RENAS.join(', ').replace(/, ([^,]*)$/, ' e $1')} estão cheinhas e prontas para voar! 🦌`), 500);
    else T.hint(want[i] ? `Nham! ${RENAS[i]} quer mais ${want[i]}!` : `${RENAS[i]} ficou cheinha! 💖`);
  });
  T.hint('Toque em cada rena para dar cenoura: o balãozinho diz quantas ela quer! 🥕');
  return T.done;
}

// ---------- 21: decorar os biscoitos da Mamãe Noel (ela não aparece: só a bandeja) ----------
const COOKIES = [
  { sh: 'star', ice: '#FFFFFF' }, { sh: 'tree', ice: '#7CD992' }, { sh: 'heart', ice: '#FF8DB6' },
  { sh: 'man', ice: '#FFFFFF' }, { sh: 'bell', ice: '#FFD23F' }, { sh: 'star', ice: '#9AD4FF' },
];
function cookiePath(sh, k = 1) {
  const S = (v) => (v * k).toFixed(1);
  if (sh === 'star') return starPath(0, 0, 44 * k, 20 * k);
  if (sh === 'tree') return `M0 ${S(-48)} L${S(34)} ${S(6)} L${S(14)} ${S(6)} L${S(40)} ${S(40)} L${S(-40)} ${S(40)} L${S(-14)} ${S(6)} L${S(-34)} ${S(6)} Z`;
  if (sh === 'heart') return `M0 ${S(38)} C${S(-58)} ${S(0)} ${S(-30)} ${S(-50)} 0 ${S(-20)} C${S(30)} ${S(-50)} ${S(58)} ${S(0)} 0 ${S(38)} Z`;
  if (sh === 'bell') return `M${S(-34)} ${S(28)} Q${S(-30)} ${S(-40)} 0 ${S(-42)} Q${S(30)} ${S(-40)} ${S(34)} ${S(28)} Z`;
  return `M${S(-15)} ${S(-32)} a${S(15)} ${S(15)} 0 1 1 ${S(30)} 0 a${S(15)} ${S(15)} 0 1 1 ${S(-30)} 0 Z M${S(-16)} ${S(-20)} L${S(16)} ${S(-20)} L${S(38)} ${S(-6)} L${S(16)} ${S(2)} L${S(22)} ${S(42)} L0 ${S(30)} L${S(-22)} ${S(42)} L${S(-16)} ${S(2)} L${S(-38)} ${S(-6)} Z`;
}
function cookie(ck, stage, bite) {
  let s = p(cookiePath(ck.sh), '#D99A55', 'stroke="#B8763A" stroke-width="3" stroke-linejoin="round"');
  if (stage >= 1) s += p(cookiePath(ck.sh, 0.78), ck.ice, 'stroke="#fff" stroke-width="2" stroke-linejoin="round"');
  if (stage >= 2) s += [[-12, -8, '#D9263D'], [10, -14, '#2E7BD6'], [14, 8, '#2FA35F'], [-8, 12, '#F28C28'], [2, -2, '#8E5BD6'], [-18, 4, '#FFD23F']].map(([x, y, col]) => r(x - 4, y - 1.6, 8, 3.2, col, 1.6, `transform="rotate(${x * 7} ${x} ${y})"`)).join('');
  if (bite) s += c(30, -26, 16, '#FFF4E4') + c(38, -6, 12, '#FFF4E4');
  return s;
}
async function t21(T, o) {
  let s = `${r(60, 60, 680, 330, '#C9CED6', 30)}${r(72, 72, 656, 306, '#E4E8EE', 24)}${r(72, 72, 656, 306, 'none', 24, 'stroke="#fff" stroke-width="4" opacity=".6"')}`;
  s += `${r(586, 16, 196, 44, '#FFF6E0', 12, 'stroke="#C9962E" stroke-width="2"')}${txt(684, 44, 'da Mamãe Noel 💕', 17, '#D9263D')}`;
  COOKIES.forEach((ck, i) => { s += `<g class="tt ck" data-i="${i}" data-st="0" style="transform:translate(${190 + (i % 3) * 210}px, ${152 + Math.floor(i / 3) * 140}px) scale(1.3)">${cookie(ck, 0)}</g>`; });
  T.svg.innerHTML = s;
  let left = COOKIES.length * 2;
  let tasting = false;
  T.onTap((t) => {
    const i = +t.dataset.i;
    if (tasting) {
      t.innerHTML = cookie(COOKIES[i], 2, true);
      bump(t);
      o.sfx('nham');
      tasting = false;
      T.hint('Hmm! Aprovado pela Chefe! 😋');
      setTimeout(() => T.finish('Os biscoitos da Mamãe Noel ficaram lindos (e gostosos)! 🍪'), 700);
      return;
    }
    const st = +t.dataset.st;
    if (st >= 2 || left <= 0) return;
    t.dataset.st = st + 1;
    t.innerHTML = cookie(COOKIES[i], st + 1);
    bump(t);
    o.sfx(st === 0 ? 'pop' : 'sparkle');
    left -= 1;
    if (left <= 0) { tasting = true; T.hint('Todos decorados! Agora <b>prove um</b> biscoito, Chefe! 😋'); }
    else T.hint(st === 0 ? 'Cobertura! Toque de novo para os confeitos.' : 'Confeitos! Agora outro biscoito.');
  });
  T.hint('A Mamãe Noel deixou a bandeja: toque em cada biscoito para a <b>cobertura</b> e os <b>confeitos</b>!');
  return T.done;
}

// ---------- 22: polir a pontinha dourada do trenó (que fica embaixo da lona) ----------
async function t22(T, o) {
  let s = `${r(-400, 330, 1600, 170, '#8A6A4E')}${r(-400, 330, 1600, 6, '#6E523A')}`;
  // a lona cobre tudo: só a ponta do patim aparece
  s += p('M140 330 C130 200 220 120 380 112 C540 104 640 170 660 330 Z', '#9A7550', 'stroke="#6E5034" stroke-width="4"');
  s += p('M200 300 C230 200 300 160 380 150', 'none', 'stroke="#6E5034" stroke-width="4" opacity=".5"') + p('M560 300 C560 220 520 170 460 150', 'none', 'stroke="#6E5034" stroke-width="4" opacity=".5"');
  s += `${r(276, 190, 248, 60, '#FFF6E0', 10, 'stroke="#C9962E" stroke-width="3"')}${txt(400, 228, 'NÃO ESPIAR! 🤫', 24, '#D9263D')}`;
  s += `<g class="tt runner">${p('M600 318 L700 318 C760 318 770 250 730 246 C704 244 700 274 722 276', 'none', 'stroke="#9C7A2A" stroke-width="16" stroke-linecap="round"')}${p('M600 318 L700 318 C760 318 770 250 730 246 C704 244 700 274 722 276', 'none', 'class="gold" stroke="#B89236" stroke-width="10" stroke-linecap="round"')}<rect x="590" y="226" width="200" height="110" fill="transparent"/></g>`;
  s += `<g class="meter">${r(150, 30, 500, 26, '#fff', 13, 'stroke="#E5D6BD" stroke-width="2"')}${r(154, 34, 0, 18, '#FFD23F', 9, 'class="bar"')}${txt(400, 49, '✨ brilho ✨', 16, '#9C7A2A')}</g><g class="spk"></g>`;
  T.svg.innerHTML = s;
  let shine = 0;
  let last = null;
  let doneOnce = false;
  const gold = T.svg.querySelector('.gold');
  const bar = T.svg.querySelector('.bar');
  const spk = T.svg.querySelector('.spk');
  const tint = (k) => { const m = (a, b) => Math.round(a + (b - a) * k); return `rgb(${m(184, 255)},${m(146, 214)},${m(54, 74)})`; };
  let lastSpark = 0;
  function add(v, x, y) {
    if (doneOnce) return;
    shine = Math.min(100, shine + v);
    bar.setAttribute('width', (492 * shine) / 100);
    gold.setAttribute('stroke', tint(shine / 100));
    if (Date.now() - lastSpark > 140) {
      lastSpark = Date.now();
      o.sfx(shine > 60 ? 'sparkle' : 'scrub');
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.innerHTML = p(starPath(x, y, 10, 4), '#FFF6B0');
      g.style.transition = 'opacity .6s';
      spk.appendChild(g);
      requestAnimationFrame(() => { g.style.opacity = '0'; });
      setTimeout(() => g.remove(), 650);
    }
    if (shine >= 100) {
      doneOnce = true;
      T.hint('Brilhando como uma estrela! ⭐');
      setTimeout(() => T.finish('O trenó está brilhando! (E ninguém espiou embaixo da lona. 🤫)'), 600);
    } else if (shine > 50) T.hint('Está ficando dourado! Continue esfregando! ✨');
  }
  const pt = (ev) => { const b = T.svg.getBoundingClientRect(); const k = Math.min(b.width / 800, b.height / 420); return { x: (ev.clientX - b.left - (b.width - 800 * k) / 2) / k, y: (ev.clientY - b.top - (b.height - 420 * k) / 2) / k }; };
  const inRunner = (q) => q.x > 580 && q.x < 800 && q.y > 220 && q.y < 345;
  T.svg.addEventListener('pointerdown', (ev) => { const q = pt(ev); if (inRunner(q)) { last = q; add(4, q.x, q.y); } else { o.sfx('tap'); T.hint('Esfregue a <b>pontinha dourada</b> que aparece embaixo da lona! 👉'); } });
  T.svg.addEventListener('pointermove', (ev) => { if (!last) return; const q = pt(ev); if (!inRunner(q)) return; add(Math.min(6, Math.hypot(q.x - last.x, q.y - last.y) / 9), q.x, q.y); last = q; });
  window.addEventListener('pointerup', () => { last = null; });
  T.hint('O trenó fica embaixo da lona até a noite do dia 24! Esfregue a <b>pontinha dourada</b> para ela brilhar ✨');
  return T.done;
}

// ---------- 23: traçar a rota do trenó (as estrelas na ordem) ----------
const ROTA = [
  { id: 'ny', name: 'Nova York', flag: 'us', x: 232, y: 118 },
  { id: 'lon', name: 'Londres', flag: 'gb', x: 366, y: 80 },
  { id: 'par', name: 'Paris', flag: 'fr', x: 396, y: 116 },
  { id: 'pra', name: 'Praga', flag: 'cz', x: 446, y: 84 },
  { id: 'jap', name: 'Japão', flag: 'jp', x: 706, y: 126 },
  { id: 'chi', name: 'Chile', flag: 'cl', x: 236, y: 318 },
  { id: 'arg', name: 'Argentina', flag: 'ar', x: 282, y: 330 },
  { id: 'casa', name: 'a sua casa', flag: '', x: 304, y: 272 },
];
function worldMap() {
  const land = '#BFE3A6';
  const st = 'stroke="#8FC27A" stroke-width="3" stroke-linejoin="round"';
  return `${r(-400, 0, 1600, 420, '#7FC4EA')}${r(-400, 0, 1600, 36, '#EAF6FF', 0, 'opacity=".9"')}
    ${p('M90 70 C140 40 250 44 300 70 C320 90 290 120 270 150 C250 175 222 190 214 210 C190 196 160 170 130 150 C100 130 80 100 90 70 Z', land, st)}
    ${p('M230 222 C262 214 300 230 320 256 C334 282 314 322 290 352 C276 372 262 392 250 396 C244 360 236 330 228 300 C222 270 220 240 230 222 Z', land, st)}
    ${p('M360 70 C386 56 430 58 460 66 C470 84 450 104 430 118 C410 126 380 124 366 108 C356 96 352 82 360 70 Z', land, st)}
    ${p('M374 140 C410 128 460 136 476 162 C486 196 470 240 450 280 C436 300 416 304 404 280 C392 250 380 220 372 190 C366 170 364 152 374 140 Z', land, st)}
    ${p('M470 60 C540 40 650 44 720 70 C744 90 730 130 700 150 C660 170 600 170 560 160 C520 150 486 130 474 110 C466 92 464 74 470 60 Z', land, st)}
    ${p('M640 290 C670 276 716 280 730 300 C736 322 708 336 680 334 C656 332 634 316 640 290 Z', land, st)}
    ${p('M300 10 C340 2 460 2 500 10 L500 26 L300 26 Z', '#FFFFFF', 'stroke="#D6E8F5" stroke-width="2"')}${em(400, 18, '🏭', 18)}`;
}
async function t23(T, o) {
  let s = worldMap() + '<g class="lines"></g>';
  ROTA.forEach((R, i) => {
    s += `<g class="tt stop" data-i="${i}" style="transform:translate(${R.x}px, ${R.y}px)"><g class="pin">${R.id === 'casa' ? em(0, 0, '🏠', 30) : `${p(starPath(0, 0, 15, 7), '#FFD23F', 'stroke="#C9962E" stroke-width="2"')}`}</g>${R.flag ? flagArt(R.flag, -11, 16, 22) : ''}</g>`;
  });
  s += `<g class="sleigh mv" style="transform:translate(400px, 22px)">${em(0, 0, '🛷', 28)}</g>`;
  T.svg.innerHTML = s;
  let k = 0;
  let px = 400;
  let py = 22;
  const lines = T.svg.querySelector('.lines');
  const sleigh = T.svg.querySelector('.sleigh');
  const nextHint = () => {
    const R = ROTA[k];
    T.svg.querySelectorAll('.stop .pin').forEach((x) => x.classList.remove('pulse'));
    T.hint(R.id === 'casa' ? 'E a última parada é... <b>a sua casa</b>! 🏠💖' : `Próxima parada: <b>${flagSVG(R.flag)} ${R.name}</b>! Toque na estrela.`);
  };
  T.onTap((t) => {
    const i = +t.dataset.i;
    if (i < k) return;
    if (i !== k) { o.sfx('nope'); shake(t); T.svg.querySelector(`.stop[data-i="${k}"] .pin`).classList.add('pulse'); return; }
    const R = ROTA[i];
    lines.insertAdjacentHTML('beforeend', `<path d="M${px} ${py} Q${(px + R.x) / 2} ${Math.min(py, R.y) - 50} ${R.x} ${R.y}" fill="none" stroke="#FFF6B0" stroke-width="4" stroke-dasharray="10 8" stroke-linecap="round"/>`);
    px = R.x; py = R.y;
    moveTo(sleigh, R.x, R.y - 26);
    o.sfx(R.id === 'casa' ? 'jingle' : 'pop');
    t.classList.add('sel');
    k += 1;
    if (k >= ROTA.length) setTimeout(() => T.finish('A rota está pronta: o trenó passa pelo mundo inteiro... e na sua casa também! 🛷✨'), 700);
    else nextHint();
  });
  nextHint();
  return T.done;
}

// ---------- 24: carregar o saco do Papai Noel ----------
const SACO = [['red', 'quad', '#F2C14E'], ['blue', 'alta', '#FFFFFF'], ['green', 'mini', '#D9263D'], ['gold', 'comp', '#D9263D'], ['pink', 'quad', '#FFFFFF'], ['purple', 'mini', '#F2C14E']];
function sack(k) {
  const w = 112 + k * 8;
  const h = 196 + k * 6;
  return `${e(0, 0, w + 14, 16, '#000', 'opacity=".15"')}
    ${p(`M${-w} 0 C${-w - 26} ${-h * 0.5} -58 ${-h * 0.86} -26 ${-h} L26 ${-h} C58 ${-h * 0.86} ${w + 26} ${-h * 0.5} ${w} 0 Z`, '#C0392B', 'stroke="#922B21" stroke-width="4"')}
    ${p(`M${-w * 0.6} ${-h * 0.2} Q0 ${-h * 0.12} ${w * 0.6} ${-h * 0.2}`, 'none', 'stroke="#922B21" stroke-width="3" opacity=".45"')}
    ${p(`M-26 ${-h} C-56 ${-h - 34} -14 ${-h - 44} 0 ${-h - 22} C14 ${-h - 44} 56 ${-h - 34} 26 ${-h} Z`, '#A93226', 'stroke="#922B21" stroke-width="3"')}
    ${r(-36, -h - 6, 72, 14, '#F2C14E', 7, 'stroke="#C9962E" stroke-width="2"')}
    ${p(starPath(0, -h * 0.44, 30, 13), '#F2C14E', 'stroke="#C9962E" stroke-width="2"')}`;
}
async function t24(T, o) {
  let s = `${giftDefs('fbt')}${r(-400, 340, 1600, 160, '#CFE6F5')}${r(-400, 340, 1600, 6, '#AFCFE5')}<g class="sk" style="transform:translate(600px, 360px)">${sack(0)}</g>`;
  SACO.forEach(([paper, box, ribbon], i) => { s += `<g class="tt mv gift" data-i="${i}" style="transform:translate(${70 + (i % 3) * 120}px, ${i < 3 ? 250 : 380}px)">${giftSVG({ box, paper, ribbon }, 0, 0, { pre: 'fbt' })}</g>`; });
  T.svg.innerHTML = s;
  let n = 0;
  const sk = T.svg.querySelector('.sk');
  T.onTap(async (t) => {
    if (t.dataset.done) return;
    t.dataset.done = '1';
    o.sfx('whoosh');
    moveTo(t, 600, 120, ' scale(.7) rotate(20deg)');
    await sleep(560);
    t.style.opacity = '0';
    n += 1;
    sk.innerHTML = sack(n);
    bump(sk);
    o.sfx('jingle');
    if (n >= SACO.length) setTimeout(() => T.finish('O saco está cheinho de presentes para as crianças do mundo inteiro! 🎁'), 600);
    else T.hint(`Ploft! Faltam ${SACO.length - n}.`);
  });
  T.hint('Toque em cada presente para jogar dentro do <b>saco do Papai Noel</b>! 🎁');
  return T.done;
}

const RUN = { 17: t17, 19: t19, 20: t20, 21: t21, 22: t22, 23: t23, 24: t24 };
// abre a tarefa do dia d. Volta true se ela terminou, false se saiu antes
export async function openTarefa(d, o) {
  const run = RUN[d];
  if (!run) return false;
  const T = shell({ title: `${TAREFAS[d].icon} ${TAREFAS[d].name}`, hint: '', cold: [19, 22, 23, 24].includes(d), sfx: o.sfx });
  o.sfx('open');
  return run(T, o);
}

// ---------- a viagem pelo globo de neve ----------
// sacudir o celular (ou tocar no botão) até a neve cobrir a tela. Volta uma função que tira a neve,
// para a cena nova aparecer por baixo (como o portal da Vila).
function globeSVG(to) {
  const inside = to === 'fabrica'
    ? `${r(-62, -10, 124, 70, '#C0392B', 4)}${p('M-70 -8 L0 -52 L70 -8 Z', '#F4FBFF', 'stroke="#D6E8F5" stroke-width="2"')}${r(30, -60, 16, 34, '#8A4B2E')}${r(-14, 22, 28, 38, '#6B3A1E', 3)}${r(-50, 4, 22, 18, '#FFE08A', 3)}${r(28, 4, 22, 18, '#FFE08A', 3)}${txt(0, 0, '★', 18, '#FFD23F')}`
    : `${r(-56, -6, 112, 66, '#F7E6C4', 4)}${p('M-66 -4 L0 -50 L66 -4 Z', '#D9263D')}${r(-12, 24, 24, 36, '#8A4B2E', 3)}${r(-46, 6, 20, 18, '#FFE08A', 3)}${r(26, 6, 20, 18, '#FFE08A', 3)}`;
  const pine = (x, s) => `<g transform="translate(${x} 60) scale(${s})">${p('M0 -70 L24 -20 L12 -20 L30 10 L-30 10 L-12 -20 L-24 -20 Z', '#2F7D4F')}${r(-5, 10, 10, 10, '#7A5230')}</g>`;
  return `<defs><radialGradient id="fbgGlass" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".55"/><stop offset=".5" stop-color="#CFE8FF" stop-opacity=".18"/><stop offset="1" stop-color="#9CC7EE" stop-opacity=".35"/></radialGradient>
    <clipPath id="fbgClip"><circle cx="0" cy="-30" r="138"/></clipPath></defs>
    <g class="fbg-globe" transform="translate(400 330)">
      ${e(0, 74, 170, 20, '#000', 'opacity=".25"')}
      <g clip-path="url(#fbgClip)">${c(0, -30, 138, '#1E3D78')}${e(0, 60, 150, 40, '#F4FBFF')}${pine(-100, 0.9)}${pine(96, 1)}${pine(-60, 0.6)}${inside}<g class="fbg-in"></g></g>
      ${c(0, -30, 138, 'url(#fbgGlass)', 'stroke="#E6F3FF" stroke-width="5"')}${p('M-90 -110 Q-110 -60 -100 -20', 'none', 'stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".5"')}
      ${p('M-120 70 L120 70 L104 104 L-104 104 Z', '#8A4B2E')}${r(-128, 58, 256, 18, '#A8653A', 8)}${r(-60, 80, 120, 16, '#F2C14E', 4)}
    </g>`;
}
export function runGlobo({ to = 'fabrica', play }) {
  addCSS();
  const sfx = play || (() => {});
  const el = document.createElement('div');
  el.className = 'trip fbglobe';
  const title = to === 'fabrica' ? '❄️ Para o Polo Norte!' : '🏠 De volta para casa!';
  el.innerHTML = `<div class="fbg-top"><h2>${title}</h2><p>Sacuda o celular (ou toque em ❄️) até a neve cobrir tudo!</p></div>
    <svg class="fbg-svg" viewBox="180 150 440 300" preserveAspectRatio="xMidYMid meet">${globeSVG(to)}</svg>
    <div class="fbg-btns"><button class="go">❄️ Sacudir!</button></div><div class="fbg-snow"></div>`;
  document.getElementById('app').appendChild(el);
  const globe = el.querySelector('.fbg-globe');
  const inG = el.querySelector('.fbg-in');
  const snow = el.querySelector('.fbg-snow');
  let energy = 0;
  let asked = false;
  let finished = false;
  let lastM = null;
  let lastShake = 0;
  let resolve;
  const out = new Promise((res) => { resolve = res; });
  function flake() {
    const f = document.createElement('div');
    f.className = 'fbg-flake';
    f.textContent = Math.random() < 0.5 ? '❄' : '•';
    f.style.left = `${Math.random() * 100}%`;
    f.style.fontSize = `${10 + Math.random() * 18}px`;
    f.style.animationDuration = `${1.6 + Math.random() * 1.8}s`;
    el.appendChild(f);
    setTimeout(() => f.remove(), 3600);
  }
  function add(v) {
    if (finished) return;
    energy = Math.min(100, energy + v);
    if (Date.now() - lastShake > 280) {
      lastShake = Date.now();
      globe.classList.remove('shake'); void globe.getBBox(); globe.classList.add('shake');
      sfx(energy > 70 ? 'sparkle' : 'wind');
    }
    // flocos dentro do globo e na tela
    for (let k = 0; k < 3; k++) inG.insertAdjacentHTML('beforeend', c(-120 + Math.random() * 240, -160 + Math.random() * 200, 2 + Math.random() * 3, '#fff', 'opacity=".9"'));
    while (inG.childNodes.length > 140) inG.firstChild.remove();
    for (let k = 0; k < Math.ceil(v / 4); k++) flake();
    snow.style.opacity = Math.max(0, (energy - 45) / 55) * 0.92;
    if (energy >= 100) arrive();
  }
  function onMotion(ev) {
    const a = ev.accelerationIncludingGravity || ev.acceleration;
    if (!a || a.x == null) return;
    const m = Math.hypot(a.x || 0, a.y || 0, a.z || 0);
    if (lastM != null) { const d = Math.abs(m - lastM); if (d > 5) add(Math.min(9, d * 0.5)); }
    lastM = m;
  }
  async function ask() {
    if (asked) return;
    asked = true;
    try { if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') await DeviceMotionEvent.requestPermission(); } catch { /* */ }
  }
  window.addEventListener('devicemotion', onMotion);
  function stopAll() { finished = true; window.removeEventListener('devicemotion', onMotion); }
  function arrive() {
    if (finished) return;
    stopAll();
    sfx('magic');
    snow.style.transition = 'opacity .5s';
    snow.style.opacity = '1';
    setTimeout(() => resolve(() => { el.classList.add('bye'); setTimeout(() => el.remove(), 380); }), 700);
  }
  el.querySelector('.go').addEventListener('click', () => { ask(); add(13); });
  el.querySelector('svg').addEventListener('pointerdown', () => { ask(); add(6); });
  sfx('jingle');
  return out;
}
