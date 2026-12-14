// v5.18: Voo do pilão com a Vovó Yaga (Vila das Abóboras).
// Ela pilota o pilão (inclinando o celular como um volante, igual à bike; ou com as setas e o dedo) e a vovó vai atrás.
// Elas voam de noite por cima da Vila e jogam biscoitos de mel pelas chaminés: cada biscoito que entra acende as janelas
// e quem mora ali agradece. A vassoura deixa um rastro de estrelinhas. Não tem como perder: o biscoito que cai fora
// faz a vovó dar a volta ("Opa! De novo!") e a casa aparece de novo. Uns 40 segundos.
// O Ossinho aparece com o desenho do jogo (ossinhoHead), nunca emoji. Este arquivo não importa o art.js nem o main.js.
import { avatarSVG } from './avatar.js';
import { ossinhoHead } from './ossinho.js';
import { yagaSVG, yagaFace, yagaPortrait, cookieSVG, flower } from './yaga-art.js';

const r = (x, y, w, h, fill, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${extra}/>`;
const c = (cx, cy, rr, fill, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="${fill}" ${extra}/>`;
const e = (cx, cy, rx, ry, fill, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
const p = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
const ln = (d, col, w = 2, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const emojiFont = 'font-family="Noto Color Emoji, Apple Color Emoji, Segoe UI Emoji, sans-serif"';
function starPath(cx, cy, R, ri) {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? ri : R;
    const a = (-90 + i * 36) * (Math.PI / 180);
    d += `${i ? 'L' : 'M'}${(cx + Math.cos(a) * rad).toFixed(1)} ${(cy + Math.sin(a) * rad).toFixed(1)} `;
  }
  return `${d}Z`;
}

const VW = 1100;
const PX = 330; // onde o pilão fica na tela
const Y_MIN = 96;
const Y_MAX = 236;
const GROUND = 470;
const V = 210; // velocidade do voo (unidades por segundo)
const V_SLOW = 80; // logo depois de acertar, o pilão vai devagar para ela ver quem agradece
const GRAV = 900;
const KX = 0.85; // o biscoito sai quase com a velocidade do pilão (cai na chaminé bem embaixo dele)
const TOL = 34; // folga para o biscoito entrar na chaminé (a chaminé tem 24 de largura)
const DROP = [PX + 12, 44]; // de onde o biscoito sai (em relação ao pilão)
const HELP_TRIES = 2; // depois de passar 2 vezes por uma casa, a vovó ajuda nela
const HELP_TIME = 70; // depois de 70 s de voo, ela ajuda em todas

// quem mora em cada casinha (o Ossinho é desenhado; os outros são emoji, que não são gatos nem o Ossinho)
const RES = [
  { who: '🦇', sfx: 'squeak', line: 'Obrigado, Vovó Yaga! Iiii!' },
  { who: '🎃', sfx: 'pop', line: 'Obrigado, Vovó Yaga!' },
  { who: 'oss', sfx: 'bones', line: 'Obrigado, Vovó Yaga! Hmm, mel!' },
  { who: '🦉', sfx: 'tweet', line: 'Uhu! Obrigada, Vovó Yaga!' },
  { who: '🕷️', sfx: 'sparkle', line: 'Obrigada, Vovó Yaga!' },
  { who: '⛄', sfx: 'cold', line: 'Que quentinho! Obrigado!' },
  { who: '🐍', sfx: 'magic', line: 'Obrigada, Vovó Yaga!' },
  { who: '🧸', sfx: 'jingle', line: 'Obrigado, Vovó Yaga!' },
];
// [largura, altura da parede, altura do telhado, cor, chaminé (distância do meio)]
const SHAPE = [[150, 92, 40, '#4A3A6E', 36], [128, 118, 44, '#3F315F', -30], [168, 84, 34, '#55407A', 44], [140, 108, 42, '#4A3A6E', -34],
  [132, 96, 46, '#3F315F', 30], [158, 112, 36, '#55407A', -42], [124, 88, 42, '#4A3A6E', 28], [150, 104, 40, '#3F315F', -38]];
const HIT_LINES = ['Isso! Direto na chaminé!', 'Que pontaria!', 'Mais um biscoito quentinho!', 'Hihi! Acertou!', 'Muito bem, menina!'];
const MISS_LINES = ['Opa! De novo!', 'Opa! Caiu no telhado... De novo!', 'Opa! A gente dá a volta!'];

const CSS = `
.trip.yvoo{background:#241B3A}
.yv-svg{touch-action:none}
.yv-top{position:absolute;top:calc(var(--st) + 8px);left:calc(var(--sl) + 10px);right:calc(var(--sr) + 10px);display:flex;align-items:center;gap:8px;pointer-events:none}
.yv-x{pointer-events:auto;border:0;background:rgba(255,255,255,.94);border-radius:50%;width:40px;height:40px;font-size:17px;box-shadow:0 3px 0 rgba(0,0,0,.12);flex:0 0 auto}
.yv-prog{background:rgba(255,255,255,.94);border-radius:16px;padding:5px 10px;display:flex;gap:5px;align-items:center;box-shadow:0 3px 0 rgba(0,0,0,.12);font-size:15px;font-weight:700;color:var(--ink)}
.yv-prog i{width:15px;height:15px;border-radius:4px;background:#3A2E50;box-shadow:inset 0 0 0 2px #2A2140;transition:background .3s}
.yv-prog i.on{background:#FFD27A;box-shadow:0 0 6px #FFB347,inset 0 0 0 2px #E0A040}
.yv-say{position:absolute;left:50%;top:calc(var(--st) + 56px);translate:-50% 0;display:flex;align-items:center;gap:8px;background:#fff;border-radius:18px;padding:4px 14px 4px 6px;font-weight:600;font-size:17px;box-shadow:0 6px 14px rgba(0,0,0,.25);white-space:nowrap;pointer-events:none;animation:speechin .2s ease-out}
.yv-say.hidden{display:none}
.yv-say svg{width:40px;height:44px;flex:0 0 auto}
.yv-btn{position:absolute;bottom:calc(var(--sb) + 14px)}
.yv-up,.yv-down{left:calc(var(--sl) + 14px);width:78px;height:78px;background:#7B5BB8}
.yv-up{bottom:calc(var(--sb) + 104px)}
.yv-up span,.yv-down span{font-size:30px}
.yv-up.on,.yv-down.on{transform:scale(.92);background:#5E4596}
.yv-drop{right:calc(var(--sr) + 14px);width:108px;height:108px;background:#E08A3C}
.yv-drop span{font-size:44px}
.yv-drop small{font-size:13px}
.yv-drop.aim{animation:yvPulse .5s ease-in-out infinite alternate;background:#F2A93B}
.yv-drop:active{transform:scale(.93)}
@keyframes yvPulse{from{box-shadow:0 5px 0 rgba(0,0,0,.25),0 0 0 0 rgba(255,214,90,.7)}to{box-shadow:0 5px 0 rgba(0,0,0,.25),0 0 0 14px rgba(255,214,90,0)}}
.yv-house .yv-win{fill:#2A2140;transition:fill .35s}
.yv-house.lit .yv-win{fill:#FFD27A}
.yv-house .yv-wglow{opacity:0;transition:opacity .5s}
.yv-house.lit .yv-wglow{opacity:.32}
.yv-res{opacity:0;transition:opacity .4s .25s}
.yv-house.lit .yv-res{opacity:1}
.yv-cglow{opacity:0}
.yv-house.aim .yv-cglow{opacity:1;animation:yvGlow .45s ease-in-out infinite alternate}
@keyframes yvGlow{from{opacity:.45}to{opacity:1}}
.yv-house .yv-smoke{opacity:0}
.yv-house.lit .yv-smoke circle{animation:yhSmoke 2.6s ease-in infinite}
.yv-house.lit .yv-smoke{opacity:1}
@keyframes yhSmoke{from{transform:translateY(6px);opacity:.55}to{transform:translateY(-22px);opacity:0}}
.yv-thx{animation:yvThx 2.4s ease-out forwards}
.yv-thx text{font:700 17px 'Fredoka',sans-serif;fill:#3A2858;text-anchor:middle}
@keyframes yvThx{0%{opacity:0;transform:translateY(10px)}12%{opacity:1;transform:translateY(0)}80%{opacity:1}100%{opacity:0;transform:translateY(-14px)}}
.yv-dot{fill:#FFF6C9}
.yv-flake{animation:yvFall linear infinite}
@keyframes yvFall{from{transform:translateY(-20px)}to{transform:translateY(580px)}}
.yv-tw{animation:yvTw 1.6s ease-in-out infinite alternate}
@keyframes yvTw{from{opacity:.35}to{opacity:1}}
.yv-intro .ta-face{display:block;width:74px;height:80px;margin:0 auto -2px}
.yv-end .trip-arrive-card{display:flex;gap:14px;align-items:center;text-align:left;max-width:560px}
.yv-end .ye-face{width:110px;height:190px;flex:0 0 auto}
.yv-end .ye-face svg{width:100%;height:100%}
@media (max-height:420px){.yv-up,.yv-down{width:66px;height:66px}.yv-up{bottom:calc(var(--sb) + 88px)}.yv-drop{width:96px;height:96px}.yv-end .ye-face{width:92px;height:160px}}
`;
let cssOn = false;
function addCSS() {
  if (cssOn) return;
  cssOn = true;
  const st = document.createElement('style');
  st.textContent = CSS;
  document.head.appendChild(st);
}

// ---------- desenhos ----------
function skySVG() {
  let stars = '';
  for (let i = 0; i < 70; i++) stars += c((i * 157) % 1900 - 400, (i * 89) % 300 - 20, (0.8 + (i % 3) * 0.7).toFixed(1), '#FFF6C9', `class="${i % 4 ? '' : 'yv-tw'}" opacity="${(0.5 + (i % 4) * 0.12).toFixed(2)}" style="animation-delay:${(-(i % 7) * 0.4).toFixed(1)}s"`);
  return r(-600, -400, 2300, 1400, '#241B3A') + r(-600, 180, 2300, 300, '#2E2347', 0, 'opacity=".8"') + stars +
    c(900, 96, 50, '#FFF3C4') + c(900, 96, 70, '#FFF3C4', 'opacity=".12"') + c(884, 84, 9, '#F0E2A8') + c(918, 110, 7, '#F0E2A8') + c(906, 76, 4, '#F0E2A8');
}
// morrinhos de longe (andam devagar). Repete a cada 1100 para dar a volta sem emenda
function farSVG() {
  const one = (o) => p(`M${o - 10} 470 L${o - 10} 372 Q${o + 120} 330 ${o + 260} 366 Q${o + 420} 318 ${o + 580} 360 Q${o + 760} 326 ${o + 900} 362 Q${o + 1000} 344 ${o + 1110} 372 L${o + 1110} 470 Z`, '#3B2E5A') +
    [[o + 150, 352], [o + 470, 340], [o + 700, 348], [o + 960, 354]].map(([x, y]) => `${r(x - 9, y - 18, 18, 18, '#4A3A6E')}${p(`M${x - 13} ${y - 16} L${x} ${y - 30} L${x + 13} ${y - 16} Z`, '#2A2140')}${r(x - 3, y - 12, 6, 6, '#FFB347', 1)}`).join('');
  return one(0) + one(1100) + one(2200);
}
function groundSVG() {
  let flakes = '';
  for (let i = 0; i < 26; i++) flakes += c((i * 397) % 1300 - 100, -10, (1.8 + (i % 3) * 0.8).toFixed(1), '#FFFFFF', `class="yv-flake" opacity=".8" style="animation-duration:${(7 + (i % 5) * 1.5).toFixed(1)}s;animation-delay:${(-(i * 1.7) % 12).toFixed(1)}s"`);
  return { ground: r(-600, GROUND - 4, 2300, 500, '#E6E3F4') + p(`M-600 ${GROUND - 2} Q-300 ${GROUND - 12} 0 ${GROUND - 2} Q275 ${GROUND - 12} 550 ${GROUND - 2} Q825 ${GROUND - 12} 1100 ${GROUND - 2} Q1400 ${GROUND - 12} 1700 ${GROUND - 2} L1700 ${GROUND + 8} L-600 ${GROUND + 8} Z`, '#F4F2FB'), flakes };
}

// a casinha de quem mora ali (centro cx, chão GROUND). Devolve o desenho e onde fica a boca da chaminé
function houseGeom(k) {
  const [w, h, roof, , dx] = SHAPE[k % SHAPE.length];
  const apex = GROUND - h - roof;
  const roofAt = (x) => apex + (Math.abs(x) * (roof + 8)) / (w / 2 + 14);
  const top = Math.round(roofAt(dx) - 30);
  return { w, h, roof, dx, apex, roofAt, top };
}
function houseSVG(k) {
  const [w, h, roof, wall, dx] = SHAPE[k % SHAPE.length];
  const g = houseGeom(k);
  const L = -w / 2;
  const R0 = w / 2;
  const base = GROUND;
  const res = RES[k % RES.length];
  // a chaminé (tortinha, de tijolo roxo), com o brilho de "solta agora!"
  const cy0 = g.roofAt(dx);
  const chim = `${c(dx, g.top - 2, 30, '#FFE066', 'class="yv-cglow" opacity="0"')}${c(dx, g.top - 2, 18, 'none', 'class="yv-cglow" stroke="#FFF6C9" stroke-width="3" stroke-dasharray="5 4" opacity="0"')}` +
    p(`M${dx - 12} ${cy0 + 10} L${dx - 11} ${g.top + 4} L${dx + 12} ${g.top + 2} L${dx + 12} ${cy0 + 10} Z`, '#6E5A86') + r(dx - 15, g.top - 4, 30, 8, '#5A4A70', 2) +
    e(dx, g.top - 4, 13, 3.4, '#1E1830') + e(dx, g.top - 6, 15, 3, '#F2F0FF', 'opacity=".9"') +
    `<g class="yv-smoke">${c(dx + 2, g.top - 16, 6, '#E6E3F4', 'opacity=".5"')}${c(dx + 6, g.top - 30, 8, '#E6E3F4', 'opacity=".4" style="animation-delay:-.9s"')}${c(dx + 2, g.top - 44, 10, '#E6E3F4', 'opacity=".3" style="animation-delay:-1.8s"')}</g>`;
  const walls = p(`M${L} ${base} L${L + 4} ${base - h} L${R0 - 2} ${base - h + 5} L${R0} ${base} Z`, wall) +
    ln(`M${L + 10} ${base - h + 30} L${L + 30} ${base - h + 30} M${R0 - 34} ${base - 30} L${R0 - 12} ${base - 30}`, '#2A2140', 2, 'opacity=".5"');
  const roofP = p(`M${L - 14} ${base - h + 8} L0 ${g.apex} L${R0 + 14} ${base - h + 8} Z`, '#2A2140') +
    p(`M${L - 14} ${base - h + 8} L0 ${g.apex} L${R0 + 14} ${base - h + 8} L${R0 + 6} ${base - h + 14} L0 ${g.apex + 12} L${L - 6} ${base - h + 14} Z`, '#F2F0FF');
  // janelas: a redonda de cima é onde quem mora aparece; 2 de baixo; a porta
  const wy = base - h + 36;
  const win = (x, y, ww, hh) => `${c(x, y, ww * 1.3, '#FFD27A', 'class="yv-wglow"')}${r(x - ww / 2 - 3, y - hh / 2 - 3, ww + 6, hh + 6, '#2A2140', 4)}${r(x - ww / 2, y - hh / 2, ww, hh, '#000', 3, 'class="yv-win"')}${ln(`M${x} ${y - hh / 2} L${x} ${y + hh / 2}`, '#2A2140', 2)}`;
  const resSVG = res.who === 'oss' ? `<g class="yv-res" transform="translate(0 ${wy + 2}) scale(.21)">${ossinhoHead()}</g>`
    : `<text class="yv-res" x="0" y="${wy + 2}" font-size="25" text-anchor="middle" dominant-baseline="central" ${emojiFont}>${res.who}</text>`;
  const round = `${c(0, wy, 30, '#FFD27A', 'class="yv-wglow"')}${c(0, wy, 19, '#2A2140')}${c(0, wy, 16, '#000', 'class="yv-win"')}${resSVG}`;
  const lowY = base - 30;
  const lows = h > 96 ? win(L + 26, lowY - 4, 18, 20) + win(R0 - 26, lowY - 4, 18, 20) : win(R0 - 24, lowY - 2, 16, 18);
  const door = p(`M-12 ${base} L-12 ${base - 26} Q0 ${base - 38} 12 ${base - 26} L12 ${base} Z`, '#3A2E2A') + c(6, base - 12, 1.8, '#F2C14E');
  return roofP.replace('<path', `${chim}<path`) + walls + round + lows + door;
}
// enfeites do caminho entre as casas
function decorSVG(k) {
  if (k % 3 === 0) {
    return `${p(`M0 ${GROUND - 70} L-24 ${GROUND - 20} L24 ${GROUND - 20} Z`, '#2F6E55')}${p(`M0 ${GROUND - 92} L-18 ${GROUND - 50} L18 ${GROUND - 50} Z`, '#357A5E')}` +
      `${p(`M0 ${GROUND - 92} L-9 ${GROUND - 72} Q0 ${GROUND - 76} 9 ${GROUND - 72} Z`, '#F2F0FF')}${r(-4, GROUND - 22, 8, 22, '#5A3E2E')}`;
  }
  if (k % 3 === 1) {
    return `${e(-7, GROUND - 12, 9, 11, '#FF8C1A')}${e(7, GROUND - 12, 9, 11, '#FF8C1A')}${e(0, GROUND - 12, 10, 12, '#FF9F2E')}${r(-1.5, GROUND - 27, 3, 5, '#2FA35F', 1)}` +
      `${p(`M-5 ${GROUND - 15} L-2 ${GROUND - 19} L0 ${GROUND - 14} Z M5 ${GROUND - 15} L2 ${GROUND - 19} L0 ${GROUND - 14} Z`, '#FFE066')}${c(0, GROUND - 12, 16, '#FFD23F', 'opacity=".15"')}`;
  }
  return `${r(-3, GROUND - 74, 6, 74, '#2B2340', 2)}${p(`M-12 ${GROUND - 74} L12 ${GROUND - 74} L8 ${GROUND - 90} L-8 ${GROUND - 90} Z`, '#3A2E50')}${c(0, GROUND - 82, 6, '#FFE066')}${c(0, GROUND - 82, 18, '#FFE066', 'opacity=".2"')}`;
}

// o pilão: a vovó atrás (com a vassoura varrendo o céu) e ela na frente. Origem = meio da boca do pilão
function pilaoSVG(look) {
  const broom = ln('M-26 18 L-104 34', '#8C5A3C', 5) + p('M-100 26 Q-128 22 -142 30 Q-132 36 -146 42 Q-128 44 -100 42 Z', '#E8C77A') +
    ln('M-104 30 L-136 31 M-104 35 L-140 38 M-104 39 L-132 43', '#C9A055', 1.4) + r(-106, 26, 7, 17, '#D9263D', 2);
  const pestle = ln('M-38 -40 L-62 -96', '#B8B2C4', 7) + e(-64, -101, 7, 9, '#C9C4D4', 'transform="rotate(-24 -64 -101)"');
  const yaga = `<g transform="translate(-30 29) scale(.31)">${yagaSVG('happy')}</g>`;
  const kid = `<g transform="translate(20 26) scale(.34)">${avatarSVG(look, { hit: false })}</g>`;
  const back = e(0, -4, 50, 10, '#5E6372');
  const front = p('M-50 -4 Q-46 30 -34 42 Q0 54 34 42 Q46 30 50 -4 Q0 8 -50 -4 Z', '#8A8FA0') +
    p('M24 2 Q44 -1 50 -4 Q46 30 34 42 Q30 44 24 46 Q38 26 24 2 Z', '#767B8C') +
    ln('M-47 12 Q0 24 47 12', '#767B8C', 2.4) + flower(-22, 26, 5, '#FFF4E0', '#D9263D') + flower(0, 30, 6, '#FFF4E0', '#D9263D') + flower(22, 26, 5, '#FFF4E0', '#D9263D') +
    e(0, -4, 50, 10, 'none', 'stroke="#A2A8B8" stroke-width="5"') + e(-18, -8, 12, 2.4, '#C9CED6', 'opacity=".6"');
  return `<g class="yv-pl">${broom}${back}${pestle}${yaga}${kid}${front}</g>`;
}

/**
 * Abre o Voo do pilão. Devolve { done } (true = levou biscoito para a Vila inteira; false = saiu antes).
 * look: o visual dela (avatar). sfx(nome): os sons do jogo. speak(texto): a voz da Vovó Yaga (opcional).
 */
export function openYagaVoo({ look = null, sfx = () => {}, speak = () => {} } = {}) {
  addCSS();
  const touch = (window.matchMedia && matchMedia('(pointer: coarse)').matches) || 'ontouchstart' in window;
  const how = touch
    ? `<li>📱 Segure o celular <b>deitado, com as duas mãos</b>, e <b>gire como um volante</b> para subir e descer.</li>
        <li class="bk-test"><span class="bk-phone">📱</span><span class="bk-track"><b>🧹</b></span><span class="bk-test-txt">Teste agora: gire o celular e veja a vassourinha subir e descer!</span></li>
        <li>⬆️⬇️ Também dá para usar os botões de seta ou arrastar o dedo.</li>`
    : '<li>⬆️⬇️ Use as <b>setas do teclado</b> (ou os botões, ou arraste com o mouse) para subir e descer.</li>';
  const G0 = groundSVG();
  const el = document.createElement('div');
  el.className = 'trip yvoo';
  el.innerHTML = `<svg class="trip-svg yv-svg" viewBox="0 0 1100 540" preserveAspectRatio="xMidYMid slice">
      ${skySVG()}<g class="yv-far">${farSVG()}</g>${G0.ground}
      <g class="yv-world"><g class="yv-deco"></g><g class="yv-houses"></g><g class="yv-cookies"></g></g>
      <g class="yv-aim"></g><g class="yv-trail"></g>
      <g class="yv-pilao" transform="translate(${PX} 170)">${pilaoSVG(look)}</g>
      <g pointer-events="none">${G0.flakes}</g>
    </svg>
    <div class="yv-top"><button class="yv-x" aria-label="Sair">✖</button><span class="yv-prog">🍪 ${RES.map(() => '<i></i>').join('')}</span></div>
    <div class="yv-say hidden"><span class="yv-face">${yagaFace('happy')}</span><b></b></div>
    <div class="bk-alert hidden"></div>
    <button class="bk-btn yv-btn yv-up" aria-label="Subir"><span>⬆️</span></button>
    <button class="bk-btn yv-btn yv-down" aria-label="Descer"><span>⬇️</span></button>
    <button class="bk-btn yv-btn yv-drop"><span>🍪</span><small>SOLTAR${touch ? '' : ' (espaço)'}</small></button>
    <div class="trip-arrive bk-intro yv-intro"><div class="trip-arrive-card">
      <span class="ta-face">${yagaFace('happy')}</span><h2>🧹 Voo do pilão</h2>
      <ul class="bk-how">
        ${how}
        <li>🍪 Quando a <b>chaminé brilhar</b>, aperte <b>SOLTAR</b> para jogar o biscoito de mel lá dentro.</li>
        <li>💛 Se o biscoito cair fora, tudo bem: a vovó dá a volta e você tenta de novo!</li>
      </ul>
      <div class="row"><button class="big-btn grey" data-b="out">Agora não</button><button class="big-btn red" data-b="go">🧹 Subir no pilão!</button></div></div></div>
    <div class="trip-arrive yv-end hidden"><div class="trip-arrive-card"><div class="ye-face">${yagaPortrait('happy')}</div><div>
      <h2>🍪 A Vila inteira ganhou biscoito de mel!</h2>
      <p>Todas as janelas acenderam, e ninguém teve medo de abrir a porta. Obrigada, ajudante!</p>
      <button class="big-btn red" data-b="out">🏠 Voltar para a Praça</button></div></div></div>`;
  document.getElementById('app').appendChild(el);
  const $ = (s) => el.querySelector(s);
  const svgEl = $('.yv-svg');
  const farEl = $('.yv-far');
  const worldEl = $('.yv-world');
  const housesEl = $('.yv-houses');
  const decoEl = $('.yv-deco');
  const cookiesEl = $('.yv-cookies');
  const aimEl = $('.yv-aim');
  const trailEl = $('.yv-trail');
  const pilEl = $('.yv-pilao');
  const sayEl = $('.yv-say');
  const alertEl = $('.bk-alert');
  const dropBtn = $('.yv-drop');
  const progEls = [...el.querySelectorAll('.yv-prog i')];

  // ---------- estado ----------
  let scroll = 0;
  let v = V; // velocidade agora (devagar logo depois de acertar)
  let slowUntil = -9;
  let y = 170;
  let targetY = 170;
  let running = false;
  let ending = false;
  let finished = false;
  let flyT = 0; // segundos voando
  let raf = 0;
  let last = 0;
  let resolveFn;
  let litCount = 0;
  let lastDrop = -9;
  let sayTimer = 0;
  let alertTimer = 0;
  let saidSlow = 0;
  let slowFor = 0;
  let lastSayAt = -9;
  let tipDone = false;
  let fastT = 0;
  const queue = RES.map((_, i) => i);
  const houses = []; // { k, cx, lit, tries, el, g }
  const decos = [];
  const cookies = []; // { xw, y, vy, h (casa alvo), el, done }
  let nextCx = 1150;
  let decoK = 0;
  const missed = {}; // quantas vezes já passou por cada casa sem acertar (a casa que volta lembra, para a vovó ajudar)

  const say = (txt, ms = 2400, voice = false) => {
    clearTimeout(sayTimer);
    sayEl.querySelector('b').textContent = txt;
    sayEl.classList.remove('hidden');
    sayTimer = setTimeout(() => sayEl.classList.add('hidden'), ms);
    lastSayAt = flyT;
    if (voice) speak(txt);
  };
  const alert = (html, ms = 0) => {
    clearTimeout(alertTimer);
    alertEl.innerHTML = html;
    alertEl.classList.remove('hidden');
    if (ms) alertTimer = setTimeout(() => alertEl.classList.add('hidden'), ms);
  };

  // ---------- casas ----------
  function spawnHouse() {
    if (!queue.length) return;
    const k = queue.shift();
    const h = { k, cx: nextCx, lit: false, tries: missed[k] || 0, g: houseGeom(k) };
    housesEl.insertAdjacentHTML('beforeend', `<g class="yv-house" transform="translate(${h.cx} 0)">${houseSVG(k)}</g>`);
    h.el = housesEl.lastElementChild;
    houses.push(h);
    // um enfeite no caminho até a próxima
    const gap = 520 + (houses.length % 3) * 50;
    const dx = h.cx + gap / 2 + 10;
    decoEl.insertAdjacentHTML('beforeend', `<g transform="translate(${dx} 0)">${decorSVG(decoK++)}</g>`);
    decos.push({ x: dx, el: decoEl.lastElementChild });
    nextCx += gap;
  }
  const chimW = (h) => h.cx + h.g.dx;
  // a casa que está chegando (a chaminé ainda na frente do pilão)
  function targetHouse() {
    let best = null;
    houses.forEach((h) => {
      if (h.lit) return;
      const sx = chimW(h) - scroll;
      if (sx < PX - 40) return;
      if (!best || h.cx < best.cx) best = h;
    });
    return best;
  }
  // onde um biscoito solto agora cai (na altura da boca da chaminé da casa que está chegando)
  function landing(h) {
    const y0 = y + DROP[1];
    const ty = h ? h.g.top : GROUND - 10;
    const T = Math.sqrt(Math.max(0, (2 * (ty - y0)) / GRAV));
    return { T, ty, x: DROP[0] + KX * v * T, y0 };
  }
  function lightUp(h) {
    if (h.lit) return;
    h.lit = true;
    h.el.classList.add('lit');
    h.el.classList.remove('aim');
    litCount += 1;
    slowUntil = flyT + 1.5;
    progEls.forEach((pe, i) => pe.classList.toggle('on', i < litCount));
    const res = RES[h.k % RES.length];
    sfx('found');
    setTimeout(() => sfx(res.sfx), 380);
    // o obrigado em cima do telhado (anda junto com a casa)
    const w = Math.round(res.line.length * 8.6 + 26);
    const ty = h.g.apex - 34;
    h.el.insertAdjacentHTML('beforeend', `<g class="yv-thx">${r(-w / 2, ty - 18, w, 34, '#FFFFFF', 17, 'stroke="#F2C14E" stroke-width="3"')}${p(`M-8 ${ty + 15} L0 ${ty + 26} L8 ${ty + 15} Z`, '#FFFFFF')}<text x="0" y="${ty + 5}">${res.line}</text></g>`);
    // estrelinhas saindo da chaminé
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI / 2 + (i - 3) * 0.32;
      h.el.insertAdjacentHTML('beforeend', `<path class="yv-pop" d="${starPath(h.g.dx, h.g.top - 6, 7, 3)}" fill="${['#FFE066', '#FFFFFF', '#FF9F2E'][i % 3]}" style="transition:transform .7s ease-out,opacity .7s ease-in;transform-box:fill-box"/>`);
      const s = h.el.lastElementChild;
      requestAnimationFrame(() => { s.style.transform = `translate(${(Math.cos(a) * 46).toFixed(0)}px, ${(Math.sin(a) * 46).toFixed(0)}px)`; s.style.opacity = '0'; });
      setTimeout(() => s.remove(), 800);
    }
    if (litCount >= RES.length) {
      ending = true;
      setTimeout(celebrate, 700);
      setTimeout(() => say('A Vila inteira ganhou biscoito! E ninguém teve medo de mim!', 3200, true), 900);
      setTimeout(finishFlight, 3400);
    } else if (flyT - lastSayAt > 2.2) setTimeout(() => say(HIT_LINES[Math.floor(Math.random() * HIT_LINES.length)], 1800), 500);
  }

  // a Vila inteira acesa: estrelinhas estourando no céu (como fogos, mas sem barulho alto)
  function celebrate() {
    for (let k = 0; k < 8; k++) {
      setTimeout(() => {
        if (finished) return;
        const bx = 470 + Math.random() * 520;
        const by = 70 + Math.random() * 170;
        if (k % 2 === 0) sfx('sparkle');
        for (let i = 0; i < 9; i++) {
          const a = (i / 9) * Math.PI * 2;
          trailEl.insertAdjacentHTML('beforeend', `<path d="${starPath(bx, by, 6, 2.6)}" fill="${['#FFE066', '#FFFFFF', '#FF9F2E', '#FFB3CF', '#B8E2FF'][(i + k) % 5]}" style="transition:transform .9s ease-out,opacity .9s ease-in;transform-box:fill-box"/>`);
          const st0 = trailEl.lastElementChild;
          requestAnimationFrame(() => setTimeout(() => { st0.style.transform = `translate(${(Math.cos(a) * 60).toFixed(0)}px, ${(Math.sin(a) * 60).toFixed(0)}px)`; st0.style.opacity = '0'; }, 20));
          setTimeout(() => st0.remove(), 1000);
        }
      }, k * 320);
    }
  }

  // ---------- soltar o biscoito ----------
  function drop(auto = false) {
    if (!running || ending) return;
    if (flyT - lastDrop < 0.4) return;
    lastDrop = flyT;
    const h = targetHouse();
    const L = landing(h);
    sfx('whoosh');
    cookiesEl.insertAdjacentHTML('beforeend', `<g class="yv-ck">${cookieSVG(0, 0, 10)}</g>`);
    const ck = { xw: scroll + DROP[0], vx: KX * v, y: L.y0, vy: 0, h, el: cookiesEl.lastElementChild, done: false, rot: 0, auto };
    cookies.push(ck);
    if (auto) say('Deixa que eu ajudo! Hop!', 1800);
  }
  function updateCookies(dt) {
    cookies.forEach((ck) => {
      if (ck.done) return;
      ck.xw += ck.vx * dt;
      ck.vy += GRAV * dt;
      ck.y += ck.vy * dt;
      ck.rot += 360 * dt;
      const h = ck.h;
      if (h && !h.lit && ck.y >= h.g.top - 4 && ck.y <= h.g.top + 16) {
        const off = ck.xw - chimW(h);
        if (Math.abs(off) < TOL || ck.auto) {
          // entrou! escorrega para dentro da chaminé
          ck.done = true;
          ck.el.setAttribute('transform', `translate(${chimW(h).toFixed(1)} ${(h.g.top - 2).toFixed(1)})`);
          ck.el.style.transition = 'transform .25s ease-in, opacity .25s';
          requestAnimationFrame(() => { ck.el.setAttribute('transform', `translate(${chimW(h).toFixed(1)} ${(h.g.top + 14).toFixed(1)}) scale(.4)`); ck.el.style.opacity = '0'; });
          setTimeout(() => ck.el.remove(), 300);
          setTimeout(() => lightUp(h), 200);
          return;
        }
      }
      // caiu no telhado ou na neve: fica ali um pouquinho e some
      const rel = h ? ck.xw - h.cx : 9999;
      const roofY = h && Math.abs(rel) < h.g.w / 2 + 14 ? h.g.roofAt(rel) - 6 : GROUND - 8;
      if (ck.y >= roofY) {
        ck.done = true;
        ck.y = roofY;
        ck.el.setAttribute('transform', `translate(${ck.xw.toFixed(1)} ${ck.y.toFixed(1)})`);
        ck.el.style.transition = 'opacity .6s .5s';
        ck.el.style.opacity = '0';
        setTimeout(() => ck.el.remove(), 1200);
        sfx('boing');
        if (h && !h.lit) h.tries += 1;
        if (flyT - lastSayAt > 1.6) say(MISS_LINES[Math.floor(Math.random() * MISS_LINES.length)], 1800, flyT - lastSayAt > 6);
        return;
      }
      ck.el.setAttribute('transform', `translate(${ck.xw.toFixed(1)} ${ck.y.toFixed(1)}) rotate(${ck.rot.toFixed(0)})`);
    });
    for (let i = cookies.length - 1; i >= 0; i--) if (cookies[i].done) cookies.splice(i, 1);
  }

  // ---------- rastro de estrelinhas da vassoura ----------
  const trail = [];
  let trailAcc = 0;
  function updateTrail(dt, lean) {
    trailAcc += dt;
    while (trailAcc > 0.05) {
      trailAcc -= 0.05;
      const a = (lean * Math.PI) / 180;
      const bx = -144 * Math.cos(a) - 36 * Math.sin(a);
      const by = -144 * Math.sin(a) + 36 * Math.cos(a);
      const s = 3 + Math.random() * 4;
      trailEl.insertAdjacentHTML('beforeend', `<path d="${starPath(0, 0, s, s * 0.45)}" fill="${['#FFE066', '#FFF6C9', '#FFB3CF', '#B8E2FF'][Math.floor(Math.random() * 4)]}"/>`);
      trail.push({ x: PX + bx * 1.15, y: y + by * 1.15 + (Math.random() - 0.5) * 10, t: 0, el: trailEl.lastElementChild, spin: Math.random() * 360 });
    }
    for (let i = trail.length - 1; i >= 0; i--) {
      const s = trail[i];
      s.t += dt;
      s.x -= v * 0.85 * dt;
      s.y += 14 * dt;
      if (s.t > 0.9) { s.el.remove(); trail.splice(i, 1); continue; }
      s.el.setAttribute('transform', `translate(${s.x.toFixed(1)} ${s.y.toFixed(1)}) rotate(${(s.spin + s.t * 200).toFixed(0)}) scale(${(1 - s.t * 0.7).toFixed(2)})`);
      s.el.setAttribute('opacity', (1 - s.t / 0.9).toFixed(2));
    }
  }

  // ---------- controle: inclinar o celular (igual à bike), setas, botões e dedo ----------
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
    if (t) { t.className = 'bk-test-off'; t.innerHTML = '👆 Este celular não mandou o movimento: use os <b>botões de seta</b> ou <b>arraste o dedo</b> para subir e descer.'; }
  }, 1800);
  const svgY = (clientY) => {
    const m = svgEl.getScreenCTM();
    if (!m) return 170;
    return new DOMPoint(0, clientY).matrixTransform(m.inverse()).y;
  };
  svgEl.addEventListener('pointerdown', (ev) => { if (!running) return; dragging = true; targetY = clamp(svgY(ev.clientY) - 10, Y_MIN, Y_MAX); });
  svgEl.addEventListener('pointermove', (ev) => { if (dragging) targetY = clamp(svgY(ev.clientY) - 10, Y_MIN, Y_MAX); });
  const endDrag = () => { dragging = false; };
  svgEl.addEventListener('pointerup', endDrag);
  svgEl.addEventListener('pointercancel', endDrag);
  const held = new Set();
  const hold = (btn, dir) => {
    const on = (ev) => { ev.preventDefault(); held.add(dir); btn.classList.add('on'); };
    const off = () => { held.delete(dir); btn.classList.remove('on'); };
    btn.addEventListener('pointerdown', on);
    btn.addEventListener('pointerup', off);
    btn.addEventListener('pointerleave', off);
    btn.addEventListener('pointercancel', off);
  };
  hold($('.yv-up'), -1);
  hold($('.yv-down'), 1);
  dropBtn.addEventListener('pointerdown', (ev) => { ev.preventDefault(); drop(); });
  const keys = new Set();
  const onKey = (ev) => {
    if (ev.type === 'keydown') keys.add(ev.key); else keys.delete(ev.key);
    if (ev.type === 'keydown' && (ev.key === ' ' || ev.key === 'Enter')) { ev.preventDefault(); drop(); }
  };
  window.addEventListener('keydown', onKey);
  window.addEventListener('keyup', onKey);

  // ---------- o voo ----------
  function update(dt) {
    flyT += dt;
    const want = flyT < slowUntil ? V_SLOW : V;
    v += (want - v) * Math.min(1, dt * (want < v ? 5 : 1.6));
    scroll += v * dt;
    // casas novas chegando pela direita
    while (queue.length && nextCx - scroll < VW + 500) spawnHouse();
    // direção
    const prevY = y;
    if (!dragging) {
      if (tiltOK && neutral !== null) targetY = (Y_MIN + Y_MAX) / 2 + tilt * (Y_MAX - Y_MIN) / 2;
      const dir = (held.has(-1) || keys.has('ArrowUp') ? -1 : 0) + (held.has(1) || keys.has('ArrowDown') ? 1 : 0);
      if (dir) targetY += dir * 300 * dt;
      targetY = clamp(targetY, Y_MIN, Y_MAX);
    }
    y += (targetY - y) * Math.min(1, dt * 6);
    // "Mais devagar, menina!" quando ela sobe e desce muito rápido
    const speed = Math.abs(y - prevY) / Math.max(dt, 0.001);
    slowFor = speed > 230 ? slowFor + dt : 0;
    if (speed > 120) fastT += dt;
    if (!ending && saidSlow < 2 && (slowFor > 0.25 || (saidSlow === 0 && flyT > 16 && fastT > 0.6)) && flyT - lastSayAt > 3.5) {
      saidSlow += 1;
      slowFor = 0;
      say(saidSlow === 1 ? 'Mais devagar, menina! Hihi!' : 'Ai, meu lenço! Mais devagar, menina!', 2200, true);
    }
    // a casa que está chegando: a chaminé brilha quando o biscoito cairia lá dentro
    const h = targetHouse();
    const L = landing(h);
    let aim = false;
    houses.forEach((hh) => {
      const on = hh === h && !hh.lit && Math.abs(chimW(hh) - scroll - L.x) < TOL - 4;
      if (on !== !!hh.aim) { hh.aim = on; hh.el.classList.toggle('aim', on); }
      if (on) aim = true;
    });
    dropBtn.classList.toggle('aim', aim && !ending);
    if (h && !tipDone && chimW(h) - scroll < VW - 120) { tipDone = true; say('Quando a chaminé brilhar, solta o biscoito! 🍪', 3200, true); }
    // a vovó ajuda: na casa que já passou 2 vezes, ou depois de muito tempo voando
    if (aim && h && !cookies.some((ck) => ck.h === h) && (h.tries >= HELP_TRIES || flyT > HELP_TIME)) drop(true);
    // a trajetória (pontinhos) do biscoito, se soltar agora
    let dots = '';
    if (h && !ending) {
      for (let i = 1; i <= 6; i++) {
        const t = (L.T * i) / 6;
        dots += c((DROP[0] + KX * v * t).toFixed(1), (L.y0 + 0.5 * GRAV * t * t).toFixed(1), i === 6 ? 5.5 : 3.4, aim ? '#FFE066' : '#FFF6C9', `class="yv-dot" opacity="${aim ? 1 : 0.7}"`);
      }
    }
    aimEl.innerHTML = dots;
    // casa que já passou sem biscoito: volta para a fila ("Opa! De novo!")
    for (let i = houses.length - 1; i >= 0; i--) {
      const hh = houses[i];
      if (hh.cx - scroll > -220) continue;
      hh.el.remove();
      houses.splice(i, 1);
      if (!hh.lit) {
        hh.tries += 1;
        queue.unshift(hh.k);
        if (flyT - lastSayAt > 1.5) say(hh.tries >= HELP_TRIES ? 'Opa! Passou! Da próxima vez eu te ajudo!' : 'Opa! Passou! A gente dá a volta!', 2000);
        missed[hh.k] = hh.tries;
      }
    }
    for (let i = decos.length - 1; i >= 0; i--) if (decos[i].x - scroll < -200) { decos[i].el.remove(); decos.splice(i, 1); }
    updateCookies(dt);
  }

  function render(dt) {
    worldEl.setAttribute('transform', `translate(${(-scroll).toFixed(1)} 0)`);
    farEl.setAttribute('transform', `translate(${(-((scroll * 0.25) % 1100)).toFixed(1)} 0)`);
    const lean = clamp((targetY - y) * 0.16, -12, 12);
    const bob = Math.sin(flyT * 3.2) * 3;
    pilEl.setAttribute('transform', `translate(${PX} ${(y + bob).toFixed(1)}) rotate(${lean.toFixed(1)}) scale(1.15)`);
    if (running) updateTrail(dt, lean);
  }
  function loop(now) {
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
    last = now;
    if (running) update(dt);
    render(dt);
    if (!finished) raf = requestAnimationFrame(loop);
  }

  // ---------- começo e fim ----------
  async function go() {
    sfx('tap');
    try {
      if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') await DeviceMotionEvent.requestPermission();
    } catch { /* */ }
    $('.yv-intro').classList.add('hidden');
    sfx('magic');
    for (const n of ['3', '2', '1']) {
      alert(`<span class="bk-count">${n}</span>`);
      sfx('tap');
      await new Promise((res) => setTimeout(res, 550));
      if (finished) return;
    }
    neutral = calib.length ? calib.slice(-8).reduce((s, v0) => s + v0, 0) / Math.min(8, calib.length) : 0;
    calib = [];
    alert(!touch ? '⬆️⬇️ Setas para subir e descer, espaço para soltar!' : tiltOK ? '📱 Gire o celular como um volante para subir e descer!' : '👆 Use as setas ou arraste o dedo para subir e descer!', 2600);
    sfx('wind');
    say('Segura firme! Lá vamos nós! Uiii!', 2400, true);
    running = true;
  }
  function finishFlight() {
    running = false;
    dropBtn.classList.add('hidden');
    $('.yv-up').classList.add('hidden');
    $('.yv-down').classList.add('hidden');
    aimEl.innerHTML = '';
    sfx('reward');
    $('.yv-end').classList.remove('hidden');
    done = true;
  }
  let done = false;
  function finish() {
    if (finished) return;
    finished = true;
    running = false;
    cancelAnimationFrame(raf);
    clearTimeout(sayTimer);
    clearTimeout(alertTimer);
    window.removeEventListener('devicemotion', onMotion);
    window.removeEventListener('keydown', onKey);
    window.removeEventListener('keyup', onKey);
    el.classList.add('bye');
    setTimeout(() => el.remove(), 380);
    if (resolveFn) resolveFn({ done, lit: litCount, time: Math.round(flyT) });
  }
  el.querySelectorAll('[data-b]').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.b === 'go') go();
    else { sfx('tap'); finish(); }
  }));
  $('.yv-x').addEventListener('click', () => { sfx('tap'); finish(); });
  spawnHouse();
  last = performance.now();
  raf = requestAnimationFrame(loop);
  return new Promise((resolve) => { resolveFn = resolve; });
}
