// v5.25: 😾 o Resmungo, o travesso do Natal (personagem original do jogo).
// Ele mora numa caverna de gelo atrás da Fábrica de Brinquedos do Polo Norte e acha o Natal barulhento demais.
// As travessuras ficam SÓ POR CIMA da cena: um toque desfaz, e nada do que ela fez muda no progresso salvo
// (a decoração, o boneco, a árvore e os presentes continuam iguais por baixo). Nada disso vai para o save:
// se ela fechar o jogo, as travessuras somem. No save só ficam os contadores e o arco da cartinha.
// Toda travessura deixa claro que foi ele: ele passa correndo (verde, de cachecol), deixa pegadas verdes de chinelo,
// tufos de pelo verde e o bilhete "Bah! — R.", dá a risadinha e fica espiando com a ponta do cachecol aparecendo.
// Regra da caça: nunca perto do esconderijo do dia, nunca com a câmera aberta, nunca por cima de minijogo ou janela.
// Ele nunca mexe na Charllotte, na câmera, nos esconderijos, no Jack e na estrela dele, nas gatas, no álbum,
// na carta do Papai Noel nem no trenó e nos presentes da Noite de Natal.
// O arco: a cartinha dele ficou presa no tubo do Correio da Fábrica. Do dia 22/12 em diante ela acha a carta
// e, do dia 24 em diante, monta a caixinha de música dele na esteira. Depois disso ele vira amigo (8A):
// mora perto da Fábrica e só deixa uns presentinhos "do bem" de vez em quando.
// v5.29: mais 12 travessuras (banheiro, cozinha, escritório, quarto, sala, sótão, praia, Vila, Fábrica e piscina da vó)
// e a magia de congelar: depois da foto do dia a Charllotte dá 3 estrelinhas; tocar nele correndo ou espiando
// vira ele numa estátua de gelo, a travessura dele some e ele fica 3 minutos sem aprontar.
import { RW } from './art.js';
import { localFace } from './days.js';
import { natalPhase, daysToEve } from './natal.js';
import { playNote, PIANO } from './audio.js';
import {
  resmungoSVG, resmungoPortrait, scarfTipSVG, furTuftSVG, slipperPrintSVG, noteSVG, sockSVG, fishboneSVG, coalSVG, plugSVG,
  saltJarSVG, discoBallSVG, tagSVG, cocoaSVG, paperFlakeSVG, iceHeartSVG, oldLetterSVG, letterTipSVG, musicBoxSVG, sackSVG, beltSVG, RES_CSS,
  RES, tpStripSVG, flourPrintSVG, iceBrowSVG, angryBrowsSVG, miniScarfSVG, iciclesSVG, snowCloudSVG, snowPileSVG, screenBahSVG,
  beachSnowmanSVG, grumpyDuckSVG, stuckScarfSVG, frozenResSVG, scarfBitSVG,
} from './resmungo-art.js';

const SC = 0.6; // tamanho dele na cena
const FLOOR_Y = 500; // onde ele pisa
const pickOne = (a) => a[Math.floor(Math.random() * a.length)];
const shuffle = (a) => a.map((x) => [Math.random(), x]).sort((m, n) => m[0] - n[0]).map(([, x]) => x);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const wait = (ms) => new Promise((res) => setTimeout(res, ms));

// o que ele diz e o que ela diz
const RES_LINES = ['Bah! Natal é barulhento demais!', 'Hihihi!', 'Bah!', 'Shhh! Silêncio!', 'Bah! Natal é barulhento demais!'];
const KID_LINES = ['Ei! Pegadas verdes... foi o Resmungo! 😤', 'Resmungooo! 😠', 'Bah? Isso é coisa do Resmungo!', 'Hihi... o Resmungo aprontou de novo!', 'Pelo verde? RESMUNGO! 😤'];
const CAUGHT_LINES = ['Bah! Me pegou!', 'Bah! Me pegou! Como você me viu?!', 'Bah! Me pegou... de novo!'];
// as bobagens que ele ensina para o Ossinho (o certo vem primeiro)
const JOKES = [
  { bob: 'o Papai Noel chega de submarino', q: 'Como o Papai Noel chega?', ok: ['🛷', 'De trenó, com as renas'], no: ['🚢', 'De submarino'] },
  { bob: 'as renas comem pizza de pinha', q: 'O que as renas comem?', ok: ['🥕', 'Cenoura'], no: ['🍕', 'Pizza de pinha'] },
  { bob: 'a gente deixa sabão para o Papai Noel', q: 'O que a gente deixa para o Papai Noel?', ok: ['🍪', 'Biscoitos e leite'], no: ['🧼', 'Sabão'] },
  { bob: 'o Natal é no dia 7 de julho', q: 'Quando é o Natal?', ok: ['🎄', '25 de dezembro'], no: ['☀️', '7 de julho'] },
  { bob: 'boneco de neve tem nariz de banana', q: 'Qual é o nariz do boneco de neve?', ok: ['🥕', 'Cenoura'], no: ['🍌', 'Banana'] },
  { bob: 'presente se embrulha com papel higiênico', q: 'Com o que se embrulha presente?', ok: ['🎁', 'Papel de presente e fita'], no: ['🧻', 'Papel higiênico'] },
  { bob: 'cantar no Natal é proibido', q: 'Pode cantar no Natal?', ok: ['🎶', 'Pode! Músicas de Natal'], no: ['🤐', 'É proibido'] },
  { bob: 'a árvore de Natal se enfeita com meias sujas', q: 'Com o que se enfeita a árvore?', ok: ['✨', 'Bolinhas e pisca-pisca'], no: ['🧦', 'Meias sujas'] },
];

