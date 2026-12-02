// Brincadeiras do balão (v5.2): biscoitos, bolhas de sabão, historinha, boneco e anjo de neve,
// baú do sótão, abóbora esculpida, pipa, banho de mar, enterrar na areia e protetor solar.
// O main.js entrega as ferramentas dele em `api`.
import { RW, starPath } from './art.js';
import { SONG_BOOK, songNow } from './audio.js';
import { scaleFor } from './player.js';

// cantar: músicas que aparecem no balão
export const SING_SONGS = [
  { id: 'jingle', icon: '🔔', label: 'Jingle Bells' },
  { id: 'silent', icon: '🌟', label: 'Noite Feliz' },
  { id: 'tannenbaum', icon: '🎄', label: 'Pinheirinho' },
  { id: 'wewish', icon: '🎅', label: 'We Wish' },
  { id: 'deck', icon: '🎁', label: 'Deck the Halls' },
];
// caretas
export const FACES = [
  { id: 'laugh', icon: '😂', label: 'Rir' },
  { id: 'yawn', icon: '🥱', label: 'Bocejar' },
  { id: 'sneeze', icon: '🤧', label: 'Espirrar' },
  { id: 'scare', icon: '😱', label: 'Susto' },
];

const r = (x, y, w, h, f, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''} fill="${f}" ${extra}/>`;
const c = (cx, cy, rad, f, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${f}" ${extra}/>`;
const e = (cx, cy, rx, ry, f, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const p = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const line = (d, col, w = 2, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const pickOne = (a) => a[Math.floor(Math.random() * a.length)];
const X = (room, lx) => room * RW + lx;
const heartD = (x, y, s) => `M${x} ${y + s * 0.35} C${x - s} ${y - s * 0.5} ${x - s * 0.45} ${y - s * 1.15} ${x} ${y - s * 0.55} C${x + s * 0.45} ${y - s * 1.15} ${x + s} ${y - s * 0.5} ${x} ${y + s * 0.35} Z`;

// ---------- biscoitos ----------
const SHAPES = [
  { id: 'estrela', name: 'Estrela', icon: '⭐' },
  { id: 'arvore', name: 'Árvore', icon: '🎄' },
  { id: 'boneco', name: 'Bonequinho', icon: '🧑‍🎄' },
  { id: 'coracao', name: 'Coração', icon: '❤️' },
];
const ICINGS = [
  { id: 'branco', name: 'Branca', c: '#FFFFFF' },
  { id: 'rosa', name: 'Rosa', c: '#FF8FB8' },
  { id: 'verde', name: 'Verde', c: '#5FC27E' },
  { id: 'vermelho', name: 'Vermelha', c: '#E5533D' },
  { id: 'granulado', name: 'Granulado', c: null },
];
function cookieSVG(shape, baked, icing, x = 0, y = 0, s = 1) {
  const dough = baked ? '#D99A55' : '#F2D9A6';
  const edge = baked ? '#B87A3A' : '#E3C48C';
  const ic = ICINGS.find((i) => i.id === icing) || ICINGS[0];
  let body = '';
  let deco = '';
  if (shape === 'estrela') {
    body = p(starPath(0, 0, 17, 8), dough, `stroke="${edge}" stroke-width="1.5"`);
    if (baked) deco = ic.c ? p(starPath(0, 0, 10, 4.5), 'none', `stroke="${ic.c}" stroke-width="2.4"`) : '';
  } else if (shape === 'arvore') {
    body = p('M0 -18 L14 2 L7 2 L16 14 L-16 14 L-7 2 L-14 2 Z', dough, `stroke="${edge}" stroke-width="1.5"`) + r(-3, 14, 6, 5, dough);
    if (baked) deco = ic.c ? line('M-9 2 Q0 -2 9 2 M-11 12 Q0 7 11 12', ic.c, 2.2) + c(0, -12, 2.4, '#FFD23F') : '';
  } else if (shape === 'boneco') {
    body = c(0, -11, 7, dough) + p('M-6 -5 L6 -5 L9 6 L15 3 L16 8 L9 12 L8 17 L3 17 L0 11 L-3 17 L-8 17 L-9 12 L-16 8 L-15 3 L-9 6 Z', dough, `stroke="${edge}" stroke-width="1.2"`);
    if (baked) deco = c(-2.5, -12, 1.3, '#3B2A2A') + c(2.5, -12, 1.3, '#3B2A2A') + (ic.c ? line('M-3 -8 Q0 -6 3 -8', ic.c, 1.4) + c(0, 1, 1.8, ic.c) + c(0, 7, 1.8, ic.c) : '');
  } else {
    body = p(heartD(0, 2, 18), dough, `stroke="${edge}" stroke-width="1.5"`);
    if (baked) deco = ic.c ? p(heartD(0, 1, 11), 'none', `stroke="${ic.c}" stroke-width="2.4"`) : '';
  }
  if (baked && !ic.c) deco += ['#FF5C7A', '#FFD23F', '#5DADE2', '#7BD389', '#B58CF2', '#FF9A3C'].map((col, i) => r(-9 + (i % 3) * 7, -6 + Math.floor(i / 3) * 8, 4, 1.8, col, 1, `transform="rotate(${i * 40} ${-7 + (i % 3) * 7} ${-5 + Math.floor(i / 3) * 8})"`)).join('');
  return `<g transform="translate(${x} ${y}) scale(${s})">${body}${deco}</g>`;
}
function plateSVG(cookies) {
  let s = e(0, 2, 30, 7, '#FFFFFF', 'stroke="#D6E4EE" stroke-width="1.5"') + e(0, 0, 22, 4, '#F4F8FB');
  cookies.forEach((ck, i) => { s += cookieSVG(ck.shape, true, ck.icing, -14 + i * 14, -8 - (i % 2) * 4, 0.55); });
  return `<g transform="translate(0 -6)">${s}</g>`;
}

// ---------- historinhas (lidas em voz alta) ----------
const STORIES = [
  { id: 'jack', icon: '⭐', title: 'A estrela do Jack', pages: [
    'Lá no alto do céu existe uma estrela que pisca diferente: ela tem orelhinhas pontudas e um rabinho comprido. É o Jack!',
    'Toda noite de dezembro, o Jack sobe na estrela mais alta para ajudar o Papai Noel a achar o caminho das casas. "Por aqui, Noel! Siga o meu brilho!"',
    'Quando o trenó passa pela casa de {nome}, o Jack dá três piscadinhas: uma para dizer oi, uma para dizer que tem saudade e uma para dizer que está sempre cuidando dela.',
    'Por isso, se você olhar o céu e uma estrelinha piscar três vezes... já sabe quem é. Boa noite, Jack! 💛',
  ] },
  { id: 'ossinho', icon: '💀', title: 'O primeiro Natal do Ossinho', pages: [
    'Na Vila das Abóboras mora o Ossinho, um esqueletinho que adora festa. Mas ele tinha um problema: nunca tinha visto um Natal!',
    '"O que é esse tal de Natal?", perguntou ele para a Charllotte. "É quando a gente enfeita a casa, canta junto e faz carinho em quem a gente ama", explicou a elfa.',
    'O Ossinho pendurou luzinhas nos galhos tortos, pôs um gorro vermelho na cabeça e tentou cantar Jingle Bells. Saiu "Jingle Bones"... e todo mundo riu muito!',
    'No fim, ele descobriu que o melhor do Natal não é o presente: é ter amigos para dar risada junto. Plim! 🎄',
  ] },
  { id: 'capivara', icon: '🐾', title: 'A capivara que queria ver neve', pages: [
    'No gramado da praia morava uma capivara chamada Dona Pipoca. Ela adorava sol, grama fresquinha e um cochilo depois do almoço.',
    'Mas a Dona Pipoca tinha um sonho: ver neve! "Aqui só tem sol e areia", suspirava ela, olhando o mar.',
    'Uma noite, a Charllotte apareceu com um globo de neve mágico. Chacoalhou bem forte e... começou a nevar só em cima da Dona Pipoca!',
    'A capivara fez um anjo de neve na grama, espirrou e riu: "Neve é ótima... mas é geladinha! Agora quero um solzinho!" E foi tirar um cochilo. 😴',
  ] },
  { id: 'gatas', icon: '🧶', title: 'As gatinhas e o novelo fujão', pages: [
    'A Cereja e a Amora acharam um novelo de lã vermelho embaixo da árvore de Natal. "É meu!", disse a Cereja. "É meu!", disse a Amora.',
    'As duas puxaram ao mesmo tempo e o novelo saiu rolando: passou pela cozinha, deu a volta no sofá e subiu a escada do sótão!',
    'Quando finalmente pegaram o novelo, a casa inteira estava enfeitada de fios vermelhos, igualzinho a um presente gigante.',
    'A Charllotte olhou tudo e sorriu: "Que enfeite lindo vocês fizeram!" E as gatinhas dormiram enroladinhas, juntinhas, no meio da lã. 🐱🐱',
  ] },
  { id: 'rena', icon: '🦌', title: 'A rena que tinha medo de altura', pages: [
    'Lá no Polo Norte, a renazinha Floquinho tinha um segredo: ela morria de medo de altura!',
    'Na hora de puxar o trenó, as perninhas dela tremiam. "E se eu olhar para baixo?", pensava ela.',
    'A Charllotte deu uma ideia: "Olhe para as estrelas, não para o chão!" Floquinho olhou para cima, viu as estrelas brilhando e esqueceu o medo.',
    'Naquela noite ela voou mais alto que todas as renas. E sempre que você tiver medo, pode fazer igual: olhar para as estrelas e respirar fundo. ✨',
  ] },
];

// ---------- baú do sótão ----------
const TRUNK = [
  { icon: '👒', text: 'Um chapéu antigo da vovó, cheio de florzinhas!' },
  { icon: '📷', text: 'Uma foto do Papai Noel quando era criança! Ele já tinha as bochechas vermelhas.' },
  { icon: '🪀', text: 'Um ioiô que ainda funciona! Ziiip!' },
  { icon: '🗺️', text: 'Um mapa do tesouro... do quintal! O X fica bem no boneco de neve.' },
  { icon: '🎄', text: 'Uma bola de Natal de vidro bem antiga, que brilha no escuro.' },
  { icon: '🧸', text: 'Um ursinho sem um olho, mas muito fofinho.' },
  { icon: '💌', text: 'Uma cartinha antiga: "Querido Papai Noel, quero uma bicicleta vermelha!"' },
  { icon: '⛸️', text: 'Um par de patins de gelo pequenininho.' },
  { icon: '📯', text: 'Uma corneta de brinquedo! Fom, fom!', sfx: 'horn' },
  { icon: '🧦', text: 'Uma meia de Natal furada... com um docinho esquecido dentro! 🍬' },
];

// ---------- abóbora esculpida ----------
const PK = {
  eyes: [{ id: 'triangulo', name: 'Triângulo', icon: '🔺' }, { id: 'redondo', name: 'Redondo', icon: '⚪' }, { id: 'estrela', name: 'Estrela', icon: '⭐' }, { id: 'coracao', name: 'Coração', icon: '❤️' }],
  nose: [{ id: 'triangulo', name: 'Triângulo', icon: '🔺' }, { id: 'redondo', name: 'Bolinha', icon: '⚪' }, { id: 'nenhum', name: 'Sem nariz', icon: '✖️' }],
  mouth: [{ id: 'sorriso', name: 'Sorriso', icon: '🙂' }, { id: 'dentes', name: 'Dentuço', icon: '😁' }, { id: 'oh', name: 'Óóó', icon: '😮' }, { id: 'zigue', name: 'Zigue-zague', icon: '〰️' }],
};
export function carvedPumpkinSVG(cp, s = 1) {
  const lit = '#FFD23F';
  const cut = (d) => p(d, lit, 'stroke="#8A3B00" stroke-width="1.6" class="pk-light"');
  let f = '';
  [-13, 13].forEach((x) => {
    const y = -44;
    if (cp.eyes === 'redondo') f += c(x, y, 6, lit, 'stroke="#8A3B00" stroke-width="1.6" class="pk-light"');
    else if (cp.eyes === 'estrela') f += cut(starPath(x, y, 8, 3.6));
    else if (cp.eyes === 'coracao') f += cut(heartD(x, y + 2, 8));
    else f += cut(`M${x - 8} ${y + 5} L${x + 8} ${y + 5} L${x} ${y - 7} Z`);
  });
  if (cp.nose === 'triangulo') f += cut('M-4 -28 L4 -28 L0 -35 Z');
  if (cp.nose === 'redondo') f += c(0, -31, 3.4, lit, 'stroke="#8A3B00" stroke-width="1.4" class="pk-light"');
  if (cp.mouth === 'dentes') f += cut('M-17 -22 Q0 -4 17 -22 Q12 -18 9 -20 L7 -15 L3 -18 L0 -13 L-3 -18 L-7 -15 L-9 -20 Q-12 -18 -17 -22 Z');
  else if (cp.mouth === 'oh') f += e(0, -17, 6, 7, lit, 'stroke="#8A3B00" stroke-width="1.6" class="pk-light"');
  else if (cp.mouth === 'zigue') f += cut('M-16 -22 L-10 -15 L-5 -21 L0 -14 L5 -21 L10 -15 L16 -22 L16 -16 L10 -9 L5 -15 L0 -8 L-5 -15 L-10 -9 L-16 -16 Z');
  else f += cut('M-16 -22 Q0 -6 16 -22 Q0 -13 -16 -22 Z');
  return `<g transform="scale(${s})">${e(0, 2, 34, 6, '#000', 'opacity=".15"')}${e(-20, -30, 20, 28, '#F07A10')}${e(20, -30, 20, 28, '#F07A10')}${e(0, -31, 24, 31, '#FF9426')}
    ${e(-10, -40, 5, 14, '#FFB15C', 'opacity=".5"')}${r(-3.5, -68, 7, 12, '#5B8C4A', 2)}${p('M2 -64 Q14 -72 16 -62 Q8 -66 3 -60 Z', '#6FAE55')}${f}</g>`;
}

// ---------- boneco de neve em 5 etapas ----------
function snowmanSVG(stage) {
  const ball = (cy, rad) => c(0, cy, rad, '#FFFFFF', 'stroke="#D6E8F5" stroke-width="2"') + e(-rad * 0.3, cy - rad * 0.35, rad * 0.35, rad * 0.22, '#EAF6FF');
  let s = e(0, 2, 36, 7, '#D6E8F5');
  if (stage >= 1) s += ball(-28, 30);
  if (stage >= 2) s += ball(-74, 22);
  if (stage >= 3) s += ball(-108, 16) + c(-5, -111, 2.2, '#2A2A30') + c(5, -111, 2.2, '#2A2A30') + p('M0 -106 L16 -103 L0 -101 Z', '#FF8C42') + [-6, -2, 2, 6].map((x, i) => c(x, -100 + (i === 1 || i === 2 ? 1.6 : 0), 1.2, '#2A2A30')).join('');
  if (stage >= 4) s += line('M-20 -78 L-44 -94 M-38 -90 L-44 -82', '#8C5A3C', 3.5) + line('M20 -78 L44 -96 M38 -92 L46 -88', '#8C5A3C', 3.5) +
    c(0, -82, 2.4, '#2A2A30') + c(0, -72, 2.4, '#2A2A30') + c(0, -62, 2.4, '#2A2A30') + p('M-16 -93 Q0 -86 16 -93 L16 -87 Q0 -80 -16 -87 Z', '#D9263D') + r(8, -90, 7, 22, '#D9263D', 3);
  if (stage >= 5) s += r(-14, -146, 28, 26, '#2A2A30', 3) + r(-20, -124, 40, 6, '#2A2A30', 3) + r(-14, -130, 28, 5, '#D9263D');
  return s;
}

function angelSVG() {
  // marca do anjo na neve (deitada, cabeça para a esquerda)
  const col = '#C4DEF3';
  return `<g opacity=".95" stroke="#A9CBE8" stroke-width="2">${p('M-150 0 Q-150 -26 -110 -24 Q-60 -40 -30 -16 Q0 -30 10 -6 Q16 0 10 6 Q0 30 -30 16 Q-60 40 -110 24 Q-150 26 -150 0 Z', col)}
    ${e(-170, 0, 18, 14, col)}${p('M-120 -20 Q-90 -70 -50 -60 Q-70 -36 -100 -18 Z', col)}${p('M-120 20 Q-90 70 -50 60 Q-70 36 -100 18 Z', col)}
    ${line('M-150 0 Q-110 -6 -30 -2', '#A9CBE8', 2)}</g>`;
}

/**
 * api: { svg, state, save, G, player(), cats(), play, playSong, stopSong, floatLabel, burst, toast, openModal, svgToClient, clientToSvg,
 *        speechAt, speak, stopSpeaking, bumpStat, actorsLayer, depthSort, headClient, keyOf, nome, clampGround, addOverlaySVG, setLook, myLook, readAloud() }
 */
export function initActs(api) {
  const P = () => api.player();
  const G = () => api.G;
  const layer = () => api.actorsLayer();
  const say = (txt, x, y) => { const pt = api.svgToClient(x, y); api.floatLabel(txt, pt.x, pt.y); };
  const sayHead = (txt) => { const h = api.headClient(); api.floatLabel(txt, h.x, h.y); };
  const burstAt = (x, y, chars, n = 10) => { const pt = api.svgToClient(x, y); api.burst(pt.x, pt.y, chars, n); };
  const dayKey = () => api.keyOf(G().day);
  const st = () => {
    api.state.acts = api.state.acts || {};
    const a = api.state.acts;
    a.snowman = a.snowman || {};
    a.angel = a.angel || {};
    return a;
  };
  const addActor = (html, y, cls = '') => {
    layer().insertAdjacentHTML('beforeend', `<g class="act-actor ${cls}">${html}</g>`);
    const el = layer().lastElementChild;
    el.__y = y;
    api.depthSort(layer());
    return el;
  };
  let bubbles = [];
  let bubbleRaf = 0;
  let snowEl = null;
  let pumpkinEl = null;

  // ======================= o que fica na cena =======================
  function setup() {
    bubbles = [];
    cancelAnimationFrame(bubbleRaf);
    snowEl = null;
    pumpkinEl = null;
    const a = st();
    if (G().loc === 'vila') { if (a.pumpkin) renderPumpkin(); return; }
    if (G().loc !== 'casa') return;
    const k = dayKey();
    if (a.snowman[k]) renderSnowman(a.snowman[k]);
    if (a.angel[k]) addActor(`<g transform="translate(${X(5, 330)} 500) scale(.82 .5)">${angelSVG()}</g>`, 440, 'act-angel');
  }
  function renderSnowman(stage) {
    const html = `<g transform="translate(${X(5, 820)} 506) scale(.95)">${snowmanSVG(stage)}</g>`;
    if (snowEl) snowEl.innerHTML = html;
    else snowEl = addActor(html, 506, 'act-snowman');
  }
  function renderPumpkin() {
    const html = `<g transform="translate(${X(7, 180)} 504) scale(1.15)">${carvedPumpkinSVG(st().pumpkin)}</g>`;
    if (pumpkinEl) pumpkinEl.innerHTML = html;
    else pumpkinEl = addActor(html, 504, 'act-pumpkin');
  }

  // ======================= 1. biscoitos =======================
  async function cookies() {
    const pl = P();
    pl.walkTo(X(1, 330), 456, async () => {
      pl.face(1);
      pl.doAct('stir', { tool: 'bowl' });
      api.play('puff');
      const tray = [];
      let icing = 'branco';
      let stage = 'shape';
      const trayPrev = (baked) => `<svg viewBox="-80 -40 160 80" class="ck-tray">${r(-74, -26, 148, 52, baked ? '#9AA7B4' : '#C9D1DA', 8)}${r(-68, -20, 136, 40, baked ? '#B8C6D3' : '#DDE3EA', 5)}
        ${tray.map((sh, i) => cookieSVG(sh, baked, icing, -44 + i * 44, 2, 1.1)).join('')}</svg>`;
    const ovenPrev = () => `<svg viewBox="-90 -70 180 130" class="ck-oven">${r(-80, -62, 160, 118, '#E5533D', 14)}${r(-70, -40, 140, 82, '#2A2A30', 10)}
        <g class="ck-glow">${r(-64, -34, 128, 70, '#FF9A3C', 8, 'opacity=".55"')}</g>${tray.map((sh, i) => cookieSVG(sh, false, icing, -40 + i * 40, 4, 0.9)).join('')}
        ${r(-70, -40, 140, 82, 'none', 10, 'stroke="#FFFFFF" stroke-width="3" opacity=".5"')}${c(-56, -52, 5, '#FFD23F')}${c(-40, -52, 5, '#FFFFFF')}${r(20, -55, 44, 6, '#FFFFFF', 3, 'opacity=".7"')}</svg>`;
      const view = () => {
        if (stage === 'shape') {
          return `<div class="ck"><h2>🍪 Fazer biscoitos</h2><div class="ck-row"><div class="ck-prev">${trayPrev(false)}</div><div class="ck-opts">
            <p>1. Forminhas (até 3)</p><div class="icb-btns">${SHAPES.map((sh) => `<button class="icb-b" data-ck="shape" data-v="${sh.id}"><span>${sh.icon}</span>${sh.name}</button>`).join('')}<button class="icb-mini" data-ck="clear">↩️ Recomeçar</button></div>
            <p>2. Cobertura</p><div class="icb-btns">${ICINGS.map((ic) => `<button class="icb-b ${ic.id === icing ? 'on' : ''}" data-ck="icing" data-v="${ic.id}" style="--dot:${ic.c || '#FFD23F'}"><i></i>${ic.name}</button>`).join('')}</div>
          </div></div><div class="row"><button class="big-btn grey" data-answer="no">Agora não</button><button class="big-btn red" data-ck="bake">Assar! 🔥</button></div></div>`;
        }
        if (stage === 'oven') return `<div class="ck"><h2>🔥 Assando...</h2><div class="ck-ovenwrap">${ovenPrev()}</div><div class="ck-bar"><i></i></div><p class="small">Que cheirinho bom!</p></div>`;
        return `<div class="ck"><h2>🍪 Prontinho!</h2><div class="ck-prev ck-done">${trayPrev(true)}</div><p>Os biscoitos saíram quentinhos do forno!</p>
          <button class="big-btn red" data-answer="ok">Pegar os biscoitos</button></div>`;
      };
      const pr = api.openModal(view(), 'wide icb-modal');
      const card = document.querySelector('#modal-card');
      const bind = (again) => {
        if (again) card.querySelectorAll('[data-answer]').forEach((b) => b.addEventListener('click', () => api.closeModal(b.dataset.answer)));
        card.querySelectorAll('[data-ck]').forEach((b) => b.addEventListener('click', () => {
          const what = b.dataset.ck;
          if (what === 'shape') { if (tray.length >= 3) tray.shift(); tray.push(b.dataset.v); api.play('pop'); }
          if (what === 'clear') tray.length = 0;
          if (what === 'icing') { icing = b.dataset.v; api.play('pop'); }
          if (what === 'bake') {
            if (!tray.length) tray.push('estrela', 'arvore', 'coracao');
            stage = 'oven';
            api.play('crackle');
            card.innerHTML = view();
            setTimeout(() => {
              if (!card.isConnected || stage !== 'oven') return;
              stage = 'done';
              api.play('reward');
              card.innerHTML = view();
              card.querySelector('[data-answer]').addEventListener('click', () => api.closeModal('ok'));
            }, 3200);
            return;
          }
          card.innerHTML = view();
          bind(true);
        }));
      };
      bind(false);
      const a = await pr;
      pl.endAct();
      if (a !== 'ok' || !tray.length) return;
      const plate = tray.map((shape) => ({ shape, icing }));
      if (pl.held) api.dropHeld();
      pl.hold({ id: '_biscoitos', kind: 'cookies', name: 'Biscoitos', plate }, plateSVG(plate));
      api.bumpStat('cookies');
      sayHead('🍪 Biscoitos quentinhos!');
    });
  }
  function eatCookie() {
    const pl = P();
    const h = pl.held;
    if (!h || h.kind !== 'cookies') return false;
    const ck = h.plate.pop();
    pl.doAct('munch', {
      then: () => {
        if (h.plate.length) pl.hold(h, plateSVG(h.plate)); else pl.hold(null);
        burstAt(pl.x, pl.y - 200, ['😋', '🍪', '💖'], 8);
        sayHead('Hmmm, que delícia!');
      },
    });
    [300, 1000, 1700].forEach((ms) => setTimeout(() => api.play('nham'), ms));
    void ck;
    return true;
  }
  function feedCats() {
    const pl = P();
    const h = pl.held;
    const cats = api.cats();
    if (!h || h.kind !== 'cookies' || !cats) return;
    callCats();
    setTimeout(() => {
      const list = cats.list().filter((k) => !k.hop);
      if (!list.length) return;
      list.sort((a, b) => Math.abs(a.x - pl.x) - Math.abs(b.x - pl.x));
      const cat = list[0];
      h.plate.pop();
      if (h.plate.length) pl.hold(h, plateSVG(h.plate)); else pl.hold(null);
      api.play('meow');
      setTimeout(() => api.play('nham'), 400);
      burstAt(cat.x, cat.y - 60 * cat.s, ['💖', '😺', '🍪'], 8);
      api.speechAt(`${cat.name}: Nham nham! Obrigada! 😻`, cat.x, cat.y - 66 * cat.s, 24 * cat.s);
    }, 2600);
  }

  // ======================= 2. bolhas de sabão =======================
  function soapBubbles() {
    const pl = P();
    pl.doAct('blow', { tool: 'wand' });
    api.play('bubble');
    sayHead('🫧 Bolhas de sabão!');
    let n = 0;
    const spawn = () => {
      if (!pl || pl.act !== 'blow' || n >= 14) return;
      n += 1;
      const hx = pl.x + pl.dir * 8;
      const hy = pl.y - 156 * 0.84;
      const rad = 8 + Math.random() * 12;
      const el = addActor(`<g class="soap"><circle r="${rad.toFixed(1)}" fill="#E9F7FF" fill-opacity=".25" stroke="url(#soapGrad)" stroke-width="2.2"/>
        <ellipse cx="${(-rad * 0.35).toFixed(1)}" cy="${(-rad * 0.4).toFixed(1)}" rx="${(rad * 0.28).toFixed(1)}" ry="${(rad * 0.16).toFixed(1)}" fill="#FFFFFF" opacity=".8"/>
        <circle r="${(rad + 12).toFixed(1)}" fill="#fff" fill-opacity="0"/></g>`, 2500);
      bubbles.push({ el, x: hx, y: hy, vx: pl.dir * (40 + Math.random() * 50), vy: -(25 + Math.random() * 30), t0: performance.now(), life: 6000 + Math.random() * 3000, ph: Math.random() * 6 });
      if (bubbles.length === 1) { cancelAnimationFrame(bubbleRaf); bubbleRaf = requestAnimationFrame(tickBubbles); }
      setTimeout(spawn, 330);
    };
    ensureSoapGrad();
    spawn();
  }
  function ensureSoapGrad() {
    if (api.svg.querySelector('#soapGrad')) return;
    api.svg.insertAdjacentHTML('afterbegin', `<defs><linearGradient id="soapGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FF8FB8"/><stop offset=".33" stop-color="#FFE066"/><stop offset=".66" stop-color="#7FD6C4"/><stop offset="1" stop-color="#B58CF2"/></linearGradient></defs>`);
  }
  let lastBub = 0;
  function tickBubbles(now) {
    const dt = Math.min(0.1, Math.max(0, (now - (lastBub || now)) / 1000));
    lastBub = now;
    bubbles = bubbles.filter((b) => {
      if (!b.el.isConnected) return false;
      const age = now - b.t0;
      if (age > b.life) { popBubble(b, true); return false; }
      b.x += b.vx * dt + Math.sin((age / 1000) * 2 + b.ph) * 0.6;
      b.y += b.vy * dt;
      b.vx *= 0.995;
      b.el.firstElementChild.setAttribute('transform', `translate(${b.x.toFixed(1)} ${b.y.toFixed(1)})`);
      return true;
    });
    if (bubbles.length) bubbleRaf = requestAnimationFrame(tickBubbles);
    else lastBub = 0;
  }
  function popBubble(b, silent) {
    if (!b.el.isConnected) return;
    b.el.remove();
    if (!silent) { api.play('pop'); burstAt(b.x, b.y, ['✨', '💧'], 4); }
  }

  // ======================= 3. historinha =======================
  async function story(seat) {
    const pl = P();
    pl.walkTo(seat.stand[0], seat.stand[1], async () => {
      pl.doAct('futonRead', { at: seat.at, s: 0.86, z: seat.z, stand: seat.stand, dur: Infinity, tool: 'book' });
      api.play('page');
      let st0 = null;
      let page = 0;
      const nome = api.nome();
      const fill = (t) => t.replace(/\{nome\}/g, nome);
      const view = () => {
        if (!st0) {
          return `<div class="story"><h2>📖 Qual historinha?</h2><div class="story-list">${STORIES.map((s, i) => `<button class="story-pick" data-st="${i}"><span>${s.icon}</span>${s.title}</button>`).join('')}</div>
            <button class="big-btn grey" data-answer="no">Fechar</button></div>`;
        }
        const last = page === st0.pages.length - 1;
        return `<div class="story"><h2>${st0.icon} ${st0.title}</h2><p class="story-text">${fill(st0.pages[page])}</p>
          <div class="story-dots">${st0.pages.map((_, i) => `<i class="${i === page ? 'on' : ''}"></i>`).join('')}</div>
          <div class="row"><button class="big-btn grey" data-sv="prev" ${page === 0 ? 'disabled' : ''}>◀ Voltar</button><button class="big-btn blue" data-sv="read">🔊 Ler</button>
          ${last ? '<button class="big-btn red" data-answer="ok">Fim 💤</button>' : '<button class="big-btn red" data-sv="next">Próxima ▶</button>'}</div></div>`;
      };
      const pr = api.openModal(view(), 'paper story-modal');
      const card = document.querySelector('#modal-card');
      const readNow = () => { if (st0) api.speak(fill(st0.pages[page]).replace(/[^\p{L}\p{N}\s.,!?"'…:;-]/gu, ''), 'elf'); };
      const bind = (again) => {
        card.querySelectorAll('[data-st]').forEach((b) => b.addEventListener('click', () => { st0 = STORIES[+b.dataset.st]; page = 0; api.play('page'); card.innerHTML = view(); bind(true); if (api.readAloud()) readNow(); }));
        card.querySelectorAll('[data-sv]').forEach((b) => b.addEventListener('click', () => {
          const v = b.dataset.sv;
          if (v === 'read') { readNow(); return; }
          page = Math.max(0, Math.min(st0.pages.length - 1, page + (v === 'next' ? 1 : -1)));
          api.play('page');
          card.innerHTML = view();
          bind(true);
          if (api.readAloud()) readNow();
        }));
        if (again) card.querySelectorAll('[data-answer]').forEach((b) => b.addEventListener('click', () => api.closeModal(b.dataset.answer)));
      };
      bind(false);
      const a = await pr;
      api.stopSpeaking();
      pl.endAct();
      if (a === 'ok') { api.bumpStat('stories'); sayHead('Que história linda! 💤'); }
    });
  }

  // ======================= 4. boneco e anjo de neve =======================
  function snowman() {
    const a = st();
    const k = dayKey();
    const n = a.snowman[k] || 0;
    const pl = P();
    if (pl.act === 'dig') return;
    pl.walkTo(X(5, 740), 500, () => {
      pl.face(1);
      if (n >= 5) { api.play('sparkle'); burstAt(X(5, 820), 380, ['☃️', '✨', '❄️'], 10); sayHead('Que boneco lindo! ☃️'); return; }
      pl.doAct('dig', {
        then: () => {
          a.snowman[k] = n + 1;
          api.save();
          renderSnowman(n + 1);
          api.play('puff');
          burstAt(X(5, 820), 450, ['❄️', '✨', '⚪'], 8);
          if (n + 1 === 5) { api.play('reward'); burstAt(X(5, 820), 360, ['☃️', '🎉', '⭐', '❄️'], 16); sayHead('Boneco de neve pronto! ☃️'); api.bumpStat('snowmen'); } else sayHead(['A barriga!', 'O peito!', 'A cabeça e o nariz de cenoura!', 'Bracinhos, botões e cachecol!'][n]);
        },
      });
    });
  }
  function snowAngel() {
    const pl = P();
    const fx = X(5, 330);
    pl.walkTo(fx + 40, 500, () => {
      api.play('whoosh');
      pl.doAct('angel', {
        at: [fx, 500], s: 0.82, z: 445, stand: [fx + 40, 500],
        then: () => {
          const a = st();
          const k = dayKey();
          if (!a.angel[k]) {
            a.angel[k] = true;
            api.save();
            addActor(`<g transform="translate(${fx} 500) scale(.82 .5)">${angelSVG()}</g>`, 440, 'act-angel');
          }
          api.play('sparkle');
          burstAt(fx - 90, 470, ['👼', '❄️', '✨'], 12);
          sayHead('Olha o meu anjo de neve! 👼');
        },
      });
      for (let i = 0; i < 4; i++) setTimeout(() => { if (pl.act === 'angel') api.play('puff'); }, 300 + i * 700);
    });
  }

  // ======================= 5. baú do sótão =======================
  let lastTrunk = -1;
  function trunk() {
    const pl = P();
    pl.walkTo(X(6, 310), 458, () => {
      pl.face(-1);
      const box = api.svg.querySelector('[data-ctr="trunk"]');
      if (box && !box.classList.contains('open')) { box.classList.add('open'); api.play('open'); }
      pl.doAct('dig', {
        dur: 1.6,
        then: () => {
          let i = Math.floor(Math.random() * TRUNK.length);
          if (i === lastTrunk) i = (i + 1) % TRUNK.length;
          lastTrunk = i;
          const it = TRUNK[i];
          api.play(it.sfx || 'magic');
          burstAt(X(6, 200), 300, [it.icon, '✨', '⭐'], 10);
          say(it.icon, X(6, 200), 280);
          api.toast(`🧳 Achei no baú: ${it.icon}<br>${it.text}`, 4200);
          api.bumpStat('trunk');
        },
      });
    });
  }

  // ======================= 6. abóbora esculpida =======================
  async function carvePumpkin() {
    const pl = P();
    pl.walkTo(X(7, 270), 500, async () => {
      pl.face(-1);
      const cp = { eyes: 'triangulo', nose: 'triangulo', mouth: 'dentes', ...(st().pumpkin || {}) };
      const prev = () => `<svg viewBox="-50 -78 100 88">${carvedPumpkinSVG(cp)}</svg>`;
      const grp = (key, title) => `<p>${title}</p><div class="icb-btns">${PK[key].map((o) => `<button class="icb-b ${cp[key] === o.id ? 'on' : ''}" data-pk="${key}" data-v="${o.id}"><span>${o.icon}</span>${o.name}</button>`).join('')}</div>`;
      const pr = api.openModal(`<div class="icb"><h2>🎃 Esculpir a abóbora</h2><div class="icb-row"><div class="icb-prev pk-prev">${prev()}</div><div class="icb-opts">
        ${grp('eyes', 'Olhos')}${grp('nose', 'Nariz')}${grp('mouth', 'Boca')}</div></div>
        <div class="row"><button class="big-btn grey" data-answer="no">Agora não</button><button class="big-btn red" data-answer="ok">Pronto! 🎃</button></div></div>`, 'wide icb-modal');
      const card = document.querySelector('#modal-card');
      card.querySelectorAll('[data-pk]').forEach((b) => b.addEventListener('click', () => {
        cp[b.dataset.pk] = b.dataset.v;
        api.play('pop');
        card.querySelector('.pk-prev').innerHTML = prev();
        card.querySelectorAll(`[data-pk="${b.dataset.pk}"]`).forEach((x) => x.classList.toggle('on', x.dataset.v === cp[b.dataset.pk]));
      }));
      const a = await pr;
      if (a !== 'ok') return;
      st().pumpkin = { eyes: cp.eyes, nose: cp.nose, mouth: cp.mouth };
      api.save();
      renderPumpkin();
      api.play('magic');
      burstAt(X(7, 180), 440, ['🎃', '✨', '🦇'], 12);
      sayHead('Olha a minha abóbora! 🎃');
      api.bumpStat('pumpkins');
    });
  }

  // ======================= 7. pipa =======================
  function kite() {
    const pl = P();
    pl.walkTo(X(11, 620), 492, () => {
      pl.face(1);
      const cols = pickOne([['#E5533D', '#FFD23F'], ['#3FA7D6', '#FFFFFF'], ['#B58CF2', '#FF8FB8'], ['#5FC27E', '#FFD23F']]);
      const kiteArt = `<g class="kite-in">${p('M0 -24 L17 0 L0 28 L-17 0 Z', cols[0], 'stroke="#FFFFFF" stroke-width="1.5"')}${p('M0 -24 L17 0 L0 0 Z', cols[1], 'opacity=".9"')}${p('M0 28 L-17 0 L0 0 Z', cols[1], 'opacity=".9"')}
        ${line('M0 -24 L0 28 M-17 0 L17 0', '#8C5A3C', 1.4)}${line('M0 28 Q-8 44 4 56 Q14 68 2 82', '#FFFFFF', 1.6)}
        ${[[ -4, 44], [6, 58], [-2, 74]].map(([x, y], i) => p(`M${x - 6} ${y - 4} L${x + 6} ${y + 4} L${x + 6} ${y - 4} L${x - 6} ${y + 4} Z`, i % 2 ? cols[0] : cols[1])).join('')}</g>`;
      const ov = api.addOverlaySVG(`<line class="kite-str" stroke="#FFFFFF" stroke-width="1.4" stroke-opacity=".85"/><g class="kite-g">${kiteArt}</g>`, 120);
      const str = ov.querySelector('.kite-str');
      const kg = ov.querySelector('.kite-g');
      api.play('whoosh');
      pl.doAct('kite', {
        tool: 'spool',
        update: (t) => {
          const s = 0.84;
          const hx = pl.x + pl.dir * 50 * s;
          const hy = pl.y - 167 * s;
          const rise = Math.min(1, t / 2.2);
          const kx = hx + (160 + Math.sin(t * 0.7) * 110) * rise;
          const ky = hy + (60 + Math.sin(t * 1.3) * 26 - 300) * rise - 30 * (1 - rise);
          kg.setAttribute('transform', `translate(${kx.toFixed(1)} ${ky.toFixed(1)}) rotate(${(Math.sin(t * 1.6) * 14).toFixed(1)})`);
          str.setAttribute('x1', hx.toFixed(1));
          str.setAttribute('y1', hy.toFixed(1));
          str.setAttribute('x2', kx.toFixed(1));
          str.setAttribute('y2', (ky + 2).toFixed(1));
        },
        onEnd: () => ov.remove(),
        then: () => sayHead('Que vento bom! 🪁'),
      });
      setTimeout(() => { if (pl.act === 'kite') sayHead('🪁 Voa, pipa!'); }, 1200);
    });
  }

  // ======================= 8. banho de mar e enterrar na areia =======================
  function seaBath() {
    const pl = P();
    // no mar, longe do guarda-sol (que fica na areia, na frente)
    let sx = Math.max(X(13, 240), Math.min(X(13, 1000), pl.x));
    if (sx > X(13, 590) && sx < X(13, 870)) sx = sx < X(13, 730) ? X(13, 560) : X(13, 900);
    const yw = 296;
    const S = 0.74;
    pl.walkTo(sx, 436, () => {
      api.play('splash');
      const water = (x) => {
        const lx = x - X(13, 0);
        let s = p(`M${lx - 150} ${yw} Q${lx - 110} ${yw - 6} ${lx - 70} ${yw} Q${lx - 30} ${yw + 6} ${lx} ${yw} Q${lx + 30} ${yw - 6} ${lx + 70} ${yw} Q${lx + 110} ${yw + 6} ${lx + 150} ${yw} L${lx + 150} 320 L${lx - 150} 320 Z`, '#58C3CA', 'opacity=".96"');
        s += line(`M${lx - 140} ${yw + 2} Q${lx - 100} ${yw - 4} ${lx - 60} ${yw + 2} Q${lx - 20} ${yw + 8} ${lx + 20} ${yw + 2} Q${lx + 60} ${yw - 4} ${lx + 100} ${yw + 2} Q${lx + 130} ${yw + 6} ${lx + 140} ${yw + 2}`, '#FFFFFF', 2.4, 'opacity=".75"');
        s += e(lx, yw + 2, 32, 6, 'none', 'stroke="#FFFFFF" stroke-width="2.2" opacity=".9"');
        return `<g transform="translate(${X(13, 0)} 0)">${s}</g>`;
      };
      const ov = api.addOverlaySVG(water(sx), 331);
      let nextJump = 1.6;
      pl.doAct('sea', {
        at: [sx, yw + 90 * S], s: S, z: 330, stand: [sx, 440], face: pl.dir,
        update: (t, A) => {
          if (t > nextJump) { A.jumping = true; nextJump = t + 2.6; api.play('splash'); const hp = pl.headPoint(); say(pickOne(['Uiii! 🌊', 'Pulei a onda!', 'Splash! 💦']), hp.x, hp.y); }
          const j = A.jumping ? Math.max(0, Math.sin(Math.PI * Math.min(1, (t - (nextJump - 2.6)) / 0.7))) : 0;
          if (A.jumping && t - (nextJump - 2.6) > 0.7) A.jumping = false;
          A.at = [sx, yw + 90 * S - j * 34];
        },
        onEnd: () => { ov.remove(); api.play('splash'); },
      });
      if (!st().seaTip) { st().seaTip = true; api.save(); api.toast('🌊 Toque nela para sair do mar!', 2600); }
    });
  }
  function bury() {
    const pl = P();
    const bx = X(13, 610);
    pl.walkTo(bx, 500, () => {
      api.play('puff');
      const lx = 610;
      const mound = `<g transform="translate(${X(13, 0)} 0)">${p(`M${lx - 86} 516 Q${lx - 84} 398 ${lx} 390 Q${lx + 84} 398 ${lx + 86} 516 Z`, '#F2DDA8')}
        ${p(`M${lx + 20} 394 Q${lx + 84} 402 ${lx + 86} 516 L${lx + 40} 516 Q${lx + 52} 440 ${lx + 20} 394 Z`, '#E2C68E', 'opacity=".7"')}
        ${[[lx - 50, 470], [lx - 20, 440], [lx + 30, 480], [lx + 60, 450], [lx - 60, 500], [lx + 6, 500]].map(([x, y]) => c(x, y, 2.2, '#D9B97A')).join('')}
        ${p(starPath(lx - 30, 470, 9, 4), '#FF9A3C')}${p(`M${lx + 34} 446 L${lx + 22} 430 Q${lx + 34} 420 ${lx + 46} 432 Z`, '#F7A6C8')}
        ${line(`M${lx + 70} 470 L${lx + 92} 400`, '#E5533D', 4)}${p(`M${lx + 86} 404 L${lx + 104} 396 L${lx + 98} 382 L${lx + 84} 392 Z`, '#E5533D')}</g>`;
      const ov = api.addOverlaySVG(mound, 501);
      pl.doAct('bury', {
        at: [bx, 500], s: 0.8, z: 500, stand: [bx, 500],
        onEnd: () => { ov.remove(); api.play('puff'); burstAt(bx, 440, ['🟫', '✨', '🏖️'], 10); },
      });
      setTimeout(() => { if (pl.act === 'bury') sayHead('Me enterraram! 😂'); }, 500);
    });
  }

  // ======================= 9. protetor solar =======================
  function sunscreen() {
    const pl = P();
    pl.walkTo(X(9, 130), 456, () => {
      pl.face(-1);
      api.play('squeak');
      pl.doAct('lotion', {
        then: () => {
          const look = api.myLook();
          if (look.paint === 'protetor') { sayHead('Mais uma camadinha! ☀️'); return; }
          api.setLook({ ...look, paint: 'protetor' });
          api.play('sparkle');
          sayHead('🧴 Protegida do sol!');
        },
      });
    });
  }

  // ======================= 10. chamar as gatas =======================
  function callCats() {
    const pl = P();
    if (G().loc === 'lucia') {
      // o Tomás ainda não pode ter contato com bichinhos: as gatas ficaram em casa
      pl.doAct('wave');
      sayHead('🏠 A Cereja e a Amora ficaram em casa!');
      return;
    }
    const cats = api.cats();
    if (!cats) return;
    pl.doAct('wave');
    sayHead('🐱 Gatinhas! Vem!');
    api.play('tweet');
    const reached = cats.come(pl.x, pl.y);
    setTimeout(() => api.play('meow'), 900);
    if (!reached) setTimeout(() => api.toast('🐾 As gatas ficam dentro de casa: elas vieram até a porta!', 3000), 1600);
  }

  // ======================= 11. carinho na cobrinha =======================
  function snakePet() {
    const pl = P();
    if (api.myLook().neck !== 'cobra') return;
    api.play('hiss');
    pl.doAct('snake');
    setTimeout(() => { if (pl.act === 'snake') sayHead(pickOne(['🐍 Ssssss! 💛', 'Ela gosta de carinho! 🐍', 'Sssss... cosquinha! 😆'])); }, 400);
    setTimeout(() => {
      if (pl.act !== 'snake') return;
      api.play('hiss');
      burstAt(pl.x - pl.dir * 14, pl.y - 100, ['💛', '💚', '✨'], 6);
    }, 1700);
  }

  // ======================= 12. estrela e cambalhota (uma de cada vez) =======================
  let acroN = 0;
  const acroLabel = () => (acroN % 2 ? 'Cambalhota' : 'Estrela');
  function acrobat() {
    const pl = P();
    const kind = acroN % 2 ? 'flip' : 'cartwheel';
    acroN++;
    const dist = (kind === 'cartwheel' ? 150 : 110) * scaleFor(pl.y);
    const [minX, maxX] = api.roomBounds();
    // vai para o lado que tiver mais espaço
    let d = pl.dir;
    if (pl.x + d * dist > maxX - 60 || pl.x + d * dist < minX + 60) d = -d;
    const tx = Math.max(minX + 60, Math.min(maxX - 60, pl.x + d * dist));
    api.play(kind === 'cartwheel' ? 'boing' : 'whoosh');
    pl.doAct(kind, {
      face: d,
      stand: [tx, pl.y],
      then: () => {
        api.play('sparkle');
        sayHead(kind === 'cartwheel' ? pickOne(['🤸 Estrela!', 'Ta-dá! ⭐', 'Uma estrela perfeita! ⭐']) : pickOne(['Cambalhota! 🙌', 'Ta-dá! 🙌', 'Rolei! 😄']));
        const h = api.headClient();
        api.burst(h.x, h.y + 20, ['⭐', '✨', '💖'], 8);
        api.bumpStat('acro');
      },
    });
  }

  // ======================= 13. cantar =======================
  let singToken = 0;
  function sing(id) {
    const pl = P();
    if (!SONG_BOOK[id]) return;
    const secs = api.playSong(id);
    const dur = Math.min(secs, 16);
    const token = ++singToken;
    pl.doAct('sing', {
      dur,
      tool: 'mic',
      // parou de cantar antes da música acabar: a música para junto (se ainda for a dela)
      onEnd: () => { if (token === singToken && songNow() === id) api.stopSong(); },
    });
    sayHead(`🎤 ${SONG_BOOK[id].name}`);
    const notes = ['♪', '♫', '♬', '🎵'];
    for (let i = 1; i < Math.floor(dur / 0.6); i++) {
      setTimeout(() => {
        if (token !== singToken || pl.act !== 'sing') return;
        const h = api.headClient();
        api.floatLabel(notes[i % notes.length], h.x + pl.dir * (30 + Math.random() * 50), h.y + 30 + Math.random() * 20);
      }, i * 600);
    }
  }

  // ======================= 14. caretas =======================
  function face(kind) {
    const pl = P();
    switch (kind) {
      case 'laugh':
        api.play('laugh');
        pl.doAct('laugh');
        sayHead(pickOne(['Hahaha! 😂', 'Kkkkkk! 🤣', 'Hihihi! 😆']));
        setTimeout(() => { if (pl.act === 'laugh') { api.play('laugh'); sayHead('Hahaha! 🤣'); } }, 1300);
        break;
      case 'yawn':
        api.play('yawn');
        pl.doAct('yawn');
        sayHead('🥱 Aaaaahhh...');
        setTimeout(() => { if (pl.act === 'yawn') sayHead('Que soninho... 😴'); }, 1800);
        break;
      case 'sneeze':
        api.play('achoo');
        pl.doAct('sneeze');
        sayHead('Aaa... aaa...');
        setTimeout(() => {
          if (pl.act !== 'sneeze') return;
          const h = api.headClient();
          api.floatLabel('ATCHIM! 🤧', h.x, h.y);
          api.burst(h.x + pl.dir * 30, h.y + 40, ['💦', '✨', '💨'], 8);
        }, 1100);
        setTimeout(() => { if (pl.act === 'sneeze') { sayHead('Saúde! 😄'); api.play('meow'); } }, 1750);
        break;
      case 'scare': {
        api.play('scare');
        const [minX, maxX] = api.roomBounds();
        const tx = Math.max(minX + 50, Math.min(maxX - 50, pl.x - pl.dir * 26 * scaleFor(pl.y)));
        pl.doAct('scare', { stand: [tx, pl.y] });
        sayHead('😱 Aaaaah!');
        setTimeout(() => { if (pl.act === 'scare') sayHead('Ufa! Foi só um susto! 😅'); }, 1450);
        break;
      }
      default:
        break;
    }
  }

  // ======================= toques =======================
  function tap(target) {
    const soap = target.closest && target.closest('.soap');
    if (soap) {
      const b = bubbles.find((x) => x.el.contains(soap));
      if (b) { popBubble(b, false); bubbles = bubbles.filter((x) => x !== b); }
      return true;
    }
    return false;
  }

  return { setup, tap, cookies, eatCookie, feedCats, soapBubbles, story, snowman, snowAngel, trunk, carvePumpkin, kite, seaBath, bury, sunscreen, callCats, snakePet, acrobat, acroLabel, sing, face };
}
