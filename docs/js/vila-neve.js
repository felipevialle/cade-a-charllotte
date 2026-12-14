// v5.17: guerra de bolinhas de neve no Morro Caracol (Vila das Abóboras).
// Os morceguinhos aparecem atrás dos montinhos de neve; ela toca neles para jogar uma bolinha. Eles dão risada quando
// são acertados (ninguém se machuca) e às vezes jogam uma bolinha de volta na tela, só de brincadeira (não perde nada).
// Às vezes quem aparece é o Ossinho (vale 3). 30 segundos por rodada; o recorde fica salvo (state.vila.snowBest).
// O Ossinho é sempre o desenho do jogo (ossinhoSVG), nunca emoji. Este arquivo não importa o art.js nem o main.js.
import { ossinhoSVG, ossinhoPortrait } from './ossinho.js';

const r = (x, y, w, h, fill, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${extra}/>`;
const c = (cx, cy, rr, fill, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="${fill}" ${extra}/>`;
const e = (cx, cy, rx, ry, fill, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
const p = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;

const ROUND_S = 30;
// montinhos: [x, y do chão, escala]. Os de trás são menores.
const MOUNDS = [[170, 250, 0.72], [400, 242, 0.72], [630, 250, 0.72], [285, 328, 1], [515, 328, 1]];
const SCARVES = ['#2FA35F', '#D9263D', '#F2C14E', '#7B4FC0', '#FF8C1A'];
const HIDE = { bat: 92, oss: 128 }; // quanto cada um desce para sumir atrás do montinho
const UP = { bat: -46, oss: 0 }; // e onde fica quando aparece (o morceguinho sobe mais, para o corpinho aparecer todo)

const CSS = `
.trip.snowfight{background:#2E2347}
.sf-svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.sf-top{position:absolute;top:calc(var(--st) + 8px);left:calc(var(--sl) + 10px);right:calc(var(--sr) + 10px);display:flex;align-items:center;gap:8px;pointer-events:none}
.sf-x{pointer-events:auto;border:0;background:rgba(255,255,255,.94);border-radius:50%;width:40px;height:40px;font-size:17px;box-shadow:0 3px 0 rgba(0,0,0,.12);flex:0 0 auto}
.sf-chip{background:rgba(255,255,255,.94);border-radius:16px;padding:5px 12px;font-weight:700;font-size:16px;color:var(--ink);box-shadow:0 3px 0 rgba(0,0,0,.12);white-space:nowrap}
.sf-chip.sf-time{margin-left:auto}
.sf-chip.low{background:#FFE066}
.sf-who{transition:transform .17s ease-out}
.sf-hole.hit .sf-who{transition:transform .3s ease-in .45s}
.sf-snowhat{opacity:0;transition:opacity .1s}
.sf-hole.hit .sf-snowhat{opacity:1}
.sf-hole.hit .sf-eyes{opacity:0}
.sf-happy{opacity:0}
.sf-hole.hit .sf-happy{opacity:1}
.sf-wing{transform-box:fill-box;transform-origin:50% 100%;animation:sfFlap .28s ease-in-out infinite alternate}
.sf-wing.r{transform-origin:0% 100%}.sf-wing.l{transform-origin:100% 100%}
@keyframes sfFlap{from{transform:rotate(-8deg)}to{transform:rotate(10deg)}}
.sf-flake{animation:sfFall linear infinite}
@keyframes sfFall{from{transform:translateY(-20px)}to{transform:translateY(440px)}}
.sf-label{font:800 22px 'Fredoka',sans-serif;fill:#fff;stroke:#3A2858;stroke-width:5px;paint-order:stroke;text-anchor:middle;animation:sfUp .9s ease-out forwards}
@keyframes sfUp{from{transform:translateY(0);opacity:1}to{transform:translateY(-38px);opacity:0}}
.sf-poof{animation:sfPoof .45s ease-out forwards;transform-box:fill-box;transform-origin:50% 50%}
@keyframes sfPoof{from{transform:scale(.4);opacity:1}to{transform:scale(1.5);opacity:0}}
.sf-splat{position:absolute;width:150px;height:130px;pointer-events:none;animation:sfSplat 1.8s ease-in forwards}
@keyframes sfSplat{0%{transform:scale(.3);opacity:0}10%{transform:scale(1.08);opacity:.95}20%{transform:scale(1)}75%{opacity:.9}100%{opacity:0;transform:translateY(26px)}}
.sf-menu{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(20,12,40,.45);padding:10px}
.sf-card{background:#fff;border-radius:22px;padding:14px 18px;display:flex;gap:14px;align-items:center;max-width:min(560px,94vw);box-shadow:0 6px 0 rgba(0,0,0,.14)}
.sf-card .sf-oss{width:104px;height:160px;flex:0 0 auto;background:#3B2E5A;border-radius:16px;display:grid;place-items:center}
.sf-card .sf-oss svg{width:96px;height:150px}
.sf-card h2{margin:0 0 4px;color:var(--red);font-size:20px}
.sf-card p{margin:0 0 4px;font-weight:600;color:#5A4A78;font-size:15px}
.sf-card .sf-rec{color:#C99400;font-weight:800}
.sf-card .big-btn{display:block;width:100%;margin:7px 0 0;padding:9px 12px;font-size:16px;white-space:nowrap}
@media (max-height:380px){.sf-card .sf-oss{width:84px;height:128px}.sf-card .sf-oss svg{width:78px;height:120px}.sf-card p{font-size:14px}}
`;
let cssOn = false;
function addCSS() {
  if (cssOn) return;
  cssOn = true;
  const st = document.createElement('style');
  st.textContent = CSS;
  document.head.appendChild(st);
}

// o céu da Vila, o chão de neve e os floquinhos (desenhado além da área, para telas mais largas)
function sceneBG() {
  let stars = '';
  for (let i = 0; i < 40; i++) stars += c((i * 211) % 1200 - 200, (i * 97) % 170 + 6, 0.9 + (i % 3) * 0.7, '#FFF6C9', `opacity="${0.5 + (i % 4) * 0.12}"`);
  let flakes = '';
  for (let i = 0; i < 22; i++) flakes += c((i * 377) % 1100 - 150, -10, 2 + (i % 3) * 0.8, '#FFFFFF', `class="sf-flake" style="animation-duration:${(6 + (i % 5) * 1.4).toFixed(1)}s;animation-delay:${(-(i * 1.9) % 11).toFixed(1)}s" opacity=".85"`);
  return r(-600, -600, 2000, 1200, '#2E2347') + stars + c(690, 64, 34, '#FFF3C4') + c(678, 56, 6, '#F0E2A8') + c(702, 74, 5, '#F0E2A8') +
    p('M-600 210 Q-200 150 120 196 Q330 150 520 190 Q720 150 900 186 L1400 170 L1400 300 L-600 300 Z', '#3B2E5A') +
    [[90, 200], [330, 178], [760, 184]].map(([x, y]) => `<g transform="translate(${x} ${y})">${p('M-14 0 L-12 -40 L12 -36 L14 0 Z', '#4A3A6E')}${p('M-22 -38 L0 -64 L22 -34 Z', '#2A2140')}${r(-5, -26, 10, 12, '#FFB347', 2)}</g>`).join('') +
    r(-600, 222, 2000, 1000, '#E6E3F4') + p('M-600 226 Q-300 214 0 226 Q200 214 400 226 Q600 214 800 226 Q1000 214 1400 226 L1400 240 L-600 240 Z', '#F4F2FB') +
    e(400, 420, 520, 60, '#D4CFEA') +
    [[60, 300, 1], [748, 296, 0.9], [-40, 380, 1.2], [860, 386, 1.2]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})">${e(-9, 0, 11, 13, '#FF8C1A')}${e(9, 0, 11, 13, '#FF8C1A')}${e(0, 0, 13, 15, '#FF9F2E')}${r(-2, -18, 4, 6, '#2FA35F', 1)}${p('M-7 -3 L-3 -8 L-1 -2 Z M7 -3 L3 -8 L1 -2 Z', '#5A2A00')}${p('M-6 4 Q0 9 6 4 Q0 6 -6 4 Z', '#5A2A00')}</g>`).join('') +
    `<g>${flakes}</g>`;
}

// um morceguinho (cachecol de cor diferente em cada montinho). Base em (0,0), cabeça em ~(0,-56)
function batSVG(col) {
  return `<g class="sf-wing l">${p('M-6 -46 Q-30 -76 -64 -58 Q-50 -52 -54 -40 Q-40 -50 -34 -36 Q-22 -48 -8 -38 Z', '#3A2E50')}</g>` +
    `<g class="sf-wing r">${p('M6 -46 Q30 -76 64 -58 Q50 -52 54 -40 Q40 -50 34 -36 Q22 -48 8 -38 Z', '#3A2E50')}</g>` +
    e(0, -40, 19, 24, '#4A3A66') + p('M-12 -58 L-10 -76 L-2 -62 Z M12 -58 L10 -76 L2 -62 Z', '#4A3A66') + p('M-10 -61 L-9 -70 L-5 -63 Z M10 -61 L9 -70 L5 -63 Z', '#F4A6B8') +
    `<g class="sf-eyes">${c(-7, -46, 5, '#FFE066')}${c(7, -46, 5, '#FFE066')}${c(-6, -45, 2.2, '#2B2340')}${c(8, -45, 2.2, '#2B2340')}</g>` +
    `<g class="sf-happy">${p('M-12 -46 Q-7 -52 -2 -46', 'none', 'stroke="#FFE066" stroke-width="3" stroke-linecap="round"')}${p('M2 -46 Q7 -52 12 -46', 'none', 'stroke="#FFE066" stroke-width="3" stroke-linecap="round"')}${p('M-6 -34 Q0 -27 6 -34 Z', '#D9263D')}</g>` +
    p('M-3 -36 L-1 -32 L1 -36 Z M3 -36 L5 -32 L6 -36 Z', '#fff') +
    r(-18, -26, 36, 9, col, 4.5) + r(6, -22, 9, 18, col, 4) +
    `<g class="sf-snowhat">${e(0, -66, 22, 12, '#FFFFFF')}${c(-12, -60, 8, '#FFFFFF')}${c(14, -58, 7, '#FFFFFF')}${c(4, -76, 6, '#FFFFFF')}</g>`;
}
function ossPopSVG() {
  return `<g transform="scale(.36)">${ossinhoSVG()}</g>` +
    `<g class="sf-snowhat">${e(0, -126, 30, 14, '#FFFFFF')}${c(-18, -118, 10, '#FFFFFF')}${c(20, -116, 9, '#FFFFFF')}</g>`;
}
function moundSVG() {
  return p('M-78 2 Q-70 -50 -10 -54 Q60 -56 78 2 Z', '#F4F2FB', 'stroke="#D4CFEA" stroke-width="3"') + e(-24, -36, 18, 6, '#FFFFFF', 'opacity=".8"') + e(0, 2, 80, 8, '#D4CFEA', 'opacity=".6"');
}

/**
 * Abre a guerra de neve. Devolve { rounds, best } quando ela sai.
 * best: o recorde salvo. onRound(score, best, ossHits): chamado no fim de cada rodada (para contar e salvar na hora);
 * ossHits = quantas bolinhas acertaram o Ossinho nessa rodada (v5.19: medalha surpresa).
 * speak(texto): a voz do Ossinho (opcional). sfx(nome): os sons do jogo.
 */
export function openSnowFight({ best = 0, sfx = () => {}, speak = () => {}, onRound = () => {} } = {}) {
  addCSS();
  return new Promise((resolve) => {
    const el = document.createElement('div');
    el.className = 'trip snowfight';
    el.innerHTML = `<svg class="sf-svg" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice">${sceneBG()}
        <defs>${MOUNDS.map((m, i) => `<clipPath id="sfc${i}"><rect x="-120" y="-260" width="240" height="258"/></clipPath>`).join('')}</defs>
        <g class="sf-holes">${MOUNDS.map(([x, y, s], i) => `<g class="sf-hole" data-i="${i}" transform="translate(${x} ${y}) scale(${s})"><g clip-path="url(#sfc${i})"><g class="sf-who" style="transform:translateY(${HIDE.oss}px)"></g></g>${moundSVG()}</g>`).join('')}</g>
        <g class="sf-fx"></g></svg>
      <div class="sf-top"><button class="sf-x" aria-label="Sair">✖</button><span class="sf-chip sf-score">❄️ 0</span><span class="sf-chip sf-best">🏆 ${best}</span><span class="sf-chip sf-time">⏱️ ${ROUND_S}</span></div>
      <div class="sf-menu"></div>`;
    document.getElementById('app').appendChild(el);
    const $ = (s) => el.querySelector(s);
    const svgEl = $('.sf-svg');
    const fx = $('.sf-fx');
    const holes = [...el.querySelectorAll('.sf-hole')];
    const st = holes.map(() => ({ up: false, kind: null, timer: 0, hit: false }));
    let score = 0;
    let ossHits = 0;
    let left = ROUND_S;
    let playing = false;
    let rounds = 0;
    let gone = false;
    const timers = new Set();
    const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); if (!gone) fn(); }, ms); timers.add(t); return t; };
    const clearAll = () => { timers.forEach((t) => clearTimeout(t)); timers.clear(); };

    function svgPt(ev) {
      const m = svgEl.getScreenCTM();
      if (!m) return { x: 0, y: 0 };
      const pt = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse());
      return { x: pt.x, y: pt.y };
    }
    function toClient(x, y) {
      const m = svgEl.getScreenCTM();
      const pt = new DOMPoint(x, y).matrixTransform(m);
      const b = el.getBoundingClientRect();
      return { x: pt.x - b.left, y: pt.y - b.top };
    }
    function label(text, x, y) {
      fx.insertAdjacentHTML('beforeend', `<text class="sf-label" x="${x}" y="${y}">${text}</text>`);
      const n = fx.lastElementChild;
      later(() => n.remove(), 950);
    }
    function poof(x, y, s = 1) {
      fx.insertAdjacentHTML('beforeend', `<g class="sf-poof">${c(x, y, 16 * s, '#FFFFFF')}${c(x - 14 * s, y + 6 * s, 9 * s, '#FFFFFF')}${c(x + 15 * s, y + 4 * s, 10 * s, '#FFFFFF')}${c(x + 2, y - 14 * s, 8 * s, '#FFFFFF')}</g>`);
      const n = fx.lastElementChild;
      later(() => n.remove(), 480);
    }
    const hud = () => {
      $('.sf-score').textContent = `❄️ ${score}`;
      $('.sf-time').textContent = `⏱️ ${left}`;
      $('.sf-time').classList.toggle('low', playing && left <= 5);
      $('.sf-best').textContent = `🏆 ${Math.max(best, score)}`;
    };

    // ---------- quem aparece ----------
    function pop(i) {
      const h = st[i];
      const kind = Math.random() < 0.13 ? 'oss' : 'bat';
      h.up = true;
      h.kind = kind;
      h.hit = false;
      const who = holes[i].querySelector('.sf-who');
      holes[i].classList.remove('hit');
      who.style.transition = 'none';
      who.style.transform = `translateY(${HIDE[kind]}px)`;
      who.innerHTML = kind === 'oss' ? ossPopSVG() : batSVG(SCARVES[i % SCARVES.length]);
      void who.getBoundingClientRect();
      who.style.transition = '';
      who.style.transform = `translateY(${UP[kind]}px)`;
      if (kind === 'oss') sfx('bones'); else if (Math.random() < 0.4) sfx('squeak');
      const t = ROUND_S - left;
      const stay = Math.max(800, 1500 - t * 22) + (kind === 'oss' ? 250 : 0);
      h.timer = later(() => hide(i), stay);
    }
    function hide(i) {
      const h = st[i];
      clearTimeout(h.timer);
      timers.delete(h.timer);
      h.up = false;
      const who = holes[i].querySelector('.sf-who');
      who.style.transform = `translateY(${HIDE[h.kind] || HIDE.oss}px)`;
    }
    function spawn() {
      if (!playing) return;
      const free = st.map((h, i) => (h.up ? -1 : i)).filter((i) => i >= 0);
      const upNow = st.filter((h) => h.up).length;
      if (free.length && upNow < 3) pop(free[Math.floor(Math.random() * free.length)]);
      const t = ROUND_S - left;
      later(spawn, Math.max(480, 900 - t * 14) + Math.random() * 260);
    }
    // um morceguinho joga uma bolinha de volta na tela (só de brincadeira)
    function throwBack() {
      if (!playing) return;
      const ups = st.map((h, i) => (h.up && !h.hit && h.kind === 'bat' ? i : -1)).filter((i) => i >= 0);
      if (ups.length) {
        const i = ups[Math.floor(Math.random() * ups.length)];
        const [mx, my, ms] = MOUNDS[i];
        const from = toClient(mx, my - 88 * ms);
        const b = el.getBoundingClientRect();
        const to = { x: b.width * (0.2 + Math.random() * 0.6), y: b.height * (0.25 + Math.random() * 0.5) };
        const ball = document.createElement('div');
        ball.style.cssText = `position:absolute;left:${from.x - 10}px;top:${from.y - 10}px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 0 0 2px #D4CFEA;transition:transform .42s cubic-bezier(.3,.1,.6,1);pointer-events:none`;
        el.appendChild(ball);
        sfx('whoosh');
        requestAnimationFrame(() => { ball.style.transform = `translate(${to.x - from.x}px, ${to.y - from.y}px) scale(3.4)`; });
        later(() => {
          ball.remove();
          const sp = document.createElement('div');
          sp.className = 'sf-splat';
          sp.style.left = `${to.x - 75}px`;
          sp.style.top = `${to.y - 65}px`;
          sp.innerHTML = `<svg viewBox="-75 -65 150 130" width="150" height="130">${c(0, 0, 38, '#FFFFFF')}${c(-36, -16, 16, '#FFFFFF')}${c(34, -22, 14, '#FFFFFF')}${c(38, 18, 15, '#FFFFFF')}${c(-30, 26, 13, '#FFFFFF')}${r(-24, 20, 9, 34, '#FFFFFF', 4.5)}${r(10, 24, 8, 26, '#FFFFFF', 4)}${c(-12, -12, 9, '#EEF2FF')}</svg>`;
          el.appendChild(sp);
          sfx('puff');
          label('Hihi!', mx, my - 140 * ms);
          later(() => sp.remove(), 1900);
        }, 440);
      }
      later(throwBack, 4200 + Math.random() * 2600);
    }

    // ---------- jogar uma bolinha ----------
    function throwAt(x, y) {
      const sx = 400;
      const sy = 430;
      const ball = `<circle class="sf-ball" cx="${sx}" cy="${sy}" r="11" fill="#fff" stroke="#D4CFEA" stroke-width="2"/>`;
      fx.insertAdjacentHTML('beforeend', ball);
      const n = fx.lastElementChild;
      sfx('whoosh');
      const steps = 9;
      let k = 0;
      const step = () => {
        k++;
        const t = k / steps;
        const bx = sx + (x - sx) * t;
        const by = sy + (y - sy) * t - Math.sin(t * Math.PI) * 60;
        n.setAttribute('cx', bx.toFixed(1));
        n.setAttribute('cy', by.toFixed(1));
        n.setAttribute('r', (11 - t * 4).toFixed(1));
        if (k < steps) { later(step, 22); return; }
        n.remove();
        land(x, y);
      };
      later(step, 22);
    }
    function land(x, y) {
      // acertou alguém que ainda está de fora?
      let best0 = -1;
      let bd = 1e9;
      st.forEach((h, i) => {
        if (!h.up || h.hit) return;
        const [mx, my, ms] = MOUNDS[i];
        const hy = my - (h.kind === 'oss' ? 95 : 88) * ms;
        const d = Math.hypot(x - mx, (y - hy) * 0.8);
        if (d < (h.kind === 'oss' ? 70 : 62) * ms && d < bd) { bd = d; best0 = i; }
      });
      poof(x, y, 0.8);
      if (best0 < 0) { sfx('puff'); return; }
      const h = st[best0];
      const [mx, my, ms] = MOUNDS[best0];
      h.hit = true;
      clearTimeout(h.timer);
      timers.delete(h.timer);
      holes[best0].classList.add('hit');
      const pts = h.kind === 'oss' ? 3 : 1;
      score += pts;
      if (h.kind === 'oss') ossHits += 1;
      hud();
      sfx(h.kind === 'oss' ? 'bones' : 'laugh');
      label(h.kind === 'oss' ? '+3 Hahaha!' : ['Hihi!', 'Iiih!', 'Hehe!'][Math.floor(Math.random() * 3)], mx, my - (h.kind === 'oss' ? 150 : 140) * ms);
      later(() => { h.up = false; holes[best0].querySelector('.sf-who').style.transform = `translateY(${HIDE[h.kind]}px)`; }, 60);
    }
    svgEl.addEventListener('pointerdown', (ev) => {
      if (!playing) return;
      const pt = svgPt(ev);
      throwAt(pt.x, pt.y);
    });

    // ---------- rodada ----------
    function tick() {
      if (!playing) return;
      left -= 1;
      hud();
      if (left <= 5 && left > 0) sfx('tap');
      if (left <= 0) { finish(); return; }
      later(tick, 1000);
    }
    function start() {
      $('.sf-menu').innerHTML = '';
      $('.sf-menu').style.display = 'none';
      score = 0;
      ossHits = 0;
      left = ROUND_S;
      playing = true;
      holes.forEach((hEl, i) => hide(i));
      hud();
      sfx('cold');
      later(spawn, 500);
      later(tick, 1000);
      later(throwBack, 5200);
    }
    function finish() {
      playing = false;
      clearAll();
      holes.forEach((hEl, i) => hide(i));
      rounds += 1;
      const rec = score > best;
      if (rec) best = score;
      hud();
      try { onRound(score, best, ossHits); } catch { /* */ }
      sfx(rec ? 'reward' : 'jingle');
      const line = score >= 15 ? 'Uau! Você é a campeã das bolinhas de neve!' : score >= 6 ? 'Hahaha! Os morceguinhos ficaram branquinhos de neve!' : 'Que divertido! Vamos de novo?';
      card(`<h2>❄️ Fim da guerra de neve!</h2>
        <p>Você acertou <b>${score}</b> ${score === 1 ? 'bolinha' : 'bolinhas'}!</p>
        ${rec ? '<p class="sf-rec">🏆 Novo recorde!</p>' : `<p>Recorde: ${best} 🏆</p>`}
        <p>Ossinho: “${line}”</p>
        <button class="big-btn red" data-m="go">🔁 De novo</button>
        <button class="big-btn grey" data-m="out">Sair</button>`);
      speak(line);
    }
    function card(html) {
      const m = $('.sf-menu');
      m.style.display = '';
      m.innerHTML = `<div class="sf-card"><div class="sf-oss">${ossinhoPortrait()}</div><div>${html}</div></div>`;
      m.querySelectorAll('[data-m]').forEach((b) => b.addEventListener('click', () => {
        sfx('tap');
        if (b.dataset.m === 'go') start(); else close();
      }));
    }
    function close() {
      if (gone) return;
      playing = false;
      gone = true;
      clearAll();
      el.classList.add('bye');
      setTimeout(() => el.remove(), 380);
      resolve({ rounds, best });
    }
    $('.sf-x').addEventListener('click', () => { sfx('tap'); close(); });
    const intro = 'Os morceguinhos querem brincar! Quando um aparecer atrás de um montinho de neve, toque nele para jogar uma bolinha. Se eu aparecer, vale 3!';
    card(`<h2>❄️ Guerra de bolinhas de neve</h2>
      <p>${intro}</p>
      <p>Você tem ${ROUND_S} segundos.${best ? ` Recorde: ${best} 🏆` : ''}</p>
      <button class="big-btn red" data-m="go">❄️ Vamos!</button>
      <button class="big-btn grey" data-m="out">Agora não</button>`);
    speak(intro);
    hud();
  });
}
