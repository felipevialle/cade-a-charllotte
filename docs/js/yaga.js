// v5.18: a Bruxa Baba Yaga (a Vovó Yaga) na Praça da Vila das Abóboras.
// A casinha de pernas de galinha mora no fundo da Praça: tira cochilo sentada como uma galinha, dança, vira quando ela
// fala as palavras mágicas e dá uns passinhos para o lado quando a Charllotte do dia está escondida ali perto.
// O Ossinho apresenta a vizinha; quem decide bater na porta é ela. A vovó tem medo de que ela saia correndo, pergunta
// se ela tem medo (as duas respostas são bem-vindas) e pede ajuda: todo Natal faz biscoitos de mel e ninguém abre a porta.
// Daí vem o Voo do pilão (yaga-voo.js). Prêmios: medalha "Amiga da Vovó Yaga", lenço florido e enfeite da casinha.
// Fica de fora de propósito: susto, escuro, barulho alto, caveira, forno, caldeirão, poção e gato preto.
// state.yaga = { intro, met, named, scared, voos, turnDay, gift } (tudo opcional; save antigo abre sem nada disso).
// state.yagaOff (Área dos pais): sem o campo, a Baba Yaga aparece.
import { RW } from './art.js';
import { OSS_AT } from './vila-rooms.js';
import { ossinhoPortrait } from './ossinho.js';
import { yagaSVG, yagaPortrait, hutSVG, fenceSVG, hutOrnSVG, HUT, YAGA_CSS } from './yaga-art.js';
import { openYagaVoo } from './yaga-voo.js';
import { avatarSVG } from './avatar.js';

const PRACA = 7;
export const MAGIC_WORDS = 'Casinha, casinha, vira de costas para a floresta e de frente para mim!';
const CHATS = [
  'A minha casinha adora dançar! Quando ninguém está olhando, ela dança até de madrugada.',
  'A minha casinha tira cochilo sentada, igualzinho uma galinha chocando ovo. Hihi!',
  'O segredo do biscoito de mel é mexer devagarinho e cantar baixinho.',
  'O Ossinho é o meu vizinho favorito. Ele sempre me dá bom dia!',
  'Eu tinha medo de pisca-pisca... Agora eu acho bonito: ele pisca para dar oi!',
  'As janelas da minha casinha ficam sempre acesas. Assim ninguém fica no escuro!',
  'A minha casinha é muito educada: quando a gente pede com as palavras mágicas, ela vira na hora.',
  'Antes ninguém me visitava. Agora eu tenho você!',
];
const STORY = [
  { mood: 'talk', say: 'Na minha terra, lá longe, contam muitas histórias sobre mim. Em algumas eu sou brava... mas em muitas eu ajudo quem é gentil!' },
  { mood: 'happy', say: 'Uma vez uma menina chamada Vasilisa veio pedir fogo para a casa dela. Ela era educada, trabalhadeira e muito gentil. Eu dei para ela uma lanterna mágica que iluminou o caminho todinho até em casa!' },
  { mood: 'happy', say: 'E sabia que “baba” quer dizer vovó? Em russo, em ucraniano, em polonês... Então eu sou a vovó de todo mundo! Hihi!' },
];

