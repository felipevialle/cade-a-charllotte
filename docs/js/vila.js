// Vila das Abóboras (v5.15): mapa de cima, aulas de Natal do Ossinho, oficina de brinquedos, Morro Caracol,
// morceguinhos travessos, a Lanterninha (cobrinha da Vila) e o xilofone de ossinhos do Coreto.
// Inspirado no CLIMA de um mundo de Halloween descobrindo o Natal. Tudo aqui é original do jogo.
import { KIT, RW, locOf } from './art.js';
import { VR, OSS_AT, OF_TOYS, ofToySVG, ofShelfToys, VORN_SPOTS, vornSVG, spiralPt, RUNOUT } from './vila-rooms.js';
import { openVilaMap, VPOINTS, pointOfRoom } from './vila-mapa.js';
import { openPianoLesson, LESSONS as SONGS } from './piano.js';
import { playXylo } from './audio.js';
import { ossinhoPortrait, ossinhoHead, ossinhoSVG, OSS_LOOK_OPTS, ossLook, setOssLook } from './ossinho.js';
import { natalPhase, natalYear, daysToEve } from './natal.js';
import { openTreeEditor } from './xmas.js';
import { openSnowFight } from './vila-neve.js';

// ---------- as aulas de Natal (uma por dia) ----------
// room = onde o Ossinho espera para a aula; at = onde o enfeite novo aparece; opens = lugar do mapa que abre depois dela
export const VILA_LESSONS = [
  { id: 'estrela', icon: '⭐', title: 'A estrela vai no topo da árvore', room: VR.PRACA, at: [VR.PRACA, 382, 80],
    oss: 'Olha! Coloquei a estrela no pé da árvore, para ela não cair! Ficou certo?', q: 'Onde vai a estrela de Natal?',
    opts: [{ ok: true, icon: '⭐', label: 'No topo da árvore' }, { icon: '🦶', label: 'No pé da árvore' }, { icon: '🎃', label: 'Dentro da abóbora' }],
    yay: 'No topo! Assim ela brilha lá de cima e todo mundo vê! Obrigado!', opens: 'oficina' },
  { id: 'meia', icon: '🧦', title: 'A meia fica na lareira', room: VR.OFICINA, at: [VR.OFICINA, 952, 270],
    oss: 'Pendurei a meia de Natal no morceguinho! Ele ficou meio bravo...', q: 'Onde a gente pendura a meia de Natal?',
    opts: [{ ok: true, icon: '🔥', label: 'Na lareira' }, { icon: '🦇', label: 'No morcego' }, { icon: '🥣', label: 'No caldeirão' }],
    yay: 'Na lareira! Pendurei três: uma para você, uma para mim e uma para as gatinhas!' },
  { id: 'guirlanda', icon: '🚪', title: 'A guirlanda vai na porta', room: VR.PRACA, at: [VR.PRACA, 630, 318],
    oss: 'Fiz uma coroa redondinha de folhas e pus na cabeça! Virei rei?', q: 'Onde vai a guirlanda de Natal?',
    opts: [{ ok: true, icon: '🚪', label: 'Na porta' }, { icon: '👑', label: 'Na cabeça' }, { icon: '🌙', label: 'Na lua' }],
    yay: 'Na porta! Para dizer "seja bem-vindo" para quem chega. Pus uma em cada casinha!', opens: 'coreto' },
  { id: 'presente', icon: '🎁', title: 'Presente é feito com carinho', room: VR.PRACA, at: [VR.PRACA, 390, 440],
    oss: 'Embrulhei uma caixa vazia com muito capricho! Ficou lindo... mas falta alguma coisa?', q: 'O que vai dentro do presente?',
    opts: [{ ok: true, icon: '🧸', label: 'Algo feito com carinho' }, { icon: '🕸️', label: 'Teia de aranha' }, { icon: '💨', label: 'Nada' }],
    yay: 'Com carinho! Vou pôr brinquedos da minha oficina debaixo da árvore!' },
  { id: 'biscoito', icon: '🍪', title: 'Biscoitos e leite para o Papai Noel', room: VR.OFICINA, at: [VR.OFICINA, 990, 205],
    oss: 'Para o Papai Noel eu deixei... uma vassoura de bruxa e suco de abóbora! Ele vai gostar?', q: 'O que a gente deixa para o Papai Noel?',
    opts: [{ ok: true, icon: '🍪', label: 'Biscoitos e leite' }, { icon: '🧹', label: 'Uma vassoura' }, { icon: '🦴', label: 'Um ossinho' }],
    yay: 'Biscoitos e leite! E uma cenoura para as renas, né? Já deixei tudo em cima da lareira!', opens: 'morro' },
  { id: 'sino', icon: '🔔', title: 'O sininho faz blim-blom', room: VR.PRACA, at: [VR.PRACA, 1042, 250],
    oss: 'Os sinos daqui da Vila fazem "Buuu!". Os sinos de Natal também fazem assim?', q: 'Que barulho faz o sininho de Natal?',
    opts: [{ ok: true, icon: '🔔', label: 'Blim-blom!', sfx: 'jingle' }, { icon: '👻', label: 'Buuu!', sfx: 'boo' }, { icon: '🦇', label: 'Iiiii!', sfx: 'squeak' }],
    yay: 'Blim-blom! Que lindo! Pendurei sininhos no poste da praça. Toque neles!' },
  { id: 'neve', icon: '⛄', title: 'O boneco é feito de neve', room: VR.MORRO, at: [VR.MORRO, 990, 420],
    oss: 'Fiz um boneco... de abóboras empilhadas! É assim que faz?', q: 'Do que é feito o boneco de neve?',
    opts: [{ ok: true, icon: '❄️', label: 'De neve' }, { icon: '🎃', label: 'De abóboras' }, { icon: '🦴', label: 'De ossinhos' }],
    yay: 'De neve, claro! Fizemos um aqui no Morro, e ele ganhou o meu cachecol!' },
  { id: 'abraco', icon: '🤗', title: 'Natal é estar junto', room: VR.PRACA, at: [VR.PRACA, 550, 60],
    oss: 'Já aprendi a estrela, a meia, a guirlanda, o presente, os biscoitos, o sino e o boneco de neve! Mas qual é a coisa mais importante do Natal?', q: 'O que é o mais importante do Natal?',
    opts: [{ ok: true, icon: '🤗', label: 'Estar junto de quem a gente ama' }, { icon: '🎁', label: 'Ganhar muitos presentes' }, { icon: '🍬', label: 'Comer muitos doces' }],
    yay: 'Estar junto! Por isso eu adoro quando você vem me visitar! Agora a Vila inteira está de Natal!' },
];
const NEED = { oficina: 1, coreto: 3, morro: 5 };
// v5.17: depois das 8 aulas, todo dia o Ossinho faz um pedido. stat = o que conta como feito (bumpStat do main avisa)
const REQS = [
  { id: 'xylo', stat: 'vilaXylo', icon: '🦴', ask: 'Hoje eu queria ouvir uma música no xilofone do Coreto! Toca uma inteirinha para mim?', short: 'tocar uma música no xilofone do Coreto', yay: 'Que música linda! Os morceguinhos dançaram até de ponta-cabeça!' },
  { id: 'toy', stat: 'vilaToys', icon: '🧸', ask: 'Me ajuda a fazer um brinquedo na máquina da Oficina?', short: 'fazer um brinquedo na máquina da Oficina', yay: 'Oba, brinquedo novo! Vai direto para debaixo da árvore!', room: 22 },
  { id: 'slide', stat: 'vilaSlides', icon: '🛷', ask: 'Desce o escorregador do Morro Caracol? Eu quero ver você fazer iuhuuu!', short: 'descer o escorregador do Morro Caracol', yay: 'Iuhuuu! Que descida!', room: 23 },
  { id: 'pumpkin', stat: 'pumpkins', icon: '🎃', ask: 'Faz uma cara nova na abóbora da Praça? Eu adoro caretas de abóbora!', short: 'fazer uma cara nova na abóbora da Praça', yay: 'Que abóbora mais engraçada! Hahaha!' },
  { id: 'snow', stat: 'vilaSnow', icon: '❄️', ask: 'Os morceguinhos querem uma guerra de bolinhas de neve lá no Morro Caracol! Vamos?', short: 'jogar a guerra de bolinhas de neve no Morro', yay: 'Hahaha! Os morceguinhos ficaram branquinhos de neve!', room: 23 },
  { id: 'dress', stat: 'ossDress', icon: '👕', ask: 'Escolhe uma roupa para mim? As minhas roupas ficam no cabideiro da Oficina!', short: 'escolher uma roupa para o Ossinho no cabideiro da Oficina', yay: 'Estou muito chique! Obrigado!', room: 22 },
  { id: 'tree', stat: 'vilaTree', icon: '🎄', ask: 'Me ajuda a enfeitar a árvore torta da Praça?', short: 'enfeitar a árvore torta da Praça', yay: 'Agora a árvore torta é a mais bonita da Vila!' },
];
const WRONG = ['Hihi! Acho que não... tenta de novo!', 'Hahaha! Será? Tenta outra!', 'Ops! Quase! Qual é a outra?'];

