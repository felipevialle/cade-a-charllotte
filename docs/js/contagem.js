// v5.23: 🔗 Contagem regressiva para o Natal, de 17 a 24/12 (pela data e hora do celular; o dia vira às 6h).
// - Tela inicial: uma corrente de papel com 8 elos coloridos, um por dia. Ela puxa o elo do dia, ele estoura em
//   confete, a corrente fica menor e abre a notícia do Polo Norte daquele dia (a Charllotte voa até lá toda noite).
// - Sala de casa: a casinha das 8 portinhas (calendário do Advento). Cada portinha dá o adesivo do objeto da notícia.
//   As portinhas dos próximos dias não abrem. A casinha fica no chão, embaixo da janela, longe de todos os
//   esconderijos, das chaves e das bagunças da sala: nunca tampa a Charllotte.
// - Dia sem jogar não se perde: no dia seguinte tem dois elos para puxar e duas portinhas para abrir.
// - Quando sai o último elo, a corrente inteira vira um enfeite do modo decorar (aba ⭐).
// - Nenhuma notícia conta do trenó passando no céu, do Jack na estrela nem dos presentes da Noite de Natal.
// Estado: state.contagem = { y, rings, doors } é desta temporada (zera no Natal seguinte, como o state.natal).
// O que ela ganha fica para sempre em state.unlocks: ct17 a ct24 (os adesivos) e enfeiteCorrente.
// O modo dev troca a data pelos relógios de natal.js (📅 17/12 a 📅 22/12).
import { natalNow, natalYear } from './natal.js';

const DAY_STARTS_AT = 6; // o dia vira às 6h, como no resto do jogo
const FIRST = 17;
const LAST = 24;

// a notícia de cada noite e o adesivo da portinha do mesmo dia
export const CT_DAYS = [
  { d: 17, icon: '📮', name: 'Cartinhas', news: 'Voei até o Polo Norte! As cartinhas de todas as crianças estão no mural da oficina.' },
  { d: 18, icon: '🔨', name: 'Martelinho', news: 'Os duendes começaram os brinquedos. Tem martelinho para todo lado: tec-tec-tec!' },
  { d: 19, icon: '🎁', name: 'Presente', news: 'Dia de embrulhar presentes. Um duende se enrolou todinho na fita vermelha!' },
  { d: 20, icon: '🦌', name: 'Rena', news: 'As renas estão treinando. A mais novinha errou o pouso e caiu na neve fofa!' },
  { d: 21, icon: '🍪', name: 'Biscoito', news: 'A Mamãe Noel fez biscoitos para dar força às renas. Eu provei um (só um!).' },
  { d: 22, icon: '✨', name: 'Brilho', news: 'Poliram o trenó até brilhar. Dá para ver o meu reflexo nele!' },
  { d: 23, icon: '🗺️', name: 'Mapa', news: 'O Papai Noel marcou o mapa, e a sua casa tem uma estrelinha! Hoje é dia do pratinho.' },
  { d: 24, icon: '🌙', name: 'Lua', news: 'É hoje! Quando ficar de noite, olhe para o céu...' },
];
// cor do papel de cada dia (elo e portinha): [cor, borda]
const PAPER = [['#E0213B', '#A3122A'], ['#2FA35F', '#1E7A45'], ['#F2C14E', '#C99400'], ['#3E7CE0', '#2A58A8'],
  ['#FFFFFF', '#C9D3DC'], ['#FF8C1A', '#C9650A'], ['#9B6BF2', '#6E46C0'], ['#1FA8A0', '#147570']];
const paper = (d) => PAPER[d - FIRST];
const inkOf = (d) => (['#F2C14E', '#FFFFFF'].includes(paper(d)[0]) ? '#7A1020' : '#FFFFFF');
const dayInfo = (d) => CT_DAYS.find((D) => D.d === d);