export function initYaga(api) {
  const G = () => api.G;
  const st = () => {
    const y = (api.state.yaga = api.state.yaga && typeof api.state.yaga === 'object' ? api.state.yaga : {});
    if (typeof y.voos !== 'number') y.voos = 0;
    return y;
  };
  const enabled = () => !api.state.yagaOff && api.roomOpen(PRACA);
  const name = () => (st().named ? 'Vovó Yaga' : 'Baba Yaga');
  const today = () => api.todayKey();
  const turnedToday = () => st().turnDay === today();
  const inPraca = () => G().loc === 'vila' && G().room === PRACA;
  const sleep = (ms) => new Promise((res) => setTimeout(res, ms));
  let busy = false;
  let tickT = 0;
  let idleIn = 8;
  let idleUntil = 0;
  let hereS = 0;
  let knocking = null;
  let aside = false;
  let cssOn = false;

  function addCSS() {
    if (cssOn) return;
    cssOn = true;
    const s = document.createElement('style');
    s.textContent = YAGA_CSS;
    document.head.appendChild(s);
  }
  const slot = () => api.svg.querySelector(`[data-yaga="${PRACA}"]`);
  const hut = () => api.svg.querySelector(`[data-yaga="${PRACA}"] .yhut`);
  const hutPt = (dy = -90) => [PRACA * RW + HUT.x + (aside ? HUT.step : 0), HUT.y + dy];

  // ---------- a casinha na Praça ----------
  function render() {
    const el = slot();
    if (!el) return;
    addCSS();
    if (!enabled()) { el.innerHTML = ''; return; }
    el.innerHTML = fenceSVG() + hutSVG({ front: turnedToday(), met: !!st().met });
    const h = hut();
    const wi = h && h.querySelector('.yh-wi');
    if (wi) wi.innerHTML = yagaSVG(st().met ? 'happy' : 'shy');
    aside = false;
    updateAside(true);
  }
  // a Charllotte de hoje está escondida aqui na Praça? a casinha chega para o lado (uma pistinha)
  function updateAside(now = false) {
    const g = G();
    const want = !!(g.h && g.h.room === PRACA && !g.found);
    if (want === aside) return;
    aside = want;
    const h = hut();
    if (!h) return;
    const pos = h.querySelector('.yh-pos');
    if (now) {
      pos.style.transition = 'none';
      pos.style.transform = want ? `translateX(${(HUT.step / HUT.s).toFixed(1)}px)` : '';
      void pos.getBoundingClientRect();
      pos.style.transition = '';
      return;
    }
    h.classList.remove('nap', 'sit', 'dance');
    h.classList.add('walk');
    pos.style.transform = want ? `translateX(${(HUT.step / HUT.s).toFixed(1)}px)` : '';
    setTimeout(() => { const h2 = hut(); if (h2) h2.classList.remove('walk'); }, 1900);
  }
  // cochilo, dancinha e passinhos (só quando ninguém está conversando com ela)
  function idle() {
    const h = hut();
    if (!h || busy || knocking || h.classList.contains('open')) return;
    if (Date.now() < idleUntil) return;
    idleIn -= 1;
    if (idleIn > 0) return;
    idleIn = 9 + Math.floor(Math.random() * 7);
    const pickN = Math.random();
    if (pickN < 0.45) {
      h.classList.add('sit', 'nap');
      idleUntil = Date.now() + 7000;
      setTimeout(() => { const h2 = hut(); if (h2 && !busy) h2.classList.remove('sit', 'nap'); }, 7000);
    } else if (pickN < 0.8) {
      h.classList.add('dance');
      idleUntil = Date.now() + 3400;
      setTimeout(() => { const h2 = hut(); if (h2) h2.classList.remove('dance'); }, 3400);
    } else {
      h.classList.add('walk');
      idleUntil = Date.now() + 1300;
      setTimeout(() => { const h2 = hut(); if (h2) h2.classList.remove('walk'); }, 1300);
    }
  }
  // o Ossinho apresenta a vizinha (uma vez só), depois de uns segundos na Praça com o mapa fechado
  function maybeIntro() {
    const s = st();
    if (s.intro || s.met || busy) { hereS = 0; return; }
    if (api.quiet() || api.mapOpen() || api.ossRoom() !== PRACA) { hereS = 0; return; }
    hereS += 1;
    if (hereS < 6) return;
    s.intro = true;
    api.save();
    const t = 'Psiu! Essa casinha de pernas de galinha é da minha vizinha, a Baba Yaga. Todo mundo tem medo dela, mas ela é um amor! Toque na casinha para conhecer!';
    const [x, y] = OSS_AT[PRACA];
    api.speechAt(`Ossinho: ${t}`, PRACA * RW + x, y - 125, 44);
    api.speak(t, 'oss');
    api.play('bones');
    const h = hut();
    if (h) { h.classList.remove('sit', 'nap'); h.classList.add('dance'); setTimeout(() => { const h2 = hut(); if (h2) h2.classList.remove('dance'); }, 2600); }
  }
  function tick() {
    if (!enabled() || !inPraca()) return;
    updateAside();
    idle();
    maybeIntro();
  }

  // ---------- ela chega perto da casinha ----------
  // para em x 790 da Praça: longe da abóbora gigante e da árvore torta (os esconderijos) e da chave (720, 352)
  function walkNear() {
    const pl = api.player();
    if (!pl || !inPraca()) return Promise.resolve();
    return new Promise((res) => {
      let ok = false;
      const go = () => { if (!ok) { ok = true; res(); } };
      pl.walkTo(PRACA * RW + 790, 486, () => { pl.face(-1); go(); });
      setTimeout(go, 2500);
    });
  }
  const sayAtHut = (text, voice = true) => {
    const [x, y] = hutPt(-205);
    api.speechAt(`${name()}: ${text}`, x, y, 40);
    if (voice) api.speak(text, 'yaga');
  };

  // ---------- os cartões (o mesmo jeito das aulas do Ossinho) ----------
  const cardHTML = ({ face, h2, say, big = '', opts = [], later = null }) => `<div class="vl-card yg-card"><div class="vl-oss">${face}</div><div class="vl-body">
    <h2>${h2}</h2><p class="vl-say">${say}</p>${big}
    <div class="vl-opts">${opts.map((o) => `<button class="vl-opt${o.wide ? ' wide' : ''}" data-y="${o.id}"><span>${o.icon}</span><small>${o.label}</small></button>`).join('')}</div>
    ${later ? `<button class="big-btn grey vl-later" data-y="${later.id}">${later.label}</button>` : ''}</div></div>`;
  // abre um cartão de vários passos. step(id) devolve o próximo passo ou { close: resposta }
  function dialog(first, next, voice = 'yaga') {
    return new Promise((resolve) => {
      let closed = false;
      api.openModal(cardHTML(first), 'wide vl-modal yg-modal').then((a) => { closed = true; resolve(a); });
      const card = document.querySelector('#modal-card');
      const show = (S) => {
        if (S !== first) card.innerHTML = cardHTML(S);
        if (S.speak !== false) api.speak(S.speakText || S.say, S.voice || voice);
        if (S.sfx) api.play(S.sfx);
        card.querySelectorAll('[data-y]').forEach((b) => b.addEventListener('click', () => {
          if (closed) return;
          api.play('tap');
          const n = next(b.dataset.y, S);
          if (!n || n.close) { api.closeModal(n ? n.close : b.dataset.y); return; }
          show(n);
        }));
      };
      show(first);
    });
  }
  const yFace = (mood) => yagaPortrait(mood);

  // 1) o Ossinho apresenta a vizinha
  function ossCard() {
    return dialog({
      face: ossinhoPortrait(), h2: '🏚️ A casinha de pernas de galinha',
      say: 'Essa é a minha vizinha, a Baba Yaga. Todo mundo tem medo dela, mas ela é um amor! Ela quase nunca recebe visita... Quer conhecer?',
      opts: [{ id: 'yes', icon: '👋', label: 'Quero conhecer!' }], later: { id: 'no', label: 'Agora não' },
    }, (id) => ({ close: id }), 'oss');
  }
  // 2) as palavras mágicas para a casinha virar
  function wordsCard() {
    const first = !st().met;
    return dialog({
      face: ossinhoPortrait(), h2: first ? '✨ As palavras mágicas' : '✨ A casinha está de costas',
      say: first ? 'A casinha está de costas! Para ela virar, a gente fala as palavras mágicas. Fala comigo, bem alto:' : 'Ela virou de costas de novo! Fala as palavras mágicas:',
      big: `<p class="yg-words">“${MAGIC_WORDS}”</p>`,
      speakText: `${first ? 'Fala comigo, bem alto:' : 'Fala as palavras mágicas:'} ${MAGIC_WORDS}`,
      opts: [{ id: 'hear', icon: '🔊', label: 'Ouvir de novo' }, { id: 'ok', icon: '✨', label: 'Falei!' }], later: { id: 'no', label: 'Agora não' },
    }, (id, S) => {
      if (id === 'hear') { api.speak(MAGIC_WORDS, 'oss'); return { ...S, speak: false }; }
      return { close: id };
    }, 'oss');
  }
  // a casinha acorda, vira de frente e se senta para ela bater na porta
  async function turnHut() {
    const h = hut();
    if (!h) return;
    h.classList.remove('nap', 'sit', 'dance', 'walk');
    api.play('magic');
    const [x, y] = hutPt(-110);
    const pt = api.svgToClient(x, y);
    api.burst(pt.x, pt.y, ['✨', '⭐', '🍪'], 12);
    h.classList.add('dance');
    await sleep(1100);
    h.classList.remove('dance');
    h.classList.add('turning');
    api.play('whoosh');
    await sleep(430);
    h.classList.add('front');
    await sleep(520);
    h.classList.remove('turning');
    st().turnDay = today();
    api.save();
    await sleep(200);
    h.classList.add('sit');
    api.play('boing');
    await sleep(700);
  }
  // 3) ela bate na porta (3 toques na casinha)
  function knockFlow() {
    const h = hut();
    if (!h) return Promise.resolve(false);
    h.classList.add('sit');
    api.toast('👊 Toque na casinha 3 vezes para bater na porta: toc, toc, toc!', 4200);
    return new Promise((res) => {
      const t = setTimeout(() => done(false), 40000);
      const done = (v) => { clearTimeout(t); knocking = null; res(v); };
      knocking = { n: 0, done };
    });
  }
  function knock() {
    const k = knocking;
    if (!k) return;
    k.n += 1;
    api.play('click');
    const h = hut();
    if (h) { h.classList.remove('boing'); void h.getBoundingClientRect(); h.classList.add('boing'); setTimeout(() => h.classList.remove('boing'), 550); }
    const [x, y] = hutPt(-40);
    const pt = api.svgToClient(x, y);
    api.floatLabel(k.n < 3 ? 'Toc!' : 'Toc! 🚪', pt.x, pt.y);
    if (k.n >= 3) setTimeout(() => k.done(true), 500);
  }
  async function openDoor() {
    const h = hut();
    if (!h) return;
    h.classList.add('sit');
    const wi = h.querySelector('.yh-wi');
    if (wi) wi.innerHTML = yagaSVG(st().met ? 'happy' : 'shy');
    await sleep(300);
    h.classList.add('open');
    api.play('open');
    await sleep(1300);
  }
  function closeDoor() {
    const h = hut();
    if (!h) return;
    h.classList.remove('open');
    setTimeout(() => { const h2 = hut(); if (h2 && !busy) h2.classList.remove('sit'); }, 900);
  }

  // 4) a primeira conversa
  function meetDialog() {
    const s = st();
    const steps = {
      a: { face: yFace('shy'), h2: '🚪 A porta abriu...', say: 'Oi... Você não vai sair correndo, né? Todo mundo sai correndo quando me vê...',
        opts: [{ id: 'b', icon: '🤝', label: 'Não vou!' }, { id: 'b2', icon: '👋', label: 'Oi, vovó!' }] },
      b: { face: yFace('talk'), h2: '🚪 A porta abriu...', say: 'Ufa! Então me conta uma coisa... Você tem medo de mim?',
        opts: [{ id: 'pouco', icon: '🤏', label: 'Um pouquinho' }, { id: 'nao', icon: '💪', label: 'Não!' }] },
      pouco: { face: yFace('happy'), h2: '💛 Tudo bem!', say: 'Um pouquinho? Tudo bem! Eu também tenho medo de pisca-pisca: ele pisca sozinho! Hihi! A gente vai se conhecendo devagarinho.',
        opts: [{ id: 'c', icon: '❓', label: 'Qual é o seu nome?' }] },
      nao: { face: yFace('happy'), h2: '💛 Que coragem!', say: 'Não?! Que coragem! Você é a primeira pessoa que não sai correndo! Eu estou tão feliz!',
        opts: [{ id: 'c', icon: '❓', label: 'Qual é o seu nome?' }] },
      c: { face: yFace('happy'), h2: '👵 Muito prazer!', say: 'Lá na minha terra me chamam de Baba Yaga. Sabia que “baba” quer dizer vovó? Então pode me chamar de Vovó Yaga!',
        opts: [{ id: 'd', icon: '👵', label: 'Oi, Vovó Yaga!' }] },
      d: { face: yFace('talk'), h2: '🍪 O problema da Vovó Yaga', say: 'Todo Natal eu faço biscoitos de mel para a Vila inteira... Mas quando eu bato nas portas, ninguém abre. Acho que eles têm medo de mim.',
        opts: [{ id: 'e', icon: '🍪', label: 'Eu te ajudo!' }], later: { id: 'later', label: 'Depois' } },
      e: { face: yFace('happy'), h2: '🧹 Vamos de pilão!', say: 'Você me ajuda?! Então vamos de pilão! A gente voa por cima da Vila e joga os biscoitos pelas chaminés. Assim ninguém precisa abrir a porta!',
        opts: [{ id: 'voo', icon: '🧹', label: 'Vamos de pilão!', wide: true }], later: { id: 'later', label: 'Depois' }, sfx: 'magic' },
    };
    return dialog(steps.a, (id) => {
      if (id === 'b2') return steps.b;
      if (id === 'pouco' || id === 'nao') { s.scared = id; api.save(); }
      if (id === 'c') return steps.c;
      if (id === 'd') { s.met = true; s.named = true; api.save(); const h = hut(); if (h) h.classList.remove('unmet'); return steps.d; }
      if (id === 'later' || id === 'voo') return { close: id };
      return steps[id] || { close: id };
    });
  }
  // 5) nas outras visitas: um cardápio
  function menuDialog() {
    const g = G();
    const hint = g.h && g.h.room === PRACA && !g.found;
    const hello = hint ? 'Psiu! A minha casinha deu uns passinhos para o lado... Acho que tem alguém escondido aqui na Praça!'
      : st().voos ? ['Que bom que você voltou! Vamos voar de pilão?', 'Oi, minha ajudante favorita!', 'Chegou visita! A minha casinha até dançou!'][Math.floor(Math.random() * 3)]
        : 'Oi! Os biscoitos de mel já estão prontinhos. Vamos levar para a Vila?';
    const menu = { face: yFace('happy'), h2: '👵 Vovó Yaga', say: hello,
      opts: [{ id: 'voo', icon: '🧹', label: 'Voo do pilão' }, { id: 'story', icon: '📜', label: 'Uma história' }, { id: 'chat', icon: '💬', label: 'Conversar' }],
      later: { id: 'bye', label: '👋 Tchau' } };
    let si = 0;
    let ci = Math.floor(Math.random() * CHATS.length);
    return dialog(menu, (id) => {
      if (id === 'voo' || id === 'bye') return { close: id };
      if (id === 'story') { si = 0; return storyStep(si); }
      if (id === 'snext') { si += 1; return si < STORY.length ? storyStep(si) : { ...menu, say: 'Gostou? Quer mais alguma coisa?' }; }
      if (id === 'chat') { ci = (ci + 1) % CHATS.length; return { face: yFace('talk'), h2: '💬 Conversa com a vovó', say: CHATS[ci], opts: [{ id: 'chat', icon: '💬', label: 'Mais!' }, { id: 'menu', icon: '↩️', label: 'Voltar' }], later: { id: 'bye', label: '👋 Tchau' } }; }
      if (id === 'menu') return { ...menu, say: 'O que vamos fazer?' };
      return { close: id };
    });
    function storyStep(i) {
      const S = STORY[i];
      return { face: yFace(S.mood), h2: `📜 Uma história da Vovó Yaga (${i + 1}/${STORY.length})`, say: S.say,
        opts: [{ id: 'snext', icon: i < STORY.length - 1 ? '➡️' : '💛', label: i < STORY.length - 1 ? 'E daí?' : 'Que legal!' }], later: { id: 'bye', label: '👋 Tchau' } };
    }
  }

  // ---------- o voo e os presentes ----------
  async function flight() {
    const res = await openYagaVoo({ look: api.look(), sfx: api.play, speak: (t) => api.speak(t, 'yaga') });
    if (!res.done) {
      if (inPraca()) setTimeout(() => sayAtHut('Tudo bem! Os biscoitos ficam quentinhos esperando. Volte quando quiser!'), 500);
      return;
    }
    const s = st();
    const firstTime = !s.voos;
    s.voos += 1;
    api.save();
    api.bumpStat('yagaVoos');
    if (firstTime || !s.gift) await gifts();
    else if (inPraca()) setTimeout(() => sayAtHut('Que voo lindo! A Vila inteira está com cheirinho de mel!'), 500);
    api.checkMedals();
  }
  async function gifts() {
    const s = st();
    s.gift = true;
    api.state.unlocks = api.state.unlocks || {};
    api.state.unlocks.yaga = true;
    api.save();
    api.play('gift');
    const look = { ...(api.look() || {}), head: 'lencoFlorido' };
    const scarf = `<svg viewBox="-66 -250 132 134" aria-hidden="true">${avatarSVG(look, { hit: false })}</svg>`;
    const orn = `<svg viewBox="-20 -21 40 40" aria-hidden="true">${hutOrnSVG(0, 0)}</svg>`;
    const a = await dialog({
      face: yFace('happy'), h2: '🎁 Presentes da Vovó Yaga',
      say: 'Obrigada, ajudante! Pela primeira vez a Vila inteira ganhou os meus biscoitos! Fiz dois presentinhos para você:',
      big: `<div class="yg-gifts"><div class="yg-gift">${scarf}<b>Lenço florido</b><small>igual ao meu! (no guarda-roupa)</small></div>` +
        `<div class="yg-gift">${orn}<b>Casinha de pernas de galinha</b><small>enfeite para a árvore</small></div>` +
        '<div class="yg-gift"><span class="md-i">🧹</span><b>Medalha</b><small>Amiga da Vovó Yaga</small></div></div>',
      opts: [{ id: 'try', icon: '👗', label: 'Experimentar o lenço' }], later: { id: 'ok', label: 'Oba! 💛' },
    }, (id) => ({ close: id }));
    if (a === 'try') api.openCloset();
    else if (inPraca()) setTimeout(() => sayAtHut('O enfeite da casinha já está na caixa de enfeites da árvore!'), 500);
  }

  // ---------- o encontro (tocar na casinha ou no balão) ----------
  async function flow() {
    if (busy || !enabled()) return;
    if (!inPraca()) return;
    busy = true;
    api.closeBubble();
    api.clearSpeech();
    let fly = false;
    try {
      await walkNear();
      const s = st();
      if (!s.met) {
        const a = await ossCard();
        if (a !== 'yes') return;
        s.intro = true;
        api.save();
      }
      if (!turnedToday()) {
        const w = await wordsCard();
        if (w !== 'ok') return;
        await turnHut();
      }
      if (!s.met) {
        const k = await knockFlow();
        if (!k) { const h = hut(); if (h) h.classList.remove('sit'); return; }
      } else api.play('click');
      await openDoor();
      if (!inPraca()) return;
      const r = s.met ? await menuDialog() : await meetDialog();
      if (r === 'voo') fly = true;
      else if (r === 'later') sayAtHut('Tudo bem! A minha casinha fica sempre acesa. Volte quando quiser!');
      else if (r === 'bye') sayAtHut(['Tchau! Volte sempre!', 'Tchau, ajudante! Um beijo de vovó!', 'Até logo! Vou fazer mais biscoitos!'][Math.floor(Math.random() * 3)]);
    } finally {
      closeDoor();
      busy = false;
    }
    if (fly) {
      busy = true;
      try { await flight(); } finally {
        busy = false;
        setTimeout(() => { const h = hut(); if (h && !busy) h.classList.remove('sit'); }, 1500);
      }
    }
  }

  return {
    st,
    name,
    flow,
    get busy() { return busy || !!knocking; },
    setup() {
      clearInterval(tickT);
      hereS = 0;
      render();
      if (enabled() && G().loc === 'vila') tickT = setInterval(tick, 1000);
    },
    stop() {
      clearInterval(tickT);
      hereS = 0;
      if (knocking) knocking.done(false);
    },
    // toques na casinha (o main chama antes dos móveis)
    tap(target) {
      if (!enabled() || !target.closest || !target.closest('.yhut')) return false;
      if (knocking) { knock(); return true; }
      const h = hut();
      if (h && h.classList.contains('nap') && !busy) {
        h.classList.remove('nap', 'sit');
        api.play('boing');
      }
      flow();
      return true;
    },
    // ação no balão da Praça
    action(room) {
      if (room !== PRACA || !enabled()) return null;
      return { id: 'yaga', icon: st().met ? '👵' : '🏚️', label: st().met ? 'Vovó Yaga' : 'Casinha', run: () => flow() };
    },
    // atalhos do modo dev
    dev: {
      meet: async () => { if (!inPraca()) return 'vá para a Praça da Vila'; flow(); return 'ok'; },
      fly: () => flight(),
      reset: () => { delete api.state.yaga; if (api.state.unlocks) delete api.state.unlocks.yaga; if (api.state.stats) delete api.state.stats.yagaVoos; api.save(); render(); },
    },
  };
}
