// Barraca de chá na casa da vó Silvana (v5.10): a família faz o pedido e ela monta o chá.
// Sem relógio e sem errar: cada um espera com calma, e quanto mais parecido com o pedido, mais estrelinhas (como no piano).
// Depois da família, às vezes chega uma visita: uma das gatinhas ou o Ossinho (pelo portal de abóbora).
// O pedido aparece em desenhos (copo, chá e extras), para quem ainda está aprendendo a ler.
// Depois de montar, ela enche o copo segurando o bule e solta na faixa dourada (sem derramar, ganha mais uma estrelinha).
// Às vezes o cliente pede para levar até ele: ela leva a bandeja girando o celular como um volante para não pingar.
// A rodada começa fácil e aperta um pouquinho a cada cliente.
// v5.20: ao abrir, ela escolhe os chás da vó ou o cardápio de festa (festa.js), com bebidas de várias etapas e pedido de cabeça.
// v5.21: chá arco-íris (arrastar o bule para inclinar devagarinho, senão as cores misturam) e vitamina (segurar para bater até a cor do pedido).
import { MILK, PEARLS, STRAWS, DRINK_STEPS, FESTA_INNER, FESTA_CLIPS, BANDS, festaOrder, festaText, festaHits, emptyMake,
  canecaSVG, bolhaSVG, drinkSVG, JUG_SPOUT, jugSVG, festaBubble, cardBackSVG, mixCol,
  FRUITS, FRUIT_IDS, vitaCol, arcoSVG, liquiSVG, vitaCopoSVG, garnishSVG } from './festa.js';