// ======================= o dia da contagem =======================
const effective = (now) => new Date(now.getTime() - DAY_STARTS_AT * 3600e3);
// a data de hoje (já virada às 6h); o modo dev troca o relógio em natal.js
export const ctDate = (now = natalNow()) => effective(now);
// 0 = fora da época · 17 a 24 = o dia da contagem · 25 = depois da véspera (até o fim de janeiro o que ficou para trás espera)
export function ctDay(now = natalNow()) {
  const ef = effective(now);
  if (ef.getMonth() === 0) return 25;
  if (ef.getMonth() !== 11 || ef.getDate() < FIRST) return 0;
  return Math.min(ef.getDate(), 25);
}
// quantos elos (e portinhas) já podem sair até hoje: 0 a 8
const openCount = () => (ctDay() >= FIRST ? Math.min(ctDay(), LAST) - FIRST + 1 : 0);

// ======================= desenhos =======================
const r = (x, y, w, h, fill, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${extra}/>`;
const c = (cx, cy, rr, fill, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="${fill}" ${extra}/>`;
const e = (cx, cy, rx, ry, fill, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
const p = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
const EMOJI = 'font-family="Noto Color Emoji, Apple Color Emoji, Segoe UI Emoji, sans-serif"';
const num = (x, y, t, fill, size) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="middle" fill="${fill}" font-family="Fredoka, sans-serif">${t}</text>`;
function bow(x, y, k = 1, col = '#D9263D', dark = '#A3122A') {
  return `<g transform="translate(${x} ${y}) scale(${k})">${p('M0 0 Q-11 -10 -9 3 Z', col)}${p('M0 0 Q11 -10 9 3 Z', col)}${p('M-1.5 0 L-5 9 L-1.5 7 Z', dark)}${p('M1.5 0 L5 9 L1.5 7 Z', dark)}${c(0, 0, 2.6, dark)}</g>`;
}
// um elo de papel: de frente (um anel) ou de lado (um anel fininho que passa por dentro dos vizinhos)
function linkSVG(d, x, y, front, cls = '', rot = 0) {
  const [col, dark] = paper(d);
  const ry = front ? 11 : 5.8;
  const t = rot ? ` transform="rotate(${rot.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})"` : '';
  return `<g class="ct-link ${cls}" data-d="${d}"${t}>${e(x, y, 14.5, ry, 'none', `stroke="${dark}" stroke-width="7.8"`)}${e(x, y, 14.5, ry, 'none', `stroke="${col}" stroke-width="5.2"`)}` +
    (front ? `<path d="M${x - 9} ${y - 7.5} Q${x} ${y - 11.8} ${x + 9} ${y - 7.5}" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".6"/>` : '') + '</g>';
}
// a corrente da tela inicial: o laço fica à esquerda (dia 24) e a ponta solta, à direita, é o próximo elo a puxar
const PITCH = 22;
const CH = 40; // altura do desenho
function chainHome(from, due) {
  const days = [];
  for (let d = LAST; d >= from; d--) days.push(d);
  const w = 28 + (days.length - 1) * PITCH + 20;
  const at = (d) => 28 + (LAST - d) * PITCH;
  const cls = (d) => (d === from ? `ct-free${due ? ' ct-due' : ''}` : '');
  // primeiro os elos de lado, depois os de frente por cima (parece que um passa por dentro do outro)
  const side = days.filter((d) => (LAST - d) % 2 === 1).map((d) => linkSVG(d, at(d), CH / 2, false, cls(d)));
  const front = days.filter((d) => (LAST - d) % 2 === 0).map((d) => linkSVG(d, at(d), CH / 2, true, cls(d)));
  return `<svg class="ct-chain-svg" viewBox="0 0 ${w} ${CH}" style="width:${((w * 42) / CH).toFixed(0)}px" aria-hidden="true">${side.join('')}${front.join('')}${bow(11, CH / 2 - 3, 1.15)}</svg>`;
}
// v5.23: a corrente inteira como enfeite do modo decorar (pendurada numa curvinha, como as bandeirinhas)
export function chainOrnSVG() {
  const a = [-80, -16];
  const b = [0, 14];
  const dd = [80, -16];
  const at = (t) => [(1 - t) ** 2 * a[0] + 2 * (1 - t) * t * b[0] + t * t * dd[0], (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * b[1] + t * t * dd[1]];
  const rot = (t) => (Math.atan2(2 * (1 - t) * (b[1] - a[1]) + 2 * t * (dd[1] - b[1]), 2 * (1 - t) * (b[0] - a[0]) + 2 * t * (dd[0] - b[0])) * 180) / Math.PI;
  const items = CT_DAYS.map((D, i) => {
    const t = (i + 0.5) / CT_DAYS.length;
    const [x, y] = at(t);
    return { D, i, x, y, ro: rot(t) };
  });
  const k = 0.82;
  const one = ({ D, i, x, y, ro }) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k})">${linkSVG(D.d, 0, 0, i % 2 === 0, '', ro)}</g>`;
  return items.filter((it) => it.i % 2 === 1).map(one).join('') + items.filter((it) => it.i % 2 === 0).map(one).join('') +
    bow(-84, -18, 1.1) + bow(84, -18, 1.1, '#2FA35F', '#1E7A45');
}
// a casinha da sala (coordenadas do cômodo 0): no chão, embaixo da janela
const HOUSE = { x: 118, y: 400 };
function doorSVG(D, x, y, opened, ready) {
  const [col, dark] = paper(D.d);
  let s = '';
  if (ready && !opened) s += r(x - 6.5, y - 6.5, 34, 45, '#FFF3A0', 10, 'class="ct-glow" stroke="#FFD23F" stroke-width="2.5"');
  s += r(x - 1.5, y - 1.5, 24, 35, '#8C5A3C', 5);
  if (opened) {
    s += r(x, y, 21, 32, '#4A2414', 4) + `<text x="${x + 10.5}" y="${y + 17}" font-size="16" text-anchor="middle" dominant-baseline="central" ${EMOJI}>${D.icon}</text>` +
      p(`M${x} ${y + 1} L${x - 6} ${y + 4} L${x - 6} ${y + 29} L${x} ${y + 31} Z`, col, `stroke="${dark}" stroke-width="1"`);
  } else {
    s += r(x, y, 21, 32, col, 4, `stroke="${dark}" stroke-width="1.2"`) + num(x + 10.5, y + 20.5, D.d, inkOf(D.d), 11.5) + c(x + 17, y + 25, 1.6, inkOf(D.d) === '#FFFFFF' ? '#F2C14E' : '#C99400');
  }
  return s;
}
function sceneHouseSVG(doors, upTo) {
  let s = e(0, 4, 72, 8, '#000', 'opacity=".13"');
  // a casinha de madeira
  s += r(-57, -96, 114, 96, '#E9B872', 6) + r(-57, -96, 114, 9, '#C98F4E', 3) + r(-62, -9, 124, 12, '#B8834A', 4) + r(-62, -9, 124, 3, '#fff', 0, 'opacity=".25"');
  // a chaminé, o telhado com neve e uma guirlandinha
  s += r(30, -122, 14, 20, '#B03A2E', 2) + r(27, -126, 20, 6.5, '#FFFFFF', 3);
  s += p('M-72 -90 L0 -136 L72 -90 Z', '#D9263D') + p('M0 -136 L72 -90 L54 -90 Z', '#A3122A', 'opacity=".45"');
  s += '<path d="M-74 -89 L0 -137 L74 -89" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>' +
    c(-42, -107, 3.4, '#fff') + c(40, -108, 3, '#fff') + c(-16, -124, 2.8, '#fff') + c(18, -122, 2.6, '#fff');
  s += c(0, -107, 8.5, 'none', 'stroke="#2FA35F" stroke-width="5"') + c(-6, -112, 1.8, '#D9263D') + c(6, -111, 1.8, '#D9263D') + c(-1, -115.5, 1.6, '#F2C14E') + bow(0, -97.5, 0.5);
  CT_DAYS.forEach((D, i) => { s += doorSVG(D, -50 + (i % 4) * 26, i < 4 ? -84 : -44, !!doors[D.d], D.d <= upTo); });
  s += r(-76, -142, 152, 154, '#fff', 0, 'fill-opacity="0"');
  return `<g class="ct-house" transform="translate(${HOUSE.x} ${HOUSE.y})">${s}</g>`;
}

const CSS = `
#ct-chain{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:4px 8px;margin:-6px 0 10px;position:relative}
.ct-chain-btn{border:0;background:none;padding:2px 0;margin:0;cursor:pointer;touch-action:manipulation;line-height:0;-webkit-tap-highlight-color:transparent}
.ct-chain-svg{height:42px;display:block;overflow:visible;filter:drop-shadow(0 0 1.3px #fff) drop-shadow(0 0 1.3px #fff) drop-shadow(0 2px 1px rgba(0,0,0,.25))}
.ct-link{transition:transform .22s ease-out,opacity .18s}
.ct-free{transform-box:fill-box;transform-origin:0% 50%}
.ct-due{animation:ctwig 1.1s ease-in-out infinite}
.ct-due ellipse:last-of-type{filter:drop-shadow(0 0 3px #FFF6B0)}
@keyframes ctwig{0%,55%,100%{transform:rotate(0)}65%{transform:rotate(-14deg)}75%{transform:rotate(12deg)}85%{transform:rotate(-7deg)}}
.ct-free.ct-tug{animation:none;transform:translateX(7px) scale(1.18)}
.ct-free.ct-gone{animation:none;opacity:0;transform:translateX(12px) scale(1.9)}
.ct-pill{display:inline-flex;flex-direction:column;align-items:center;padding:3px 10px 4px;border-radius:14px;background:#183070;color:#FFE9A8;box-shadow:0 2px 0 rgba(0,0,0,.15);cursor:pointer;line-height:1.15}
.ct-pill b{font-size:14.5px;font-weight:700;white-space:nowrap}
.ct-pill small{font-size:11.5px;font-weight:600;color:#fff;white-space:nowrap}
.ct-conf{position:absolute;inset:0;pointer-events:none;z-index:6;overflow:hidden}
.ct-conf i{position:absolute;width:7px;height:11px;border-radius:2px}
.ct-conf b{position:absolute;font-size:16px;line-height:1}
.ct-news{display:flex;align-items:center;gap:14px;margin:0 0 10px}
.ct-news-ic{font-size:58px;line-height:1;flex:none;animation:popin .5s cubic-bezier(.34,1.56,.64,1)}
.ct-news p{margin:0 !important}
.ct-house{cursor:pointer}
.ct-glow{animation:ctglow 1.4s ease-in-out infinite alternate}
@keyframes ctglow{from{opacity:.55}to{opacity:1}}
.ct-card{max-width:700px}
.ct-modal{display:flex;gap:18px;align-items:center;text-align:left}
.ct-big{flex:none;width:300px}
.ct-big-roof{display:block;width:100%;height:auto;margin-bottom:-2px}
.ct-big-body{background:#E9B872;border-radius:0 0 14px 14px;padding:10px 13px 15px;box-shadow:inset 0 -9px 0 #B8834A,0 6px 0 rgba(0,0,0,.12)}
.ct-grid{display:grid;grid-template-columns:repeat(4,58px);gap:9px 10px;justify-content:center}
.ct-door{position:relative;width:58px;height:68px;border:0;padding:0;margin:0;background:none;perspective:260px;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ct-in{position:absolute;inset:0;border-radius:14px 14px 6px 6px;background:#4A2414;box-shadow:inset 0 4px 10px rgba(0,0,0,.55),0 0 0 3px #8C5A3C;display:flex;align-items:center;justify-content:center}
.ct-ic{font-size:31px;line-height:1;opacity:0;transform:scale(.3);transition:opacity .25s .25s,transform .45s .25s cubic-bezier(.34,1.56,.64,1)}
.ct-door.open .ct-ic{opacity:1;transform:none}
.ct-leaf{position:absolute;inset:0;border-radius:14px 14px 6px 6px;background:var(--c);color:var(--f);display:flex;align-items:center;justify-content:center;
  font:700 22px 'Fredoka',sans-serif;transform-origin:0% 50%;transition:transform .75s cubic-bezier(.3,1.3,.5,1);box-shadow:inset 0 0 0 3px rgba(255,255,255,.35),inset 0 -5px 0 rgba(0,0,0,.12)}
.ct-leaf i{position:absolute;right:8px;top:56%;width:7px;height:7px;border-radius:50%;background:#F2C14E;box-shadow:0 1px 0 rgba(0,0,0,.3)}
.ct-door.open .ct-leaf{transform:rotateY(-108deg)}
.ct-door.open .ct-leaf b,.ct-door.open .ct-leaf i{opacity:0}
.ct-door.today .ct-in{box-shadow:inset 0 4px 10px rgba(0,0,0,.55),0 0 0 3px #8C5A3C,0 0 0 7px #FFE66D}
.ct-door.today .ct-leaf{animation:ctknock 1.8s ease-in-out infinite}
@keyframes ctknock{0%,70%,100%{transform:none}78%{transform:rotateY(-14deg)}86%{transform:rotateY(-4deg)}92%{transform:rotateY(-10deg)}}
.ct-door.later .ct-leaf{filter:saturate(.8) brightness(.94)}
.ct-door.shake{animation:ctshake .45s ease-in-out}
@keyframes ctshake{20%{transform:translateX(-5px) rotate(-3deg)}40%{transform:translateX(5px) rotate(3deg)}60%{transform:translateX(-4px)}80%{transform:translateX(3px)}}
.ct-side{flex:1;min-width:0}
.ct-side h2{margin:0 0 8px}
.ct-msg{min-height:3.9em}
.ct-msg .emoji-big{font-size:32px}
.ct-orn-big{width:260px;height:130px;display:block;margin:0 auto 6px}
@media (max-height:430px){.ct-big{width:270px}.ct-grid{grid-template-columns:repeat(4,52px);gap:7px 9px}.ct-door{width:52px;height:60px}.ct-ic{font-size:27px}.ct-leaf{font-size:20px}}
`;

export function initContagem(api) {
  document.head.insertAdjacentHTML('beforeend', `<style>${CSS}</style>`);
  const st = () => api.state;
  const G = () => api.G;
  // o que é desta temporada (no Natal seguinte começa de novo)
  function C() {
    const s = st();
    const y = String(natalYear());
    if (!s.contagem || typeof s.contagem !== 'object' || s.contagem.y !== y) s.contagem = { y, rings: 0, doors: {} };
    const k = s.contagem;
    if (!Number.isInteger(k.rings) || k.rings < 0) k.rings = 0;
    if (k.rings > 8) k.rings = 8;
    if (!k.doors || typeof k.doors !== 'object' || Array.isArray(k.doors)) k.doors = {};
    return k;
  }
  const seasonOn = () => ctDay() >= FIRST;
  const upTo = () => (seasonOn() ? Math.min(ctDay(), LAST) : 0); // a última portinha que já abre
  const dueRings = () => Math.max(0, openCount() - Math.min(C().rings, 8));
  const doorsDue = () => CT_DAYS.filter((D) => D.d <= upTo() && !C().doors[D.d]).length;
  const chainOn = () => seasonOn() && C().rings < 8;

  // ======================= tela inicial: a corrente =======================
  function pillHTML() {
    const d = ctDay();
    const due = dueRings();
    const top = d >= 25 ? '📰 Tem notícias!' : d === LAST ? '🌙 É hoje à noite!' : `🎅 Faltam ${25 - d} noites!`;
    const sub = due > 1 ? `👈 Puxe ${due} elos!` : due === 1 ? '👈 Puxe o elo de hoje!' : 'Amanhã tem mais um elo ✨';
    return `<b>${top}</b><small>${sub}</small>`;
  }
  function drawChain(box) {
    const k = C();
    box.innerHTML = `<button class="ct-chain-btn" aria-label="Puxar o elo da corrente">${chainHome(FIRST + k.rings, dueRings() > 0)}</button><span class="ct-pill">${pillHTML()}</span>`;
  }
  // devolve true se a corrente está na tela (aí ela mesma mostra quantas noites faltam)
  function homeRender(status) {
    let box = document.getElementById('ct-chain');
    if (!chainOn() || !status) { if (box) box.remove(); return false; }
    if (!box) {
      box = document.createElement('div');
      box.id = 'ct-chain';
      box.addEventListener('click', () => pull(box));
    }
    if (box.previousElementSibling !== status) status.after(box);
    if (!pulling) drawChain(box);
    return true;
  }
  function confetti(x, y) {
    const home = document.getElementById('home');
    if (!home) return;
    const hr = home.getBoundingClientRect();
    const layer = document.createElement('div');
    layer.className = 'ct-conf';
    home.appendChild(layer);
    const cols = PAPER.map(([col]) => col);
    for (let i = 0; i < 34; i++) {
      const el = document.createElement(i % 9 === 4 ? 'b' : 'i');
      if (el.tagName === 'B') el.textContent = i % 2 ? '✨' : '⭐';
      else el.style.background = cols[i % cols.length];
      el.style.left = `${x - hr.left}px`;
      el.style.top = `${y - hr.top}px`;
      layer.appendChild(el);
      const a = (i / 34) * Math.PI * 2 + Math.random() * 0.4;
      const dist = 50 + Math.random() * 90;
      const dx = Math.cos(a) * dist;
      const up = Math.sin(a) * dist * 0.7 - 40;
      const spin = (Math.random() < 0.5 ? -1 : 1) * (200 + Math.random() * 400);
      try {
        el.animate([
          { transform: 'translate(-50%,-50%) rotate(0deg)', opacity: 1 },
          { transform: `translate(calc(-50% + ${(dx * 0.7).toFixed(0)}px), calc(-50% + ${up.toFixed(0)}px)) rotate(${(spin / 2).toFixed(0)}deg)`, opacity: 1, offset: 0.35 },
          { transform: `translate(calc(-50% + ${dx.toFixed(0)}px), calc(-50% + ${(up + 120 + Math.random() * 60).toFixed(0)}px)) rotate(${spin.toFixed(0)}deg)`, opacity: 0 },
        ], { duration: 1200 + Math.random() * 500, easing: 'cubic-bezier(.2,.7,.4,1)', fill: 'forwards' });
      } catch { /* sem animação: só aparece e some */ }
    }
    setTimeout(() => layer.remove(), 1900);
  }
  let pulling = false;
  async function pull(box) {
    if (pulling) return;
    const k = C();
    if (!dueRings()) {
      api.play('boing');
      const free = box.querySelector('.ct-free');
      if (free) { free.classList.add('ct-tug'); setTimeout(() => free.classList.remove('ct-tug'), 260); }
      api.toast('🔗 Psiu! O próximo elo é de amanhã! 🤫', 2600);
      return;
    }
    pulling = true;
    const D = dayInfo(FIRST + k.rings);
    const free = box.querySelector('.ct-free');
    api.play('tap');
    if (free) free.classList.add('ct-tug');
    await wait(280);
    const b = (free || box).getBoundingClientRect();
    confetti(b.left + b.width / 2, b.top + b.height / 2);
    if (free) free.classList.add('ct-gone');
    api.play('pop');
    setTimeout(() => api.play('sparkle'), 140);
    k.rings = Math.min(8, k.rings + 1);
    // a corrente inteira vira enfeite quando sai o último elo
    const last = k.rings >= 8 && !st().unlocks.enfeiteCorrente;
    if (last) st().unlocks.enfeiteCorrente = true;
    api.save();
    await wait(380);
    if (chainOn()) drawChain(box); else box.remove();
    await wait(450);
    await showNews(D);
    if (last) await chainPrize();
    pulling = false;
    api.renderHome();
  }
  function showNews(D) {
    api.play('page');
    const door = D.d <= upTo() && !C().doors[D.d];
    const body = `<div class="ct-news"><span class="ct-news-ic">${D.icon}</span><p>${esc(D.news)}</p></div>` +
      (door ? '<p class="warn">🏠 Psiu: na casinha da sala tem uma portinha esperando por você!</p>' : '');
    return api.openLetter(api.letterHTML({
      title: `❄️ Notícias do Polo Norte · ${D.d}/12`,
      greet: `Psiu, ${api.nome()}!`,
      body,
      button: D.d === LAST ? 'Oba! 🌙' : 'Que legal! ❤️',
    }));
  }
  function chainPrize() {
    api.play('reward');
    return api.openModal(`<div class="gift-card"><svg class="ct-orn-big" viewBox="-90 -45 180 90" aria-hidden="true">${chainOrnSVG()}</svg>
      <h2>🔗 A corrente virou enfeite!</h2>
      <p>Você puxou todos os elos! Agora a corrente de papel é um enfeite para pendurar onde quiser. Ela está no 🎨 modo decorar, na aba ⭐.</p>
      <button class="big-btn red" data-answer="ok">Oba! ❤️</button></div>`, 'gift-modal');
  }

  // ======================= sala: a casinha das portinhas =======================
  function setup() {
    api.svg.querySelectorAll('.ct-layer').forEach((g) => g.remove());
    if (!seasonOn()) return;
    const room = api.svg.querySelector('[data-room="0"]');
    if (!room) return;
    const html = `<g class="ct-layer">${sceneHouseSVG(C().doors, upTo())}</g>`;
    // fica atrás dos presentes embrulhados (que ficam na frente, no chão), dos enfeites, das chaves e das bagunças
    const before = room.querySelector(':scope > .wgifts') || room.querySelector(':scope > .decor-layer');
    if (before) before.insertAdjacentHTML('beforebegin', html); else room.insertAdjacentHTML('beforeend', html);
  }
  function walkThenOpen() {
    if (G().room === 0 && G().loc === 'casa') api.playerNear(HOUSE.x, HOUSE.y);
    setTimeout(() => openHouse(), 420);
  }
  function tap(target) {
    if (G().camera || !target.closest('.ct-house')) return false;
    api.play('tap');
    walkThenOpen();
    return true;
  }
  // no balão de ações da sala, quando tem portinha esperando
  function ctxAction(room) {
    if (room !== 0 || G().loc !== 'casa' || !doorsDue()) return null;
    return { id: 'portinhas', icon: '🏠', label: 'Portinhas', run: () => walkThenOpen() };
  }
  function doorHTML(D) {
    const [col] = paper(D.d);
    const open = !!C().doors[D.d];
    const cls = open ? 'open' : D.d <= upTo() ? 'today' : 'later';
    return `<button class="ct-door ${cls}" data-d="${D.d}" style="--c:${col};--f:${inkOf(D.d)}" aria-label="Portinha do dia ${D.d}">` +
      `<span class="ct-in"><span class="ct-ic">${D.icon}</span></span><span class="ct-leaf"><b>${D.d}</b><i></i></span></button>`;
  }
  const ROOF = `<svg class="ct-big-roof" viewBox="-160 -80 320 82" aria-hidden="true">${r(76, -64, 26, 40, '#B03A2E', 3)}${r(71, -72, 36, 11, '#FFFFFF', 5.5, 'stroke="#CFE3F2" stroke-width="2"')}` +
    `${p('M-160 2 L0 -74 L160 2 Z', '#D9263D')}${p('M0 -74 L160 2 L124 2 Z', '#A3122A', 'opacity=".45"')}` +
    '<path d="M-156 0 L0 -74 L156 0" fill="none" stroke="#CFE3F2" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M-156 0 L0 -74 L156 0" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>' +
    `${c(-92, -34, 5, '#fff')}${c(84, -33, 4.5, '#fff')}${c(-40, -58, 4, '#fff')}` +
    `${c(0, -32, 17, 'none', 'stroke="#2FA35F" stroke-width="9"')}${c(-10, -42, 3.2, '#D9263D')}${c(11, -40, 3.2, '#D9263D')}${c(-2, -47, 2.8, '#F2C14E')}${bow(0, -15, 1.1)}</svg>`;
  function setMsg(card, html) {
    const m = card.querySelector('.ct-msg');
    if (m) m.innerHTML = html;
  }
  function startMsg() {
    const n = doorsDue();
    if (!seasonOn()) return 'A casinha chega no dia 17 de dezembro!';
    if (n > 1) return `Tem <b>${n} portinhas</b> esperando por você! Cada uma tem um adesivo de Natal para as fotos. 📸`;
    if (n === 1) return 'Tem <b>uma portinha</b> esperando por você! Ela tem um adesivo de Natal para as fotos. 📸';
    return upTo() >= LAST ? 'Você abriu todas as portinhas! Os adesivos estão nas fotos. 📸' : 'Você já abriu a portinha de hoje! Amanhã tem outra. 😉';
  }
  async function openHouse() {
    if (!seasonOn()) { api.toast('🏠 A casinha das portinhas chega na sala no dia 17 de dezembro!', 3200); return; }
    api.play('page');
    const pr = api.openModal(`<div class="ct-modal">
      <div class="ct-big">${ROOF}<div class="ct-big-body"><div class="ct-grid">${CT_DAYS.map(doorHTML).join('')}</div></div></div>
      <div class="ct-side"><h2>🏠 A casinha das portinhas</h2>
        <p class="ct-msg">${startMsg()}</p>
        <p class="small">Uma portinha por dia, até a véspera de Natal.</p>
        <button class="big-btn red" data-answer="ok">Fechar</button></div>
    </div>`, 'ct-card');
    const card = document.getElementById('modal-card');
    card.querySelectorAll('.ct-door').forEach((btn) => btn.addEventListener('click', () => onDoor(btn, card)));
    await pr;
    setup();
  }
  function onDoor(btn, card) {
    const D = dayInfo(+btn.dataset.d);
    if (!D) return;
    const k = C();
    if (k.doors[D.d]) {
      api.play('sparkle');
      setMsg(card, `<span class="emoji-big">${D.icon}</span> <b>${D.name}</b>: esse adesivo já é seu! Ele está no 🎨 Decorar das fotos.`);
      return;
    }
    if (D.d > upTo()) {
      api.play('locked');
      btn.classList.remove('shake');
      void btn.offsetWidth;
      btn.classList.add('shake');
      setMsg(card, D.d === upTo() + 1 ? 'Psiu! Essa é de amanhã! 🤫' : `Psiu! Essa só abre no dia ${D.d}! 🤫`);
      return;
    }
    k.doors = { ...k.doors, [D.d]: Date.now() };
    st().unlocks[`ct${D.d}`] = true;
    api.save();
    api.play('open');
    setTimeout(() => api.play('sparkle'), 380);
    btn.classList.remove('today');
    btn.classList.add('open');
    const left = doorsDue();
    setMsg(card, `Adesivo novo para as fotos: <span class="emoji-big">${D.icon}</span> <b>${D.name}</b>!` +
      (left ? `<br><span class="small">Ainda tem ${left === 1 ? 'mais uma portinha' : `${left} portinhas`} para abrir!</span>` : ''));
  }

  // os adesivos que as portinhas já deram (ficam para sempre)
  const stickers = () => CT_DAYS.filter((D) => st().unlocks[`ct${D.d}`]).map((D) => D.icon);

  // ======================= modo dev =======================
  function devReset() {
    const s = st();
    s.contagem = { y: String(natalYear()), rings: 0, doors: {} };
    CT_DAYS.forEach((D) => { delete s.unlocks[`ct${D.d}`]; });
    delete s.unlocks.enfeiteCorrente;
    api.save();
  }

  return { setup, tap, ctxAction, openHouse, homeRender, stickers, devReset, seasonOn, chainOn, dueRings, doorsDue };
}

const wait = (ms) => new Promise((res) => setTimeout(res, ms));
const esc = (t) => String(t).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