export function initVila(api) {
  const G = () => api.G;
  const K = KIT;
  const st = () => {
    const v = (api.state.vila = api.state.vila || {});
    v.lessons = v.lessons || [];
    v.toys = v.toys || [];
    v.did = v.did || {};
    v.xylo = v.xylo || {};
    v.mapSeen = v.mapSeen || [];
    return v;
  };
  const today = () => api.todayKey();
  const done = () => st().lessons.length;
  const nextLesson = () => VILA_LESSONS.find((L) => !st().lessons.includes(L.id)) || null;
  // v5.16: aulas de hoje (save antigo com aula hoje e sem lessonN = 1). Se faltam mais aulas do que dias até o 24/12,
  // o Ossinho pede uma 2ª aula no mesmo dia, para dar tempo de ele aprender tudo antes da noite de Natal
  const lessonsToday = () => (st().lessonDay === today() ? st().lessonN || 1 : 0);
  const behind = () => VILA_LESSONS.length - done() > daysToEve();
  const lessonReady = () => !!nextLesson() && api.roomOpen(VR.PRACA) && (lessonsToday() === 0 || api.free() || (lessonsToday() < 2 && behind()));
  let busy = false;
  let mapOpen = false;

  // onde o Ossinho está hoje: no lugar da aula; depois dela ele fica ali até o fim do dia
  function ossRoom() {
    if (st().lessonDay === today() && st().lastRoom && api.roomOpen(st().lastRoom)) return st().lastRoom;
    const L = nextLesson();
    if (lessonReady() && L && api.roomOpen(L.room)) return L.room;
    return VR.PRACA;
  }
  const isOpen = (id) => (id === 'portal' || id === 'praca' ? true : id === 'coreto' ? api.free() || done() >= NEED.coreto : api.roomOpen(VPOINTS[id].room));
  const lessonsLeft = (id) => Math.max(0, (NEED[id] || 0) - done());
  const ossSpeak = (text, room = ossRoom()) => {
    const [x, y] = OSS_AT[room] || OSS_AT[7];
    api.speechAt(`Ossinho: ${text}`, room * RW + x, y - 125, 44);
    api.speak(text, 'oss');
  };

  // ---------- aulas ----------
  async function lessonFlow() {
    const L = nextLesson();
    if (!L || busy) return;
    busy = true;
    api.closeBubble();
    const here = ossRoom(); // onde ele está agora (na 2ª aula do dia ele fica onde já estava)
    const n = done() + 1;
    const opts = L.opts.map((o, i) => ({ ...o, i })).sort((a, b) => ((a.i * 7 + n * 3) % 5) - ((b.i * 7 + n * 3) % 5));
    const pr = api.openModal(`<div class="vl-card"><div class="vl-oss">${ossinhoPortrait()}</div><div class="vl-body">
      <h2>📚 Aula de Natal ${n}/${VILA_LESSONS.length}</h2>
      <p class="vl-say">${L.oss}</p>
      <p class="vl-q">${L.q}</p>
      <div class="vl-opts">${opts.map((o) => `<button class="vl-opt" data-i="${o.i}"><span>${o.icon}</span><small>${o.label}</small></button>`).join('')}</div>
      <button class="big-btn grey vl-later" data-answer="no">Depois</button></div></div>`, 'wide vl-modal');
    api.speak(`${L.oss} ${L.q}`, 'oss');
    const card = document.querySelector('#modal-card');
    card.querySelectorAll('.vl-opt').forEach((b) => b.addEventListener('click', () => {
      const o = L.opts[+b.dataset.i];
      if (o.sfx) api.play(o.sfx);
      if (o.ok) { api.play('reward'); b.classList.add('ok'); setTimeout(() => api.closeModal('ok'), 650); return; }
      api.play('nope');
      b.classList.remove('shake');
      void b.offsetWidth;
      b.classList.add('shake', 'no');
      const t = o.icon === '🦴' ? 'Um ossinho? Eu adoro, mas acho que não é isso! Hihi!' : WRONG[Math.floor(Math.random() * WRONG.length)];
      card.querySelector('.vl-say').textContent = t;
      api.speak(t, 'oss');
    }));
    const a = await pr;
    busy = false;
    if (a !== 'ok') return;
    const v = st();
    const nToday = lessonsToday() + 1;
    v.lessons.push(L.id);
    v.lessonDay = today();
    v.lessonN = nToday;
    v.lastRoom = here;
    api.save();
    api.bumpStat('vilaAulas');
    api.rebuildScene();
    const [room, x, y] = L.at;
    if (room === G().room) {
      const pt = api.svgToClient(room * RW + x, y);
      api.burst(pt.x, pt.y, ['✨', '⭐', '🎄', '💛'], 18);
    }
    api.play('magic');
    setTimeout(() => ossSpeak(L.yay, here), 500);
    if (L.opens) setTimeout(() => api.toast(`🗺️ Um caminho novo apareceu no mapa da Vila: <b>${VPOINTS[L.opens].name}</b>! Toque em 🗺️ Mapa.`, 4600), 3200);
    if (done() >= VILA_LESSONS.length) setTimeout(graduation, 4200);
    else if (!api.free() && lessonReady()) {
      setTimeout(() => {
        if (G().loc !== 'vila' || G().room !== here || busy) return;
        ossSpeak('E tenho mais uma dúvida! Me ensina mais uma hoje? Quero aprender tudo antes do Natal!', here);
        api.play('bones');
      }, L.opens ? 8200 : 5200);
    }
    api.checkMedals();
  }
  async function graduation() {
    api.play('reward');
    await api.openModal(api.letterHTML({
      title: '🎓 O Ossinho aprendeu o Natal!',
      greet: `${api.nome()}, você é a melhor professora!`,
      body: '<p>Aprendi tudinho: a estrela, a meia, a guirlanda, o presente, os biscoitos, o sino, o boneco de neve e, o mais importante, que Natal é estar junto de quem a gente ama.</p>' +
        '<p>Pendurei o meu diploma lá na oficina! E sabe de uma coisa? Na <b>noite de Natal</b> eu vou atravessar o portal de abóbora para ver um Natal de verdade na sua casa! 🎃🎄</p>',
      sign: 'Abraço de ossinho,<br>Ossinho 🦴🎄',
      button: 'Oba! 🎄',
      face: `<div class="mini-face">${ossinhoPortrait()}</div>`,
      voice: 'oss',
    }), 'paper');
  }
  function openBook() {
    api.play('page');
    const v = st();
    const L = nextLesson();
    const pages = VILA_LESSONS.map((x, i) => (v.lessons.includes(x.id) ? `<div class="vl-page ok"><span>${x.icon}</span><b>${x.title}</b></div>` : `<div class="vl-page"><span>❓</span><b>Aula ${i + 1}</b></div>`)).join('');
    const tip = !L ? 'Aprendi tudo! Obrigado, professora! 🎓' : lessonReady() ? 'Tenho uma dúvida nova hoje! Toque em mim para a aula.' : 'Amanhã tem aula nova! 😉';
    return api.openModal(`<div class="vl-book"><h2>📖 O que eu aprendi do Natal</h2><div class="vl-grid">${pages}</div><p class="small">${tip}</p>
      <button class="big-btn red" data-answer="ok">Fechar</button></div>`, 'wide');
  }

  // ---------- máquina de brinquedos da Oficina ----------
  function makeToy(el) {
    if (busy) return;
    busy = true;
    const pl = api.player();
    if (pl) pl.walkTo(VR.OFICINA * RW + 600, 470, () => pl.face(-1));
    el.classList.add('making');
    api.play('magic');
    setTimeout(() => {
      el.classList.remove('making');
      busy = false;
      const v = st();
      const missing = OF_TOYS.filter((t) => !v.toys.includes(t.id));
      const t = missing.length ? missing[0] : OF_TOYS[Math.floor(Math.random() * OF_TOYS.length)];
      if (missing.length) v.toys.push(t.id);
      v.did.oficina = true;
      api.save();
      api.bumpStat('vilaToys');
      const x0 = VR.OFICINA * RW + 420;
      const pop = api.addOverlaySVG(`<g class="obj-pop" transform="translate(${x0} 340)"><g class="obj-in" transform="scale(1.5)">${ofToySVG(K, t.id)}</g></g>`, 600);
      api.play('pop');
      const pt = api.svgToClient(x0, 300);
      api.floatLabel(`${t.icon} ${t.name}!`, pt.x, pt.y);
      api.burst(pt.x, pt.y, ['✨', '⭐', '🎃'], 10);
      setTimeout(() => {
        pop.remove();
        const shelf = api.svg.querySelector(`[data-room="${VR.OFICINA}"] .of-toys`);
        if (shelf) shelf.innerHTML = ofShelfToys(K, v.toys);
        if (missing.length) api.toast(missing.length === 1 ? '🧸 Você completou a prateleira de brinquedos do Ossinho! 🎉' : `🧸 A máquina fez: <b>${t.name}</b>! (${v.toys.length}/${OF_TOYS.length} na prateleira)`, 3400);
        api.checkMedals();
      }, 1700);
    }, 1500);
  }

  // ---------- escorregador em caracol ----------
  function slide() {
    const pl = api.player();
    if (!pl || busy || G().room !== VR.MORRO) return;
    busy = true;
    api.closeBubble();
    const off = VR.MORRO * RW;
    pl.walkTo(off + 236, 482, () => {
      const ov = api.addOverlay('sled', VR.MORRO, 300);
      api.play('whoosh');
      let last = null;
      const at0 = spiralPt(0);
      pl.doAct('sled', {
        s: 0.42, at: [off + at0.x, at0.y - 6], z: 300, stand: [off + RUNOUT.x1 + 70, 488], dur: 5.6,
        update: (at, act) => {
          const q = Math.max(0, Math.min(1, (at - 0.3) / 5));
          let x;
          let y;
          let front = true;
          if (q < 0.86) { const sp = spiralPt(q / 0.86); x = sp.x; y = sp.y; front = sp.front; } else {
            const u = (q - 0.86) / 0.14;
            x = RUNOUT.x0 + (RUNOUT.x1 - RUNOUT.x0) * u;
            y = RUNOUT.y0 + (RUNOUT.y1 - RUNOUT.y0) * u;
          }
          const s = 0.42 + 0.38 * q;
          act.s = s;
          act.at = [off + x, y - 6];
          pl.fade(front ? 1 : 0.18);
          const dir = last && x < last ? -1 : 1;
          last = x;
          ov.setAttribute('opacity', front ? 1 : 0.18);
          ov.setAttribute('transform', `translate(${(off + x).toFixed(1)} ${(y + 16 * s).toFixed(1)}) scale(${(dir * s / 0.8).toFixed(3)} ${(s / 0.8).toFixed(3)})`);
        },
        onEnd: () => { ov.remove(); pl.fade(1); busy = false; },
        then: () => {
          const hc = api.headClient();
          api.burst(hc.x, hc.y, ['❄️', '⭐', '🎉'], 14);
          api.floatLabel('Iuhuuu!', hc.x, hc.y);
          st().did.morro = true;
          api.save();
          api.bumpStat('vilaSlides');
          api.checkMedals();
        },
      });
    });
  }

  // ---------- morceguinhos travessos: escondem 3 enfeites do Ossinho ----------
  const prankToday = () => { const pr = st().prank; return pr && pr.day === today() ? pr : null; };
  function maybePrank() {
    if (done() < 2 || prankToday() || G().loc !== 'vila') return;
    if (!G().found && locOf(G().h.room) === 'vila') return; // enquanto ela procura a Charllotte aqui, nada de travessura
    const rooms = [VR.PRACA, VR.OFICINA, VR.MORRO].filter((i) => api.roomOpen(i));
    let seed = [...today()].reduce((s, ch) => s * 31 + ch.charCodeAt(0), 7) >>> 0;
    const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
    const used = new Set();
    const spots = [0, 1, 2].map((k) => {
      const room = rooms[k % rooms.length];
      let idx = Math.floor(rnd() * VORN_SPOTS[room].length);
      while (used.has(`${room}:${idx}`)) idx = (idx + 1) % VORN_SPOTS[room].length;
      used.add(`${room}:${idx}`);
      return [room, idx, k];
    });
    st().prank = { day: today(), spots, got: [] };
    api.save();
    api.play('squeak');
    api.toast('🦇 Ih! Os morceguinhos travessos esconderam 3 enfeites do Ossinho pela Vila! Vamos achar?', 4400);
    renderOrn();
  }
  function renderOrn() {
    api.svg.querySelectorAll('.vorn').forEach((o) => o.remove());
    const pr = prankToday();
    if (!pr || G().loc !== 'vila') return;
    pr.spots.forEach(([room, idx, k]) => {
      if (pr.got.includes(k)) return;
      const g = api.svg.querySelector(`[data-vorn="${room}"]`);
      const [x, y] = VORN_SPOTS[room][idx];
      if (g) g.insertAdjacentHTML('beforeend', vornSVG(K, k, x, y).replace('class="vorn"', `class="vorn" data-vk="${k}"`));
    });
  }
  function onOrn(el, cx, cy) {
    const pr = prankToday();
    if (!pr) return;
    const k = +el.dataset.vk;
    if (pr.got.includes(k)) return;
    pr.got.push(k);
    api.save();
    el.classList.add('got');
    setTimeout(() => el.remove(), 750);
    api.play('sparkle');
    api.floatLabel(`${pr.got.length}/3`, cx, cy - 20);
    if (pr.got.length >= 3) {
      api.bumpStat('vilaPranks');
      setTimeout(() => {
        api.play('reward');
        api.toast('🎄 Você achou os 3 enfeites! O Ossinho mandou um obrigado bem grande. Os morceguinhos prometeram se comportar... até amanhã! 🦇', 4600);
        api.checkMedals();
      }, 700);
    }
  }
  const ornCounts = () => {
    const pr = prankToday();
    const out = {};
    if (!pr) return out;
    pr.spots.forEach(([room, , k]) => { if (!pr.got.includes(k)) { const id = pointOfRoom(room).id; out[id] = (out[id] || 0) + 1; } });
    return out;
  };

  // ---------- Lanterninha: a cobrinha da Vila, com a pontinha do rabo acesa ----------
  const lantSVG = () => `<g class="lant-body">
    ${K.c(-52, -12, 18, '#FFD23F', 'class="lant-glow" opacity=".3"')}
    ${K.line('M-46 -8 Q-34 -22 -20 -8 Q-6 6 8 -8 Q20 -20 28 -12', '#FF8C1A', 12)}
    ${K.line('M-46 -8 Q-34 -22 -20 -8 Q-6 6 8 -8 Q20 -20 28 -12', '#2B2340', 12, 'stroke-dasharray="5 11" stroke-linecap="butt"')}
    ${K.e(-52, -10, 8, 7, '#FF8C1A')}${K.e(-52, -10, 5, 6, '#FF9F2E')}${K.p('M-55 -12 L-53 -15 L-52 -11 Z M-49 -12 L-51 -15 L-52 -11 Z', '#FFE066')}${K.r(-53, -19, 2.4, 3, '#2FA35F')}
    ${K.e(36, -14, 12, 9, '#FF9F2E')}${K.c(38, -18, 4.2, '#fff')}${K.c(45, -17, 3.6, '#fff')}${K.c(39, -18, 2, '#2B2340')}${K.c(46, -17, 1.8, '#2B2340')}
    ${K.line('M40 -9 Q44 -6 47 -10', '#5A2A00', 1.6)}<g class="lant-tongue">${K.line('M48 -12 L54 -12 M54 -12 L57 -14 M54 -12 L57 -10', '#D9263D', 1.6)}</g>
  </g>`;
  let lant = null;
  let lantPet = 0; // v5.16: carinho na Lanterninha conta para a medalha (um a cada 1,5 s, para não valer tocar sem parar)
  function startLant() {
    stopLant();
    const pl = api.player();
    if (G().loc !== 'vila' || !pl) return;
    const layer = api.actorsLayer();
    layer.insertAdjacentHTML('beforeend', `<g class="lant"><g class="lant-in">${lantSVG()}</g><circle cx="-6" cy="-12" r="40" fill="#fff" fill-opacity="0"/></g>`);
    const el = layer.lastElementChild;
    lant = { el, x: pl.x - 90, y: pl.y + 6, dir: 1, raf: 0, last: performance.now(), sorted: 0, said: 0 };
    el.__y = lant.y;
    const tick = (now) => {
      if (!lant) return;
      const dt = Math.min(0.05, (now - lant.last) / 1000);
      lant.last = now;
      const p = api.player();
      if (p) {
        let tx = p.x - p.dir * 92;
        const hx = api.hideX();
        if (hx != null && Math.abs(tx - hx) < 110) tx = p.x + p.dir * 92; // nunca fica na frente da Charllotte
        tx = Math.max(G().room * RW + 50, Math.min((G().room + 1) * RW - 60, tx));
        const ty = Math.max(470, Math.min(520, p.y + 10));
        const dx = tx - lant.x;
        const sp = Math.min(Math.abs(dx), 230 * dt);
        if (Math.abs(dx) > 4) { lant.x += Math.sign(dx) * sp; lant.dir = dx > 0 ? 1 : -1; }
        lant.y += (ty - lant.y) * Math.min(1, dt * 3);
      }
      const s = 0.8 + (lant.y - 452) / 320;
      el.setAttribute('transform', `translate(${lant.x.toFixed(1)} ${lant.y.toFixed(1)}) scale(${(lant.dir * s).toFixed(3)} ${s.toFixed(3)})`);
      el.__y = lant.y;
      if (now - lant.sorted > 400) { lant.sorted = now; api.depthSort(api.actorsLayer()); }
      // dica ligada e a Charllotte por aqui: o rabinho brilha mais forte
      const g = G();
      el.classList.toggle('bright', g.hint >= 1 && !g.found && g.h && g.h.room === g.room);
      lant.raf = requestAnimationFrame(tick);
    };
    lant.raf = requestAnimationFrame(tick);
    if (!st().lantMet) {
      st().lantMet = true;
      api.save();
      setTimeout(() => api.toast('🐍 Olha quem veio passear com você: a <b>Lanterninha</b>, a cobrinha da Vila! A pontinha do rabo dela brilha igual abóbora. 🎃', 4800), 2600);
    }
  }
  function stopLant() {
    if (!lant) return;
    cancelAnimationFrame(lant.raf);
    lant.el.remove();
    lant = null;
  }
  function onLant(cx, cy) {
    const g = G();
    api.play('hiss');
    lant.el.classList.add('bright');
    setTimeout(() => lant && lant.el.classList.remove('bright'), 1600);
    const near = g.hint >= 1 && !g.found && g.h && g.h.room === g.room;
    const lines = ['Sss! Eu sou a Lanterninha! Meu rabinho brilha para iluminar o caminho!', 'Sss... sss... adoro passear com você!', 'Sss! O Ossinho me deu esse rabinho de abóbora!',
      'Sss! Cobra não tem orelha: eu sinto os sons pela barriga!', 'Sss! Eu troco de pele igual você troca de roupa!',
      'Sss... posso dormir enroladinha no seu pescoço?', 'Sss! Eu ilumino o caminho e você acha a Charllotte!'];
    const t = near ? 'Sss... a Charllotte está pertinho! Siga as pistas!' : lines[Math.floor(Math.random() * lines.length)];
    api.floatLabel(`🐍 ${t}`, cx, cy - 30);
    api.burst(cx, cy, ['✨', '🎃'], 6);
    const now = performance.now();
    if (now - lantPet > 1500) {
      lantPet = now;
      api.bumpStat('lantPets');
      api.checkMedals();
    }
  }

  // ---------- xilofone de ossinhos (Coreto da Banda) ----------
  async function openXylo() {
    const band = `<div class="xb-band"><span>🦇</span><span>🦇</span><span class="xb-oss"><svg viewBox="-72 -72 144 170" aria-hidden="true">${ossinhoHead()}</svg></span><span>🦇</span><span class="xb-drum">🥁</span></div>`;
    let n = 0;
    await openPianoLesson({
      done: st().xylo, title: '🦴 Xilofone de ossinhos', cls: 'xylo', voice: playXylo, band, sfx: api.play,
      onKey: () => {
        const bats = document.querySelectorAll('.pianolesson.xylo .xb-band span');
        const b = bats[(n++) % bats.length];
        if (b) { b.classList.remove('hop'); void b.offsetWidth; b.classList.add('hop'); setTimeout(() => b.classList.remove('hop'), 180); }
      },
      onWin: (id) => {
        st().xylo[id] = true;
        st().did.coreto = true;
        api.save();
        api.bumpStat('vilaXylo');
        api.checkMedals();
      },
    });
  }

  // ---------- mapa ----------
  function marks(id) {
    if (id === 'coreto') { const k = SONGS.filter((s) => st().xylo[s.id]).length; return [k >= 1, k >= 2, k >= 3]; }
    const room = VPOINTS[id].room;
    const did = room === VR.PRACA ? !!(api.state.acts && api.state.acts.pumpkin) : room === VR.OFICINA ? !!st().did.oficina : !!st().did.morro;
    const [found, key] = api.marksOf(room);
    return [found, did, key];
  }
  async function openMap({ arrive = false, at = null } = {}) {
    if (mapOpen) return;
    mapOpen = true;
    api.closeBubble();
    api.clearSpeech();
    const g = G();
    const here = at || (arrive ? 'portal' : pointOfRoom(g.room).id);
    const v = st();
    const opened = Object.keys(VPOINTS).filter((id) => isOpen(id));
    const reveal = opened.filter((id) => NEED[id] && !v.mapSeen.includes(id));
    v.mapSeen = opened;
    api.save();
    const hint = g.hint >= 1 && !g.found && g.h && locOf(g.h.room) === 'vila' ? pointOfRoom(g.h.room).id : null;
    const res = await openVilaMap({
      at: here, look: api.look(), isOpen, lessonsLeft, marks, play: api.play,
      oss: { at: pointOfRoom(ossRoom()).id, alert: lessonReady() || reqWaiting() }, hint, orn: ornCounts(), reveal,
      zoomFrom: arrive || at ? null : here,
      intro: arrive ? 'Bem-vinda à <b>Vila das Abóboras</b>! 🎃<br><small>Toque num lugar do mapa para ir até lá.</small>' : null,
    });
    mapOpen = false;
    if (!res.id) { res.done(); if (arrive) onEnter(G().room, true); return; }
    if (res.id === 'portal') { res.done(); api.openTravel(); return; }
    if (res.id === 'coreto') { res.done(); await openXylo(); openMap({ at: 'coreto' }); return; }
    const room = VPOINTS[res.id].room;
    const moved = room !== G().room;
    if (moved) api.enterVilaRoom(room);
    res.done();
    onEnter(room, arrive || moved);
  }
  // chegou num lugar da Vila (pelo mapa)
  function onEnter(room, fresh) {
    const g = G();
    if (!fresh) return;
    const ossHere = ossRoom() === room;
    if (ossHere) {
      setTimeout(() => {
        if (G().room !== room) return;
        ossSpeak(lessonReady() ? 'Psiu! Vem cá! Tenho uma dúvida de Natal para você!' : reqWaiting() ? 'Psiu! Vem cá! Tenho um pedido para você!' : room === VR.PRACA ? 'Bem-vinda à Vila das Abóboras! 🎃' : 'Que bom que você veio me visitar!', room);
        api.play('bones');
      }, 900);
    }
    if (!g.found && g.h && g.h.room === room) setTimeout(() => api.toast('👀 Hmm... acho que a Charllotte está por aqui!', 3000), 1400);
    setTimeout(maybePrank, 2600);
  }

  // ---------- o que aparece no balão de cada lugar ----------
  function actions(room) {
    const A = (id, icon, label, run) => ({ id, icon, label, run });
    const list = [];
    if (lessonReady() && ossRoom() === room) list.push(A('aula', '📚', 'Aula', () => lessonFlow()));
    const rq = reqToday();
    if (rq && !rq.done && ossRoom() === room) list.push(A('pedido', '📜', 'Pedido', () => reqTalk()));
    if (room === VR.PRACA) {
      list.push(A('abobora', '🎃', 'Abóbora', () => api.carvePumpkin()));
      if (treeOk()) list.push(A('arvoreVila', '🎄', 'Árvore', () => treeFlow()));
      if (!list.some((a) => a.id === 'aula' || a.id === 'pedido')) list.push(A('ossinho', '🦴', 'Ossinho', () => api.tapOssinho()));
    } else if (room === VR.OFICINA) {
      list.push(A('brinquedo', '🧸', 'Brinquedo', () => { const m = api.svg.querySelector('[data-toy="toymaker"]'); if (m) makeToy(m); }));
      list.push(A('roupasOss', '👕', 'Roupas', () => openCloset()));
      list.push(A('caderno', '📖', 'Caderno', () => openBook()));
      list.push(A('lareira', '🔥', 'Lareira', () => api.goSpot('ofFire', room)));
    } else if (room === VR.MORRO) {
      list.push(A('escorregar', '🛷', 'Escorregar', () => slide()));
      list.push(A('neve', '❄️', 'Guerra de neve', () => snowFight()));
      if (st().lessons.includes('neve')) list.push(A('boneco', '⛄', 'Boneco', () => api.goSpot('moSnowman', room)));
    }
    list.push(A('mapa', '🗺️', 'Mapa', () => openMap()));
    return list;
  }

  // fala do Ossinho onde ela está: se ele estiver neste lugar, no balão dele; se não, um aviso
  function ossSay(text, toastText) {
    if (G().loc === 'vila' && ossRoom() === G().room) ossSpeak(text);
    else api.toast(toastText || `🦴 Ossinho: ${text}`, 3800);
  }

  // ---------- v5.17: o guarda-roupa do Ossinho (cabideiro da Oficina) ----------
  function openCloset() {
    if (busy) return;
    busy = true;
    api.closeBubble();
    const cur = ossLook(st().look);
    const renderOpts = () => OSS_LOOK_OPTS.map(({ g, title, crop, opts }) => `<p>${title}</p><div class="icb-btns">${opts.map((o) =>
      `<button class="icb-b oss-b ${cur[g] === o.id ? 'on' : ''}" data-g="${g}" data-v="${o.id}"><svg viewBox="${crop}" aria-hidden="true">${ossinhoSVG({ ...cur, [g]: o.id })}</svg>${o.name}</button>`).join('')}</div>`).join('');
    const pr = api.openModal(`<div class="icb oss-closet"><h2>👕 As roupas do Ossinho</h2><div class="icb-row"><div class="icb-prev oss-prev"><svg viewBox="-130 -410 260 430">${ossinhoSVG(cur)}</svg></div><div class="icb-opts">${renderOpts()}</div></div>
      <div class="row"><button class="big-btn grey" data-answer="no">Agora não</button><button class="big-btn grey" data-answer="classic">🎅 O de sempre</button><button class="big-btn red" data-answer="ok">Pronto! ✨</button></div></div>`, 'wide icb-modal');
    api.speak('Escolhe uma roupa para mim!', 'oss');
    const card = document.querySelector('#modal-card');
    const wire = () => card.querySelectorAll('[data-g]').forEach((b) => b.addEventListener('click', () => {
      api.play('tap');
      cur[b.dataset.g] = b.dataset.v;
      card.querySelector('.oss-prev').innerHTML = `<svg viewBox="-130 -410 260 430">${ossinhoSVG(cur)}</svg>`;
      card.querySelector('.icb-opts').innerHTML = renderOpts();
      wire();
    }));
    wire();
    pr.then((a) => {
      busy = false;
      if (a !== 'ok' && a !== 'classic') return;
      const look = a === 'classic' ? ossLook(null) : cur;
      if (JSON.stringify(look) === JSON.stringify(ossLook(null))) delete st().look; else st().look = { ...look };
      api.save();
      setOssLook(st().look);
      api.rebuildScene();
      api.play('magic');
      const hc = api.headClient();
      api.burst(hc.x, hc.y, ['✨', '⭐', '🎄'], 12);
      ossSay(a === 'classic' ? 'Voltei a ser o Papai Noel da Vila! Hohoho!' : ['Uau! Estou muito chique para o Natal!', 'Ficou lindo! Vou usar na noite de Natal!', 'Olha só como eu estou bonito!'][Math.floor(Math.random() * 3)],
        a === 'classic' ? '🎅 O Ossinho voltou para a roupa de Papai Noel!' : '👕 O Ossinho já está usando a roupa nova! ✨');
      api.bumpStat('ossDress');
    });
  }

  // ---------- v5.17: guerra de bolinhas de neve (Morro Caracol) ----------
  async function snowFight() {
    if (busy) return;
    busy = true;
    api.closeBubble();
    await openSnowFight({
      best: st().snowBest || 0, sfx: api.play, speak: (t) => api.speak(t, 'oss'),
      onRound: (score, best, ossHits = 0) => {
        st().snowBest = best;
        st().did.neve = true;
        if (ossHits) api.state.stats.snowOss = (api.state.stats.snowOss || 0) + ossHits; // v5.19: medalha surpresa "Bolinha no Ossinho"
        api.save();
        api.bumpStat('vilaSnow');
      },
    });
    busy = false;
  }

  // ---------- v5.17: enfeitar a árvore torta da Praça (o mesmo editor da árvore da sala) ----------
  const treeOk = () => st().lessons.includes('estrela'); // a estrela da 1ª aula fica no topo da árvore
  async function treeFlow() {
    if (busy) return;
    if (!treeOk()) { api.toast('⭐ Primeiro o Ossinho precisa aprender onde vai a estrela de Natal... Toque nele para a aula!', 3600); return; }
    busy = true;
    api.closeBubble();
    const pl = api.player();
    // anda até perto da árvore (no máximo 2,5 s esperando, para nunca travar)
    if (pl && G().room === VR.PRACA) {
      await new Promise((res) => {
        let ok = false;
        const go = () => { if (!ok) { ok = true; res(); } };
        pl.walkTo(VR.PRACA * RW + 300, 486, () => { pl.face(1); go(); });
        setTimeout(go, 2500);
      });
    }
    const t = await openTreeEditor({ tree: st().tree, kind: 'vila', sfx: api.play, gifts: api.ornGifts ? api.ornGifts() : [] });
    busy = false;
    if (!t) return;
    if (t === 'reset') delete st().tree; else st().tree = t;
    api.save();
    api.rebuildScene();
    const tr = api.svg.querySelector(`[data-room="${VR.PRACA}"] [data-toy="crooked"]`);
    if (tr) {
      tr.classList.add('lights-on');
      const b = tr.getBoundingClientRect();
      api.burst(b.x + b.width / 2, b.y + b.height / 3, ['✨', '⭐', '🎄', '🎃'], 16);
    }
    api.play('sparkle');
    ossSay('Que árvore linda! Agora sim a Praça parece Natal!', '🎄 A árvore torta da Praça ficou linda!');
    api.bumpStat('vilaTree');
  }

  // ---------- v5.17: o pedido do dia do Ossinho (depois das 8 aulas) ----------
  function reqToday() {
    if (done() < VILA_LESSONS.length || !api.roomOpen(VR.PRACA)) return null;
    const v = st();
    if (v.req && v.req.day === today() && REQS.some((q) => q.id === v.req.id)) return v.req;
    const ok = REQS.filter((q) => (!q.room || api.roomOpen(q.room)) && !(v.req && v.req.id === q.id));
    if (!ok.length) return null;
    const seed = [...today()].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 11);
    v.req = { day: today(), id: ok[seed % ok.length].id, heard: false, done: false };
    api.save();
    return v.req;
  }
  const reqDef = () => { const rq = reqToday(); return rq ? REQS.find((q) => q.id === rq.id) : null; };
  const reqWaiting = () => { const rq = reqToday(); return !!rq && !rq.heard && !lessonReady(); };
  function reqTalk() {
    const rq = reqToday();
    const q = reqDef();
    if (!rq || !q) return;
    api.closeBubble();
    if (!rq.heard) {
      rq.heard = true;
      api.save();
      api.svg.querySelectorAll('.oss-alert').forEach((n) => n.remove());
    }
    api.play('bones');
    if (rq.done) { ossSay('Obrigado pelo pedido de hoje! Amanhã eu peço outra coisa!'); return; }
    ossSay(q.ask);
    setTimeout(() => api.toast(`${q.icon} <b>Pedido do Ossinho:</b> ${q.short}.`, 4200), 1200);
  }
  // o main avisa cada bumpStat: se for o pedido de hoje (e ela já ouviu), está feito
  function onStat(name) {
    const v = st();
    const rq = v.req;
    if (!rq || rq.day !== today() || rq.done || !rq.heard) return;
    const q = REQS.find((x) => x.id === rq.id);
    if (!q || q.stat !== name) return;
    rq.done = true;
    api.save();
    setTimeout(() => {
      api.play('reward');
      ossSay(`${q.yay} Obrigado por fazer o meu pedido!`, `${q.icon} Pedido do Ossinho feito! ${q.yay}`);
      api.bumpStat('ossPedidos');
    }, 1600);
  }

  // ---------- a visita do Ossinho na noite de Natal (24/12, em casa, depois da foto do dia) ----------
  // Ele atravessa um portal de abóbora na sala e pergunta "O que é isso?!" de tudo. Só se a Vila já abriu.
  // A Charllotte do dia já foi achada e fotografada, então ninguém tampa o esconderijo.
  let visiting = false;
  let visitTimer = 0;
  let visitNext = null;
  const visitYear = () => String(natalYear());
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  function visitDue() {
    const g = G();
    return !visiting && natalPhase() === 'n24' && api.roomOpen(VR.PRACA) && g.loc === 'casa' && (api.state.where || 'casa') === 'casa' &&
      g.found && api.photoToday() && st().visitY !== visitYear() && !g.camera;
  }
  function maybeVisit(delay = 3500) {
    clearTimeout(visitTimer);
    if (!visitDue()) return;
    visitTimer = setTimeout(() => {
      if (!visitDue()) return;
      if (api.quiet() || busy || mapOpen) { maybeVisit(5000); return; }
      ossVisit();
    }, delay);
  }
  const portalSVG = () => `<g class="ovp">${K.e(0, 0, 66, 92, '#2B1840')}${K.e(0, 0, 66, 92, '#FF8C1A', 'opacity=".25" class="lant-glow"')}` +
    `<ellipse class="ovp-spin" rx="56" ry="82" fill="none" stroke="#FF8C1A" stroke-width="9" stroke-dasharray="38 16"/>` +
    `<ellipse class="ovp-spin2" rx="36" ry="56" fill="none" stroke="#A882E8" stroke-width="7" stroke-dasharray="24 12"/>${K.c(0, 0, 14, '#FFD23F', 'opacity=".85"')}</g>`;
  async function ossVisit(force = false) {
    if (visiting) return;
    if (!force && !visitDue()) return;
    visiting = true;
    const SALA = 0;
    api.closeBubble();
    api.clearSpeech();
    if (G().room !== SALA) { api.goRoom(SALA); await sleep(900); }
    const layer = api.actorsLayer();
    const px = SALA * RW + 960;
    const py = 486;
    layer.insertAdjacentHTML('beforeend', `<g class="ov-portal" pointer-events="none" transform="translate(${px} ${py - 96})">${portalSVG()}</g>`);
    const portal = layer.lastElementChild;
    portal.__y = py - 2;
    layer.insertAdjacentHTML('beforeend', `<g class="oss-visit"><g class="ovs-in">${ossinhoSVG()}</g><rect x="-110" y="-260" width="220" height="270" fill="#fff" fill-opacity="0"/></g>`);
    const oss = layer.lastElementChild;
    let ox = px;
    let oy = py;
    let dir = -1;
    const place = (x, y, d = dir, k = 1) => {
      ox = x; oy = y; dir = d;
      oss.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(0.5 * d * k).toFixed(3)} ${(0.5 * k).toFixed(3)})`);
      oss.__y = y;
    };
    const alive = () => oss.isConnected && G().loc === 'casa';
    const hop = (x1, y1) => new Promise((res) => {
      const x0 = ox;
      const y0 = oy;
      const d = x1 < x0 ? -1 : 1;
      const t0 = performance.now();
      const dur = Math.max(350, Math.min(1100, Math.abs(x1 - x0) * 1.6));
      const step = (now) => {
        if (!alive()) { res(); return; }
        const q = Math.min(1, (now - t0) / dur);
        const hopY = Math.abs(Math.sin(q * Math.PI * Math.max(1, Math.round(dur / 300)))) * 14;
        place(x0 + (x1 - x0) * q, y0 + (y1 - y0) * q - hopY, d);
        if (q < 1) requestAnimationFrame(step); else { api.depthSort(layer); res(); }
      };
      requestAnimationFrame(step);
    });
    // o Ossinho sai do portal
    place(px, py, -1, 0.2);
    oss.style.opacity = '0';
    api.depthSort(layer);
    api.play('magic');
    await sleep(700);
    oss.style.opacity = '';
    place(px, py, -1);
    const pt = api.svgToClient(px, py - 120);
    api.burst(pt.x, pt.y, ['🎃', '✨', '⭐', '🦇'], 14);
    api.play('bones');
    // as paradas do passeio (só o que existe na casa dela)
    const g0 = G();
    const N = api.state.natal;
    const plateHere = !!(N && N.y === visitYear() && N.plate === 'casa');
    const stops = [{ room: SALA, x: 980, line: 'Uau! Então é assim um Natal de verdade?! Me mostra tudo!' },
      { room: SALA, x: 560, line: 'O que é isso?! Uma árvore que brilha DENTRO de casa! E tem uma estrela lá no topo, igualzinho você me ensinou! ⭐' }];
    if ((api.state.gifts || []).length) stops.push({ room: SALA, x: 520, line: 'E essas caixinhas com laço?! Presentes embrulhados com carinho! 🎁' });
    stops.push({ room: SALA, x: 720, line: plateHere ? 'Biscoitos, leite e uma cenoura para as renas! Você deixou tudo certinho para o Papai Noel! 🍪' : 'Cadê os biscoitos do Papai Noel? Ainda dá tempo de deixar um pratinho perto da árvore! 🍪' });
    const cat = (api.cats() ? api.cats().list() : []).find((k) => !k.special && k.x < 7 * RW && api.roomOpen(Math.floor(k.x / RW)));
    if (cat) {
      const cx = cat.x - Math.floor(cat.x / RW) * RW;
      stops.push({ room: Math.floor(cat.x / RW), x: cx > 550 ? cx - 140 : cx + 140, line: `O que é isso?! Um bichinho peludo que faz miau! Oi, ${cat.name || 'gatinha'}! 💕`, sfx: 'meow' });
    }
    if (api.roomOpen(5)) stops.push({ room: 5, x: 560, line: 'Um boneco de neve! Igual ao que a gente fez lá no Morro Caracol! ⛄' });
    if (api.jackHere()) stops.push({ room: SALA, x: 640, line: 'E olha lá no céu estrelado: aquela estrela que brilha mais forte é o Jack, mostrando o caminho para o Papai Noel! ⭐💛' });
    stops.push({ room: SALA, x: 900, line: 'Obrigado por me mostrar um Natal de verdade! Agora eu volto para a Vila... Amanhã de manhã tem uma surpresa minha aqui! 🎁', bye: true });
    for (const S of stops) {
      if (!alive()) break;
      let x = S.room * RW + S.x;
      // nunca fica em cima do esconderijo do dia
      if (g0.h && g0.h.room === S.room && Math.abs(g0.h.x - S.x) < 150) x += S.x > 550 ? -170 : 170;
      if (Math.floor(ox / RW) !== S.room) {
        oss.style.opacity = '0';
        api.play('puff');
        await sleep(350);
        api.goRoom(S.room);
        await sleep(650);
        place(x, 488, -dir);
        oss.style.opacity = '';
        api.play('magic');
      } else await hop(x, 488);
      if (!alive()) break;
      if (S.sfx) api.play(S.sfx);
      api.speechAt(`Ossinho: ${S.line}`, ox, oy - 125, 44);
      api.speak(S.line, 'oss');
      // espera um pouquinho ou um toque nele para seguir
      await new Promise((res) => { visitNext = res; setTimeout(res, 5600); });
      visitNext = null;
    }
    // volta pelo portal
    if (alive()) {
      if (Math.floor(ox / RW) !== SALA) { api.goRoom(SALA); await sleep(700); place(SALA * RW + 900, 488, 1); }
      await hop(px, py);
      oss.style.opacity = '0';
      portal.classList.add('bye');
      api.play('magic');
      await sleep(800);
      st().visitY = visitYear();
      api.save();
      api.bumpStat('ossVisit');
      api.toast('🎃 O Ossinho voltou para a Vila das Abóboras. Amanhã de manhã tem um presente dele junto com os do Papai Noel! 🎁', 4600);
      api.checkMedals();
    }
    portal.remove();
    oss.remove();
    visiting = false;
  }

  return {
    lessons: VILA_LESSONS,
    st,
    lessonReady,
    lessonFlow,
    reqWaiting,
    reqTalk,
    onStat,
    openCloset,
    snowFight,
    treeFlow,
    ossRoom,
    openMap,
    openXylo,
    actions,
    get mapOpen() { return mapOpen; },
    setup() {
      stopLant();
      if (G().loc !== 'vila') return;
      renderOrn();
      startLant();
    },
    stop() { stopLant(); clearTimeout(visitTimer); },
    // visita de Natal: o main chama ao entrar no jogo, depois da foto e ao voltar para casa
    maybeVisit,
    visit: () => ossVisit(true),
    get visiting() { return visiting; },
    visitTap() { api.play('bones'); if (visitNext) visitNext(); },
    // toques que a Vila trata antes dos móveis
    tap(target, cx, cy) {
      const o = target.closest('.vorn');
      if (o) { onOrn(o, cx, cy); return true; }
      if (lant && target.closest('.lant')) { onLant(cx, cy); return true; }
      return false;
    },
    toy(name, t, cx, cy) {
      if (name === 'toymaker') { makeToy(t); return true; }
      if (name === 'ossCloset') { openCloset(); return true; }
      if (name === 'caderno') { openBook(); return true; }
      if (name === 'moSled') { slide(); return true; }
      if (name === 'vilaBells') { api.floatLabel('🔔 Blim-blom!', cx, cy - 20); return false; }
      if (name === 'moSign') { api.floatLabel('⛰️ Morro Caracol', cx, cy - 20); return false; }
      return false;
    },
  };
}
