// Jantar japonês na casa da Lúcia (v5.6): ela monta oniguiri, sushi, temaki ou ramen e come de hashi.
// Se quiser, faz o "desafio do hashi": pegar as peças na hora certa sem deixar cair.
const r = (x, y, w, h, f, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''} fill="${f}" ${extra}/>`;
const c = (cx, cy, rad, f, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${f}" ${extra}/>`;
const e = (cx, cy, rx, ry, f, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const p = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const line = (d, col, w = 2, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const pickOne = (a) => a[Math.floor(Math.random() * a.length)];

const NORI = '#1F3B2A';
const RICE = '#FBFAF5';
const FISH = { salmao: '#FF8A5B', atum: '#D2475E', pepino: '#7BC96F', kani: '#F06A5A', frango: '#E8C27A', ameixa: '#B83B5E' };

// ---------- cardápio ----------
export const DISHES = {
  oniguiri: { name: 'Oniguiri', icon: '🍙', steps: [
    { key: 'forma', q: 'Formato', opts: [{ id: 'tri', name: 'Triângulo', icon: '🔺' }, { id: 'bola', name: 'Bolinha', icon: '⚪' }] },
    { key: 'recheio', q: 'Recheio', opts: [{ id: 'salmao', name: 'Salmão', c: FISH.salmao }, { id: 'atum', name: 'Atum', c: FISH.atum }, { id: 'frango', name: 'Frango', c: FISH.frango }, { id: 'ameixa', name: 'Ameixa', c: FISH.ameixa }] },
    { key: 'alga', q: 'Alga', opts: [{ id: 'faixa', name: 'Faixinha', icon: '▬' }, { id: 'toda', name: 'Toda de alga', icon: '⬛' }, { id: 'sem', name: 'Sem alga', icon: '🚫' }] },
  ] },
  sushi: { name: 'Sushi', icon: '🍣', steps: [
    { key: 'tipo', q: 'Tipo', opts: [{ id: 'niguiri', name: 'Niguiri' }, { id: 'maki', name: 'Hossomaki' }, { id: 'ura', name: 'Uramaki' }] },
    { key: 'recheio', q: 'Recheio', opts: [{ id: 'salmao', name: 'Salmão', c: FISH.salmao }, { id: 'atum', name: 'Atum', c: FISH.atum }, { id: 'pepino', name: 'Pepino', c: FISH.pepino }, { id: 'kani', name: 'Kani', c: FISH.kani }] },
    { key: 'top', q: 'Cobertura', opts: [{ id: 'gergelim', name: 'Gergelim', icon: '⚪' }, { id: 'cebolinha', name: 'Cebolinha', icon: '🌿' }, { id: 'cream', name: 'Cream cheese', icon: '🧀' }, { id: 'nada', name: 'Nada', icon: '🚫' }] },
  ] },
  temaki: { name: 'Temaki', icon: '🌯', steps: [
    { key: 'recheio', q: 'Recheio', opts: [{ id: 'salmao', name: 'Salmão', c: FISH.salmao }, { id: 'kani', name: 'Kani', c: FISH.kani }, { id: 'atum', name: 'Atum', c: FISH.atum }, { id: 'pepino', name: 'Pepino', c: FISH.pepino }] },
    { key: 'top', q: 'Extra', opts: [{ id: 'cream', name: 'Cream cheese', icon: '🧀' }, { id: 'cebolinha', name: 'Cebolinha', icon: '🌿' }, { id: 'gergelim', name: 'Gergelim', icon: '⚪' }, { id: 'nada', name: 'Nada', icon: '🚫' }] },
  ] },
  ramen: { name: 'Ramen', icon: '🍜', steps: [
    { key: 'caldo', q: 'Caldo', opts: [{ id: 'shoyu', name: 'Shoyu', c: '#B5743A' }, { id: 'misso', name: 'Missô', c: '#D9A85B' }, { id: 'shio', name: 'Shio', c: '#EADBB0' }] },
    { key: 'tops', q: 'Coberturas (até 4)', multi: 4, opts: [{ id: 'ovo', name: 'Ovo', icon: '🥚' }, { id: 'naruto', name: 'Naruto', icon: '🍥' }, { id: 'cebolinha', name: 'Cebolinha', icon: '🌿' },
      { id: 'chashu', name: 'Carne', icon: '🥩' }, { id: 'milho', name: 'Milho', icon: '🌽' }, { id: 'alga', name: 'Alga', icon: '⬛' }, { id: 'cogumelo', name: 'Cogumelo', icon: '🍄' }] },
  ] },
};
const defaults = (dish) => Object.fromEntries(DISHES[dish].steps.map((st) => [st.key, st.multi ? ['ovo', 'naruto', 'cebolinha'] : st.opts[0].id]));

// ---------- desenhos das peças ----------
function riceDots(x, y, w, h, n = 7) {
  let s = '';
  for (let i = 0; i < n; i++) s += e((x + ((i * 37) % w)).toFixed(1), (y + ((i * 23) % h)).toFixed(1), 2.2, 1.3, '#E9E6DC');
  return s;
}
function topping(top, x, y, w) {
  if (top === 'gergelim') return [0, 1, 2, 3, 4].map((i) => e(x - w / 2 + 4 + i * (w / 5), y - 2 + (i % 2) * 3, 1.6, 1, '#F4E7C4', 'stroke="#C9B48A" stroke-width=".5"')).join('');
  if (top === 'cebolinha') return [0, 1, 2].map((i) => c(x - w / 3 + i * (w / 3), y + (i % 2) * 2, 2.4, '#5FB85A')).join('');
  if (top === 'cream') return e(x, y, w * 0.32, 4, '#FFFDF3', 'stroke="#EDE6D0" stroke-width="1"');
  return '';
}
// uma peça (centro em 0,0) — usada no prato e no desafio do hashi
export function pieceSVG(dish, comp, k = 0) {
  const fill = FISH[comp.recheio] || FISH.salmao;
  switch (dish) {
    case 'oniguiri': {
      const body = comp.forma === 'bola' ? c(0, 0, 18, RICE) : p('M0 -20 Q4 -20 18 8 Q20 15 12 16 L-12 16 Q-20 15 -18 8 Q-4 -20 0 -20 Z', RICE);
      const alga = comp.alga === 'toda' ? (comp.forma === 'bola' ? c(0, 0, 18, NORI, 'opacity=".92"') + e(0, -3, 7, 6, RICE) : p('M-17 6 Q-4 -18 0 -18 Q4 -18 17 6 L13 15 L-13 15 Z', NORI, 'opacity=".92"') + c(0, -4, 6, RICE))
        : comp.alga === 'faixa' ? r(-9, comp.forma === 'bola' ? 4 : 2, 18, 15, NORI, 2) : '';
      return `${e(0, 17, 18, 3, '#000', 'opacity=".12"')}${body}${riceDots(-12, -8, 24, 18, 6)}${alga}${c(0, comp.alga === 'toda' ? -3 : -4, 4.5, fill)}`;
    }
    case 'sushi': {
      if (comp.tipo === 'niguiri') {
        return `${e(0, 9, 20, 3, '#000', 'opacity=".12"')}${r(-18, -2, 36, 13, RICE, 6)}${riceDots(-15, 0, 30, 9, 5)}` +
          `${p('M-20 -2 Q-18 -12 0 -11 Q18 -12 21 -3 Q19 3 0 2 Q-18 3 -20 -2 Z', fill)}` +
          (comp.recheio === 'salmao' ? line('M-12 -8 L-8 0 M-3 -9 L1 0 M6 -9 L10 0', '#FFD7C2', 1.6, 'opacity=".9"') : '') + topping(comp.top, 0, -8, 30);
      }
      if (comp.tipo === 'ura') return `${e(0, 14, 17, 3, '#000', 'opacity=".12"')}${c(0, 0, 15, RICE)}${riceDots(-11, -11, 22, 22, 8)}${c(0, 0, 9, NORI)}${c(0, 0, 6, fill)}${topping(comp.top === 'nada' ? 'gergelim' : comp.top, 0, -10, 22)}`;
      return `${e(0, 14, 16, 3, '#000', 'opacity=".12"')}${c(0, 0, 15, NORI)}${c(0, 0, 12, RICE)}${riceDots(-9, -9, 18, 18, 6)}${c(0, 0, 5.5, fill)}${topping(comp.top, 0, -2, 14)}`;
    }
    case 'temaki':
      return `${e(0, 22, 12, 3, '#000', 'opacity=".12"')}${p('M-20 -18 L20 -18 L2 22 Z', NORI)}${p('M-20 -18 Q0 -30 20 -18 Q0 -12 -20 -18 Z', RICE)}` +
        `${e(0, -21, 12, 5, fill)}${riceDots(-14, -24, 28, 6, 4)}${topping(comp.top, 0, -24, 20)}${line('M-12 -10 L4 16', '#2E5240', 1.4, 'opacity=".6"')}`;
    default: { // ramen: "pacotinho" de macarrão ou uma cobertura
      const top = ['ovo', 'naruto', 'cebolinha', 'chashu', 'milho', 'alga', 'cogumelo'][k];
      return rameTop(top) || `${line('M-14 -6 Q-7 -12 0 -6 Q7 0 14 -6 M-14 0 Q-7 -6 0 0 Q7 6 14 0 M-14 6 Q-7 0 0 6 Q7 12 14 6', '#F2D27A', 3.4)}`;
    }
  }
}
function rameTop(id) {
  switch (id) {
    case 'ovo': return e(0, 0, 13, 10, '#FFFFFF') + e(0, 1, 7, 6, '#F6B53A') + e(-2, -1, 2.4, 1.6, '#FFE08A');
    case 'naruto': return c(0, 0, 11, '#FFFFFF', 'stroke="#F2E4E8" stroke-width="1"') + p('M0 0 Q4 -3 2 -6 Q-5 -6 -6 0 Q-6 7 2 7 Q8 6 8 0', 'none', 'stroke="#F06A9A" stroke-width="2"');
    case 'cebolinha': return [[-6, -3], [0, 2], [6, -2], [-2, 6], [5, 6]].map(([x, y]) => c(x, y, 2.6, '#5FB85A') + c(x, y, 1.2, '#CFF0B8')).join('');
    case 'chashu': return e(0, 0, 14, 9, '#B9774A') + e(0, 0, 10, 6, '#E2B08A') + p('M-6 -2 Q0 -5 6 -1', 'none', 'stroke="#B9774A" stroke-width="1.5"');
    case 'milho': return [[-6, -2], [-2, 2], [2, -3], [6, 1], [0, 6], [-5, 5], [5, 6]].map(([x, y]) => c(x, y, 2.6, '#F6D24A')).join('');
    case 'alga': return r(-8, -12, 16, 24, NORI, 2) + line('M-4 -8 L-4 8', '#2E5240', 1);
    case 'cogumelo': return p('M-10 0 Q-10 -10 0 -10 Q10 -10 10 0 Z', '#8A5A3C') + r(-3, 0, 6, 9, '#F2E6D2', 2);
    default: return '';
  }
}

// o prato pronto (centro em 0,0; uns 150 de largura)
export function dishSVG(dish, comp) {
  if (dish === 'ramen') {
    const broth = (DISHES.ramen.steps[0].opts.find((o) => o.id === comp.caldo) || {}).c || '#B5743A';
    const tops = (comp.tops || []).slice(0, 4);
    const pos = [[-30, -6], [26, -8], [-8, 10], [34, 8]];
    return `${e(0, 34, 70, 9, '#000', 'opacity=".14"')}${p('M-66 -8 Q-62 36 0 38 Q62 36 66 -8 Z', '#C8323C')}${p('M-50 16 Q0 26 50 16', 'none', 'stroke="#F2E4D0" stroke-width="3" stroke-dasharray="6 6"')}` +
      `${e(0, -8, 66, 18, '#2A1E1A')}${e(0, -8, 60, 15, broth)}` +
      `${line('M-44 -10 Q-34 -16 -24 -10 Q-14 -4 -4 -10 Q6 -16 16 -10 Q26 -4 36 -10 M-40 -4 Q-30 -10 -20 -4 Q-10 2 0 -4 Q10 -10 20 -4', '#F2D27A', 3)}` +
      tops.map((id, i) => `<g transform="translate(${pos[i][0]} ${pos[i][1]}) scale(.9 .7)">${rameTop(id)}</g>`).join('') +
      `${line('M40 -40 L86 -4 M46 -44 L90 -10', '#D9B07A', 3.4)}`;
  }
  const board = dish === 'sushi' ? r(-70, -16, 140, 40, '#C9965A', 6) + r(-70, 18, 140, 6, '#A87A44', 3) : e(0, 6, 70, 22, '#2B2B33') + e(0, 3, 64, 18, '#3A3A44');
  const n = dish === 'sushi' ? 6 : dish === 'oniguiri' ? 3 : 2;
  const gap = dish === 'sushi' ? 22 : dish === 'oniguiri' ? 40 : 46;
  let s = `${e(0, 26, 74, 8, '#000', 'opacity=".12"')}${board}`;
  for (let i = 0; i < n; i++) s += `<g transform="translate(${(-((n - 1) * gap) / 2 + i * gap).toFixed(0)} ${dish === 'temaki' ? -6 : 0}) scale(${dish === 'sushi' ? 0.62 : 0.95})">${pieceSVG(dish, comp)}</g>`;
  s += e(54, 12, 12, 5, '#3A2A22') + e(54, 11, 9, 3.5, '#5A3A26') + c(-58, 10, 6, '#7FC46A');
  return s;
}

// ---------- montar o prato (modal) ----------
// devolve { dish, comp, mode: 'eat' | 'hashi' } ou null
export async function openJapaBuilder(api) {
  let dish = 'oniguiri';
  let comp = defaults(dish);
  const html = () => `<div class="icb japa"><h2>🍣 Jantar japonês</h2>
    <div class="jp-dishes">${Object.entries(DISHES).map(([id, d]) => `<button class="icb-b jp-dish ${id === dish ? 'on' : ''}" data-dish="${id}"><span>${d.icon}</span>${d.name}</button>`).join('')}</div>
    <div class="icb-row"><div class="icb-prev jp-prev"></div><div class="icb-opts jp-opts"></div></div>
    <div class="row jp-go"><button class="big-btn grey" data-answer="no">Agora não</button><button class="big-btn blue jp-hashi" data-answer="hashi">${api.isNew && api.isNew('hashi') ? '<em class="nv">NOVO</em>' : ''}🎯 Desafio do hashi</button><button class="big-btn red" data-answer="eat">🥢 Itadakimasu!</button></div></div>`;
  const promise = api.openModal(html(), 'wide icb-modal');
  const card = document.querySelector('#modal-card');
  const render = () => {
    card.querySelectorAll('.jp-dish').forEach((b) => b.classList.toggle('on', b.dataset.dish === dish));
    card.querySelector('.jp-prev').innerHTML = `<svg viewBox="-95 -60 190 110">${dishSVG(dish, comp)}</svg>`;
    card.querySelector('.jp-opts').innerHTML = DISHES[dish].steps.map((st, i) => `<p>${i + 1}. ${st.q}</p><div class="icb-btns">${st.opts.map((o) => {
      const on = st.multi ? (comp[st.key] || []).includes(o.id) : comp[st.key] === o.id;
      return `<button class="icb-b ${on ? 'on' : ''}" data-k="${st.key}" data-v="${o.id}" ${o.c ? `style="--dot:${o.c}"` : ''}>${o.c ? '<i></i>' : ''}${o.icon ? `<span>${o.icon}</span>` : ''}${o.name}</button>`;
    }).join('')}</div>`).join('');
    card.querySelectorAll('[data-k]').forEach((b) => b.addEventListener('click', () => {
      api.play('pop');
      const st = DISHES[dish].steps.find((x) => x.key === b.dataset.k);
      if (st.multi) {
        const list = comp[st.key] || [];
        if (list.includes(b.dataset.v)) comp[st.key] = list.filter((x) => x !== b.dataset.v);
        else { list.push(b.dataset.v); if (list.length > st.multi) list.shift(); comp[st.key] = list; }
      } else comp[st.key] = b.dataset.v;
      render();
    }));
  };
  card.querySelectorAll('.jp-dish').forEach((b) => b.addEventListener('click', () => {
    api.play('tap');
    dish = b.dataset.dish;
    comp = defaults(dish);
    render();
  }));
  render();
  const a = await promise;
  if (a !== 'eat' && a !== 'hashi') return null;
  return { dish, comp, mode: a };
}

// ---------- desafio do hashi ----------
// as peças ficam enfileiradas no prato; o hashi vai e volta lá em cima. Toque na hora certa para pegar!
export function runHashi(api, dish, comp) {
  const n = dish === 'sushi' ? 6 : dish === 'ramen' ? 4 + Math.min(4, (comp.tops || []).length) : 4;
  const pieces = [];
  for (let i = 0; i < n; i++) {
    const k = dish === 'ramen' ? (i < (comp.tops || []).length ? ['ovo', 'naruto', 'cebolinha', 'chashu', 'milho', 'alga', 'cogumelo'].indexOf(comp.tops[i]) : 9) : i;
    pieces.push({ i, x: 0, y: 0, k, got: false, el: null });
  }
  const W = 1100;
  const gap = Math.min(120, 880 / n);
  pieces.forEach((pc, i) => { pc.x = W / 2 - ((n - 1) * gap) / 2 + i * gap; pc.y = 392; });
  const el = document.createElement('div');
  el.className = 'trip hashi';
  const plate = dish === 'ramen'
    ? `${e(550, 470, 470, 40, '#000', 'opacity=".15"')}${p('M90 380 Q110 520 550 524 Q990 520 1010 380 Z', '#C8323C')}${e(550, 382, 462, 60, '#2A1E1A')}${e(550, 382, 448, 52, (DISHES.ramen.steps[0].opts.find((o) => o.id === comp.caldo) || {}).c || '#B5743A')}`
    : `${e(550, 460, 470, 30, '#000', 'opacity=".15"')}${dish === 'sushi' ? r(100, 360, 900, 90, '#C9965A', 12) + r(100, 446, 900, 12, '#A87A44', 6) : e(550, 410, 460, 62, '#2B2B33') + e(550, 404, 440, 52, '#3A3A44')}`;
  el.innerHTML = `<svg class="trip-svg" viewBox="0 0 1100 540" preserveAspectRatio="xMidYMid meet">
      ${r(0, 0, 1100, 540, '#E9D2B0')}${[0, 1, 2, 3, 4, 5].map((i) => r(0, i * 90 + 40, 1100, 3, '#D8BD96')).join('')}
      ${plate}
      <g class="hs-pieces">${pieces.map((pc) => `<g class="hs-piece" data-i="${pc.i}" transform="translate(${pc.x.toFixed(0)} ${pc.y}) scale(2.3)">${pieceSVG(dish, comp, pc.k)}</g>`).join('')}</g>
      <g class="hs-hashi" transform="translate(550 0)"><g class="hs-stick-l">${r(-14, -40, 10, 300, '#D9B07A', 5)}${r(-14, -40, 10, 60, '#B5844A', 5)}</g><g class="hs-stick-r">${r(4, -40, 10, 300, '#C99A5C', 5)}${r(4, -40, 10, 60, '#9E6B38', 5)}</g><g class="hs-held"></g></g>
    </svg>
    <div class="trip-top"><span class="hs-count">🥢 0 / ${n}</span><span class="hs-time">⏱️ 40 s</span></div>
    <div class="trip-say hidden"></div>
    <div class="trip-btns"><button class="big-btn red hs-grab">🥢 Pegar!</button></div>
    <div class="trip-arrive hidden"><div class="trip-arrive-card"><div class="ta-icon">🥢</div><h2 class="hs-title"></h2><p class="hs-res"></p>
      <button class="big-btn red" data-h="out">Gochisousama! 🙏</button></div></div>`;
  document.getElementById('app').appendChild(el);
  const $ = (s) => el.querySelector(s);
  pieces.forEach((pc) => { pc.el = el.querySelector(`.hs-piece[data-i="${pc.i}"]`); });
  const hashi = $('.hs-hashi');
  const held = $('.hs-held');
  const sayEl = $('.trip-say');
  let sayT = 0;
  const say = (t) => { clearTimeout(sayT); sayEl.textContent = t; sayEl.classList.remove('hidden'); sayT = setTimeout(() => sayEl.classList.add('hidden'), 1500); };
  let hx = 550;
  let phase = 0;
  let speed = 1.5;
  let busy = false;
  let caught = 0;
  let done = false;
  let raf = 0;
  let last = performance.now();
  const t0 = performance.now();
  let resolveFn;
  say('Itadakimasu! 🙏 Toque quando o hashi estiver em cima de uma peça!');

  function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!busy) {
      phase += dt * speed;
      hx = 550 + Math.sin(phase) * 440;
      hashi.setAttribute('transform', `translate(${hx.toFixed(1)} 0)`);
    }
    const left = Math.max(0, 40 - (now - t0) / 1000);
    $('.hs-time').textContent = `⏱️ ${Math.ceil(left)} s`;
    if (!done && left <= 0) finish();
    if (!done) raf = requestAnimationFrame(loop);
  }
  function grab() {
    if (busy || done) return;
    busy = true;
    api.play('click');
    const target = pieces.find((pc) => !pc.got && Math.abs(pc.x - hx) < 34);
    const downY = 128; // as pontas do hashi (y 260) descem até as peças (y ~392)
    // desce, fecha e sobe
    hashi.style.transition = 'transform .22s ease-in';
    hashi.setAttribute('transform', `translate(${hx.toFixed(1)} ${downY})`);
    setTimeout(() => {
      $('.hs-stick-l').setAttribute('transform', 'translate(5 0)');
      $('.hs-stick-r').setAttribute('transform', 'translate(-5 0)');
      if (target) {
        target.got = true;
        target.el.style.display = 'none';
        held.innerHTML = `<g transform="translate(0 258) scale(2.3)">${pieceSVG(dish, comp, target.k)}</g>`;
      }
      hashi.style.transition = 'transform .3s ease-out';
      hashi.setAttribute('transform', `translate(${hx.toFixed(1)} 0)`);
      setTimeout(() => {
        $('.hs-stick-l').removeAttribute('transform');
        $('.hs-stick-r').removeAttribute('transform');
        hashi.style.transition = '';
        if (target) {
          caught += 1;
          held.innerHTML = '';
          api.play('nham');
          say(pickOne(['Nham! 😋', 'Que delícia! 🍣', 'Peguei! 🥢', 'Hmmm! 😋']));
          $('.hs-count').textContent = `🥢 ${caught} / ${n}`;
          speed += 0.22;
          if (caught >= n) finish();
        } else {
          api.play('nope');
          say(pickOne(['Ops! Escorregou! 😅', 'Quase! 😬', 'Errou! Tenta de novo! 🥢']));
        }
        busy = false;
      }, 330);
    }, 230);
  }
  function finish() {
    if (done) return;
    done = true;
    cancelAnimationFrame(raf);
    const all = caught >= n;
    api.play(all ? 'reward' : 'pop');
    $('.hs-title').textContent = all ? 'Mestre do hashi! 🏅' : 'Fim do desafio!';
    $('.hs-res').textContent = `Você pegou ${caught} de ${n} com o hashi! ${all ? '🥢✨' : 'Na próxima você pega tudo! 💪'}`;
    $('.trip-btns').classList.add('hidden');
    $('.trip-arrive').classList.remove('hidden');
  }
  $('.hs-grab').addEventListener('click', (ev) => { ev.stopPropagation(); grab(); });
  el.querySelector('.trip-svg').addEventListener('pointerdown', () => grab());
  $('[data-h="out"]').addEventListener('click', () => {
    api.play('tap');
    el.classList.add('bye');
    setTimeout(() => el.remove(), 380);
    if (resolveFn) resolveFn({ caught, total: n });
  });
  raf = requestAnimationFrame(loop);
  return new Promise((res) => { resolveFn = res; });
}