const r = (x, y, w, h, f, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''} fill="${f}" ${extra}/>`;
const c = (cx, cy, rad, f, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${f}" ${extra}/>`;
const e = (cx, cy, rx, ry, f, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const p = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const line = (d, col, w = 2, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const pickOne = (a) => a[Math.floor(Math.random() * a.length)];
const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

// ---------- cardápio ----------
export const CUPS = {
  taca: { name: 'Taça', na: 'na taça' },
  xicara: { name: 'Xícara', na: 'na xícara' },
  copo: { name: 'Copo', na: 'no copo' },
};
export const TEAS = {
  amora: { name: 'Amora', icon: '🫐', col: '#9B2F74', de: 'um chá de amora', hot: true },
  camomila: { name: 'Camomila', icon: '🌼', col: '#E9B93A', de: 'um chá de camomila', hot: true },
  hortela: { name: 'Hortelã', icon: '🌿', col: '#5DB37E', de: 'um chá de hortelã', hot: true },
  mate: { name: 'Mate', icon: '🧉', col: '#C2813E', de: 'um mate', hot: false },
};
export const EXTRAS = {
  mel: { name: 'Mel', icon: '🍯', com: 'mel' },
  gelo: { name: 'Gelo', icon: '🧊', com: 'gelo' },
  limao: { name: 'Limão', icon: '🍋', com: 'limão' },
  bolacha: { name: 'Bolachinha', icon: '🍪', com: 'bolachinha' },
};
const EX_ORDER = ['mel', 'gelo', 'limao', 'bolacha'];

// quem vem na barraca e o que costuma pedir
const GUESTS = {
  silvana: { leva: 'Leva lá na sala pra mim, meu amor?', family: true, name: 'Vó Silvana', thanks: 'Obrigada', orders: [{ cup: 'xicara', tea: 'camomila', extras: ['mel'] }, { cup: 'xicara', tea: 'camomila', extras: ['mel', 'bolacha'] }],
    hi: ['Oi, meu amor! ', 'Que barraca mais linda! '], yumF: ['Hmmm! Chocolate quentinho de Natal, do jeitinho que eu gosto! 🎄💚', 'Que caneca mais linda, meu amor! 🎄💚'], yum: ['Hmmm! Igualzinho ao que eu gosto! 💚', 'Que delícia, meu amor! 💚'] },
  camargo: { leva: 'Leva lá na churrasqueira? Estou de olho na carne! 🔥', family: true, name: 'Vô Camargo', thanks: 'Obrigado', orders: [{ cup: 'copo', tea: 'mate', extras: ['gelo', 'limao'] }, { cup: 'copo', tea: 'mate', extras: ['gelo'] }],
    hi: ['Pro rei do churrasco: ', 'Ufa, que calor na churrasqueira! '], yumF: ['Ahhh! Vitamina de banana! Agora o churrasco sai! 🔥', 'Que vitamina caprichada! Deu até força pro churrasco! 💪'], yum: ['Ahhh! Geladinho! Agora o churrasco sai! 🔥', 'Que mate caprichado! 😄'] },
  lucas: { leva: 'Leva lá no microfone? 🎤', family: true, name: 'Tio Lucas', thanks: 'Obrigado', orders: [{ cup: 'taca', tea: 'amora', extras: ['bolacha'] }, { cup: 'taca', tea: 'amora', extras: [] }],
    hi: ['Calma aí que vou pegar um biricutico... Não! Hoje eu quero chá! ', 'Atenção, atenção! Pedido do tio Lucas: '], yumF: ['Atenção, atenção: as bolinhas mais famosas de Piratininga! 🎤', 'Nota 10, com bolinhas! 🎤'], yum: ['Atenção, atenção: o melhor chá de Piratininga! 🎤', 'Hmmm! Nota 10! 🎤'] },
  mari: { leva: 'Can you bring it? Leva lá na piscina? 🏊', family: true, name: 'Tia Mari', thanks: 'Obrigada', orders: [{ cup: 'xicara', tea: 'hortela', extras: ['limao'] }, { cup: 'taca', tea: 'hortela', extras: ['mel'] }],
    hi: ['One mint tea, please! ', 'Hello, hello! '], hiF: ['Hello, hello! ', 'Rainbow time! ', 'Something special, please! '], yumF: ['Delicious! Parece poção mágica! 💙', 'Wow! A rainbow! Um arco-íris de verdade! 🌈💙', 'Yummy! Que bebida linda! 💙'], yum: ['Delicious! Uma delícia! 💙', 'Yummy! Que chá mágico! 💙'] },
  // visitas (o desenho vem do main.js: as gatinhas, o Ossinho e a Vovó Yaga do jogo)
  jack: { leva: 'Leva no meu cantinho? ⭐', name: 'Jack', thanks: 'Obrigado', orders: [{ cup: 'xicara', tea: 'camomila', extras: [] }, { cup: 'xicara', tea: 'camomila', extras: ['bolacha'] }],
    hi: ['Prrr... desci do céu estrelado só pra isso! ⭐ ', 'Miau! '], yum: ['Prrr... que chazinho quentinho! ⭐', 'Miau! Delícia! ⭐'] },
  cereja: { leva: 'Leva no tapete? 🍒', name: 'Cereja', thanks: 'Obrigada', orders: [{ cup: 'xicara', tea: 'hortela', extras: [] }, { cup: 'taca', tea: 'amora', extras: [] }],
    hi: ['Miau! Eu sou a mais rápida da fila! 🍒 ', 'Miau! '], yum: ['Miau! Que delícia! 🍒', 'Prrrr... gostei! 🍒'] },
  amora: { leva: 'Leva no cesto? 💜', name: 'Amora', thanks: 'Obrigada', orders: [{ cup: 'xicara', tea: 'amora', extras: [] }, { cup: 'xicara', tea: 'amora', extras: ['mel'] }],
    hi: ['Miaau! Chá de amora pra Amora! 💜 ', 'Miau! '], yum: ['Miaau! Combina comigo! 💜', 'Prrrr... perfeito! 💜'] },
  ossinho: { leva: 'Leva lá no portal de abóbora? 🎃', name: 'Ossinho', thanks: 'Obrigado', orders: [{ cup: 'taca', tea: 'amora', extras: ['bolacha'] }, { cup: 'taca', tea: 'mate', extras: ['gelo'] }],
    hi: ['Vim pelo portal de abóbora! 🎃 ', 'Ho ho ho... buu! 🎃 '], yumF: ['Que delícia de arrepiar! 💀', 'Assustadoramente gostoso! 🎃'], yum: ['Que chá assustadoramente gostoso! 🎃', 'Delícia de arrepiar! 💀'] },
  // v5.20: a Vovó Yaga só vem no cardápio de festa (e só depois que as duas já se conheceram na Vila)
  yaga: { leva: 'Leva pra mim, ajudante? Minhas pernas de vovó estão cansadas! 🧹', name: 'Vovó Yaga', thanks: 'Obrigada', orders: [],
    hi: ['Toc, toc! Posso entrar na fila? Trouxe um potinho de mel! 🍯 ', 'Que barraca mais cheirosa! '], yum: ['Hmmm! Combina com os meus biscoitos de mel! 🍪', 'Que delícia, ajudante! 🍯'] },
};

const joinE = (a) => (a.length <= 1 ? a.join('') : `${a.slice(0, -1).join(', ')} e ${a[a.length - 1]}`);
export function orderText(o) {
  const ex = EX_ORDER.filter((k) => o.extras.includes(k)).map((k) => EXTRAS[k].com);
  return `${TEAS[o.tea].de} ${CUPS[o.cup].na}${ex.length ? `, com ${joinE(ex)}` : ', sem nada'}`;
}

// ---------- desenhos ----------
// por dentro dos copos (para o chá subir enquanto ela enche): 0 = vazio, 1 = na borda
const INNER = {
  taca: { clip: 'M-23 -80 Q-25 -31 0 -30 Q25 -31 23 -80 Z', bot: -30, top: -80, w: 22 },
  copo: { clip: 'M-19.5 -91 L19.5 -91 L15.8 -3 L-15.8 -3 Z', bot: -3, top: -91, w: 19 },
  xicara: { bot: -8, top: -52, w: 28, opaque: true },
};
const INN = { ...INNER, ...FESTA_INNER }; // com os copos do cardápio de festa
const scaleOf = (cup) => (cup === 'bolha' || cup === 'arco' || cup === 'liqui' ? 1 : 1.35); // os copos altos e o liquidificador ficam menores na bancada (não tampam o pedido)
export const BAND = 0.72; // a medida certinha (meio da faixa dourada)
const levelY = (cup, lv) => INN[cup].bot + (INN[cup].top - INN[cup].bot) * Math.max(0, Math.min(1, lv));
const liquid = (cup, lv, col) => {
  if (lv <= 0.005) return '';
  const y = levelY(cup, lv);
  return `<rect x="-30" y="${y.toFixed(1)}" width="60" height="${(INNER[cup].bot - y + 3).toFixed(1)}" fill="${col}" opacity=".92" clip-path="url(#tsClip-${cup})"/>`;
};
// a faixa dourada pontilhada no vidro
const bandLine = (cup) => { const y = levelY(cup, BAND).toFixed(1); const w = INNER[cup].w; return line(`M${-w} ${y} L${w} ${y}`, '#E5B400', 2, 'stroke-dasharray="4 3" opacity=".9"'); };
export const CLIP_DEFS = `<defs>${['taca', 'copo'].map((k) => `<clipPath id="tsClip-${k}" clipPathUnits="userSpaceOnUse"><path d="${INNER[k].clip}"/></clipPath>`).join('')}${FESTA_CLIPS}</defs>`;

// o copo com o chá (origem embaixo, no meio). o = { cup, tea, extras: [] }
// lv: enquanto ela enche (0 a 1); sem lv, o chá aparece na medida
export function cupSVG(o, big = true, lv = null) {
  const tea = o.tea ? TEAS[o.tea] : null;
  const ex = new Set(o.extras || []);
  let s = '';
  let rim = [0, -60];
  let surf = -50;
  if (o.cup === 'taca') {
    s += e(0, 0, 22, 5, '#1E1E22') + r(-2.6, -30, 5.2, 30, '#1E1E22', 2) + e(0, -29, 7, 2.6, '#1E1E22');
    if (tea) s += lv == null ? p('M-21 -64 Q-22 -32 0 -31 Q22 -32 21 -64 Z', tea.col, 'opacity=".92"') : liquid('taca', lv, tea.col);
    s += p('M-25 -80 Q-27 -30 0 -28 Q27 -30 25 -80 Z', '#EAF4F7', 'opacity=".35" stroke="#9FB8C4" stroke-width="1.6"');
    s += line('M-18 -72 Q-19 -48 -12 -38', '#FFFFFF', 2.4, 'opacity=".7"');
    if (lv != null && big) s += bandLine('taca');
    rim = [25, -80];
    surf = lv == null ? -64 : levelY('taca', lv);
  } else if (o.cup === 'copo') {
    if (tea) s += lv == null ? p('M-18 -66 L18 -66 L15.4 -3 L-15.4 -3 Z', tea.col, 'opacity=".9"') : liquid('copo', lv, tea.col);
    s += p('M-21 -92 L21 -92 L17 0 L-17 0 Z', '#EAF4F7', 'opacity=".32" stroke="#9FB8C4" stroke-width="1.6"');
    s += line('M-14 -84 L-11 -10', '#FFFFFF', 2.6, 'opacity=".7"') + e(0, 0, 17, 2.4, '#9FB8C4', 'opacity=".4"');
    if (lv != null && big) s += bandLine('copo');
    rim = [21, -92];
    surf = lv == null ? -66 : levelY('copo', lv);
  } else if (o.cup === 'xicara') {
    s += e(0, -1, 40, 7, '#FFFFFF', 'stroke="#E3D7CC" stroke-width="1.5"') + e(0, -3, 24, 3.4, '#F2E8DE');
    s += c(31, -34, 10, 'none', 'stroke="#FFFFFF" stroke-width="6"') + c(31, -34, 10, 'none', 'stroke="#E3D7CC" stroke-width="1.2"');
    s += p('M-31 -52 L31 -52 Q29 -8 0 -7 Q-29 -8 -31 -52 Z', '#FFFFFF', 'stroke="#E3D7CC" stroke-width="1.5"');
    [[-16, -32, '#F49AC1'], [6, -24, '#7FC8A9'], [18, -40, '#F49AC1'], [-4, -42, '#FFD166']].forEach(([x, y, col]) => {
      s += [0, 72, 144, 216, 288].map((a) => c((x + Math.cos((a * Math.PI) / 180) * 3.4).toFixed(1), (y + Math.sin((a * Math.PI) / 180) * 3.4).toFixed(1), 2.4, col)).join('') + c(x, y, 1.5, '#E0A030');
    });
    if (lv == null) s += e(0, -52, 31, 6.5, tea ? tea.col : '#F4EEE8', 'stroke="#E3D7CC" stroke-width="1.5"');
    else {
      // a xícara não é de vidro: o chá aparece lá em cima, crescendo até a borda
      const k = Math.max(0, Math.min(1, lv / BAND));
      s += e(0, -52, 31, 6.5, '#F4EEE8', 'stroke="#E3D7CC" stroke-width="1.5"');
      if (tea && k > 0.02) s += e(0, (-52 + 1.6 * (1 - k)).toFixed(1), (29 * k).toFixed(1), (5.6 * k).toFixed(1), tea.col);
    }
    rim = [31, -52];
    surf = -52;
  } else {
    // ainda sem copo: um paninho na bancada
    s += e(0, -2, 34, 6, '#FFFFFF', 'opacity=".7"') + line('M-24 -2 L24 -2', '#F49AC1', 2, 'stroke-dasharray="4 4"');
    return s;
  }
  if (tea && ex.has('gelo')) {
    const cubes = o.cup === 'xicara' ? [[-12, -54], [8, -55]] : [[-10, surf + 4], [6, surf + 12], [-2, surf + 22]];
    cubes.forEach(([x, y], i) => { s += `<g transform="rotate(${i % 2 ? 12 : -10} ${x} ${y})">${r(x - 7, y - 7, 14, 14, '#DFF6FF', 3, 'opacity=".9" stroke="#FFFFFF" stroke-width="1.5"')}</g>`; });
  }
  if (tea && ex.has('mel')) {
    s += line(`M-12 ${surf + 1} Q-4 ${surf - 3} 4 ${surf + 1} Q10 ${surf + 4} 14 ${surf}`, '#F5A623', 3, 'opacity=".95"');
    s += p(`M${rim[0] - 3} ${rim[1] + 2} Q${rim[0]} ${rim[1] + 14} ${rim[0] - 2} ${rim[1] + 18} Q${rim[0] - 5} ${rim[1] + 14} ${rim[0] - 3} ${rim[1] + 2} Z`, '#F5A623');
  }
  if (ex.has('limao')) {
    const [lx, ly] = [rim[0] - 6, rim[1] + 2];
    s += c(lx, ly, 11, '#F7E25C', 'stroke="#E5C21A" stroke-width="2.4"') + [0, 60, 120, 180, 240, 300].map((a) => line(`M${lx} ${ly} L${(lx + Math.cos((a * Math.PI) / 180) * 8).toFixed(1)} ${(ly + Math.sin((a * Math.PI) / 180) * 8).toFixed(1)}`, '#FFFBD0', 1.4)).join('');
  }
  if (ex.has('bolacha')) {
    const bx = o.cup === 'xicara' ? -30 : -38;
    s += e(bx, -1, 15, 3.4, '#FFFFFF', 'stroke="#E3D7CC" stroke-width="1"') + c(bx, -8, 11, '#D9A15A', 'stroke="#B57A36" stroke-width="1.4"') + [[-4, -3], [3, 2], [4, -4], [-3, 4]].map(([dx, dy]) => c(bx + dx, -8 + dy, 1.6, '#5A3A1E')).join('');
  }
  // fumacinha do chá quente
  if (tea && tea.hot && !ex.has('gelo') && big && (lv == null || lv > 0.4)) {
    s += `<g class="ts-steam">${line(`M-8 ${rim[1] - 6} q-6 -8 0 -16 q6 -8 0 -16`, '#FFFFFF', 3, 'opacity=".8"')}${line(`M8 ${rim[1] - 4} q-6 -8 0 -16 q6 -8 0 -16`, '#FFFFFF', 3, 'opacity=".6"')}</g>`;
  }
  return s;
}

// o bule da vó (origem no meio; o bico aponta para a esquerda, para o copo)
const SPOUT = [-49, -25];
function teapotSVG() {
  const fl = (x, y, col) => [0, 72, 144, 216, 288].map((a) => c((x + Math.cos((a * Math.PI) / 180) * 3.4).toFixed(1), (y + Math.sin((a * Math.PI) / 180) * 3.4).toFixed(1), 2.4, col)).join('') + c(x, y, 1.5, '#E0A030');
  return line('M22 -12 Q46 -14 42 6 Q38 22 22 14', '#FFFFFF', 8) + line('M22 -12 Q46 -14 42 6 Q38 22 22 14', '#E3D7CC', 1.4)
    + p('M-20 4 Q-34 0 -51 -23 L-45 -27 Q-30 -10 -16 -8 Z', '#FFFFFF', 'stroke="#E3D7CC" stroke-width="1.5"')
    + e(0, 4, 30, 24, '#FFFFFF', 'stroke="#E3D7CC" stroke-width="1.5"')
    + fl(-10, 6, '#F49AC1') + fl(11, 13, '#7FC8A9') + fl(12, -5, '#FFD166')
    + e(0, -19, 16, 5, '#FFFFFF', 'stroke="#E3D7CC" stroke-width="1.5"') + c(0, -26, 4.5, '#F49AC1') + e(0, 27, 20, 3.5, '#F2E8DE');
}
// a bandeja (origem no meio, em cima)
const traySVG = () => r(-64, 0, 128, 9, '#C9A06A', 4, 'stroke="#A87C46" stroke-width="1.5"') + r(-74, -1, 14, 7, '#B5844E', 3) + r(60, -1, 14, 7, '#B5844E', 3) + line('M-56 3 L56 3', '#E2C28E', 1.5, 'opacity=".8"');

// os três copos pequenininhos nos botões e no balão do pedido
const cupIcon = (cup, tea = null) => `<svg viewBox="-34 -100 68 106" aria-hidden="true">${cupSVG({ cup, tea, extras: [] }, false)}</svg>`;

// ---------- a barraca ----------
// api: { play, nome, portrait(id), speak(text), stopSpeaking(), served(stars), round(),
//        first: id de quem a rádio chamou (vem primeiro), extra: [{ id, art }] visitas possíveis (desenho pronto em SVG),
//        v5.20: festa (o cardápio de festa já abriu?), festaServed() (mais uma bebida de festa), barista() (o desenho do avental, se ganhou agora) }
export function runTeaStand(api) {
  const extra = (api.extra || []).filter((x) => GUESTS[x.id]);
  let mode = 'cha'; // 'cha' (chás da vó) ou 'festa' (cardápio de festa, v5.20)
  let queue = [];
  let visit = null;
  let qi = 0;
  let stars = 0;
  let order = null;
  let make = { kind: 'cha', cup: null, tea: null, extras: [] };
  let tab = 'cup';
  let served = 0;
  let busy = false;
  let resolveFn;
  let phase = 'menu'; // menu → make (montar) ou step (passo a passo da festa) → pour (encher) → carry (levar, se pediu) → serve
  let P = null; // encher: { level, spill, flow, ang, holding, rate, lag, band, center, raf }
  let C = null; // levar: { x, t, dur, amp, ang, tilt, ptr, keys, spill, drops, raf }
  let S = null; // chacoalhar: { off, drag, raf, last }
  let levas = 0;
  let fi = 0; // o passo da bebida de festa
  let F = {}; // como foram as faixas douradas da bebida de festa
  let onNext = null; // o que o botão vermelho faz agora
  let gen = 0; // muda a cada cliente (para os relógios não mexerem no cliente seguinte)
  let stirAt = null; // mexer: o último ângulo do dedo
  let stirAcc = 0;
  let chantT = 0; // apertando o chantilly
  const memo = { on: false, flipped: false, peeked: false, t: 0, back: 0 }; // pedido de cabeça (v5.20)
  const taught = { pour: false, carry: false, mexer: false, chacoalhar: false, arco: false, bater: false };
  const touch = (window.matchMedia && matchMedia('(pointer: coarse)').matches) || 'ontouchstart' in window;
  let motionOK = false;

  const el = document.createElement('div');
  el.className = 'trip teastand';
  el.innerHTML = `<div class="te-stage ts-stage"><svg class="ts-svg" viewBox="0 0 300 300" preserveAspectRatio="xMidYMid meet">${CLIP_DEFS}
      <g class="ts-bunting"></g><g class="ts-guest"></g><g class="ts-order"></g>
      ${r(0, 236, 300, 64, '#B07A48')}${r(0, 236, 300, 8, '#C99260')}${r(0, 244, 300, 3, '#000', 0, 'opacity=".08"')}
      <g class="ts-puddle"></g><g class="ts-cup" transform="translate(160 262)"></g><g class="ts-pour"></g><g class="ts-carry"></g><g class="ts-fx"></g></svg></div>
    <div class="te-side">
      <h2><span class="ts-name">☕ Barraca de chá</span> <span class="ts-stars">⭐ 0</span></h2>
      <div class="gw-steps ts-queue"></div>
      <p class="te-tip ts-tip"></p>
      <div class="ts-fsteps"></div>
      <div class="te-tabs ts-tabs"><button data-tab="cup">1. Copo</button><button data-tab="tea">2. Chá</button><button data-tab="extras">3. Extras</button></div>
      <div class="te-items ts-items"></div>
      <button class="ts-hold" aria-label="Segure para encher"></button>
      <div class="ts-lift"><button data-lift="1" aria-label="Segurar o lado esquerdo">✋</button>
        <div class="ts-level"><i></i><b></b></div><button data-lift="-1" aria-label="Segurar o lado direito">✋</button></div>
      <div class="te-btns"><button class="big-btn grey" data-x="out">🚪 Fechar</button><button class="big-btn grey ts-peek hidden" data-x="peek">👀 Espiar</button><button class="big-btn red ts-serve" data-x="serve">🫖 Encher!</button></div>
    </div>
    <div class="trip-arrive ts-menu hidden"><div class="trip-arrive-card"><div class="ta-icon">☕</div><h2>Qual cardápio hoje?</h2>
      <div class="ts-menu-btns">
        <button class="ts-mbtn" data-menu="cha"><svg viewBox="-110 -104 220 112" aria-hidden="true"><g transform="translate(-62 0)">${cupSVG({ cup: 'xicara', tea: 'camomila', extras: [] }, false)}</g><g transform="translate(2 0)">${cupSVG({ cup: 'taca', tea: 'amora', extras: [] }, false)}</g><g transform="translate(68 0)">${cupSVG({ cup: 'copo', tea: 'mate', extras: ['gelo'] }, false)}</g></svg><b>☕ Chás da vó</b></button>
        <button class="ts-mbtn festa" data-menu="festa"><svg viewBox="-124 -146 248 152" aria-hidden="true"><g transform="translate(-92 0) scale(.85)">${canecaSVG({ kind: 'choco', spoons: 2, milk: 0.72, mix: 1, chant: 2, marsh: 2, canela: true }, { big: false })}</g><g transform="translate(-32 0) scale(.85)">${arcoSVG({ layers: [['camomila', 0.28], ['hortela', 0.56], ['amora', 0.84]].map(([t, lv]) => ({ tea: t, col: TEAS[t].col, lv, mix: 0 })) }, { big: false })}</g><g transform="translate(28 0) scale(.85)">${bolhaSVG({ kind: 'bolha', pearl: 'tapioca', scoops: 2, ice: 1, teaCol: TEAS.amora.col, teaLv: 0.45, milkLv: 0.85, shake: 1, lid: true, straw: 'rosa' }, { big: false })}</g><g transform="translate(90 0) scale(1.05)">${vitaCopoSVG({ fruits: { banana: 2, morango: 1, manga: 0 }, garnish: 'morango' })}</g></svg><b>🎉 Cardápio de festa</b></button>
      </div></div></div>
    <div class="trip-arrive ts-end hidden"><div class="trip-arrive-card"><div class="ta-icon">☕</div><h2 class="ts-title"></h2><p class="ts-res"></p><div class="ts-gift"></div>
      <button class="big-btn red" data-x="bye">Fechar a barraca</button></div></div>`;
  document.getElementById('app').appendChild(el);
  const $ = (s) => el.querySelector(s);
  // só no ?debug: para os testes lerem o pedido e o que ela montou
  if (window.__dbg) el.__peek = () => ({ order, make, phase, fi, memo: { ...memo }, P: P && { level: P.level, center: P.center, band: P.band, tilt: P.tilt, mix: P.mix, flow: P.flow, fast: P.fast, spill: P.spill } });

  // bandeirinhas "CHÁ" iguais às da barraca de verdade
  (() => {
    const BF = ['#F49AC1', '#7FC8A9', '#FFD166', '#F49AC1', '#7FC8A9', '#FFD166', '#F49AC1'];
    let s = line('M0 8 Q150 44 300 8', '#B9A07A', 1.5);
    for (let i = 0; i < 7; i++) {
      const t = (i + 0.5) / 7;
      const x = 300 * t;
      const y = (1 - t) * (1 - t) * 8 + 2 * t * (1 - t) * 44 + t * t * 8;
      s += p(`M${(x - 13).toFixed(1)} ${(y - 1).toFixed(1)} L${(x + 13).toFixed(1)} ${(y - 1).toFixed(1)} L${x.toFixed(1)} ${(y + 24).toFixed(1)} Z`, BF[i]);
      if (i >= 2 && i <= 4) s += `<text x="${x.toFixed(1)}" y="${(y + 12).toFixed(1)}" font-size="11" font-weight="900" fill="#fff" text-anchor="middle" font-family="Fredoka, Arial Rounded MT Bold, sans-serif">${['C', 'H', 'Á'][i - 2]}</text>`;
    }
    $('.ts-bunting').innerHTML = s;
  })();

  const guest = () => GUESTS[queue[qi]];
  const say = (t, speakIt = false) => { $('.ts-tip').textContent = t; if (speakIt && api.speak) api.speak(t.replace(/^[^:]+: /, '')); };
  const isFesta = () => order && order.kind !== 'cha';
  function setNext(label, enabled, fn) {
    const b = $('.ts-serve');
    b.textContent = label;
    b.disabled = !enabled;
    onNext = fn;
  }

  function face(mood) {
    const g = $('.ts-guest');
    const set = (sel, on) => { const n = g.querySelector(sel); if (n) n.setAttribute('display', on ? 'inline' : 'none'); };
    set('.sv-eo', mood === 'o');
    set('.sv-eh', mood === 'h');
    set('.sv-ec', false);
    set('.sv-ms', mood !== 'h');
    set('.sv-mo', mood === 'h');
  }

  // ---------- o pedido (em desenhos) ----------
  const TAIL = (col) => p('M136 104 L112 116 L144 92 Z', col);
  function drawBubble() {
    let s = `${r(128, 44, 164, 88, '#FFFFFF', 20, 'stroke="#E8DCCF" stroke-width="2"')}${TAIL('#FFFFFF')}`;
    if (order.kind === 'cha') {
      s += `<g transform="translate(160 118) scale(.62)">${cupSVG({ cup: order.cup, tea: null, extras: [] }, false)}</g>`;
      const icons = [TEAS[order.tea].icon, ...EX_ORDER.filter((k) => order.extras.includes(k)).map((k) => EXTRAS[k].icon)];
      icons.forEach((ic, i) => { s += `<text x="${200 + i * 30}" y="${100}" font-size="24" text-anchor="middle">${ic}</text>`; });
      if (!order.extras.length) s += `<text x="222" y="96" font-size="13" fill="#9A8A80" font-weight="700">sem nada</text>`;
      if (order.leva) s += `<text x="270" y="126" font-size="18" text-anchor="middle">🛎️</text>`;
    } else {
      s += festaBubble(order, TEAS);
      if (order.leva) s += `<text x="286" y="52" font-size="17" text-anchor="middle">🛎️</text>`;
    }
    $('.ts-order').innerHTML = s;
  }
  function renderGuest() {
    const id = queue[qi];
    const art = GUESTS[id].family ? `<g transform="translate(70 262) scale(.62)">${api.portrait(id)}</g>` : visit.art;
    $('.ts-guest').innerHTML = `<g class="ts-in">${art}</g>`;
    face('o');
    drawBubble();
    el.querySelectorAll('.ts-queue i').forEach((i, k) => { i.classList.toggle('ok', k < qi); i.classList.toggle('now', k === qi); });
  }
  // pedido de cabeça: a partir do 3º cliente do cardápio de festa, o cartão vira (ela pode espiar quando quiser)
  function flipCard() {
    if (!memo.on || busy || phase === 'carry') return;
    memo.flipped = true;
    $('.ts-order').innerHTML = cardBackSVG() + TAIL('#FFE3EC');
    $('.ts-peek').classList.remove('hidden');
    api.play('page');
    say('Lembra do pedido? 🤔 Se esquecer, toque em 👀 Espiar.');
  }
  function peek() {
    if (!memo.flipped || busy) return;
    memo.peeked = true;
    api.play('tap');
    drawBubble();
    clearTimeout(memo.back);
    const g0 = gen;
    memo.back = setTimeout(() => { if (g0 === gen && memo.flipped && !busy) $('.ts-order').innerHTML = cardBackSVG() + TAIL('#FFE3EC'); }, 3000);
  }
  function memoOff() {
    clearTimeout(memo.t);
    clearTimeout(memo.back);
    memo.flipped = false;
    $('.ts-peek').classList.add('hidden');
  }

  // ---------- montar (chás da vó) ----------
  function renderCup() {
    $('.ts-cup').innerHTML = `<g transform="scale(1.35)">${cupSVG(make)}</g>`;
    if (phase === 'make') $('.ts-serve').disabled = !(make.cup && make.tea);
  }

  function renderItems() {
    el.querySelectorAll('.ts-tabs button').forEach((b) => b.classList.toggle('on', b.dataset.tab === tab));
    let h = '';
    if (tab === 'cup') h = Object.entries(CUPS).map(([id, cu]) => `<button class="te-it ${make.cup === id ? 'on' : ''}" data-cup="${id}">${cupIcon(id, make.tea)}<small>${cu.name}</small></button>`).join('');
    else if (tab === 'tea') h = Object.entries(TEAS).map(([id, t]) => `<button class="te-it ${make.tea === id ? 'on' : ''}" data-tea="${id}"><span class="gw-emo">${t.icon}</span><small>${t.name}</small></button>`).join('');
    else h = Object.entries(EXTRAS).map(([id, x]) => `<button class="te-it ${make.extras.includes(id) ? 'on' : ''}" data-ex="${id}"><span class="gw-emo">${x.icon}</span><small>${x.name}</small></button>`).join('');
    $('.ts-items').innerHTML = h;
    el.querySelectorAll('[data-cup]').forEach((b) => b.addEventListener('click', () => { if (busy) return; api.play('pop'); make.cup = b.dataset.cup; renderCup(); tab = 'tea'; renderItems(); }));
    el.querySelectorAll('[data-tea]').forEach((b) => b.addEventListener('click', () => {
      if (busy) return;
      api.play('bubble');
      make.tea = b.dataset.tea;
      if (!make.cup) make.cup = 'xicara';
      renderCup();
      tab = 'extras';
      renderItems();
    }));
    el.querySelectorAll('[data-ex]').forEach((b) => b.addEventListener('click', () => {
      if (busy) return;
      api.play('pop');
      const k = b.dataset.ex;
      make.extras = make.extras.includes(k) ? make.extras.filter((x) => x !== k) : [...make.extras, k];
      renderCup();
      renderItems();
    }));
  }

  // ---------- a fila ----------
  function start(m) {
    mode = m;
    // a família (quem a rádio chamou vem primeiro) e, no fim, às vezes uma visita
    queue = shuffle(Object.keys(GUESTS).filter((id) => GUESTS[id].family));
    if (api.first && queue.includes(api.first)) queue.unshift(...queue.splice(queue.indexOf(api.first), 1));
    const pool = extra.filter((x) => mode === 'festa' || GUESTS[x.id].orders.length);
    visit = pool.length ? pickOne(pool) : null;
    if (visit) queue.push(visit.id);
    $('.ts-queue').innerHTML = queue.map((id, i) => `<i data-q="${i}"></i>`).join('');
    $('.ts-name').textContent = mode === 'festa' ? '🎉 Cardápio de festa' : '☕ Barraca de chá';
    el.classList.toggle('ts-mode-festa', mode === 'festa');
    $('.ts-menu').classList.add('hidden');
    nextGuest();
  }

  function nextGuest() {
    if (qi >= queue.length) { finish(); return; }
    gen += 1;
    const G = guest();
    const fo = mode === 'festa' ? festaOrder(queue[qi]) : null;
    order = fo || { kind: 'cha', ...pickOne(G.orders) };
    if (order.kind === 'bolha') order.teaCol = TEAS[order.tea].col;
    // às vezes o cliente pede para levar até ele (nunca o primeiro da rodada, no máximo 2 por rodada)
    order.leva = !!G.leva && qi > 0 && levas < 2 && Math.random() < 0.4;
    if (order.leva) levas += 1;
    make = order.kind === 'cha' ? { kind: 'cha', cup: null, tea: null, extras: [] } : emptyMake(order);
    tab = 'cup';
    fi = 0;
    F = {};
    stirAcc = 0;
    el.classList.toggle('ts-festa', order.kind !== 'cha');
    $('.ts-guest').removeAttribute('transform');
    $('.ts-order').removeAttribute('display');
    $('.ts-cup').removeAttribute('display');
    $('.ts-cup').setAttribute('transform', 'translate(160 262)');
    ['.ts-pour', '.ts-carry', '.ts-puddle', '.ts-fsteps'].forEach((k) => { $(k).innerHTML = ''; });
    memoOff();
    memo.on = mode === 'festa' && qi >= 2;
    memo.peeked = false;
    renderGuest();
    if (order.kind === 'cha') {
      phase = 'make';
      setNext('🫖 Encher!', false, startPour);
      renderCup();
      renderItems();
    } else {
      phase = 'step';
      fRender();
    }
    const said = order.kind === 'cha' ? orderText(order) : festaText(order, TEAS);
    say(`${G.name}: ${pickOne((order.kind !== 'cha' && G.hiF) || G.hi)}${said.replace(/^u/, 'U')}, por favor!${order.leva ? ` ${G.leva}` : ''}`, true);
    api.play('ring');
    if (memo.on) { const g0 = gen; memo.t = setTimeout(() => { if (g0 === gen) flipCard(); }, 6500); }
  }

  // ---------- encher sem derramar (o bule ou a jarra de leite) ----------
  const POUR = { taca: 0.42, xicara: 0.34, copo: 0.26 }; // quanto sobe por segundo (a taça enche rápido, o copo alto devagar)
  const gy = (v) => 250 - 110 * v; // o medidor do lado do copo
  // o: { col, from, center, rate, pot: 'bule' | 'jarra' | 'liqui' (bater: sem bule, o liquidificador treme), draw(lv, P), done({ level, inBand, spill, mix }), tip,
  //      ctl: 'tilt' (v5.21: arrastar para inclinar o bule; rápido demais mistura com a camada de baixo), under: [{ from, to, col }] (camadas no medidor),
  //      holdLabel, overMsg }
  const LV = (t) => 10 + 66 * t; // a alavanca de inclinar o bule
  function pourStart(o) {
    phase = 'pour';
    const k = qi;
    const tilt = o.ctl === 'tilt';
    P = { ...o, level: o.from || 0, spill: 0, flow: 0, ang: 0, holding: false, spilled: false, started: false, last: 0,
      tilt: 0, y0: null, mix: 0, warnMix: false, fast: Math.max(0.4, 0.62 - 0.04 * k),
      rate: o.rate * (1 + 0.08 * k), lag: 0.18 + 0.025 * k, band: Math.max(0.1, 0.24 - 0.035 * k), spout: o.pot === 'jarra' ? JUG_SPOUT : SPOUT };
    el.classList.add('ts-pouring');
    el.classList.toggle('ts-tilt', tilt);
    $('.ts-order').setAttribute('display', 'none');
    const lo = P.center - P.band / 2;
    const hi = Math.min(1, P.center + P.band / 2);
    const potArt = o.pot === 'jarra' ? jugSVG() : o.pot === 'liqui' ? '' : teapotSVG();
    $('.ts-pour').innerHTML = r(264, 138, 20, 114, '#FFFFFF', 10, 'stroke="#E3D7CC" stroke-width="2"')
      + `<rect class="ts-gfill" x="267" y="250" width="14" height="0" rx="6" fill="${o.col}" opacity=".9" stroke="${o.col === MILK ? '#E3D7CC' : 'none'}"/>`
      + (o.under || []).map((u) => r(267, gy(u.to).toFixed(1), 14, (gy(u.from) - gy(u.to)).toFixed(1), u.col, 3, 'opacity=".9"')).join('')
      + r(262, gy(hi), 24, gy(lo) - gy(hi), '#FFD23F', 4, 'opacity=".45" stroke="#E5B400" stroke-width="2"')
      + `<text x="252" y="${(gy(P.center) + 5).toFixed(1)}" font-size="13" text-anchor="middle">⭐</text>`
      + `<path class="ts-stream" d="" fill="none" stroke="${o.col}" stroke-linecap="round" opacity=".9"/>`
      + `<g class="ts-pot" transform="translate(246 92)">${potArt}</g>`;
    if (tilt) {
      // a alavanca: arrastar para baixo inclina o bule (verde = devagarinho, vermelho = rápido demais)
      $('.ts-hold').innerHTML = `<svg class="tf-lever" viewBox="0 0 210 86" aria-hidden="true"><g class="tf-lpot" transform="translate(62 48) scale(.9)">${teapotSVG()}</g>`
        + r(150, 8, 24, 70, '#FFFFFF', 12, 'stroke="#E3D7CC" stroke-width="2"')
        + r(152, LV(0.08).toFixed(1), 20, (LV(P.fast) - LV(0.08)).toFixed(1), '#7FC8A9', 4, 'opacity=".8"')
        + r(152, LV(P.fast).toFixed(1), 20, (LV(1) - LV(P.fast)).toFixed(1), '#FF8A80', 4, 'opacity=".8"')
        + `<text x="192" y="${(LV((0.08 + P.fast) / 2) + 6).toFixed(1)}" font-size="16" text-anchor="middle">🐢</text>`
        + `<text x="192" y="${(LV((P.fast + 1) / 2) + 6).toFixed(1)}" font-size="16" text-anchor="middle">🌀</text>`
        + `<circle class="tf-knob" cx="162" cy="${LV(0)}" r="11" fill="#E5414F" stroke="#FFFFFF" stroke-width="3"/></svg><small>Arraste para baixo, devagarinho</small>`;
    } else {
      const icon = o.pot === 'liqui' ? `<svg viewBox="-36 -134 76 138" aria-hidden="true">${liquiSVG(make)}</svg>`
        : `<svg viewBox="${o.pot === 'jarra' ? '-40 -36 80 70' : '-58 -36 108 70'}" aria-hidden="true">${potArt}</svg>`;
      $('.ts-hold').innerHTML = `${icon}<small>${o.holdLabel || 'Segure para encher'}</small>`;
    }
    setNext('✅ Pronto!', false, donePour);
    say(o.tip || (taught.pour ? 'Agora encha até a faixa dourada! 🫖' : 'Segure o bule para encher e solte quando o chá chegar na faixa dourada! ✨ Cuidado: depois de soltar, ainda cai um pouquinho.'));
    taught.pour = true;
    api.play('pop');
    drawPour();
    P.raf = requestAnimationFrame(pourTick);
  }
  function drawPour() {
    const lv = P.level;
    const K = scaleOf(make.cup);
    $('.ts-cup').innerHTML = `<g transform="scale(${K})">${P.draw(lv, P)}</g>`;
    $('.ts-gfill').setAttribute('y', gy(lv).toFixed(1));
    $('.ts-gfill').setAttribute('height', (110 * lv).toFixed(1));
    if (P.ctl === 'tilt') {
      const kn = $('.tf-knob');
      if (kn) kn.setAttribute('cy', LV(P.tilt).toFixed(1));
      const lp = $('.tf-lpot');
      if (lp) lp.setAttribute('transform', `translate(62 48) rotate(${P.ang.toFixed(1)}) scale(.9)`);
    }
    // batendo: o liquidificador treme (não tem bule nem fio)
    if (P.pot === 'liqui') {
      const j = P.flow > 0.05 ? (Math.random() - 0.5) * 3.2 * P.flow : 0;
      $('.ts-cup').setAttribute('transform', `translate(${(160 + j).toFixed(1)} 262)`);
      return;
    }
    $('.ts-pot').setAttribute('transform', `translate(246 92) rotate(${P.ang.toFixed(1)})`);
    const IN = INN[make.cup];
    // o fio que sai do bico
    const st = $('.ts-stream');
    if (P.flow > 0.03) {
      const a = (P.ang * Math.PI) / 180;
      const tx = 246 + P.spout[0] * Math.cos(a) - P.spout[1] * Math.sin(a);
      const ty = 92 + P.spout[0] * Math.sin(a) + P.spout[1] * Math.cos(a);
      const ey = IN.opaque ? 262 + K * (IN.top + 2) : 262 + K * levelY(make.cup, lv);
      st.setAttribute('d', `M${tx.toFixed(1)} ${ty.toFixed(1)} Q${(tx - 10).toFixed(1)} ${(ty + 4).toFixed(1)} 163 ${ey.toFixed(1)}`);
      st.setAttribute('stroke-width', (1.5 + 4 * P.flow).toFixed(1));
    } else st.setAttribute('d', '');
    // derramou: a poça no pires e na bancada
    if (P.spill > 0) {
      const k = Math.min(1, P.spill / 0.4);
      $('.ts-puddle').innerHTML = e(166, 264, (24 + 60 * k).toFixed(1), (4 + 5 * k).toFixed(1), P.col, `opacity=".75" ${P.col === MILK ? 'stroke="#E3D7CC" stroke-width="1"' : ''}`)
        + (P.flow > 0.1 ? line(`M${160 + K * (IN.w + 3)} ${262 + K * IN.top} q4 30 2 ${-K * IN.top - 4}`, P.col, 3, 'opacity=".85"') : '');
    }
  }
  function pourTick(now) {
    if (phase !== 'pour' || !P) return;
    const dt = Math.min(0.05, (now - (P.last || now)) / 1000);
    P.last = now;
    if (P.ctl === 'tilt') {
      // arrastando: quanto mais inclina, mais rápido sai
      const want = P.tilt > 0.08 ? P.tilt : 0;
      P.ang += (-62 * want - P.ang) * Math.min(1, dt * 10);
      P.flow += (want - P.flow) * Math.min(1, dt * (want > P.flow ? 10 : 1 / P.lag));
      if (!want && P.flow < 0.02) P.flow = 0;
      // rápido demais: a cor nova se mistura com a de baixo
      if (P.flow > P.fast && (P.from || 0) > 0.02) {
        P.mix = Math.min(1, P.mix + (P.flow - P.fast) * dt * 3.2);
        if (!P.warnMix && P.mix > 0.06) { P.warnMix = true; api.play('bubble'); say('Devagarinho! 🐢 Rápido demais, as cores se misturam! 🌀'); }
      }
    } else {
      P.ang += ((P.holding ? -42 : 0) - P.ang) * Math.min(1, dt * 9);
      const want = P.holding && P.ang < -28 ? 1 : 0;
      // segurando, vem logo; soltando, ainda escorre um pouquinho (como bule de verdade)
      P.flow += (want - P.flow) * Math.min(1, dt * (want ? 14 : 1 / P.lag));
      if (!want && P.flow < 0.02) P.flow = 0;
    }
    if (P.flow > 0) {
      P.level += P.flow * P.rate * dt;
      if (P.level > 1) {
        P.spill += P.level - 1;
        P.level = 1;
        if (!P.spilled) { P.spilled = true; api.play('splash'); say(P.overMsg || 'Ops! Derramou! 😅 Tudo bem: toque em ✅ Pronto.'); }
      }
    }
    drawPour();
    $('.ts-serve').disabled = P.level < Math.min(0.99, (P.from || 0) + 0.12);
    P.raf = requestAnimationFrame(pourTick);
  }
  function holdOn(ev) {
    if (phase !== 'pour' || !P) return;
    if (ev && ev.cancelable) ev.preventDefault();
    P.holding = true;
    // inclinar: o dedo que desce a partir de onde tocou (no teclado, a barra de espaço inclina devagarinho)
    if (P.ctl === 'tilt') { if (ev && ev.clientY != null) { P.y0 = ev.clientY; P.tilt = 0; } else P.tilt = 0.35; }
    if (!P.started) { P.started = true; api.play('bubble'); }
  }
  function holdOff() { if (P) { P.holding = false; P.y0 = null; if (P.ctl === 'tilt') P.tilt = 0; } }
  const tiltMove = (ev) => { if (P && P.ctl === 'tilt' && P.y0 != null) P.tilt = clamp((ev.clientY - P.y0) / 80, 0, 1); };
  function donePour() {
    if (phase !== 'pour' || !P || P.level < Math.min(0.99, (P.from || 0) + 0.12)) return;
    cancelAnimationFrame(P.raf);
    P.holding = false;
    phase = 'done';
    const res = { level: P.level, inBand: Math.abs(P.level - P.center) <= P.band / 2, spill: P.spill, mix: P.mix || 0 };
    el.classList.remove('ts-pouring', 'ts-tilt');
    $('.ts-cup').setAttribute('transform', 'translate(160 262)');
    $('.ts-pour').innerHTML = '';
    $('.ts-order').removeAttribute('display');
    api.play(res.inBand && res.spill < 0.02 ? 'coin' : 'tap');
    P.done(res);
  }
  // chás da vó: montou, agora enche
  function startPour() {
    if (busy || !make.cup || !make.tea) return;
    pourStart({ col: TEAS[make.tea].col, from: 0, center: BAND, rate: POUR[make.cup], pot: 'bule', draw: (lv) => cupSVG(make, true, lv),
      done: (res) => {
        make.level = res.level;
        const bonus = { pour: res.inBand && res.spill < 0.02, spilled: res.spill >= 0.02 };
        if (order.leva) startCarry(bonus);
        else serve(bonus);
      } });
  }

  // ---------- cardápio de festa: o passo a passo (v5.20) ----------
  const drawMake = (opts = {}) => { $('.ts-cup').innerHTML = `<g transform="scale(${scaleOf(make.cup)})">${drinkSVG(make, opts)}</g>`; };
  const items = (h) => { $('.ts-items').innerHTML = h; };
  const on = (sel, ev, fn) => el.querySelectorAll(sel).forEach((b) => b.addEventListener(ev, (x) => { if (!busy && phase === 'step') fn(b, x); }));
  const btn = (f, icon, label, extra2 = '', cls = '') => `<button class="te-it ${cls}" data-f="${f}">${icon.startsWith('<') ? icon : `<span class="gw-emo">${icon}</span>`}<small>${label}</small>${extra2}</button>`;
  const ico = (svg, vb) => `<svg viewBox="${vb}" aria-hidden="true">${svg}</svg>`;
  const marshIco = ico(r(-9, -7, 18, 14, '#FFFFFF', 5, 'stroke="#EFC3D3" stroke-width="1.6"') + r(-9, 1, 18, 6, '#FFD3E2', 3), '-16 -16 32 32');
  const chantIco = ico(e(0, 8, 13, 5, '#FFFFFF', 'stroke="#D9CCBE" stroke-width="1.2"') + e(0, 2, 10, 4.6, '#FFFFFF', 'stroke="#D9CCBE" stroke-width="1.2"') + e(0, -4, 7, 4, '#FFFFFF', 'stroke="#D9CCBE" stroke-width="1.2"') + p('M-3 -6 Q0 -14 3 -6 Z', '#FFFFFF', 'stroke="#D9CCBE" stroke-width="1.2"'), '-16 -16 32 32');
  const canelaIco = ico(`<g transform="rotate(-30)">${r(-12, -4, 24, 8, '#A0522D', 4, 'stroke="#6E3415" stroke-width="1.2"')}${line('M-9 0 L9 0', '#6E3415', 1.2)}</g>`, '-16 -16 32 32');
  const pearlIco = (id) => { const Q = PEARLS[id]; return ico([[-6, 4], [6, 4], [0, -5]].map(([x, y]) => c(x, y, 6, Q.col) + c(x - 2, y - 2, 1.8, Q.hi)).join(''), '-16 -16 32 32'); };
  const strawIco = (id) => ico(`<g transform="rotate(14)">${r(-4, -15, 8, 30, STRAWS[id].col, 3)}${line('M-1.5 -12 L-1.5 12', '#FFFFFF', 1.6, 'opacity=".5"')}</g>`, '-16 -16 32 32');

  function chips() {
    $('.ts-fsteps').innerHTML = DRINK_STEPS[order.kind].map((x, i) => `<i class="${i < fi ? 'ok' : i === fi ? 'now' : ''}"><span>${x.icon}</span>${x.name}</i>`).join('');
  }
  function fRender() {
    const steps = DRINK_STEPS[order.kind];
    chips();
    const id = steps[fi].id;
    if (id !== 'leite' && !(id === 'cha' && phase === 'pour')) drawMake({ spoon: id === 'mexer' });
    STEP[order.kind][id]();
  }
  function goStep(n, tip = '') {
    fi = n;
    phase = 'step';
    if (tip) say(tip);
    fRender();
  }
  const STEP = {
    choco: {
      choc() {
        items(`${btn('spoon', '🥄', '+1 colher', `<em>${make.spoons}</em>`)}${btn('undo', '↩️', 'Tirar')}`);
        on('[data-f="spoon"]', 'click', () => { if (make.spoons >= 5) return; make.spoons += 1; api.play('pop'); fRender(); });
        on('[data-f="undo"]', 'click', () => { if (!make.spoons) return; make.spoons -= 1; api.play('tap'); fRender(); });
        setNext('Próximo ➡️', make.spoons > 0, () => goStep(1));
      },
      leite() {
        if (phase === 'pour') return;
        pourStart({ col: MILK, from: 0, center: BANDS.leite, rate: 0.34, pot: 'jarra', draw: (lv) => canecaSVG(make, { lv }),
          tip: 'Segure a jarra para pôr o leite até a faixa dourada! 🥛',
          done: (res) => { make.milk = res.level; F.milk = res; goStep(2, taught.mexer ? 'Agora mexa! 🥄' : 'Agora mexa: faça rodinhas com o dedo na roda até o chocolate ficar todo igual! 🥄'); taught.mexer = true; } });
      },
      mexer() {
        const pct = Math.round(make.mix * 100);
        items(`<div class="tf-pad"><svg viewBox="-60 -60 120 120"><circle r="52" fill="#FFF6EC" stroke="#F3C9A8" stroke-width="3"/>
          <circle r="31" fill="none" stroke="#E8D2BC" stroke-width="2" stroke-dasharray="3 6"/>
          <circle class="tf-ring" r="52" fill="none" stroke="#7FC8A9" stroke-width="7" stroke-linecap="round" pathLength="100" stroke-dasharray="${pct} 100" transform="rotate(-90)"/>
          <text class="tf-spoon" y="9" font-size="26" text-anchor="middle">🥄</text></svg><small>Faça rodinhas com o dedo! 🔄</small></div>`);
        stirAt = null;
        const pad = $('.tf-pad svg');
        const need = Math.PI * 2 * Math.min(4, 2 + 0.4 * qi);
        const ang = (ev) => { const b = pad.getBoundingClientRect(); const x = ev.clientX - (b.left + b.width / 2); const y = ev.clientY - (b.top + b.height / 2); return Math.hypot(x, y) < b.width * 0.1 ? null : Math.atan2(y, x); };
        pad.addEventListener('pointerdown', (ev) => { if (phase !== 'step') return; if (ev.cancelable) ev.preventDefault(); stirAt = ang(ev); });
        pad.addEventListener('pointermove', (ev) => {
          if (stirAt === null || phase !== 'step') return;
          const a = ang(ev);
          if (a === null) return;
          let d = a - stirAt;
          if (d > Math.PI) d -= Math.PI * 2;
          if (d < -Math.PI) d += Math.PI * 2;
          stirAt = a;
          const was = make.mix;
          stirAcc += Math.abs(d);
          make.stir = (make.stir + (d * 180) / Math.PI) % 360;
          make.mix = Math.min(1, stirAcc / need);
          const ring = $('.tf-ring');
          if (ring) ring.setAttribute('stroke-dasharray', `${Math.round(make.mix * 100)} 100`);
          const sp = $('.tf-spoon');
          if (sp) sp.setAttribute('transform', `rotate(${make.stir.toFixed(0)})`);
          drawMake({ spoon: true });
          $('.ts-serve').disabled = make.mix < 0.25;
          if (Math.floor(was * 4) !== Math.floor(make.mix * 4) && make.mix < 1) api.play('bubble');
          if (was < 1 && make.mix >= 1) { api.play('sparkle'); say('Mexido no capricho! ✨ Agora a cobertura.'); }
        });
        setNext('Próximo ➡️', make.mix >= 0.25, () => { stirAt = null; goStep(3, 'Agora a cobertura! 🍦 Segure o chantilly e solte quando tiver os andares do pedido.'); });
      },
      cobertura() {
        items(`${btn('chant', chantIco, 'Segure: chantilly', `<em>${make.chant}</em>`, 'tf-holdbtn')}${btn('marsh', marshIco, 'Marshmallow', `<em>${make.marsh}</em>`)}`
          + `${btn('canela', canelaIco, 'Canela', '', make.canela ? 'on' : '')}${btn('mel', '🍯', 'Mel', '', make.mel ? 'on' : '')}${btn('reset', '↩️', 'Recomeçar')}`);
        const T = Math.max(0.36, 0.62 - 0.04 * qi) * 1000;
        on('[data-f="chant"]', 'pointerdown', (b, ev) => {
          if (ev.cancelable) ev.preventDefault();
          clearInterval(chantT);
          const add = () => {
            if (make.chant >= 4 || phase !== 'step') { clearInterval(chantT); return; }
            make.chant += 1;
            api.play('puff');
            b.querySelector('em').textContent = make.chant;
            drawMake();
          };
          add();
          chantT = setInterval(add, T);
        });
        on('[data-f="chant"]', 'contextmenu', (b, ev) => ev.preventDefault());
        on('[data-f="marsh"]', 'click', () => { if (make.marsh >= 5) return; make.marsh += 1; api.play('pop'); fRender(); });
        on('[data-f="canela"]', 'click', () => { make.canela = !make.canela; api.play('sparkle'); fRender(); });
        on('[data-f="mel"]', 'click', () => { make.mel = !make.mel; api.play('bubble'); fRender(); });
        on('[data-f="reset"]', 'click', () => { make.chant = 0; make.marsh = 0; make.canela = false; make.mel = false; api.play('tap'); fRender(); });
        setNext('✅ Pronto!', true, festaDone);
      },
    },
    bolha: {
      bolinhas() {
        items(Object.keys(PEARLS).map((id) => `<button class="te-it ${make.pearl === id ? 'on' : ''}" data-pearl="${id}">${pearlIco(id)}<small>${PEARLS[id].name}</small></button>`).join('')
          + `${btn('scoop', '🥄', '+1 colher', `<em>${make.scoops}</em>`, make.pearl ? '' : 'off')}${btn('ice', '🧊', '+1 gelo', `<em>${make.ice}</em>`)}${btn('reset', '↩️', 'Recomeçar')}`);
        on('[data-pearl]', 'click', (b) => { make.pearl = b.dataset.pearl; api.play('pop'); fRender(); });
        on('[data-f="scoop"]', 'click', () => {
          if (!make.pearl) { say('Primeiro escolha a cor das bolinhas! ⚫🍓🥭'); api.play('nope'); return; }
          if (make.scoops >= 4) return;
          make.scoops += 1;
          api.play('bubble');
          fRender();
        });
        on('[data-f="ice"]', 'click', () => { if (make.ice >= 4) return; make.ice += 1; api.play('click'); fRender(); });
        on('[data-f="reset"]', 'click', () => { make.pearl = null; make.scoops = 0; make.ice = 0; api.play('tap'); fRender(); });
        setNext('Próximo ➡️', !!make.pearl && make.scoops > 0, () => goStep(1, 'Qual é o chá? 🍵'));
      },
      cha() {
        if (phase === 'pour') return;
        items(Object.entries(TEAS).map(([id, t]) => `<button class="te-it" data-tea2="${id}"><span class="gw-emo">${t.icon}</span><small>${t.name}</small></button>`).join(''));
        on('[data-tea2]', 'click', (b) => {
          make.tea = b.dataset.tea2;
          make.teaCol = TEAS[make.tea].col;
          api.play('bubble');
          pourStart({ col: make.teaCol, from: 0, center: BANDS.chaBolha, rate: 0.3, pot: 'bule', draw: (lv) => bolhaSVG(make, { tLv: lv }),
            tip: 'Encha de chá só até a faixa dourada do meio! 🍵 (o resto é leite)',
            done: (res) => { make.teaLv = res.level; F.tea = res; goStep(2); } });
        });
        setNext('Próximo ➡️', false, null);
      },
      leite() {
        if (phase === 'pour') return;
        const toShake = (tip) => {
          make.lid = true;
          api.play('click');
          goStep(3, tip || (taught.chacoalhar ? 'Tampa! Agora chacoalhe! 🌀' : '📱 Tampa no copo! Agora chacoalhe o celular (ou arraste o copo pra lá e pra cá) até misturar tudo! 🌀'));
          taught.chacoalhar = true;
        };
        // encheu o copo todo de chá: não cabe leite, vai direto chacoalhar
        if (make.teaLv >= 0.95) { F.milk = { level: make.teaLv, inBand: false, spill: 0 }; make.milkLv = make.teaLv; toShake('O copo já está cheinho de chá! Sem leite hoje. 😄 Tampa e chacoalhe! 🌀'); return; }
        pourStart({ col: MILK, from: make.teaLv, center: BANDS.leiteBolha, rate: 0.26, pot: 'jarra', draw: (lv) => bolhaSVG(make, { mLv: lv }),
          tip: 'Agora o leite, até a faixa dourada lá de cima! 🥛',
          done: (res) => { make.milkLv = res.level; F.milk = res; toShake(); } });
      },
      chacoalhar() {
        const pct = Math.round(make.shake * 100);
        items(`<div class="tf-shake"><div class="tf-bar"><i style="width:${pct}%"></i></div><small>🌀 Chacoalhe o celular ou arraste o copo pra lá e pra cá!</small></div>`
          + `<div class="tf-straws ${make.shake >= 0.5 ? '' : 'hidden'}"><small>Canudo:</small>${Object.keys(STRAWS).map((id) => `<button class="te-it ${make.straw === id ? 'on' : ''}" data-straw="${id}">${strawIco(id)}<small>${STRAWS[id].name}</small></button>`).join('')}</div>`);
        on('[data-straw]', 'click', (b) => { make.straw = b.dataset.straw; api.play('pop'); stopShake(); fRender(); });
        on('.tf-shake', 'pointerdown', (b, ev) => shakeDown(ev));
        if (!make.straw) startShake();
        setNext('✅ Pronto!', !!make.straw, festaDone);
      },
    },
    // v5.21: chá arco-íris. Cada camada: escolher o chá e encher arrastando o bule devagarinho até a faixa dourada
    arco: (() => {
      const TIPS = ['Primeiro a cor de baixo! 🐢', 'Agora a do meio, devagarinho... 🐢', 'E a de cima! Devagarinho... 🐢'];
      const layer = (i) => () => {
        if (phase === 'pour') return;
        items(Object.entries(TEAS).map(([id, t]) => `<button class="te-it" data-tea3="${id}"><span class="gw-emo">${t.icon}</span><small>${t.name}</small></button>`).join(''));
        on('[data-tea3]', 'click', (b) => {
          const id = b.dataset.tea3;
          const col = TEAS[id].col;
          const from = make.layers.length ? make.layers[make.layers.length - 1].lv : 0;
          make.cur = { tea: id, col };
          api.play('bubble');
          const tip = taught.arco ? TIPS[i] : 'Arraste o bule para baixo, devagarinho! 🐢 Se for rápido demais, as cores se misturam. Solte na faixa dourada! ✨';
          taught.arco = true;
          pourStart({ col, from, center: BANDS.arco[i], rate: 0.5, pot: 'bule', ctl: 'tilt', tip,
            under: make.layers.map((x, j) => ({ from: j ? make.layers[j - 1].lv : 0, to: x.lv, col: x.col })),
            draw: (lv, Q) => arcoSVG(make, { lv, mix: Q.mix, cur: make.cur }),
            done: (res) => {
              make.layers.push({ tea: id, col, lv: res.level, mix: res.mix });
              make.cur = null;
              F.layers = [...(F.layers || []), res];
              if (i < 2 && res.level < 0.95) { goStep(i + 1, i === 0 ? 'Qual é a cor do meio? 🌈' : 'E a cor de cima? 🌈'); return; }
              // pronto (ou o copo encheu antes da hora): vai servir
              fi = DRINK_STEPS.arco.length;
              chips();
              items('');
              phase = 'step';
              if (i < 2) say('O copo já está cheinho! 😄');
              festaDone();
            } });
        });
        setNext('Próximo ➡️', false, null);
      };
      return { c1: layer(0), c2: layer(1), c3: layer(2) };
    })(),
    // v5.21: vitamina. Frutas e gelo, leite até a faixa dourada, segurar para bater até a cor do pedido e o enfeite na borda
    vita: {
      frutas() {
        const tot = FRUIT_IDS.reduce((s0, id) => s0 + make.fruits[id], 0);
        items(FRUIT_IDS.map((id) => btn(`fr-${id}`, FRUITS[id].icon, FRUITS[id].name, `<em>${make.fruits[id]}</em>`)).join('')
          + `${btn('ice', '🧊', '+1 gelo', `<em>${make.ice}</em>`)}${btn('reset', '↩️', 'Recomeçar')}`);
        FRUIT_IDS.forEach((id) => on(`[data-f="fr-${id}"]`, 'click', () => { if (make.fruits[id] >= 4 || tot >= 7) return; make.fruits[id] += 1; api.play('pop'); fRender(); }));
        on('[data-f="ice"]', 'click', () => { if (make.ice >= 3) return; make.ice += 1; api.play('click'); fRender(); });
        on('[data-f="reset"]', 'click', () => { FRUIT_IDS.forEach((id) => { make.fruits[id] = 0; }); make.ice = 0; api.play('tap'); fRender(); });
        setNext('Próximo ➡️', tot > 0, () => goStep(1));
      },
      leite() {
        if (phase === 'pour') return;
        pourStart({ col: MILK, from: 0, center: BANDS.leiteVita, rate: 0.3, pot: 'jarra', draw: (lv) => liquiSVG(make, { lv }),
          tip: 'Agora o leite no liquidificador, até a faixa dourada! 🥛',
          done: (res) => { make.milk = res.level; F.milk = res; goStep(2); } });
      },
      bater() {
        if (phase === 'pour') return;
        const tip = taught.bater ? 'Segure para bater! 🌪️ Solte na faixa dourada.' : 'Segure para bater! 🌪️ As frutas vão sumindo e a cor vai ficando igual à do pedido. Solte na faixa dourada! (Depois de soltar, o motor ainda gira um pouquinho.)';
        taught.bater = true;
        pourStart({ col: vitaCol(make.fruits), from: 0, center: BANDS.bater, rate: 0.3, pot: 'liqui', tip, holdLabel: 'Segure para bater',
          overMsg: 'Ops! Bateu demais e espumou! 😅 Tudo bem: toque em ✅ Pronto.',
          draw: (lv, Q) => liquiSVG(make, { blend: lv, flow: Q.flow, foam: Q.spill }),
          done: (res) => {
            make.blend = res.level;
            make.foam = res.spill;
            F.blend = res;
            make.cup = 'vitaCopo';
            api.play('bubble');
            goStep(3, 'Pronto, já está no copo! 🥤 Agora o enfeite da borda.');
          } });
      },
      enfeite() {
        items(FRUIT_IDS.map((id) => `<button class="te-it ${make.garnish === id ? 'on' : ''}" data-garn="${id}">${ico(garnishSVG(id, 0, 0), '-14 -14 28 28')}<small>${FRUITS[id].name}</small></button>`).join(''));
        on('[data-garn]', 'click', (b) => { make.garnish = b.dataset.garn; api.play('pop'); fRender(); });
        setNext('✅ Pronto!', !!make.garnish, festaDone);
      },
    },
  };

  // ---------- chacoalhar: o celular de verdade ou o dedo arrastando o copo ----------
  function addShake(v) {
    if (make.straw) return;
    const was = make.shake;
    make.shake = Math.min(1, make.shake + v);
    make.jig += v * 60;
    const bar = $('.tf-bar i');
    if (bar) bar.style.width = `${Math.round(make.shake * 100)}%`;
    if (was < 0.5 && make.shake >= 0.5) { const st = $('.tf-straws'); if (st) st.classList.remove('hidden'); }
    if (was < 1 && make.shake >= 1) { api.play('sparkle'); say('Chacoalhado no capricho! ✨ Agora escolha o canudo.'); }
  }
  function shakeMotion(ev) {
    if (!S) return;
    const a = ev.acceleration;
    let mag = 0;
    if (a && a.x != null) mag = Math.hypot(a.x, a.y || 0, a.z || 0);
    else {
      const g = ev.accelerationIncludingGravity;
      if (!g || g.x == null) return;
      if (S.g) mag = Math.hypot(g.x - S.g.x, (g.y || 0) - S.g.y, (g.z || 0) - S.g.z) * 1.6;
      S.g = { x: g.x, y: g.y || 0, z: g.z || 0 };
    }
    if (mag > 3) { addShake((mag - 3) * 0.0016 / (1 + 0.1 * qi)); S.off = clamp(S.off + (Math.random() - 0.5) * mag * 1.4, -14, 14); }
  }
  function shakeDown(ev) {
    if (!S) return;
    if (ev.cancelable) ev.preventDefault();
    S.drag = ev.clientX;
  }
  function shakeMove(ev) {
    if (!S || S.drag == null) return;
    const dx = ev.clientX - S.drag;
    S.drag = ev.clientX;
    addShake(Math.abs(dx) / (1100 * (1 + 0.1 * qi)));
    S.off = clamp(S.off + dx * 0.3, -14, 14);
  }
  function startShake() {
    if (S) return;
    S = { off: 0, drag: null, g: null, raf: 0, last: 0 };
    window.addEventListener('devicemotion', shakeMotion);
    const tick = () => {
      if (!S) return;
      S.off *= 0.86;
      $('.ts-cup').setAttribute('transform', `translate(${(160 + S.off).toFixed(1)} 262) rotate(${(S.off * 0.7).toFixed(1)})`);
      drawMake();
      S.raf = requestAnimationFrame(tick);
    };
    S.raf = requestAnimationFrame(tick);
  }
  function stopShake() {
    if (!S) return;
    cancelAnimationFrame(S.raf);
    window.removeEventListener('devicemotion', shakeMotion);
    S = null;
    $('.ts-cup').setAttribute('transform', 'translate(160 262)');
  }
  // o sensor de movimento do iPhone pede licença num toque
  function askMotion() {
    try { if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') DeviceMotionEvent.requestPermission().catch(() => {}); } catch { /* */ }
  }

  // terminou a bebida de festa: conta as estrelinhas (e leva, se o cliente pediu)
  function festaDone() {
    if (phase !== 'step') return;
    phase = 'done';
    stopShake();
    clearInterval(chantT);
    const hits = festaHits(order, make);
    const spill = [F.milk, F.tea, ...(F.layers || [])].reduce((s0, x) => s0 + ((x && x.spill) || 0), 0);
    const foam = (F.blend && F.blend.spill) || 0; // vitamina: bateu demais
    let capricho;
    if (order.kind === 'choco') capricho = !!(F.milk && F.milk.inBand && spill < 0.02 && make.mix >= 1);
    else if (order.kind === 'bolha') capricho = !!(F.tea && F.milk && F.tea.inBand && F.milk.inBand && spill < 0.02 && make.shake >= 1);
    else if (order.kind === 'arco') capricho = !!(F.layers && F.layers.length === 3 && F.layers.every((x) => x.inBand && (x.mix || 0) < 0.25) && spill < 0.02);
    else capricho = !!(F.milk && F.blend && F.milk.inBand && F.blend.inBand && spill + foam < 0.02);
    const bonus = { hits, pour: capricho, spilled: spill >= 0.02, foamy: foam >= 0.02 };
    drawMake();
    if (order.leva) startCarry(bonus);
    else serve(bonus);
  }

  // ---------- levar a bandeja (quando o cliente pede) ----------
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  // a cor que pinga da bandeja
  const liqCol = () => {
    if (make.kind === 'choco') return mixCol(MILK, '#8A5232', make.mix);
    if (make.kind === 'bolha') return mixCol(make.teaCol || '#C2813E', MILK, 0.45);
    if (make.kind === 'arco') return make.layers.length ? make.layers[make.layers.length - 1].col : MILK;
    if (make.kind === 'vita') return vitaCol(make.fruits);
    return TEAS[make.tea].col;
  };
  const screenAngle = () => {
    try { if (screen.orientation && typeof screen.orientation.angle === 'number') return screen.orientation.angle; } catch { /* */ }
    return typeof window.orientation === 'number' ? window.orientation : 0;
  };
  // girar o celular como um volante (igual à bike): o lado que desce na tela é o lado que desce da bandeja
  function onMotion(ev) {
    const g = ev.accelerationIncludingGravity;
    if (!g || g.x == null || g.y == null || !C) return;
    motionOK = true;
    const a = (screenAngle() * Math.PI) / 180;
    const raw = -(g.x * Math.cos(a) - g.y * Math.sin(a)) / 9.8;
    if (C.neutral === null) {
      C.calib.push(raw);
      if (C.calib.length >= 8) C.neutral = C.calib.reduce((s0, v) => s0 + v, 0) / C.calib.length;
      return;
    }
    C.tilt = clamp((raw - C.neutral) / Math.sin((25 * Math.PI) / 180), -1, 1);
  }
  // sem sensor: tocar do lado que está caindo segura a bandeja (setas no computador)
  function ptrAt(ev) {
    if (!C) return;
    const b = $('.ts-svg').getBoundingClientRect();
    C.ptr = -clamp((ev.clientX - (b.left + b.width / 2)) / (b.width * 0.35), -1, 1);
  }
  function onKey(ev, down) {
    if (phase === 'pour' && ev.key === ' ') { ev.preventDefault(); if (down) holdOn(); else holdOff(); }
    if (phase === 'carry' && C && (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight')) { ev.preventDefault(); C.keys = down ? (ev.key === 'ArrowRight' ? -1 : 1) : 0; }
  }
  const keyDown = (ev) => onKey(ev, true);
  const keyUp = (ev) => onKey(ev, false);
  function startCarry(bonus) {
    phase = 'carry';
    memoOff();
    const k = qi;
    C = { bonus, x: 46, x1: 172, t: 0, dur: 6 + 0.4 * k, amp: Math.min(24, 12 + 3 * k), p1: Math.random() * 6, p2: Math.random() * 6,
      ang: 0, tilt: 0, ptr: null, keys: 0, neutral: null, calib: [], spill: 0, drops: [], lastSplash: 0, warned: false, last: 0 };
    el.classList.add('ts-carrying');
    // o cliente vai para o outro lado, e a bandeja sai da bancada
    $('.ts-guest').setAttribute('transform', 'translate(165 0)');
    $('.ts-order').setAttribute('display', 'none');
    $('.ts-cup').setAttribute('display', 'none');
    $('.ts-puddle').innerHTML = '';
    const cup = make.kind === 'cha' ? cupSVG(make, false, make.level) : drinkSVG(make, { big: false });
    $('.ts-carry').innerHTML = `<g class="ts-tray"><g transform="translate(0 0)">${traySVG()}</g><g transform="scale(.95)">${cup}</g></g><g class="ts-drops"></g>`;
    window.addEventListener('devicemotion', onMotion);
    askMotion();
    const tip = () => (motionOK ? '📱 Gire o celular como um volante para a bandeja ficar retinha! (ou segure a mãozinha do lado que cai)'
      : touch ? '✋ Segure a mãozinha do lado que está caindo!' : '✋ Segure a mãozinha do lado que está caindo (ou use as setas ⬅️➡️)!');
    say(`${guest().name} pediu para levar! 🛎️`);
    setTimeout(() => { if (phase === 'carry' && !taught.carry) say(`Leve até ${guest().name}! ${tip()}`); taught.carry = true; }, 700);
    api.play('whoosh');
    C.raf = requestAnimationFrame(carryTick);
  }
  function stopMotion() { window.removeEventListener('devicemotion', onMotion); }
  function carryTick(now) {
    if (phase !== 'carry' || !C) return;
    const dt = Math.min(0.05, (now - (C.last || now)) / 1000);
    C.last = now;
    C.t += dt;
    const k = Math.min(1, C.t / C.dur);
    C.x = 46 + (C.x1 - 46) * k;
    // a bandeja balança sozinha (cada vez mais a cada cliente) e ela segura girando o celular
    const drift = C.amp * Math.min(1, C.t / 0.8) * (0.6 * Math.sin(C.t * 0.9 + C.p1) + 0.4 * Math.sin(C.t * 1.9 + C.p2));
    const roll = (motionOK ? C.tilt : 0) + (C.ptr !== null ? C.ptr : 0) + C.keys;
    C.ang += (drift + clamp(roll, -1, 1) * 30 - C.ang) * Math.min(1, dt * 7);
    const over = Math.abs(C.ang) - 11;
    if (over > 0) {
      C.spill += over * 0.012 * dt;
      const side = C.ang > 0 ? 1 : -1;
      if (C.drops.length < 14 && Math.random() < dt * (4 + over)) {
        const a = (C.ang * Math.PI) / 180;
        const lx = side * 0.95 * (INN[make.cup].w + 3);
        const ly = 0.95 * INN[make.cup].top;
        C.drops.push({ x: C.x + lx * Math.cos(a) - ly * Math.sin(a), y: 196 + lx * Math.sin(a) + ly * Math.cos(a), vx: side * (30 + Math.random() * 40), vy: -20 - Math.random() * 30, life: 1 });
      }
      if (now - C.lastSplash > 900) { C.lastSplash = now; api.play('splash'); }
      if (!C.warned) { C.warned = true; say(`${guest().name}: Devagarinho! 😅`); }
    }
    C.drops.forEach((d) => { d.vy += 320 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.life -= dt * 0.8; });
    C.drops = C.drops.filter((d) => d.life > 0 && d.y < 262);
    const bob = Math.sin(C.t * 9) * 2.2;
    $('.ts-tray').setAttribute('transform', `translate(${C.x.toFixed(1)} ${(196 + bob).toFixed(1)}) rotate(${C.ang.toFixed(1)})`);
    const lev = $('.ts-level');
    lev.style.setProperty('--t', clamp(C.ang / 30, -1, 1).toFixed(3));
    lev.classList.toggle('bad', Math.abs(C.ang) > 11);
    const dc = liqCol();
    $('.ts-drops').innerHTML = C.drops.map((d) => e(d.x.toFixed(1), d.y.toFixed(1), 3, 4, dc, `opacity="${Math.max(0, d.life).toFixed(2)}"`)).join('');
    if (k >= 1) { arrive(); return; }
    C.raf = requestAnimationFrame(carryTick);
  }
  function arrive() {
    cancelAnimationFrame(C.raf);
    stopMotion();
    phase = 'done';
    el.classList.remove('ts-carrying');
    $('.ts-tray').setAttribute('transform', `translate(${C.x1} 196)`);
    $('.ts-drops').innerHTML = '';
    serve({ ...C.bonus, carried: true, carry: C.spill < 0.05 });
  }
  function stopAll() {
    if (P) cancelAnimationFrame(P.raf);
    if (C) cancelAnimationFrame(C.raf);
    stopMotion();
    stopShake();
    clearInterval(chantT);
    memoOff();
    stirAt = null;
    phase = 'make';
  }

  // ---------- servir ----------
  function serve(bonus = {}) {
    if (busy) return;
    if (order.kind === 'cha' && (!make.cup || !make.tea)) return;
    const G = guest();
    // não existe errar: quanto mais parecido com o pedido, mais estrelinhas (até 3),
    // mais uma se chegou no capricho e sem derramar (enchendo, mexendo ou chacoalhando e, se o cliente pediu, levando a bandeja)
    // e, no pedido de cabeça, mais uma se ela acertou tudo sem espiar
    let hits = bonus.hits;
    if (hits == null) {
      const sameEx = order.extras.length === make.extras.length && order.extras.every((k) => make.extras.includes(k));
      hits = (make.cup === order.cup ? 1 : 0) + (make.tea === order.tea ? 1 : 0) + (sameEx ? 1 : 0);
    }
    const memoStar = memo.on && !memo.peeked && hits === 3;
    const got = Math.max(1, hits) + (bonus.pour && (!bonus.carried || bonus.carry) ? 1 : 0) + (memoStar ? 1 : 0);
    memoOff();
    busy = true;
    $('.ts-serve').disabled = true; // o cliente está agradecendo (o próximo cliente liga de novo)
    served += 1;
    stars += got;
    if (order.kind !== 'cha' && api.festaServed) api.festaServed();
    api.play(got >= 3 ? 'sparkle' : 'pop');
    api.served(got);
    face('h');
    // mostra o pedido de novo, para ela comparar
    if (!bonus.carried) drawBubble();
    const yum = (isFesta() && G.yumF) || G.yum;
    const line1 = hits === 3 ? pickOne(yum) : hits === 2 ? 'Hmm, ficou bem parecido com o que eu pedi! 😄' : 'Hmm, não era bem esse... mas ficou gostoso! 😄';
    const capr = { choco: 'Mexido no capricho! ✨', bolha: 'Chacoalhado no capricho! ✨', arco: 'Camadas certinhas, sem misturar! 🌈', vita: 'Batida no ponto! ✨' }[order.kind] || 'Na medida certinha! ✨';
    const notes = [bonus.pour ? capr : bonus.spilled ? 'Derramou um pouquinho, mas tudo bem!' : bonus.foamy ? 'Espumou um pouquinho, mas tudo bem! 🫧' : '',
      bonus.carried ? (bonus.carry ? 'Que entrega caprichada! 🛎️' : 'Pingou um pouquinho no caminho, mas chegou! 😄') : '',
      memoStar ? 'E você lembrou de tudo de cabeça! 🧠' : ''].filter(Boolean).join(' ');
    say(`${G.name}: ${line1}${notes ? ` ${notes}` : ''} ${G.thanks}, ${api.nome()}!`, true);
    const st = '⭐'.repeat(got);
    const fx = bonus.carried ? 235 : 70;
    $('.ts-fx').innerHTML = `<text class="ts-pop" x="${fx}" y="40" font-size="${got >= 5 ? 18 : got > 3 ? 22 : 26}" text-anchor="middle">${st}</text>` +
      ['💖', '✨', '💖'].map((ch, i) => `<text class="ts-pop" x="${fx + (i - 1) * 34}" y="${150 - (i % 2) * 16}" font-size="22" text-anchor="middle" style="animation-delay:${0.15 + i * 0.08}s">${ch}</text>`).join('');
    if (!bonus.carried) $('.ts-cup').classList.add('ts-go');
    $('.ts-stars').textContent = `⭐ ${stars}`;
    setTimeout(() => api.play('nham'), 600);
    el.querySelectorAll('.ts-queue i')[qi].classList.add('ok');
    setTimeout(() => {
      if (!el.isConnected) return;
      $('.ts-fx').innerHTML = '';
      $('.ts-cup').classList.remove('ts-go');
      qi += 1;
      busy = false;
      nextGuest();
    }, 2800);
  }

  function finish() {
    const all = served >= queue.length;
    phase = 'end';
    el.querySelectorAll('.ts-queue i').forEach((i, k) => { i.classList.remove('now'); i.classList.toggle('ok', k < served); });
    if (all) api.round();
    api.play(all ? 'reward' : 'pop');
    $('.ts-title').textContent = all ? (mode === 'festa' ? 'Festa para a família toda! 🎉✨' : 'Chá para a família toda! ☕✨') : 'Barraca fechada!';
    $('.ts-res').textContent = served ? `Você serviu ${served} ${served === 1 ? 'bebida' : 'bebidas'} e ganhou ${stars} ${stars === 1 ? 'estrelinha' : 'estrelinhas'}! ⭐ ${all ? 'Todo mundo amou! 💖' : 'Volte quando quiser abrir de novo! 😊'}` : 'Volte quando quiser abrir de novo! 😊';
    // o avental de barista (10 bebidas de festa)
    const gift = mode === 'festa' && api.barista ? api.barista() : null;
    $('.ts-gift').innerHTML = gift ? `${gift}<b>🎁 Avental de barista!</b><small>Ele está no guarda-roupa.</small>` : '';
    if (gift) setTimeout(() => api.play('gift'), 500);
    $('.ts-end').classList.remove('hidden');
  }

  function close() {
    stopAll();
    window.removeEventListener('pointerup', holdUp);
    window.removeEventListener('pointercancel', holdUp);
    window.removeEventListener('pointermove', shakeMove);
    window.removeEventListener('pointermove', tiltMove);
    window.removeEventListener('keydown', keyDown);
    window.removeEventListener('keyup', keyUp);
    api.play('tap');
    if (api.stopSpeaking) api.stopSpeaking();
    el.classList.add('bye');
    setTimeout(() => el.remove(), 380);
    if (resolveFn) resolveFn({ served, stars, all: served >= queue.length });
  }

  el.querySelectorAll('.ts-tabs button').forEach((b) => b.addEventListener('click', () => { api.play('tap'); tab = b.dataset.tab; renderItems(); }));
  $('[data-x="serve"]').addEventListener('click', () => {
    if (busy || !onNext) return;
    // entrando no chacoalhar: o iPhone pede licença para o sensor num toque
    if (isFesta() && phase === 'pour' && order.kind === 'bolha') askMotion();
    onNext();
  });
  $('[data-x="peek"]').addEventListener('click', peek);
  $('.ts-order').addEventListener('pointerdown', () => { if (memo.flipped) peek(); });
  $('[data-x="out"]').addEventListener('click', () => {
    if (busy) return;
    stopAll();
    el.classList.remove('ts-pouring', 'ts-carrying', 'ts-tilt');
    if (served && qi < queue.length) { finish(); return; }
    close();
  });
  el.querySelectorAll('[data-menu]').forEach((b) => b.addEventListener('click', () => { api.play('tap'); start(b.dataset.menu); }));
  // segurar para encher: no botão grande ou na cena; levar: tocar do lado que está caindo; chacoalhar: arrastar o copo
  const hold = $('.ts-hold');
  hold.addEventListener('pointerdown', holdOn);
  hold.addEventListener('contextmenu', (ev) => ev.preventDefault());
  $('.ts-svg').addEventListener('pointerdown', (ev) => {
    if (phase === 'pour') holdOn(ev);
    else if (phase === 'carry') ptrAt(ev);
    else if (S) shakeDown(ev);
  });
  $('.ts-svg').addEventListener('pointermove', (ev) => { if (phase === 'carry' && C && C.ptr !== null) ptrAt(ev); });
  // as mãozinhas: segurar o lado que está caindo
  el.querySelectorAll('[data-lift]').forEach((b) => {
    b.addEventListener('pointerdown', (ev) => { if (ev.cancelable) ev.preventDefault(); if (phase === 'carry' && C) { C.keys = +b.dataset.lift; b.classList.add('on'); } });
    b.addEventListener('contextmenu', (ev) => ev.preventDefault());
  });
  const holdUp = () => {
    holdOff();
    if (C) { C.ptr = null; C.keys = 0; }
    if (S) S.drag = null;
    stirAt = null;
    clearInterval(chantT);
    el.querySelectorAll('[data-lift].on').forEach((b) => b.classList.remove('on'));
  };
  window.addEventListener('pointerup', holdUp);
  window.addEventListener('pointercancel', holdUp);
  window.addEventListener('pointermove', shakeMove);
  window.addEventListener('pointermove', tiltMove);
  window.addEventListener('keydown', keyDown);
  window.addEventListener('keyup', keyUp);
  $('[data-x="bye"]').addEventListener('click', close);
  // o cardápio de festa abre depois da primeira rodada completa
  if (api.festa) { setNext('🫖 Encher!', false, null); $('.ts-menu').classList.remove('hidden'); } else start('cha');
  return new Promise((res) => { resolveFn = res; });
}