export function initResmungo(api) {
  document.head.insertAdjacentHTML('beforeend', `<style>${RES_CSS}</style>`);
  const G = () => api.G;
  const st = () => {
    const s = api.state;
    if (!s.resmungo || typeof s.resmungo !== 'object' || Array.isArray(s.resmungo)) s.resmungo = {};
    if (s.resmungo.seen && (typeof s.resmungo.seen !== 'object' || Array.isArray(s.resmungo.seen))) s.resmungo.seen = {};
    if (s.resmungo.magic && (typeof s.resmungo.magic !== 'object' || Array.isArray(s.resmungo.magic))) delete s.resmungo.magic;
    return s.resmungo;
  };
  const isOff = () => !!api.state.resmungoOff;
  const friend = () => !!st().final;
  const christmasNight = () => ['n24', 'd25'].includes(natalPhase());
  const letterTime = () => daysToEve() <= 3; // do dia 22/12 em diante (e em janeiro)
  const finalTime = () => daysToEve() <= 1; // do dia 24/12 em diante
  const X = (room, x) => room * RW + x;
  const sayHead = (txt) => { const h = api.headClient && api.headClient(); if (h) api.floatLabel(txt, h.x, h.y); };
  const burstAt = (room, x, y, chars, n = 10) => { const pt = api.svgToClient(X(room, x), y); api.burst(pt.x, pt.y, chars, n); };

  // ======================= regra da caça: longe do esconderijo do dia =======================
  function hideAt(room) {
    const h = G().h;
    if (!h || h.room !== room) return null;
    return localFace(h);
  }
  function nearHide(room, x, y, rad = 300) {
    const f = hideAt(room);
    if (f && Math.hypot(x - f.x, y - f.y) < rad) return true;
    // e onde ela aparece na tela de verdade (se estiver visível)
    const hx = api.hideX ? api.hideX() : null;
    return hx != null && G().h && G().h.room === room && Math.abs(X(room, x) - hx) < rad * 0.85;
  }

  // ======================= camada de cada cômodo =======================
  function layer(room, make = true) {
    const rm = api.svg.querySelector(`[data-room="${room}"]`);
    if (!rm) return null;
    let g = rm.querySelector(':scope > .rs-layer');
    if (!g && make) {
      rm.insertAdjacentHTML('beforeend', `<g class="rs-layer" data-rs="${room}"><clipPath id="rsclip${room}"><rect x="9" y="-200" width="${RW - 18}" height="760"/></clipPath></g>`);
      g = rm.lastElementChild;
    }
    return g;
  }
  const roomEl = (room) => api.svg.querySelector(`[data-room="${room}"]`);
  // a caixa de um elemento em coordenadas do cômodo
  function boxOf(el) {
    try { const b = el.getBBox(); return b.width ? b : null; } catch { return null; }
  }
  const toyEl = (room, name) => { const rm = roomEl(room); return rm && rm.querySelector(`.toy[data-toy="${name}"]`); };
  // pegadas verdes de chinelo, da beirada até a travessura
  function printsTo(edge, ax) {
    const x0 = edge < 0 ? 40 : RW - 40;
    const n = 4;
    let s = '';
    for (let k = 0; k < n; k++) {
      const t = (k + 0.5) / n;
      const x = x0 + (ax - x0) * t * 0.85;
      s += slipperPrintSVG(x, FLOOR_Y + 14 + (k % 2 ? 9 : -5), edge < 0 ? 0 : 180);
    }
    return s;
  }

  // ======================= as travessuras =======================
  // cada tipo: where (lugar), can(room) → dados ou null, paint(pk) → overlay (e mexe só na aparência), unpaint(pk), hit(pk, alvo)
  const T = {};
  // 🧦 troca enfeites da decoração por meias furadas e espinhas de peixe (ou pendura na árvore da sala)
  T.meias = {
    icon: '🧦', label: 'Enfeites',
    tip: '🧦 O Resmungo trocou enfeites por meias furadas e espinhas de peixe! Toque para desfazer.',
    done: 'Enfeites de volta! ✨',
    can(room) {
      const list = ((api.state.decor || {})[room]) || [];
      const ok = list.map((it, i) => ({ it, i })).filter(({ it }) => it && !nearHide(room, it.x, it.y, 240));
      if (ok.length) {
        const pick = shuffle(ok).slice(0, Math.min(3, ok.length));
        const items = pick.map(({ it, i }, k) => ({ i, x: it.x, y: it.y, k: k % 2 ? 'fish' : 'sock' }));
        return { mode: 'decor', items, ax: items.reduce((s, q) => s + q.x, 0) / items.length, ay: items[0].y };
      }
      if (room === 0 && G().loc === 'casa' && toyEl(0, 'tree') && !nearHide(0, 380, 250, 300)) {
        return { mode: 'tree', items: [{ x: 330, y: 208, k: 'sock' }, { x: 430, y: 254, k: 'fish' }, { x: 352, y: 322, k: 'sock' }], ax: 380, ay: 280 };
      }
      return null;
    },
    paint(pk) {
      if (pk.d.mode === 'decor') {
        pk.d.items.forEach((q) => { const el = roomEl(pk.room).querySelector(`.decor-layer .dc[data-i="${q.i}"]`); if (el) el.setAttribute('display', 'none'); });
      }
      return pk.d.items.map((q, k) => `<g transform="translate(${q.x} ${q.y}) rotate(${k % 2 ? 12 : -10})"><g class="rs-pop" style="animation-delay:${k * 0.12}s">${q.k === 'fish' ? fishboneSVG() : sockSVG(k ? '#EFE6D2' : '#E8E2D6', k ? '#7FC8A9' : '#B58CF2')}</g></g>`).join('') +
        furTuftSVG(pk.d.items[0].x + 26, pk.d.items[0].y + 10, 0.8);
    },
    unpaint(pk) {
      if (pk.d.mode !== 'decor') return;
      pk.d.items.forEach((q) => { const el = roomEl(pk.room) && roomEl(pk.room).querySelector(`.decor-layer .dc[data-i="${q.i}"]`); if (el) el.removeAttribute('display'); });
    },
  };
  // ☃️ rouba a cenoura e o gorro do boneco de neve e esconde no quintal
  T.boneco = {
    icon: '☃️', label: 'Boneco',
    tip: '☃️ O Resmungo pegou o nariz e o chapéu do boneco de neve e escondeu no quintal! Ache e toque para devolver.',
    done: 'Nariz e chapéu de volta no boneco! ☃️',
    can(room) {
      if (room !== 5 || G().loc !== 'casa') return null;
      const sm = toyEl(5, 'snowman');
      const b = sm && boxOf(sm);
      if (!b || nearHide(5, b.x + b.width / 2, b.y + b.height / 2, 300)) return null;
      const nose = sm.querySelector('.sm-nose');
      const hat = sm.querySelector('.sm-hat');
      if (!nose || !nose.innerHTML.trim()) return null;
      const spots = [[960, 512], [780, 518], [150, 512], [620, 520]].filter(([x, y]) => Math.abs(x - (b.x + b.width / 2)) > 220 && !nearHide(5, x, y - 30, 260));
      if (!spots.length) return null;
      const [sx, sy] = pickOne(spots);
      return { sx, sy, ax: sx, ay: sy, nose: nose.innerHTML, hat: hat && hat.innerHTML.trim() ? hat.innerHTML : '' };
    },
    paint(pk) {
      const sm = toyEl(5, 'snowman');
      if (sm) sm.querySelectorAll('.sm-nose, .sm-hat').forEach((n) => n.classList.add('sm-gone'));
      const { sx, sy } = pk.d;
      return `<g class="rs-pop">${pk.d.hat ? `<g transform="translate(${sx - 330} ${sy - 214}) rotate(-14 350 200)">${pk.d.hat}</g>` : ''}` +
        `<g transform="translate(${sx - 62 - 358} ${sy - 2 - 246}) rotate(24 358 246)">${pk.d.nose}</g></g>${furTuftSVG(sx - 84, sy - 2, 0.8)}${noteSVG(sx + 52, sy - 22, 8)}`;
    },
    unpaint() {
      const sm = toyEl(5, 'snowman');
      if (sm) sm.querySelectorAll('.sm-gone').forEach((n) => n.classList.remove('sm-gone'));
    },
  };
  // 🎰 tira o pinball da tomada
  T.pinball = {
    icon: '🎰', label: 'Pinball',
    tip: '🎰 O Resmungo tirou o pinball da tomada! Toque na máquina para ligar de novo.',
    done: 'Pinball ligado de novo! 🎰',
    can(room) {
      if (room !== 6 || G().loc !== 'casa') return null;
      const el = toyEl(6, 'pinball');
      const b = el && boxOf(el);
      if (!b || nearHide(6, b.x + b.width / 2, b.y + b.height / 2, 300)) return null;
      return { ax: b.x + b.width / 2, ay: FLOOR_Y, bx: b.x, by: b.y + b.height, bw: b.width };
    },
    paint(pk) {
      const el = toyEl(6, 'pinball');
      if (el) el.classList.add('rs-off');
      const x = pk.d.bx + pk.d.bw * 0.25;
      const y = Math.min(pk.d.by - 6, 528);
      return `<g transform="translate(${x} ${y})">${plugSVG()}</g>${furTuftSVG(x - 128, y + 12, 0.7)}${noteSVG(x - 70, y - 40, -10)}`;
    },
    unpaint() { const el = toyEl(6, 'pinball'); if (el) el.classList.remove('rs-off'); },
    hit: (pk, t) => !!t.closest('.toy[data-toy="pinball"]'),
  };
  // posições dos presentes embrulhados (pilha da sala)
  function giftSpots() {
    const rm = roomEl(0);
    if (!rm) return [];
    return [...rm.querySelectorAll('.wgift')].map((g) => {
      const m = /translate\(([-\d.]+)[ ,]+([-\d.]+)\)/.exec(g.getAttribute('transform') || '');
      return m ? { i: +g.dataset.g, x: +m[1], y: +m[2] } : null;
    }).filter((q) => q && !nearHide(0, q.x, q.y - 30, 240));
  }
  // 🏷️ troca as etiquetas dos presentes
  T.etiquetas = {
    icon: '🏷️', label: 'Etiquetas',
    tip: '🏷️ O Resmungo trocou as etiquetas dos presentes! Toque para arrumar.',
    done: 'Etiquetas certinhas de novo! 🏷️',
    can(room) {
      if (room !== 0 || G().loc !== 'casa') return null;
      const gs = shuffle(giftSpots()).slice(0, 3);
      if (gs.length < 2) return null;
      const names = gs.map((q) => (api.giftName ? api.giftName(q.i) : '?'));
      const silly = ['Pinguim', 'Ninguém', 'Bah!', 'Resmungo'];
      const tags = gs.map((q, k) => {
        let n = names[(k + 1) % names.length];
        if (n === names[k]) n = silly[k % silly.length];
        return { ...q, n };
      });
      return { tags, ax: tags[0].x, ay: tags[0].y };
    },
    paint(pk) { return pk.d.tags.map((q, k) => `<g transform="translate(${q.x + 18} ${q.y - 70}) rotate(${k % 2 ? 8 : -6})"><g class="rs-pop" style="animation-delay:${k * 0.1}s">${tagSVG(`Para: ${q.n}`)}</g></g>`).join(''); },
    hit: (pk, t) => { const g = t.closest('.wgift'); return !!g && pk.d.tags.some((q) => q.i === +g.dataset.g); },
  };
  // 🪨 pedra de carvão em alguns presentes (nunca nos presentes do Papai Noel da Noite de Natal)
  T.carvao = {
    icon: '🪨', label: 'Carvão',
    tip: '🪨 O Resmungo pôs carvão em cima dos presentes! Toque para tirar.',
    done: 'Xô, carvão! Os presentes estão limpinhos! ✨',
    can(room) {
      if (room !== 0 || G().loc !== 'casa') return null;
      const gs = shuffle(giftSpots()).slice(0, 2);
      if (!gs.length) return null;
      return { gs, ax: gs[0].x, ay: gs[0].y };
    },
    paint(pk) { return pk.d.gs.map((q, k) => `<g transform="translate(${q.x + 4} ${q.y - 64})"><g class="rs-pop" style="animation-delay:${k * 0.15}s">${coalSVG()}</g></g>`).join('') + furTuftSVG(pk.d.gs[0].x - 34, pk.d.gs[0].y + 4, 0.7); },
    hit: (pk, t) => { const g = t.closest('.wgift'); return !!g && pk.d.gs.some((q) => q.i === +g.dataset.g); },
  };
  // 🪩 pisca-pisca da árvore no modo discoteca (árvore da sala, pinheiro do quintal ou árvore torta da Vila)
  const TREES = { 0: ['casa', 'tree'], 5: ['casa', 'pine'], 7: ['vila', 'crooked'] };
  T.disco = {
    icon: '🪩', label: 'Pisca-pisca',
    tip: '🪩 O Resmungo pôs o pisca-pisca no modo discoteca! Toque na árvore para voltar ao normal.',
    done: 'Pisca-pisca normalzinho de novo! 🎄',
    can(room) {
      const tr = TREES[room];
      if (!tr || G().loc !== tr[0]) return null;
      const el = toyEl(room, tr[1]);
      const b = el && boxOf(el);
      if (!b || nearHide(room, b.x + b.width / 2, b.y + b.height / 2, 320)) return null;
      return { toy: tr[1], ax: b.x + b.width / 2, ay: FLOOR_Y, top: b.y, cx: b.x + b.width / 2, bot: b.y + b.height, lit: el.classList.contains('lights-on') };
    },
    paint(pk) {
      const el = toyEl(pk.room, pk.d.toy);
      if (el) el.classList.add('rs-disco', 'lights-on');
      const by = clamp(pk.d.top - 30, 20, 200);
      return `<g transform="translate(${pk.d.cx + 70} ${by})">${line0(-34)}${discoBallSVG()}</g>${noteSVG(pk.d.cx + 96, Math.min(pk.d.bot - 6, 520), 10)}${furTuftSVG(pk.d.cx - 70, Math.min(pk.d.bot, 524), 0.8)}`;
    },
    unpaint(pk) { const el = toyEl(pk.room, pk.d.toy); if (el) { el.classList.remove('rs-disco'); if (!pk.d.lit) el.classList.remove('lights-on'); } },
    hit: (pk, t) => !!t.closest(`.toy[data-toy="${pk.d.toy}"]`),
  };
  const line0 = (y) => `<path d="M0 ${y - 200} L0 ${y}" stroke="#9AA0AA" stroke-width="1.6"/>`;
  // 🧂 troca o açúcar por sal na barraca de chá da vó
  T.sal = {
    icon: '🧂', label: 'Sal',
    tip: '🧂 O Resmungo trocou o açúcar por SAL na barraca de chá! Toque na barraca para destrocar.',
    done: 'Açúcar de volta no pote! 🍬',
    can(room) {
      if (room !== 20 || G().loc !== 'silvana') return null;
      const el = toyEl(20, 'barraca');
      const b = el && boxOf(el);
      if (!b || nearHide(20, b.x + b.width / 2, b.y + b.height / 2, 280)) return null;
      return { ax: b.x + b.width / 2, ay: FLOOR_Y, jx: b.x + b.width * 0.5, jy: b.y + 10 };
    },
    paint(pk) { return `<g transform="translate(${pk.d.jx} ${pk.d.jy})"><g class="rs-pop">${saltJarSVG(false)}</g></g>${noteSVG(pk.d.jx - 70, pk.d.jy + 40, -8)}`; },
    hit: (pk, t) => !!t.closest('.toy[data-toy="barraca"]'),
  };
  // 🎹 desafina uma tecla do piano do quarto
  T.piano = {
    icon: '🎹', label: 'Piano',
    tip: '🎹 O Resmungo desafinou uma tecla do piano! Ache a tecla com o tufinho verde e toque nela.',
    done: 'Tecla afinadinha! 🎹',
    can(room) {
      if (room !== 3 || G().loc !== 'casa') return null;
      const rm = roomEl(3);
      const piano = rm && rm.querySelector('.piano');
      const b = piano && boxOf(piano);
      if (!b || nearHide(3, b.x + b.width / 2, b.y + b.height / 2, 260)) return null;
      const k = Math.floor(Math.random() * 8);
      const key = rm.querySelector(`.pkey[data-note="${k}"]`);
      const kb = key && boxOf(key);
      if (!kb) return null;
      return { k, kx: kb.x + kb.width / 2, ky: kb.y, ax: b.x + b.width / 2, ay: FLOOR_Y, nx: b.x + b.width + 40, ny: b.y + b.height + 34 };
    },
    paint(pk) { return `<g transform="translate(${pk.d.kx} ${pk.d.ky + 4})"><g class="rs-pop">${furTuftSVG(0, 0, 0.6)}</g></g>${noteSVG(pk.d.nx, Math.min(pk.d.ny, 520), 6)}`; },
    hit: (pk, t) => { const k = t.closest('.pkey'); return !!k && +k.dataset.note === pk.d.k; },
    onHit(pk) {
      playNote(PIANO[pk.d.k] * 1.06, 0, 0.5);
      playNote(PIANO[pk.d.k] * 0.94, 0.02, 0.5);
      api.play('nope');
      const pt = api.svgToClient(X(pk.room, pk.d.kx), pk.d.ky - 20);
      api.floatLabel('🎵 Fuéééén!', pt.x, pt.y);
    },
  };
  // 💀 ensina uma bobagem ao Ossinho (ela corrige)
  T.oss = {
    icon: '💀', label: 'Ossinho',
    tip: '💀 O Resmungo ensinou uma bobagem para o Ossinho! Toque nele para corrigir.',
    done: 'O Ossinho aprendeu o certo! 🎓',
    can(room) {
      if (G().loc !== 'vila' || !api.ossRoom || api.ossRoom() !== room) return null;
      if (api.ossBusy && api.ossBusy()) return null;
      const at = api.ossAt ? api.ossAt(room) : null;
      if (!at || nearHide(room, at[0], at[1] - 80, 300)) return null;
      return { ox: at[0], oy: at[1], ax: at[0] + 60, ay: FLOOR_Y, joke: pickOne(JOKES) };
    },
    paint(pk) { return `<g transform="translate(${pk.d.ox + 4} ${pk.d.oy - 196})"><g class="rs-pop rs-bob">${furTuftSVG(0, 0, 0.9)}</g></g>${noteSVG(pk.d.ox + 86, pk.d.oy + 8, 8)}`; },
    hit: (pk, t) => !!t.closest('.ossinho'),
    custom: true, // tocar não desfaz na hora: ela precisa corrigir o Ossinho
  };
  // ---------- v5.29: 12 travessuras novas (cada lugar que não tinha ganhou a sua; um toque desfaz) ----------
  const hitToys = (...names) => (pk, t) => !!t.closest(names.map((n) => `.toy[data-toy="${n}"]`).join(', '));
  const avgX = (list) => clamp(list.reduce((s, q) => s + q[0], 0) / list.length, 170, RW - 170);
  const hand = (x, y, size, txt, rot = 0) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="800" fill="${RES.furD}" font-family="Patrick Hand, Fredoka, sans-serif"${rot ? ` transform="rotate(${rot} ${x} ${y})"` : ''}>${txt}</text>`;
  // 🧻 enrola o banheiro de papel higiênico (pia, vaso, toalhas e o patinho da banheira)
  T.papel = {
    icon: '🧻', label: 'Papel higiênico',
    tip: '🧻 O Resmungo enrolou o banheiro de papel higiênico! Toque para desenrolar.',
    done: 'Banheiro desenrolado! 🧻✨',
    can(room) {
      if (room !== 2 || G().loc !== 'casa' || !toyEl(2, 'tp') || nearHide(2, 737, 300, 220)) return null;
      const parts = [['sink', 485, 250], ['toilet', 655, 300], ['towels', 880, 140], ['duck', 88, 270]].filter(([, x, y]) => !nearHide(2, x, y, 190)).map(([k]) => k);
      if (parts.length < 2) return null;
      return { parts, ax: 700, ay: FLOOR_Y };
    },
    paint(pk) {
      const P = {
        sink: tpStripSVG('M428 240 Q485 264 544 240') + tpStripSVG('M440 246 Q434 292 446 332') + tpStripSVG('M532 246 Q542 282 528 314'),
        toilet: tpStripSVG('M606 300 Q655 320 704 300') + tpStripSVG('M700 304 Q714 342 700 374') + tpStripSVG('M612 304 Q600 336 612 362'),
        towels: tpStripSVG('M790 106 Q835 124 880 106 Q930 126 980 106') + tpStripSVG('M842 112 Q848 162 836 204') + tpStripSVG('M934 114 Q928 152 940 190'),
        duck: tpStripSVG('M70 272 Q86 282 102 270', 6) + tpStripSVG('M98 274 Q122 302 112 334', 6),
      };
      return pk.d.parts.map((k, i) => `<g class="rs-pop" style="animation-delay:${i * 0.1}s">${P[k]}</g>`).join('') +
        tpStripSVG('M737 298 Q746 360 730 420 Q720 470 742 506') + tpStripSVG('M716 512 Q738 492 760 514 Q782 494 802 516') +
        furTuftSVG(790, 504, 0.7) + noteSVG(612, 478, -8);
    },
    hit: hitToys('tp', 'sink', 'flush', 'towel1', 'towel2', 'duck'),
  };
  // 👣 derruba a farinha da cozinha e sai pisando com as pantufas (pegadas branquinhas até a beirada)
  T.farinha = {
    icon: '👣', label: 'Farinha',
    tip: '👣 O Resmungo derrubou a farinha e saiu pisando com as pantufas! Toque para limpar.',
    done: 'Cozinha limpinha! ✨',
    can(room) {
      if (room !== 1 || G().loc !== 'casa' || !toyEl(1, 'flour') || nearHide(1, 250, 300, 240) || nearHide(1, 250, FLOOR_Y, 200)) return null;
      return { ax: 250, ay: FLOOR_Y };
    },
    paint(pk) {
      const dir = pk.edge != null && pk.edge > RW / 2 ? 1 : -1;
      let prints = '';
      for (let k = 0, x = 250 + dir * 64; k < 6 && x > 30 && x < RW - 30; k++, x += dir * 54) prints += flourPrintSVG(x, FLOOR_Y + 16 + (k % 2 ? 8 : -6), dir > 0 ? 0 : 180);
      return `<g class="rs-pop"><path d="M204 252 Q228 240 262 246 Q292 242 304 252 L304 257 L204 257 Z" fill="#FFFFFF"/>` +
        `<path d="M234 256 Q238 292 230 320 Q244 328 249 302 Q253 280 260 256 Z" fill="#FFFFFF"/>` +
        `<g transform="translate(250 514)">${snowPileSVG(86)}</g>${[[222, 492, 9], [272, 488, 7], [246, 482, 6]].map(([x, y, rr]) => `<circle cx="${x}" cy="${y}" r="${rr}" fill="#FFFFFF" opacity=".55"/>`).join('')}</g>` +
        prints + furTuftSVG(268, 508, 0.7);
    },
    hit: hitToys('flour'),
  };
  // 🧊 congela a torneira da cozinha (pingentes de gelo e um fiozinho de água congelado)
  T.torneira = {
    icon: '🧊', label: 'Torneira',
    tip: '🧊 O Resmungo congelou a torneira da cozinha! Toque para descongelar.',
    done: 'Plic, plic! Descongelou! 💧',
    can(room) {
      if (room !== 1 || G().loc !== 'casa' || !toyEl(1, 'faucet') || nearHide(1, 460, 240, 230)) return null;
      return { ax: 460, ay: FLOOR_Y };
    },
    paint() {
      return `<g class="rs-pop"><rect x="428" y="200" width="46" height="21" rx="8" fill="#D8F6FF" opacity=".9" stroke="${RES.iceD}" stroke-width="2"/>` +
        `<rect x="450" y="204" width="22" height="48" rx="7" fill="#D8F6FF" opacity=".8" stroke="${RES.iceD}" stroke-width="1.8"/>` +
        `<path d="M434 220 L449 220 L447 252 L436 252 Z" fill="#BFEFFF" stroke="${RES.iceD}" stroke-width="1.6"/>${iciclesSVG(449, 472, 221, 3, 18)}` +
        `<ellipse cx="462" cy="251" rx="44" ry="5" fill="#E2F8FF" stroke="${RES.iceD}" stroke-width="1.4"/>` +
        `<path d="M432 206 L440 204 M455 212 L455 238" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>` +
        `<path d="M480 196 L480 210 M473 203 L487 203 M414 214 L414 226 M408 220 L420 220" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" class="rs-glint"/></g>` +
        furTuftSVG(490, 216, 0.55) + noteSVG(548, 196, 8);
    },
    onHit() { api.play('splash'); },
    hit: hitToys('faucet'),
  };
  // 🔔 embrulha a guirlanda com meias para ela não fazer barulho (ele odeia barulho!)
  T.sininhos = {
    icon: '🔔', label: 'Guirlanda',
    tip: '🔔 O Resmungo embrulhou a guirlanda com meias para ela não fazer barulho! Toque para tirar.',
    done: 'Blém, blém! A guirlanda toca de novo! 🔔',
    can(room) {
      if (room !== 1 || G().loc !== 'casa' || !toyEl(1, 'wreath') || nearHide(1, 1010, 110, 220)) return null;
      return { ax: 980, ay: FLOOR_Y };
    },
    paint() {
      return [[988, 82, -24], [1034, 80, 20], [1012, 130, 4]].map(([x, y, rot], k) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(.9)"><g class="rs-pop" style="animation-delay:${k * 0.12}s">${sockSVG(k === 1 ? '#EFE6D2' : '#E8E2D6', k === 1 ? '#7FC8A9' : '#B58CF2')}</g></g>`).join('') +
        hand(1008, 172, 17, 'Shhh!', -6) + furTuftSVG(1048, 110, 0.6);
    },
    onHit() { api.play('jingle'); },
    hit: hitToys('wreath'),
  };
  // 🖥️ põe a cara dele quicando na tela do computador do escritório
  T.computador = {
    icon: '🖥️', label: 'Computador',
    tip: '🖥️ O Resmungo pôs a cara dele quicando na tela do computador! Toque no computador para desligar.',
    done: 'Computador normal de novo! 💻',
    can(room) {
      if (room !== 4 || G().loc !== 'casa' || !toyEl(4, 'monitorA') || nearHide(4, 832, 270, 230)) return null;
      return { ax: 832, ay: FLOOR_Y };
    },
    paint() { return `<g class="rs-pop">${screenBahSVG(794, 236, 76, 50)}</g>${furTuftSVG(880, 300, 0.6)}${noteSVG(748, 262, -8)}`; },
    onHit() { api.play('beep'); },
    hit: hitToys('monitorA'),
  };
  // 🧸 sobrancelhas de gelo e cachecol listrado nas pelúcias do quarto
  T.pelucias = {
    icon: '🧸', label: 'Pelúcias',
    tip: '🧸 O Resmungo deixou as pelúcias com sobrancelhas de gelo e cachecol igual ao dele! Toque para arrumar.',
    done: 'Pelúcias fofinhas de novo! 🧸',
    can(room) {
      if (room !== 3 || G().loc !== 'casa' || !toyEl(3, 'teddy') || nearHide(3, 486, 200, 200)) return null;
      return { ax: 486, ay: FLOOR_Y };
    },
    paint() {
      // e o cachecol comprido dele pendurado na prateleira (para dar para ver de longe)
      return `<g class="rs-pop">${scarfBitSVG('M404 226 Q470 246 562 226', 9)}${scarfBitSVG('M408 228 Q398 262 410 292', 8, 410, 296, 0)}${scarfBitSVG('M558 228 Q570 258 560 284', 8, 560, 288, 0)}</g>` +
        [[432, 185, 201, 22, 'teddy'], [462, 187, 201, 19, 'bunny'], [540, 191, 201, 22, 'penguin']].filter((q) => toyEl(3, q[4]))
          .map(([x, by, sy, w], k) => `<g class="rs-pop" style="animation-delay:${k * 0.1}s">${angryBrowsSVG(x, by, 4, 1.4)}${miniScarfSVG(x, sy, w, 1)}</g>`).join('') +
        furTuftSVG(500, 224, 0.5) + noteSVG(598, 186, 8);
    },
    hit: hitToys('teddy', 'bunny', 'penguin'),
  };
  // ❄️ uma nuvenzinha emburrada nevando em cima do sofá da sala
  T.nuvem = {
    icon: '❄️', label: 'Nuvem de neve',
    tip: '❄️ O Resmungo pôs uma nuvenzinha nevando em cima do sofá! Toque para desmanchar.',
    done: 'Nuvem desmanchada! ☁️✨',
    can(room) {
      if (room !== 0 || G().loc !== 'casa' || !toyEl(0, 'sofa') || nearHide(0, 980, 230, 250)) return null;
      return { ax: 960, ay: FLOOR_Y };
    },
    paint() {
      return `<g transform="translate(980 146)"><g class="rs-pop rs-bob">${snowCloudSVG(82)}</g></g>` +
        `<g transform="translate(936 235)">${snowPileSVG(58)}</g><g transform="translate(1034 235)">${snowPileSVG(42)}</g>${furTuftSVG(1004, 228, 0.5)}`;
    },
    hit: hitToys('sofa'),
  };
  // 🪞 escreve "Bah! — R." no espelho embaçado do sótão
  T.espelho = {
    icon: '🪞', label: 'Espelho',
    tip: '🪞 O Resmungo escreveu no espelho embaçado do sótão! Toque para limpar.',
    done: 'Espelho limpinho! ✨',
    can(room) {
      if (room !== 6 || G().loc !== 'casa' || !toyEl(6, 'mirror') || nearHide(6, 948, 300, 230)) return null;
      return { ax: 948, ay: FLOOR_Y };
    },
    paint() {
      return `<g class="rs-pop"><ellipse cx="948" cy="270" rx="33" ry="80" fill="#FFFFFF" opacity=".62"/>${hand(946, 246, 25, 'Bah!', -8)}${hand(956, 280, 15, '— R.')}` +
        `<path d="M930 304 L944 311 M966 304 L952 311 M937 330 Q948 321 959 330" fill="none" stroke="${RES.furD}" stroke-width="3" stroke-linecap="round" opacity=".85"/></g>${furTuftSVG(986, 352, 0.55)}`;
    },
    hit: hitToys('mirror'),
  };
  // ⛱️ "Bah! Calor demais!": um boneco de neve emburrado na praia (derretendo) e o cachecol dele no guarda-sol
  T.praia = {
    icon: '⛱️', label: 'Boneco na praia',
    tip: '⛱️ “Bah! Calor demais!” O Resmungo fez um boneco de neve emburrado na praia! Toque para derreter.',
    done: 'Derreteu! ☀️',
    can(room) {
      if (room !== 13 || G().loc !== 'praia') return null;
      // longe do baldinho azul (que abre) e do castelo de areia
      const spot = [[905, 508], [230, 508], [650, 522]].find(([x, y]) => !nearHide(13, x, y - 40, 210));
      if (!spot) return null;
      const pole = !!toyEl(13, 'umbrella') && !nearHide(13, 734, 330, 180);
      return { x: spot[0], y: spot[1], pole, ax: spot[0], ay: FLOOR_Y };
    },
    paint(pk) {
      return `<g transform="translate(${pk.d.x} ${pk.d.y})"><g class="rs-pop">${beachSnowmanSVG()}</g></g>` +
        (pk.d.pole ? `<g class="rs-pop" style="animation-delay:.15s">${miniScarfSVG(734, 318, 12, 1.6)}${miniScarfSVG(734, 336, 12, 1.6)}</g>` : '') +
        noteSVG(pk.d.x + 64, pk.d.y - 34, 8);
    },
    onHit() { api.play('splash'); },
    hit: (pk, t) => pk.d.pole && !!t.closest('.toy[data-toy="umbrella"]'),
  };
  // 🎃 sobrancelhas de gelo nas abóboras da praça da Vila (todas de cara brava)
  const VILA_PUMPKINS = [[90, 452, 1.1], [270, 470, 0.9], [990, 474, 1], [535, 378, 'big']];
  T.abobora = {
    icon: '🎃', label: 'Abóboras',
    tip: '🎃 O Resmungo deixou as abóboras da praça com cara de brava! Toque numa abóbora para arrumar.',
    done: 'Abóboras sorrindo de novo! 🎃',
    can(room) {
      if (room !== 7 || G().loc !== 'vila') return null;
      const list = VILA_PUMPKINS.filter(([x, y]) => !nearHide(7, x, y - 30, 190));
      if (list.length < 2) return null;
      return { list, ax: avgX(list), ay: FLOOR_Y };
    },
    paint(pk) {
      const [fx, fy] = pk.d.list[0];
      return pk.d.list.map(([x, y, s], k) => {
        const art = s === 'big'
          ? `${iceBrowSVG(484, 336, 520, 347, 7)}${iceBrowSVG(586, 336, 550, 347, 7)}<circle cx="535" cy="380" r="54" fill="#fff" fill-opacity="0"/>`
          : `<g transform="translate(${x} ${y}) scale(${s})">${iceBrowSVG(-14, -29, -3, -25, 3.6)}${iceBrowSVG(14, -29, 3, -25, 3.6)}<circle cx="0" cy="-18" r="24" fill="#fff" fill-opacity="0"/></g>`;
        return `<g class="rs-pop" style="animation-delay:${k * 0.1}s">${art}</g>`;
      }).join('') + furTuftSVG(fx + 30, fy - 4, 0.6) + noteSVG(clamp(fx + 70, 60, RW - 60), fy - 70, 8);
    },
  };
  // 🏭 prende a ponta do cachecol na esteira da Linha de Montagem (a esteira trava até ela soltar)
  T.esteira = {
    icon: '🏭', label: 'Esteira',
    tip: '🏭 O Resmungo prendeu a ponta do cachecol na esteira e ela travou! Toque no cachecol para soltar.',
    done: 'Esteira andando de novo! 🏭',
    can(room) {
      const es = api.esteira && api.esteira();
      if (room !== 25 || G().loc !== 'fabrica' || !es || es.travada) return null;
      const pl = api.player();
      const x = (pl ? pl.x - room * RW : RW / 2) < RW / 2 ? 760 : 340;
      return { x, y: es.y || 262, ax: x, ay: FLOOR_Y };
    },
    paint(pk) {
      const es = api.esteira && api.esteira();
      if (es) es.travar();
      return `<g transform="translate(${pk.d.x} ${pk.d.y + 4})"><g class="rs-pop">${stuckScarfSVG()}</g><rect x="-90" y="-60" width="130" height="90" fill="#fff" fill-opacity="0"/></g>${noteSVG(pk.d.x + 74, pk.d.y - 54, 8)}`;
    },
    unpaint() { const es = api.esteira && api.esteira(); if (es) es.destravar(); },
  };
  // 🦆 enche a piscina da vó Silvana de patinhos de borracha emburrados
  const POOL_DUCKS = [[300, 392], [366, 404], [432, 384], [500, 402], [562, 384], [704, 398], [744, 410]];
  T.patinhos = {
    icon: '🦆', label: 'Patinhos',
    tip: '🦆 O Resmungo encheu a piscina da vó de patinhos emburrados! Toque para recolher.',
    done: 'Patinhos recolhidos! 🦆',
    can(room) {
      if (room !== 21 || G().loc !== 'silvana') return null;
      const list = shuffle(POOL_DUCKS.filter(([x, y]) => !nearHide(21, x, y, 140))).slice(0, 5);
      if (list.length < 3) return null;
      return { list, ax: avgX(list), ay: FLOOR_Y };
    },
    paint(pk) {
      return pk.d.list.map(([x, y], k) => `<g transform="translate(${x} ${y})"><g class="rs-pop" style="animation-delay:${k * 0.1}s"><g class="rs-bob">${grumpyDuckSVG(k % 2 ? -1 : 1)}</g></g></g>`).join('') +
        furTuftSVG(812, 452, 0.6) + noteSVG(872, 444, 8);
    },
    onHit() { api.play('quack'); },
  };
  // 💚 depois do Natal (amigo): um presentinho do bem
  T.mimo = {
    icon: '💚', label: 'Presentinho', friendly: true,
    tip: '💚 O Resmungo deixou um presentinho! Toque para ver.',
    done: '',
    can(room) {
      const pl = api.player();
      const lo = room * RW;
      const base = pl ? clamp(pl.x - lo + (Math.random() < 0.5 ? -170 : 170), 120, RW - 120) : RW / 2;
      const opts = [base, RW - base, 300, 800].filter((x) => !nearHide(room, x, FLOOR_Y - 20, 260));
      if (!opts.length) return null;
      const x = opts[0];
      return { x, y: FLOOR_Y + 12, ax: x, ay: FLOOR_Y, k: pickOne(['cocoa', 'flake', 'heart']) };
    },
    paint(pk) {
      const art = pk.d.k === 'cocoa' ? cocoaSVG() : pk.d.k === 'flake' ? paperFlakeSVG() : iceHeartSVG();
      return `<g class="rs-mimo" transform="translate(${pk.d.x} ${pk.d.y})"><g class="rs-pop rs-bob">${art}</g></g>${noteSVG(pk.d.x + 48, pk.d.y - 4, 8)}`;
    },
  };
  const PRANK_IDS = ['meias', 'boneco', 'pinball', 'etiquetas', 'carvao', 'disco', 'sal', 'piano', 'oss',
    'papel', 'farinha', 'torneira', 'sininhos', 'computador', 'pelucias', 'nuvem', 'espelho', 'praia', 'abobora', 'esteira', 'patinhos'];

  // ======================= estado de agora (só desta vez que o jogo está aberto) =======================
  let active = []; // { id, type, room, loc, d, el, edge }
  let seq = 0;
  let peek = null; // { room, side, el, timer }
  let running = false; // ele está passando correndo
  let gameOn = false;
  let timer = 0;
  let enterAt = 0;
  let lastAt = 0;
  let recent = [];
  let camHidden = false;

  // ======================= v5.29: a magia de congelar (estrelinhas que a Charllotte dá depois da foto do dia) =======================
  // 3 estrelinhas por dia. Tocar nele correndo ou espiando gasta uma: ele vira estátua de gelo, a travessura que ele
  // acabou de fazer some e ele fica 3 minutos sem aprontar. No save só fica { day, used, told } e magicIntro.
  const MAGIC_N = 3;
  const FREEZE_MS = 3 * 60 * 1000; // 3 minutinhos (o dono pediu 3 min)
  let frozenUntil = 0;
  let runCtl = null; // ele correndo agora (dá para congelar)
  let lastPk = null; // a última travessura (some se ele for congelado logo depois)
  let magicForce = false; // modo dev: estrelinhas mesmo sem a foto do dia
  let magicHint = false; // a dica de como ganhar estrelinhas (uma vez por vez que abre o jogo)
  let laughedAt = 0;
  let telling = false;
  const magicToday = () => { const m = st().magic; return m && m.day === api.dayKey() ? m : null; };
  const magicOn = () => !isOff() && !!st().met && !friend() && (magicForce || (!!G().found && !!G().shot));
  const magicLeft = () => (magicOn() ? Math.max(0, MAGIC_N - ((magicToday() || {}).used || 0)) : 0);
  function magicEnsure() {
    let m = magicToday();
    if (!m) { m = { day: api.dayKey(), used: 0 }; st().magic = m; }
    return m;
  }
  function onMagic() {
    const m = magicEnsure();
    m.used = (m.used || 0) + 1;
    api.bumpStat('resCongelas');
    api.save();
    frozenUntil = Date.now() + FREEZE_MS;
    schedule(FREEZE_MS + 1500);
    const left = magicLeft();
    setTimeout(() => api.toast(left > 1 ? `❄️ Congelou! Faltam ${left} estrelinhas` : left === 1 ? '❄️ Congelou! Falta 1 estrelinha' : '❄️ Congelou! Acabaram as estrelinhas de hoje', 3400), 800);
  }
  // a Charllotte entrega as estrelinhas (na 1ª vez, com uma cartinha explicando; depois, um aviso)
  function tellMagic(tries = 0) {
    if (telling || !gameOn || magicLeft() <= 0) return;
    const m = magicEnsure();
    if (m.told) return;
    if (G().camera || (api.quiet && api.quiet()) || peek || running) { if (tries < 40) setTimeout(() => tellMagic(tries + 1), 3000); return; }
    m.told = true;
    api.play('magic');
    if (st().magicIntro) { api.save(); api.toast('✨ A Charllotte te deu 3 estrelinhas mágicas! Se o Resmungo aparecer, toque nele para congelar. ❄️', 4600); return; }
    st().magicIntro = Date.now();
    api.save();
    telling = true;
    api.openModal(api.letterHTML({
      title: '✨ Estrelinhas mágicas!',
      greet: `${api.nome()}!`,
      body: `<p>Toma: <b>3 estrelinhas mágicas</b> para hoje! ✨✨✨</p>
        <p>Quando o Resmungo aparecer <b>correndo</b> ou <b>espiando</b>, toque nele: ele vira uma <b>estátua de gelo</b> e fica 3 minutinhos sem aprontar! ❄️</p>
        <p>Amanhã, depois da nossa foto, tem mais. 😉</p>`,
      button: 'Obaaa! ✨',
    }), 'paper').then(() => { telling = false; });
  }
  const afterPhoto = () => setTimeout(() => tellMagic(), 5200);
  // tocou nele correndo
  function runTap() {
    if (!runCtl || runCtl.frozen) return;
    if (magicLeft() > 0) { runCtl.freeze(); return; }
    if (Date.now() - laughedAt < 1500) return;
    laughedAt = Date.now();
    api.play('laugh');
    api.speechAt(`Resmungo: ${st().magicIntro ? 'Bah! Sem pó de estrela não vale! Hihi!' : 'Hihihi! Não me pega!'}`, X(runCtl.room, clamp(runCtl.x, 200, RW - 260)), FLOOR_Y - 150, 34);
    if (!magicHint && st().met && !friend() && !isOff()) {
      magicHint = true;
      const t = magicOn() ? '✨ As estrelinhas mágicas de hoje acabaram! Amanhã a Charllotte dá mais.' : '✨ Ache a Charllotte de hoje e tire a foto: ela te dá estrelinhas mágicas para congelar o Resmungo!';
      setTimeout(() => api.toast(t, 4600), 900);
    }
  }
  // a estátua de gelo: parado uns segundos tremendo ("Brrr... Bah!"), o gelo quebra e ele sai correndo
  function freezeAt(room, x0, dir, say) {
    return new Promise((resolve) => {
      const L = layer(room);
      if (!L) { resolve(); return; }
      const x = clamp(x0, 130, RW - 210); // bem à vista (longe do menu dos cômodos, à direita)
      L.insertAdjacentHTML('beforeend', `<g class="rs-frozen" transform="translate(${x.toFixed(1)} ${FLOOR_Y}) scale(${(dir * SC).toFixed(2)} ${SC})"><g class="rs-pop">${frozenResSVG('caught')}</g></g>`);
      const el = L.lastElementChild;
      api.play('magic');
      setTimeout(() => api.play('cold'), 300);
      burstAt(room, x, FLOOR_Y - 110, ['❄️', '✨', '⭐'], 14);
      api.speechAt(`Resmungo: ${say}`, X(room, clamp(x + (x > RW / 2 ? -150 : 150), 200, RW - 260)), FLOOR_Y - 160, 34);
      setTimeout(() => {
        if (el.isConnected) el.remove();
        api.play('pop');
        burstAt(room, x, FLOOR_Y - 100, ['❄️', '💨', '🧊'], 12);
        runOff(room, x, x < RW / 2 ? -90 : RW + 90).then(resolve);
      }, 3600);
    });
  }
  // ele sai correndo (tremendo de frio) da posição x0 até a beirada
  function runOff(room, x0, edge) {
    return new Promise((resolve) => {
      const L = layer(room);
      if (!L) { resolve(); return; }
      L.insertAdjacentHTML('beforeend', `<g class="rs-run" pointer-events="none"><g>${resmungoSVG('caught', { run: true })}</g></g>`);
      const g = L.lastElementChild;
      const pos = g.firstElementChild;
      const t0 = performance.now();
      const dir = edge > x0 ? 1 : -1;
      const step = () => {
        if (!g.isConnected) { resolve(); return; }
        const k = Math.min(1, (performance.now() - t0) / 800);
        const x = x0 + (edge - x0) * k * k;
        pos.setAttribute('transform', `translate(${x.toFixed(1)} ${(FLOOR_Y - Math.abs(Math.sin(k * 18)) * 6).toFixed(1)}) scale(${(dir * SC).toFixed(2)} ${SC})`);
        if (k < 1) setTimeout(step, 33);
        else { g.remove(); resolve(); }
      };
      step();
    });
  }

  function paintOne(pk) {
    const L = layer(pk.room);
    if (!L) return;
    if (pk.el && pk.el.isConnected) pk.el.remove();
    const html = T[pk.type].paint(pk) + (pk.edge != null && !T[pk.type].friendly ? printsTo(pk.edge, pk.d.ax) : '');
    L.insertAdjacentHTML('beforeend', `<g class="rs-prank${T[pk.type].friendly ? ' rs-mimo' : ''}" data-pk="${pk.id}">${html}</g>`);
    pk.el = L.lastElementChild;
  }
  function unpaintOne(pk) {
    if (T[pk.type].unpaint) T[pk.type].unpaint(pk);
    if (pk.el && pk.el.isConnected) pk.el.remove();
    pk.el = null;
  }
  // a cena foi montada de novo (buildScene): desenha de novo o que está aprontado
  function setup() {
    peek = null;
    running = false;
    runCtl = null;
    if (camHidden) return;
    active.forEach((pk) => { pk.el = null; paintOne(pk); });
    placeLetter();
  }

  // ======================= quando ele apronta =======================
  const MAX_ACTIVE = 3;
  function canPrankNow(force) {
    const g = G();
    if (!gameOn || running || isOff() || g.camera) return false;
    if (api.quiet && api.quiet()) return false;
    const pl = api.player();
    if (!pl || ['act', 'carried', 'fall'].includes(pl.mode)) return false;
    if (force) return true;
    if (Date.now() < frozenUntil) return false; // v5.29: congelado pela magia (3 minutos)
    if (christmasNight() && !friend()) return false;
    // a primeira vez é só depois de achar a Charllotte do dia (para a apresentação não atrapalhar a caça)
    if (!st().met && (!g.found || (g.foundAt && Date.now() - g.foundAt < 20000))) return false;
    if (friend()) return st().mimoDay !== api.dayKey() && !active.some((a) => a.type === 'mimo');
    return active.filter((a) => !T[a.type].friendly).length < MAX_ACTIVE;
  }
  function chooseType(room, only) {
    const pool = only ? [only] : friend() ? ['mimo'] : shuffle(PRANK_IDS).sort((a, b) => recent.indexOf(a) - recent.indexOf(b));
    for (const id of pool) {
      if (active.some((a) => a.type === id && (a.room === room || id !== 'disco'))) continue;
      const d = T[id].can(room);
      if (d) return { id, d };
    }
    return null;
  }
  // de que beirada ele vem correndo (sem passar na frente da Charllotte)
  function pickEdge(room, ax) {
    const f = hideAt(room);
    const pl = api.player();
    const px = pl ? pl.x - room * RW : RW / 2;
    const ok = [-80, RW + 80].filter((edge) => {
      if (!f) return true;
      const lo = Math.min(edge, ax) - 160;
      const hi = Math.max(edge, ax) + 160;
      return !(f.x > lo && f.x < hi);
    });
    if (!ok.length) return null;
    return ok.sort((a, b) => Math.abs(b - px) - Math.abs(a - px))[0];
  }
  async function doPrank({ force = false, only = null } = {}) {
    if (!canPrankNow(force)) return false;
    const room = G().room;
    const ch = chooseType(room, only);
    if (!ch) return false;
    const edge = pickEdge(room, ch.d.ax);
    api.closeBubble();
    const pk = { id: ++seq, type: ch.id, room, loc: G().loc, d: ch.d, el: null, edge };
    recent = [ch.id, ...recent.filter((x) => x !== ch.id)].slice(0, 5);
    lastAt = Date.now();
    const friendly = !!T[ch.id].friendly;
    if (!friendly) lastPk = pk;
    await dash(room, ch.d.ax, edge, () => {
      active.push(pk);
      paintOne(pk);
      api.play(friendly ? 'sparkle' : 'puff');
      burstAt(room, ch.d.ax, ch.d.ay - 60, friendly ? ['💚', '✨', '❄️'] : ['💚', '✨'], 8);
      if (!friendly) api.bumpStat('resFeitas');
    }, friendly, friendly ? null : (made) => {
      // v5.29: congelado correndo. Se a travessura já tinha sido feita, ela some junto
      onMagic();
      if (made && active.includes(pk)) undo(pk);
      setTimeout(() => sayHead('Congelei o Resmungo! ❄️😄'), 1200);
    });
    if (!active.includes(pk)) return false;
    if (friendly) { st().mimoDay = api.dayKey(); api.save(); }
    // a reação dela (e a dica, nas primeiras vezes de cada travessura)
    setTimeout(() => {
      if (!gameOn || G().camera) return;
      sayHead(friendly ? 'Ué? O Resmungo deixou alguma coisa ali... 💚' : pickOne(KID_LINES));
    }, 500);
    const seen = st().seen || (st().seen = {});
    if (!st().met) setTimeout(() => intro(), 1400);
    else if ((seen[ch.id] || 0) < 2) setTimeout(() => { if (!G().camera) api.toast(T[ch.id].tip, 4200); }, 1700);
    seen[ch.id] = (seen[ch.id] || 0) + 1;
    api.save();
    // depois ele fica espiando escondido, com a ponta do cachecol aparecendo
    setTimeout(() => startPeek(room), st().met ? 2600 : 9000);
    return true;
  }
  // ele passa correndo da beirada até a travessura e volta (com a risadinha)
  // v5.29: onFreeze = dá para tocar nele correndo; com estrelinha mágica ele congela (onFreeze(made): a travessura já tinha sido feita?)
  function dash(room, ax, edge, onMid, friendly, onFreeze = null) {
    return new Promise((resolve) => {
      const L = layer(room);
      if (!L || edge == null) { onMid(); resolve(); return; }
      running = true;
      // a área de toque é bem maior do que ele (ele é rápido!)
      L.insertAdjacentHTML('beforeend', `<g class="rs-run"${onFreeze ? '' : ' pointer-events="none"'}><g><g pointer-events="none">${resmungoSVG(friendly ? 'happy' : 'laugh', { run: true })}</g>` +
        `${onFreeze ? '<rect x="-160" y="-270" width="320" height="300" fill="#fff" fill-opacity="0"/>' : ''}</g></g>`);
      const g = L.lastElementChild;
      const pos = g.firstElementChild;
      const t0 = performance.now();
      const GO = 900;
      const STOP = 700;
      const BACK = 900;
      let mid = false;
      let said = false;
      let x = edge;
      let dir = 1;
      api.play('whoosh');
      const tx = clamp(ax + (edge < 0 ? -60 : 60), 90, RW - 90);
      const ctl = { room, x, frozen: false };
      const done = () => { running = false; if (runCtl === ctl) runCtl = null; resolve(); };
      if (onFreeze) {
        ctl.freeze = () => {
          if (ctl.frozen) return;
          ctl.frozen = true;
          const made = mid;
          mid = true; // a travessura não acontece mais
          if (runCtl === ctl) runCtl = null;
          g.remove();
          onFreeze(made);
          freezeAt(room, x, dir, 'Brrr... Bah! Congelei!').then(done);
        };
        runCtl = ctl;
      }
      const step = () => {
        if (ctl.frozen) return;
        const t = performance.now() - t0;
        if (!g.isConnected) { if (!mid) { mid = true; onMid(); } done(); return; }
        if (t < GO) { const k = t / GO; x = edge + (tx - edge) * (1 - (1 - k) * (1 - k)); dir = tx > edge ? 1 : -1; } else if (t < GO + STOP) {
          x = tx; dir = ax > tx ? 1 : -1;
          if (!mid) { mid = true; onMid(); api.play('laugh'); }
          if (!said && t > GO + 120) { said = true; api.speechAt(`Resmungo: ${friendly ? 'Bah... é pra você. Não conta pra ninguém!' : pickOne(RES_LINES)}`, X(room, Math.min(Math.max(tx, 200), RW - 260)), FLOOR_Y - 150, 34); }
        } else { const k = Math.min(1, (t - GO - STOP) / BACK); x = tx + (edge - tx) * k * k; dir = edge > tx ? 1 : -1; }
        ctl.x = x;
        const bob = Math.abs(Math.sin(t / 70)) * -8;
        pos.setAttribute('transform', `translate(${x.toFixed(1)} ${(FLOOR_Y + bob).toFixed(1)}) scale(${(dir * SC).toFixed(2)} ${SC})`);
        if (t < GO + STOP + BACK) setTimeout(step, 33);
        else { g.remove(); done(); }
      };
      step();
    });
  }

  // ======================= desfazer =======================
  function undo(pk, { byTap = true, silent = false } = {}) {
    if (!active.includes(pk)) return;
    active = active.filter((a) => a !== pk);
    unpaintOne(pk);
    if (silent) return;
    const room = pk.room;
    api.play(T[pk.type].friendly ? 'sparkle' : 'clean');
    burstAt(room, pk.d.ax, pk.d.ay - 70, ['✨', '⭐', '💫'], 10);
    if (T[pk.type].done) { const pt = api.svgToClient(X(room, pk.d.ax), pk.d.ay - 110); api.floatLabel(T[pk.type].done, pt.x, pt.y); }
    if (byTap && !T[pk.type].friendly) api.bumpStat('resDesfeitas');
  }
  // tirar sem contar (a cena daquele objeto mudou: árvore enfeitada de novo, boneco vestido de novo...)
  function drop(types, room = null) {
    active.filter((a) => types.includes(a.type) && (room == null || a.room === room)).forEach((a) => undo(a, { silent: true }));
  }

  // ======================= o Ossinho corrige a bobagem =======================
  let ossTalking = false;
  function ossJoke(pk) {
    if (ossTalking) return;
    ossTalking = true;
    const j = pk.d.joke;
    const sx = X(pk.room, pk.d.ox);
    const sy = pk.d.oy - 125;
    api.play('bones');
    api.speechAt(`Ossinho: O Resmungo me disse que ${j.bob}! É verdade? 🤔`, sx, sy, 44);
    if (api.speak) api.speak(`O Resmungo me disse que ${j.bob}! É verdade?`, 'oss');
    const ask = () => {
      const opts = shuffle([{ id: 'ok', icon: j.ok[0], label: j.ok[1] }, { id: 'no', icon: j.no[0], label: j.no[1] }]);
      // as respostas ao lado do Ossinho (do lado mais livre), para não tampar a fala dele
      const bx = pk.d.ox > RW / 2 ? sx - 210 : sx + 210;
      api.bubbleAt(opts, bx, pk.d.oy - 20, (id) => {
        if (id === 'ok') {
          api.play('reward');
          api.speechAt(`Ossinho: Ahhh! ${j.ok[1]}! O Resmungo me enganou de novo! Bah, Resmungo! Obrigado, ${api.nome()}! 🎃`, sx, sy, 44);
          ossTalking = false;
          undo(pk);
        } else {
          api.play('boing');
          api.speechAt(`Ossinho: Hmm... ${j.q} Acho que não é isso não! Pensa de novo? 🤔`, sx, sy, 44);
          setTimeout(ask, 1600);
        }
      });
      setTimeout(() => { ossTalking = false; }, 8000);
    };
    setTimeout(ask, 1300);
  }

  // ======================= espiando escondido e o flagra =======================
  function startPeek(room, tries = 0) {
    if (peek || !gameOn || G().camera || G().room !== room || isOff()) return;
    // com uma janela aberta (a apresentação, um minijogo) ele espera para espiar depois
    if (api.quiet && api.quiet()) { if (tries < 30) setTimeout(() => startPeek(room, tries + 1), 2000); return; }
    const L = layer(room);
    if (!L) return;
    const pl = api.player();
    const px = pl ? pl.x - room * RW : RW / 2;
    const sides = ['L', 'R'].filter((s) => !nearHide(room, s === 'L' ? 70 : RW - 70, FLOOR_Y - 40, 330)).sort((a, b) => Math.abs((b === 'L' ? 0 : RW) - px) - Math.abs((a === 'L' ? 0 : RW) - px));
    if (!sides.length) return;
    const side = sides[0];
    // meio corpo para dentro do cômodo (o resto some atrás da parede) e a ponta do cachecol bem à vista no chão
    const x = side === 'L' ? 34 : RW - 34;
    const dir = side === 'L' ? 1 : -1;
    L.insertAdjacentHTML('beforeend', `<g class="rs-peek" data-side="${side}"><g clip-path="url(#rsclip${room})"><g transform="translate(${x} ${FLOOR_Y + 6}) scale(${dir} 1)"><g class="rs-peeky"><g transform="scale(${SC})">${resmungoSVG('peek', { tail: false })}</g></g></g></g>` +
      `<g transform="translate(${x + dir * 100} ${FLOOR_Y + 18}) scale(${dir} 1)"><g class="rs-tipw">${scarfTipSVG()}</g></g>` +
      `<rect x="${side === 'L' ? 0 : RW - 170}" y="${FLOOR_Y - 150}" width="170" height="190" fill="#fff" fill-opacity="0"/></g>`);
    const el = L.lastElementChild;
    peek = { room, side, el, timer: setTimeout(() => endPeek(true), 28000) };
  }
  function endPeek(quietly) {
    if (!peek) return;
    clearTimeout(peek.timer);
    if (peek.el && peek.el.isConnected) peek.el.remove();
    if (!quietly) api.play('laugh');
    peek = null;
  }
  // freeze (v5.29): com estrelinha mágica, o flagra também congela ele (e a última travessura dele some)
  function caught(freeze = false) {
    if (!peek) return;
    const { room, side } = peek;
    endPeek(true);
    const L = layer(room);
    if (!L) return;
    const x = side === 'L' ? 90 : RW - 90;
    const dir = side === 'L' ? 1 : -1;
    if (freeze) {
      api.bumpStat('resFlagras');
      onMagic();
      if (lastPk && lastPk.room === room && active.includes(lastPk)) undo(lastPk);
      running = true;
      freezeAt(room, x + dir * 30, dir, 'Bah! Me pegou... e me congelou! Brrr!').then(() => { running = false; });
      setTimeout(() => sayHead('Te peguei e te congelei, Resmungo! ❄️😄'), 1300);
      return;
    }
    L.insertAdjacentHTML('beforeend', `<g class="rs-caught" pointer-events="none" transform="translate(${x} ${FLOOR_Y + 6}) scale(${dir * SC} ${SC})"><g class="rs-pop">${resmungoSVG('caught')}</g></g>`);
    const el = L.lastElementChild;
    api.play('scare');
    burstAt(room, x, FLOOR_Y - 120, ['💚', '❗', '✨'], 10);
    api.speechAt(`Resmungo: ${pickOne(CAUGHT_LINES)}`, X(room, x + dir * 130), FLOOR_Y - 150, 34); // o balão mais para dentro (fora do menu dos cômodos)
    api.bumpStat('resFlagras');
    setTimeout(() => sayHead('Te peguei, Resmungo! 😄'), 1300);
    setTimeout(() => {
      if (!el.isConnected) return;
      el.remove();
      dash(room, x, side === 'L' ? -80 : RW + 80, () => {}, false);
    }, 2200);
  }

  // ======================= toques =======================
  function tap(target) {
    if (!target || !target.closest || G().camera) return false;
    if (target.closest('.rs-frozen')) { api.play('cold'); return true; }
    if (target.closest('.rs-run')) { runTap(); return true; }
    if (target.closest('.rs-peek')) { caught(magicLeft() > 0); return true; }
    if (target.closest('.rs-ltip, .rs-lspot')) { letterFlow(); return true; }
    const pel = target.closest('.rs-prank');
    const here = active.filter((a) => a.room === G().room && a.loc === G().loc);
    const pk = (pel && active.find((a) => a.id === +pel.dataset.pk)) || here.find((a) => T[a.type].hit && T[a.type].hit(a, target));
    if (!pk) return false;
    if (T[pk.type].custom) { ossJoke(pk); return true; }
    if (T[pk.type].onHit) T[pk.type].onHit(pk);
    if (T[pk.type].friendly) mimoTap(pk);
    undo(pk);
    return true;
  }
  function mimoTap(pk) {
    const pt = api.svgToClient(X(pk.room, pk.d.x), pk.d.y - 80);
    const what = { cocoa: 'um chocolate quente', flake: 'um floco de neve de papel', heart: 'um coração de gelo' }[pk.d.k];
    api.toast(`💚 Bilhete: <b>“Pra você, ${api.nome()}: ${what}. Bah. — R.”</b>`, 4200);
    api.floatLabel('Obrigada, Resmungo! 💚', pt.x, pt.y);
    api.bumpStat('resMimos');
  }

  // ======================= apresentação (a primeira travessura) =======================
  // again: mostra de novo (pelo botão das Novidades), sem contar como a primeira vez
  async function intro(again = false) {
    if (st().met && !again) return;
    if (!st().met) { st().met = Date.now(); api.save(); }
    await api.openModal(api.letterHTML({
      title: '😾 Quem é o Resmungo?',
      greet: `Psiu, ${api.nome()}!`,
      body: `<p>Você viu aquela bola verde passando correndo? É o <b>Resmungo</b>! Ele mora numa caverna de gelo atrás da Fábrica de Brinquedos do Polo Norte.</p>
        <p>Ele é rabugento e vive dizendo: <b>“Bah! Natal é barulhento demais!”</b> 🙉 Por isso adora aprontar travessuras...</p>
        <p>Mas é tudo de mentirinha: <b>um toque desfaz</b>! Procure o pelo verde, as pegadas de chinelo e o bilhete “Bah! — R.”.</p>
        <p>E depois de aprontar, ele fica espiando escondido. Se vir a <b>pontinha do cachecol listrado</b>, toque nele! 🧣</p>`,
      button: 'Vou ficar de olho! 👀',
      face: `<div class="mini-face">${resmungoPortrait('grumpy')}</div>`,
    }), 'paper');
  }

  // ======================= o arco: a cartinha perdida e o brinquedo dele =======================
  // onde a pontinha da carta aparece: no tubo do Correio da Fábrica (setLetterSpot, quando a Fábrica chegar)
  // ou, enquanto isso, presa na caixa de cartas para o Papai Noel da sala (longe da Charllotte do dia)
  let letterSpot = null; // { loc, room, x, y }
  function setLetterSpot(sp) { letterSpot = sp; placeLetter(); }
  const HOME_SPOTS = [[598, 298], [905, 352]]; // a boquinha da caixa de cartas e, se ela estiver escondida ali, o sofá
  function spotNow() {
    if (letterSpot) return letterSpot;
    const sp = HOME_SPOTS.find(([x, y]) => !nearHide(0, x, y, 200));
    return sp ? { loc: 'casa', room: 0, x: sp[0], y: sp[1] } : null;
  }
  const letterWaiting = () => !isOff() && !!st().met && !st().carta && letterTime();
  function placeLetter() {
    api.svg.querySelectorAll('.rs-lspot').forEach((el) => el.remove());
    const sp = spotNow();
    if (!sp || !letterWaiting() || camHidden) return;
    const L = layer(sp.room);
    if (L) L.insertAdjacentHTML('beforeend', `<g class="rs-lspot" transform="translate(${sp.x} ${sp.y})">${letterTipSVG()}<rect x="-30" y="-24" width="60" height="44" fill="#fff" fill-opacity="0"/></g>`);
    const g = L && L.lastElementChild;
    if (g) g.firstElementChild.classList.add('rs-ltip');
  }
  async function letterFlow() {
    api.closeBubble();
    api.play('page');
    await api.openModal(api.letterHTML({
      title: '💌 Uma cartinha perdida!',
      greet: 'Querido Papai Noel,',
      body: `<div class="rs-letter"><p>Eu moro numa caverna de gelo atrás da Fábrica. Aqui faz muito barulho: tec-tec-tec, plim-plim, piuí... o mês inteiro!</p>
        <p>De Natal, eu queria uma <b>caixinha de música que toca bem baixinho</b>, só para mim.</p>
        <p>E queria que alguém lesse a minha cartinha.</p><p class="rs-sig">Resmunguinho 💚</p></div>`,
      sign: '',
      button: 'Coitadinho... 💚',
      face: `<div class="mini-face">${resmungoPortrait('sad')}</div>`,
    }), 'paper');
    if (!st().carta) { st().carta = Date.now(); api.save(); }
    placeLetter();
    const now = finalTime();
    await api.openModal(api.letterHTML({
      title: '🎁 Missão da Elfa-Chefe!',
      greet: `${api.nome()}!`,
      body: `<p>Essa cartinha ficou presa ${letterSpot ? 'no tubo do Correio da Fábrica' : 'no fundinho da caixa de cartas do Papai Noel'} por muitos e muitos anos... e ninguém nunca respondeu! Por isso o Resmungo ficou tão rabugento. 😢</p>
        <p>${now ? 'Já sei! Vamos montar a <b>caixinha de música</b> dele agora, na esteira da Fábrica. Você é a Elfa-Chefe: só você consegue! 🎁' : 'Já sei! No <b>dia 24</b>, vamos montar a <b>caixinha de música</b> dele na esteira da Fábrica. Você é a Elfa-Chefe: só você consegue! 🎁'}</p>`,
      button: now ? 'Vamos montar! 🎁' : 'Combinado! 🎁',
    }), 'paper');
    if (now) finalFlow();
  }
  const finalWaiting = () => !isOff() && !!st().carta && !st().final && finalTime();
  let invited = false; // convite do dia 24 (uma vez por vez que abre o jogo)
  let hinted = false;
  async function inviteFinal() {
    await api.openModal(api.letterHTML({
      title: '🎁 Hoje é o grande dia!',
      greet: `${api.nome()}!`,
      body: '<p>Lembra da cartinha perdida do Resmungo? Chegou a hora de montar a <b>caixinha de música</b> dele, na esteira da Fábrica! 🎶</p><p>Você é a Elfa-Chefe: só você consegue! 🎁</p>',
      button: 'Vamos montar! 🎁',
      face: `<div class="mini-face">${resmungoPortrait('sad')}</div>`,
    }), 'paper');
    finalFlow();
  }

  // o final: ela monta a caixinha de música na esteira, ele se emociona, devolve tudo e ajuda a carregar o saco do trenó
  function finalFlow({ force = false } = {}) {
    if (!force && !finalWaiting()) return Promise.resolve(false);
    if (document.querySelector('.trip.resfinal')) return Promise.resolve(false);
    return new Promise((resolve) => {
      const parts = { base: false, dancer: false, crank: false };
      let step = 'build';
      let boxX = -40;
      let mood = 'grumpy';
      let sack = false;
      let spin = 0;
      let spinT = 0;
      const el = document.createElement('div');
      el.className = 'trip resfinal';
      el.innerHTML = `<div class="rf-wrap"><div class="rf-stage"><svg viewBox="-200 -230 400 260" preserveAspectRatio="xMidYMid meet"><g class="rf-scene"></g></svg></div>
        <div class="rf-side"><h2>🎁 O brinquedo do Resmungo</h2><div class="rf-say"></div><div class="rf-parts"></div><button class="big-btn red rf-next"></button></div></div>`;
      document.getElementById('app').appendChild(el);
      const $ = (s) => el.querySelector(s);
      const say = (t) => { $('.rf-say').innerHTML = t; };
      function draw() {
        const resX = 150;
        $('.rf-scene').innerHTML = `<g transform="translate(-50 0)">${beltSVG(260)}</g>` +
          `<g transform="translate(${boxX} 0)">${musicBoxSVG(parts, spin)}</g>` +
          // o saco do trenó nas costas dele (desenhado antes, para ficar atrás)
          (sack ? `<g transform="translate(${resX - 8} -112) scale(.8)">${sackSVG()}</g>` : '') +
          `<g transform="translate(${resX} 8) scale(${-0.6} .6)">${resmungoSVG(mood, { tail: false })}</g>` +
          `<text x="-180" y="-200" font-size="16" fill="#FFE9A8">🏭 Fábrica de Brinquedos</text>`;
      }
      function partsUI() {
        const P = [['base', 'Base de gelo', { base: true }], ['dancer', 'Floquinho bailarino', { dancer: true }], ['crank', 'Manivela', { crank: true }]];
        $('.rf-parts').innerHTML = P.map(([id, label, show]) => `<button data-part="${id}" class="${parts[id] ? 'done' : ''}"><svg viewBox="-60 -70 130 80">${musicBoxSVG(show)}</svg>${label}</button>`).join('');
        el.querySelectorAll('[data-part]').forEach((b) => b.addEventListener('click', () => {
          const id = b.dataset.part;
          if (parts[id] || (id !== 'base' && !parts.base)) { if (!parts.base) { api.play('boing'); say('Primeiro a <b>base de gelo</b>, Chefe! 🧊'); } return; }
          parts[id] = true;
          api.play('pop');
          draw();
          partsUI();
          if (parts.base && parts.dancer && parts.crank) { say('Pronto! Agora vamos <b>testar</b>... bem baixinho! 🤫'); next('🎵 Testar', test); }
          else say(id === 'base' ? 'Isso! Agora o <b>floquinho bailarino</b> e a <b>manivela</b>! ❄️' : 'Muito bem, Chefe! Falta pouco! ✨');
        }));
      }
      function next(label, fn) {
        const b = $('.rf-next');
        b.textContent = label;
        b.classList.toggle('hidden', !label);
        b.onclick = () => { api.play('tap'); fn(); };
      }
      function test() {
        next('', null);
        const notes = [0, 0, 4, 4, 5, 5, 4];
        notes.forEach((n, k) => setTimeout(() => playNote(PIANO[n] * 2, 0, 0.45), k * 420));
        clearInterval(spinT);
        spinT = setInterval(() => { spin += 0.5; draw(); }, 60);
        say('🎵 Plim... plim... plim... (bem baixinho)');
        setTimeout(() => { mood = 'caught'; draw(); say('Resmungo: Hã?! Esse som... é BAIXINHO! 👂'); }, 1800);
        setTimeout(() => next('🎁 Entregar para o Resmungo', give), 3200);
      }
      function give() {
        next('', null);
        api.play('whoosh');
        const t0 = performance.now();
        const go = () => {
          const k = Math.min(1, (performance.now() - t0) / 1400);
          boxX = -40 + 100 * k;
          draw();
          if (k < 1) setTimeout(go, 33);
          else {
            mood = 'sad';
            draw();
            api.play('gift');
            say('Resmungo: Snif... é a caixinha de música que eu pedi quando era pequenininho! Ninguém nunca tinha respondido a minha cartinha... 💚');
            next('Feliz Natal, Resmungo! 💚', back);
          }
        };
        go();
      }
      function back() {
        mood = 'happy';
        draw();
        api.play('reward');
        say('Resmungo: Tá bom, tá bom... eu devolvo tudo! As meias, a cenoura do boneco, o açúcar da vovó, o papel higiênico, os patinhos... e conserto o piano! 🎹');
        next('E agora? 🛷', carry);
      }
      function carry() {
        sack = true;
        draw();
        api.play('jingle');
        say('Resmungo: E esse saco do trenó? Pesadíssimo! Bah! Deixa que eu carrego, Chefe! 💪🛷');
        next('Obrigada, Resmungo! 💚', end);
      }
      function end() {
        say(`Resmungo: Feliz Natal, Chefe ${api.nome()}! Mas fala baixinho, tá? 💚`);
        next('Fechar', close);
      }
      function close() {
        clearInterval(spinT);
        el.classList.add('bye');
        setTimeout(() => el.remove(), 450);
        // ele devolve tudo o que aprontou
        active.filter((a) => !T[a.type].friendly).forEach((a) => undo(a, { byTap: false, silent: true }));
        endPeek(true);
        if (!st().final) {
          st().final = Date.now();
          api.save();
          api.bumpStat('resAmigo');
        }
        setTimeout(() => api.toast('💚 Agora o Resmungo é seu amigo! Depois do Natal ele vai morar pertinho da Fábrica.', 4600), 600);
        resolve(true);
      }
      say('Resmungo: Bah! O que você quer, Chefe? Aqui é barulhento demais! 😾<br><small>Monte a caixinha de música na esteira: toque nas peças!</small>');
      draw();
      partsUI();
      next('', null);
    });
  }

  // ======================= agenda (5B: todo dia, em todo lugar, várias vezes por dia) =======================
  function schedule(ms) {
    clearTimeout(timer);
    if (gameOn) timer = setTimeout(tick, ms);
  }
  async function tick() {
    if (!gameOn) return;
    // do dia 24 em diante: a carta já foi achada antes? chama para montar o brinquedo dele (só depois de achar a Charllotte do dia)
    // e, de 22/12 em diante, avisa uma vez que tem uma cartinha velhinha na caixa de cartas
    const g = G();
    const free = g.found && (!g.foundAt || Date.now() - g.foundAt > 20000) && !g.camera && !(api.quiet && api.quiet());
    if (free && !invited && finalWaiting()) { invited = true; inviteFinal(); schedule(30000); return; }
    if (free && !hinted && letterWaiting() && (letterSpot || g.loc === 'casa')) { hinted = true; api.toast(letterHint(), 4600); }
    // v5.29: as estrelinhas mágicas do dia (se a foto já foi tirada) e os 3 minutos de congelado
    if (free && magicLeft() > 0 && !(magicToday() || {}).told) tellMagic();
    if (Date.now() < frozenUntil) { schedule(frozenUntil - Date.now() + 1000); return; }
    // no mínimo 90 s entre uma travessura e outra (contando as do modo dev e das Novidades), e nunca enquanto ele espia
    const gap = Date.now() - lastAt;
    if (gap < 90000) { schedule(90000 - gap + 500); return; }
    if (peek || !canPrankNow(false)) { schedule(8000); return; }
    const ok = await doPrank();
    schedule(ok ? 100000 + Math.random() * 90000 : 9000);
  }
  function start() {
    gameOn = true;
    enterAt = Date.now();
    const since = Date.now() - lastAt;
    schedule(Math.max(40000 + Math.random() * 30000, 90000 - since, frozenUntil - Date.now() + 1000));
    setTimeout(() => tellMagic(), 7000);
  }
  function stop() {
    gameOn = false;
    clearTimeout(timer);
    endPeek(true);
    runCtl = null;
  }
  // câmera aberta: some tudo dele (e volta igualzinho quando fechar)
  function camera(on) {
    if (on) {
      camHidden = true;
      endPeek(true);
      active.forEach((pk) => unpaintOne(pk));
      api.svg.querySelectorAll('.rs-layer').forEach((g) => g.setAttribute('display', 'none'));
    } else {
      camHidden = false;
      api.svg.querySelectorAll('.rs-layer').forEach((g) => g.removeAttribute('display'));
      active.forEach((pk) => paintOne(pk));
      placeLetter();
    }
  }

  // ======================= barraca de chá, bike e Área dos pais =======================
  const known = () => !isOff() && !!st().met;
  // no dia 24 (ou depois que vira amigo) ele finalmente diz que estava bom
  const teaGood = () => finalTime() || friend();
  let bikeForce = false;
  function bikeRes() {
    if (bikeForce) { bikeForce = false; return true; }
    return known() && !friend() && !christmasNight() && Math.random() < 0.55;
  }
  function bikeDone(n) {
    if (!n) return;
    api.state.stats.resBolinhas = (api.state.stats.resBolinhas || 0) + n;
    api.save();
  }
  function counts() {
    const s = api.state.stats || {};
    return { feitas: s.resFeitas || 0, desfeitas: s.resDesfeitas || 0, flagras: s.resFlagras || 0, bolinhas: s.resBolinhas || 0, congeladas: s.resCongelas || 0 };
  }

  // ======================= modo dev =======================
  // onde cada travessura acontece (para o painel levar até lá)
  const DEV_AT = {
    meias: 0, etiquetas: 0, carvao: 0, disco: 0, boneco: 5, pinball: 6, piano: 3, sal: 20, oss: 'oss',
    papel: 2, farinha: 1, torneira: 1, sininhos: 1, computador: 4, pelucias: 3, nuvem: 0, espelho: 6, praia: 13, abobora: 7, esteira: 25, patinhos: 21,
  };
  const DEV_LOC = { 7: 'vila', 13: 'praia', 20: 'silvana', 21: 'silvana', 25: 'fabrica' };
  function devHTML() {
    const s = st();
    const c = counts();
    const chips = [...PRANK_IDS, 'mimo'].map((id) => `<button class="dev-chip" data-act="res:${id}">${T[id].icon} ${T[id].label}</button>`).join('');
    const mg = magicToday();
    return `<div class="dev-sec"><h3>😾 Resmungo</h3><p>${s.met ? 'Já conhece o Resmungo' : 'Ainda não conhece o Resmungo'}. ${s.carta ? 'Achou a cartinha. ' : ''}${s.final ? 'Já é amigo (montou o brinquedo). ' : ''}Travessuras: ${c.feitas} feitas, ${c.desfeitas} desfeitas, ${c.flagras} flagras, ${c.congeladas} congeladas. Estrelinhas hoje: ${magicLeft()} (usadas ${(mg && mg.used) || 0}).${Date.now() < frozenUntil ? ' ❄️ Congelado agora.' : ''}${isOff() ? ' Está desligado na Área dos pais.' : ''}</p>
      <p>Travessura agora (vai até o lugar dela):</p><div class="dev-row">${chips}<button class="dev-chip" data-act="res:bike">🚲 Bike</button><button class="dev-chip" data-act="res:peek">👀 Espiar</button><button class="dev-chip" data-act="res:magia">✨ Estrelinhas</button></div>
      <div class="dev-row"><button class="dev-chip big" data-act="res:carta">💌 Achar a carta</button><button class="dev-chip big" data-act="res:final">🎁 Final do dia 24</button><button class="dev-chip big" data-act="res:reset">♻️ Zerar o Resmungo</button></div></div>`;
  }
  const devRoom = (id) => {
    if (DEV_AT[id] === 'oss') return { loc: 'vila', room: api.ossRoom ? api.ossRoom() : 7 };
    return DEV_AT[id] != null ? { loc: DEV_LOC[DEV_AT[id]] || 'casa', room: DEV_AT[id] } : null;
  };
  async function devAct(id) {
    if (!st().met && !['reset', 'final', 'carta'].includes(id)) { st().met = Date.now(); api.save(); }
    if (id === 'reset') {
      active.forEach((a) => undo(a, { silent: true }));
      endPeek(true);
      delete api.state.resmungo;
      ['resFeitas', 'resDesfeitas', 'resFlagras', 'resBolinhas', 'resMimos', 'resAmigo', 'resCongelas'].forEach((k) => { delete api.state.stats[k]; });
      magicForce = false;
      frozenUntil = 0;
      api.save();
      api.toast('♻️ O Resmungo voltou ao começo (apresentação, cartinha, final e contadores).', 3200);
      return;
    }
    if (id === 'carta') { st().met = st().met || Date.now(); delete st().carta; api.save(); letterFlow(); return; }
    if (id === 'final') { st().met = st().met || Date.now(); st().carta = st().carta || Date.now(); delete st().final; api.save(); finalFlow({ force: true }); return; }
    if (id === 'peek') { endPeek(true); startPeek(G().room); if (!peek) api.toast('👀 Aqui não dá: muito perto da Charllotte. Tente outro cômodo.', 3000); return; }
    if (id === 'bike') { bikeForce = true; return; } // o dev.js faz a viagem de bike
    // v5.29: 3 estrelinhas de novo (mesmo sem a foto do dia) e o fim do congelado
    if (id === 'magia') {
      magicForce = true;
      frozenUntil = 0;
      const m = magicEnsure();
      m.used = 0;
      m.told = false;
      api.save();
      tellMagic();
      return;
    }
    if (id === 'mimo') {
      const was = st().final;
      st().final = st().final || Date.now();
      delete st().mimoDay;
      const ok = await doPrank({ force: true, only: 'mimo' });
      if (!was) delete st().final;
      api.save();
      if (!ok) api.toast('💚 Agora não dá (perto da Charllotte ou alguma janela aberta).', 3000);
      return;
    }
    drop([id]);
    await wait(500);
    const ok = await doPrank({ force: true, only: id });
    if (!ok) {
      const why = {
        etiquetas: 'Embrulhe pelo menos 2 presentes primeiro (🎄 na árvore → Presente).', carvao: 'Embrulhe um presente primeiro (🎄 na árvore → Presente).',
        oss: 'O Ossinho está esperando uma aula ou um pedido: faça primeiro.', meias: 'Ponha enfeites no 🎨 modo decorar (ou vá para a sala).',
        esteira: 'A esteira já está travada (ou a Fábrica ainda não abriu).',
      }[id];
      api.toast(`😾 Agora não deu: ${why || 'muito perto da Charllotte ou alguma janela aberta.'}`, 3600);
    }
  }

  // ======================= ganchos da Fábrica (v5.27) =======================
  // a dica de onde está a cartinha perdida (tubo do Correio da Fábrica ou, sem a Fábrica, a caixa de cartas da sala)
  const letterHint = () => (letterSpot ? '💌 Psiu! Os elfos disseram que tem uma cartinha velhinha presa no tubo do Correio da Fábrica...' : '💌 Psiu! Tem uma cartinha velhinha brilhando na caixa de cartas da sala...');
  // a caverna de gelo vista pela janela da Expedição: antes de conhecer, só a pontinha verde; depois, ele espiando (ou acenando, se já são amigos)
  function cavernaSVG() {
    // no canto de cima à esquerda da janela (embaixo ficam a plaquinha "PRONTO" e a máquina de embrulho)
    let g = `<path d="M56 84 Q90 66 124 80 L124 130 L56 130 Z" fill="#FFFFFF"/>` +
      `<path d="M62 84 Q62 46 85 43 Q108 46 108 84 Z" fill="#CFEFFF" stroke="#9FD3EE" stroke-width="1.6"/>` +
      `<path d="M71 84 Q71 56 85 54 Q99 56 99 84 Z" fill="#2E4A6B"/>` +
      `<path d="M64 60 L68 66 L71 58 M99 58 L102 66 L106 60" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round"/>`;
    if (known()) g += `<g transform="translate(85 84) scale(.13)">${resmungoSVG(friend() ? 'happy' : 'peek', { tail: false })}</g>`;
    else g += furTuftSVG(80, 82, 0.4) + furTuftSVG(91, 83, 0.32);
    return `<g class="rs-cave">${g}<rect x="58" y="30" width="70" height="56" fill="#fff" fill-opacity="0"/></g>`;
  }
  function fabricaPlug() {
    return {
      setup() {
        if (isOff()) { api.svg.querySelectorAll('[data-res="caverna"]').forEach((el) => { el.innerHTML = ''; }); placeLetter(); return; }
        api.svg.querySelectorAll('[data-res="caverna"]').forEach((el) => { el.innerHTML = cavernaSVG(); });
        placeLetter();
      },
      tap(target) {
        if (isOff()) return false;
        if (target.closest('[data-res="caverna"]')) {
          const el = target.closest('[data-res="caverna"]');
          const b = el.getBoundingClientRect();
          api.play(friend() ? 'sparkle' : 'nope');
          api.floatLabel(!known() ? '❄️ Tem alguém de pelo verde lá dentro...' : friend() ? 'Resmungo: Oi, Chefe! Fala baixinho, tá? 💚' : 'Resmungo: Bah! Barulho demais nesta Fábrica! 😾', b.x + b.width / 2, b.y + 10);
          return true;
        }
        return false;
      },
      // um dos 3 erros do dia é dele (só depois que ela já conhece ele e enquanto não são amigos)
      erros(ids) { return known() && !friend() && ids.length ? [ids.length - 1] : []; },
      assina: (id, x, y) => furTuftSVG(x + 16, y - 12, 0.5),
      achouErro: () => '😤 Esse foi o Resmungo! Tem um tufinho verde... Bah! — R.',
      boardExtra: () => (finalWaiting() ? { icon: '🎁', label: 'Montar o brinquedo do Resmungo', run: () => finalFlow() } : null),
    };
  }

  return {
    setup, start, stop, tap, camera, drop, doPrank, intro, letterFlow, finalFlow, setLetterSpot, letterHint, fabricaPlug,
    teaGood, known, friend, bikeRes, bikeDone, counts, devHTML, devRoom, devAct,
    letterWaiting, finalWaiting, st, afterPhoto, magicLeft,
    frozen: () => Date.now() < frozenUntil,
    active: () => active.map((a) => ({ type: a.type, room: a.room })),
    peeking: () => !!peek,
  };
}
