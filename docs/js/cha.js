// Barraca de chá na casa da vó Silvana (v5.10): a família faz o pedido e ela monta o chá.
// Sem relógio e sem errar: cada um espera com calma, e quanto mais parecido com o pedido, mais estrelinhas (como no piano).
// Depois da família, às vezes chega uma visita: uma das gatinhas ou o Ossinho (pelo portal de abóbora).
// O pedido aparece em desenhos (copo, chá e extras), para quem ainda está aprendendo a ler.
// Depois de montar, ela enche o copo segurando o bule e solta na faixa dourada (sem derramar, ganha mais uma estrelinha).
// Às vezes o cliente pede para levar até ele: ela leva a bandeja girando o celular como um volante para não pingar.
// A rodada começa fácil e aperta um pouquinho a cada cliente.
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
    hi: ['Oi, meu amor! ', 'Que barraca mais linda! '], yum: ['Hmmm! Igualzinho ao que eu gosto! 💚', 'Que delícia, meu amor! 💚'] },
  camargo: { leva: 'Leva lá na churrasqueira? Estou de olho na carne! 🔥', family: true, name: 'Vô Camargo', thanks: 'Obrigado', orders: [{ cup: 'copo', tea: 'mate', extras: ['gelo', 'limao'] }, { cup: 'copo', tea: 'mate', extras: ['gelo'] }],
    hi: ['Pro rei do churrasco: ', 'Ufa, que calor na churrasqueira! '], yum: ['Ahhh! Geladinho! Agora o churrasco sai! 🔥', 'Que mate caprichado! 😄'] },
  lucas: { leva: 'Leva lá no microfone? 🎤', family: true, name: 'Tio Lucas', thanks: 'Obrigado', orders: [{ cup: 'taca', tea: 'amora', extras: ['bolacha'] }, { cup: 'taca', tea: 'amora', extras: [] }],
    hi: ['Calma aí que vou pegar um biricutico... Não! Hoje eu quero chá! ', 'Atenção, atenção! Pedido do tio Lucas: '], yum: ['Atenção, atenção: o melhor chá de Piratininga! 🎤', 'Hmmm! Nota 10! 🎤'] },
  mari: { leva: 'Can you bring it? Leva lá na piscina? 🏊', family: true, name: 'Tia Mari', thanks: 'Obrigada', orders: [{ cup: 'xicara', tea: 'hortela', extras: ['limao'] }, { cup: 'taca', tea: 'hortela', extras: ['mel'] }],
    hi: ['One mint tea, please! ', 'Hello, hello! '], yum: ['Delicious! Uma delícia! 💙', 'Yummy! Que chá mágico! 💙'] },
  // visitas (o desenho vem do main.js: as gatinhas e o Ossinho do jogo)
  jack: { leva: 'Leva no meu cantinho? ⭐', name: 'Jack', thanks: 'Obrigado', orders: [{ cup: 'xicara', tea: 'camomila', extras: [] }, { cup: 'xicara', tea: 'camomila', extras: ['bolacha'] }],
    hi: ['Prrr... desci do céu estrelado só pra isso! ⭐ ', 'Miau! '], yum: ['Prrr... que chazinho quentinho! ⭐', 'Miau! Delícia! ⭐'] },
  cereja: { leva: 'Leva no tapete? 🍒', name: 'Cereja', thanks: 'Obrigada', orders: [{ cup: 'xicara', tea: 'hortela', extras: [] }, { cup: 'taca', tea: 'amora', extras: [] }],
    hi: ['Miau! Eu sou a mais rápida da fila! 🍒 ', 'Miau! '], yum: ['Miau! Que delícia! 🍒', 'Prrrr... gostei! 🍒'] },
  amora: { leva: 'Leva no cesto? 💜', name: 'Amora', thanks: 'Obrigada', orders: [{ cup: 'xicara', tea: 'amora', extras: [] }, { cup: 'xicara', tea: 'amora', extras: ['mel'] }],
    hi: ['Miaau! Chá de amora pra Amora! 💜 ', 'Miau! '], yum: ['Miaau! Combina comigo! 💜', 'Prrrr... perfeito! 💜'] },
  ossinho: { leva: 'Leva lá no portal de abóbora? 🎃', name: 'Ossinho', thanks: 'Obrigado', orders: [{ cup: 'taca', tea: 'amora', extras: ['bolacha'] }, { cup: 'taca', tea: 'mate', extras: ['gelo'] }],
    hi: ['Vim pelo portal de abóbora! 🎃 ', 'Ho ho ho... buu! 🎃 '], yum: ['Que chá assustadoramente gostoso! 🎃', 'Delícia de arrepiar! 💀'] },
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
  xicara: { bot: -8, top: -52, w: 28 },
};
export const BAND = 0.72; // a medida certinha (meio da faixa dourada)
const levelY = (cup, lv) => INNER[cup].bot + (INNER[cup].top - INNER[cup].bot) * Math.max(0, Math.min(1, lv));
const liquid = (cup, lv, col) => {
  if (lv <= 0.005) return '';
  const y = levelY(cup, lv);
  return `<rect x="-30" y="${y.toFixed(1)}" width="60" height="${(INNER[cup].bot - y + 3).toFixed(1)}" fill="${col}" opacity=".92" clip-path="url(#tsClip-${cup})"/>`;
};
// a faixa dourada pontilhada no vidro
const bandLine = (cup) => { const y = levelY(cup, BAND).toFixed(1); const w = INNER[cup].w; return line(`M${-w} ${y} L${w} ${y}`, '#E5B400', 2, 'stroke-dasharray="4 3" opacity=".9"'); };
export const CLIP_DEFS = `<defs>${['taca', 'copo'].map((k) => `<clipPath id="tsClip-${k}" clipPathUnits="userSpaceOnUse"><path d="${INNER[k].clip}"/></clipPath>`).join('')}</defs>`;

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
//        first: id de quem a rádio chamou (vem primeiro), extra: [{ id, art }] visitas possíveis (desenho pronto em SVG) }
export function runTeaStand(api) {
  const queue = shuffle(Object.keys(GUESTS).filter((id) => GUESTS[id].family));
  if (api.first && queue.includes(api.first)) queue.unshift(...queue.splice(queue.indexOf(api.first), 1));
  const extra = (api.extra || []).filter((x) => GUESTS[x.id]);
  const visit = extra.length ? pickOne(extra) : null;
  if (visit) queue.push(visit.id);
  let qi = 0;
  let stars = 0;
  let order = null;
  let make = { cup: null, tea: null, extras: [] };
  let tab = 'cup';
  let served = 0;
  let busy = false;
  let resolveFn;
  let phase = 'make'; // make → pour (encher) → carry (levar, se pediu) → serve
  let P = null; // encher: { level, spill, flow, ang, holding, rate, lag, band, raf }
  let C = null; // levar: { x, t, dur, amp, ang, tilt, ptr, keys, spill, drops, raf }
  let levas = 0;
  const taught = { pour: false, carry: false };
  const touch = (window.matchMedia && matchMedia('(pointer: coarse)').matches) || 'ontouchstart' in window;
  let motionOK = false;

  const el = document.createElement('div');
  el.className = 'trip teastand';
  el.innerHTML = `<div class="te-stage ts-stage"><svg class="ts-svg" viewBox="0 0 300 300" preserveAspectRatio="xMidYMid meet">${CLIP_DEFS}
      <g class="ts-bunting"></g><g class="ts-guest"></g><g class="ts-order"></g>
      ${r(0, 236, 300, 64, '#B07A48')}${r(0, 236, 300, 8, '#C99260')}${r(0, 244, 300, 3, '#000', 0, 'opacity=".08"')}
      <g class="ts-puddle"></g><g class="ts-cup" transform="translate(160 262)"></g><g class="ts-pour"></g><g class="ts-carry"></g><g class="ts-fx"></g></svg></div>
    <div class="te-side">
      <h2>☕ Barraca de chá <span class="ts-stars">⭐ 0</span></h2>
      <div class="gw-steps ts-queue">${queue.map((id, i) => `<i data-q="${i}"></i>`).join('')}</div>
      <p class="te-tip ts-tip"></p>
      <div class="te-tabs ts-tabs"><button data-tab="cup">1. Copo</button><button data-tab="tea">2. Chá</button><button data-tab="extras">3. Extras</button></div>
      <div class="te-items ts-items"></div>
      <button class="ts-hold" aria-label="Segure para encher"><svg viewBox="-58 -36 108 70" aria-hidden="true">${teapotSVG()}</svg><small>Segure para encher</small></button>
      <div class="ts-lift"><button data-lift="1" aria-label="Segurar o lado esquerdo">✋</button>
        <div class="ts-level"><i></i><b></b></div><button data-lift="-1" aria-label="Segurar o lado direito">✋</button></div>
      <div class="te-btns"><button class="big-btn grey" data-x="out">🚪 Fechar</button><button class="big-btn red ts-serve" data-x="serve">🫖 Encher!</button></div>
    </div>
    <div class="trip-arrive hidden"><div class="trip-arrive-card"><div class="ta-icon">☕</div><h2 class="ts-title"></h2><p class="ts-res"></p>
      <button class="big-btn red" data-x="bye">Fechar a barraca</button></div></div>`;
  document.getElementById('app').appendChild(el);
  const $ = (s) => el.querySelector(s);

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

  function face(mood) {
    const g = $('.ts-guest');
    const set = (sel, on) => { const n = g.querySelector(sel); if (n) n.setAttribute('display', on ? 'inline' : 'none'); };
    set('.sv-eo', mood === 'o');
    set('.sv-eh', mood === 'h');
    set('.sv-ec', false);
    set('.sv-ms', mood !== 'h');
    set('.sv-mo', mood === 'h');
  }

  function renderGuest() {
    const id = queue[qi];
    const art = GUESTS[id].family ? `<g transform="translate(70 262) scale(.62)">${api.portrait(id)}</g>` : visit.art;
    $('.ts-guest').innerHTML = `<g class="ts-in">${art}</g>`;
    face('o');
    // o pedido em desenhos
    let s = `${r(128, 44, 164, 88, '#FFFFFF', 20, 'stroke="#E8DCCF" stroke-width="2"')}${p('M136 104 L112 116 L144 92 Z', '#FFFFFF')}`;
    s += `<g transform="translate(160 118) scale(.62)">${cupSVG({ cup: order.cup, tea: null, extras: [] }, false)}</g>`;
    const icons = [TEAS[order.tea].icon, ...EX_ORDER.filter((k) => order.extras.includes(k)).map((k) => EXTRAS[k].icon)];
    icons.forEach((ic, i) => { s += `<text x="${200 + i * 30}" y="${100}" font-size="24" text-anchor="middle">${ic}</text>`; });
    if (!order.extras.length) s += `<text x="222" y="96" font-size="13" fill="#9A8A80" font-weight="700">sem nada</text>`;
    if (order.leva) s += `<text x="270" y="126" font-size="18" text-anchor="middle">🛎️</text>`;
    $('.ts-order').innerHTML = s;
    el.querySelectorAll('.ts-queue i').forEach((i, k) => { i.classList.toggle('ok', k < qi); i.classList.toggle('now', k === qi); });
  }

  function renderCup() {
    $('.ts-cup').innerHTML = `<g transform="scale(1.35)">${cupSVG(make)}</g>`;
    $('.ts-serve').disabled = !(make.cup && make.tea);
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

  function nextGuest() {
    if (qi >= queue.length) { finish(); return; }
    const G = guest();
    order = { ...pickOne(G.orders) };
    // às vezes o cliente pede para levar até ele (nunca o primeiro da rodada, no máximo 2 por rodada)
    order.leva = !!G.leva && qi > 0 && levas < 2 && Math.random() < 0.4;
    if (order.leva) levas += 1;
    make = { cup: null, tea: null, extras: [] };
    tab = 'cup';
    phase = 'make';
    $('.ts-guest').removeAttribute('transform');
    $('.ts-order').removeAttribute('display');
    $('.ts-cup').removeAttribute('display');
    ['.ts-pour', '.ts-carry', '.ts-puddle'].forEach((k) => { $(k).innerHTML = ''; });
    $('.ts-serve').textContent = '🫖 Encher!';
    renderGuest();
    renderCup();
    renderItems();
    const txt = `${G.name}: ${pickOne(G.hi)}${orderText(order).replace(/^u/, 'U')}, por favor!${order.leva ? ` ${G.leva}` : ''}`;
    say(txt, true);
    api.play('ring');
  }

  // ---------- encher sem derramar ----------
  const POUR = { taca: 0.42, xicara: 0.34, copo: 0.26 }; // quanto sobe por segundo (a taça enche rápido, o copo alto devagar)
  const gy = (v) => 250 - 110 * v; // o medidor do lado do copo
  function startPour() {
    if (busy || !make.cup || !make.tea) return;
    phase = 'pour';
    const k = qi;
    P = { level: 0, spill: 0, flow: 0, ang: 0, holding: false, spilled: false, started: false, last: 0,
      rate: POUR[make.cup] * (1 + 0.08 * k), lag: 0.18 + 0.025 * k, band: Math.max(0.1, 0.24 - 0.035 * k) };
    el.classList.add('ts-pouring');
    $('.ts-order').setAttribute('display', 'none');
    const lo = BAND - P.band / 2;
    const hi = BAND + P.band / 2;
    const col = TEAS[make.tea].col;
    $('.ts-pour').innerHTML = r(264, 138, 20, 114, '#FFFFFF', 10, 'stroke="#E3D7CC" stroke-width="2"')
      + `<rect class="ts-gfill" x="267" y="250" width="14" height="0" rx="6" fill="${col}" opacity=".9"/>`
      + r(262, gy(hi), 24, gy(lo) - gy(hi), '#FFD23F', 4, 'opacity=".45" stroke="#E5B400" stroke-width="2"')
      + `<text x="252" y="${(gy(BAND) + 5).toFixed(1)}" font-size="13" text-anchor="middle">⭐</text>`
      + `<path class="ts-stream" d="" fill="none" stroke="${col}" stroke-linecap="round" opacity=".9"/>`
      + `<g class="ts-pot" transform="translate(246 92)">${teapotSVG()}</g>`;
    $('.ts-serve').textContent = '✅ Pronto!';
    $('.ts-serve').disabled = true;
    say(taught.pour ? 'Agora encha até a faixa dourada! 🫖' : 'Segure o bule para encher e solte quando o chá chegar na faixa dourada! ✨ Cuidado: depois de soltar, ainda cai um pouquinho.');
    taught.pour = true;
    api.play('pop');
    drawPour();
    P.raf = requestAnimationFrame(pourTick);
  }
  function drawPour() {
    const lv = P.level;
    $('.ts-cup').innerHTML = `<g transform="scale(1.35)">${cupSVG(make, true, lv)}</g>`;
    $('.ts-pot').setAttribute('transform', `translate(246 92) rotate(${P.ang.toFixed(1)})`);
    $('.ts-gfill').setAttribute('y', gy(lv).toFixed(1));
    $('.ts-gfill').setAttribute('height', (110 * lv).toFixed(1));
    // o fio de chá saindo do bico
    const st = $('.ts-stream');
    if (P.flow > 0.03) {
      const a = (P.ang * Math.PI) / 180;
      const tx = 246 + SPOUT[0] * Math.cos(a) - SPOUT[1] * Math.sin(a);
      const ty = 92 + SPOUT[0] * Math.sin(a) + SPOUT[1] * Math.cos(a);
      const ey = make.cup === 'xicara' ? 262 + 1.35 * -50 : 262 + 1.35 * levelY(make.cup, lv);
      st.setAttribute('d', `M${tx.toFixed(1)} ${ty.toFixed(1)} Q${(tx - 10).toFixed(1)} ${(ty + 4).toFixed(1)} 163 ${ey.toFixed(1)}`);
      st.setAttribute('stroke-width', (1.5 + 4 * P.flow).toFixed(1));
    } else st.setAttribute('d', '');
    // derramou: a poça no pires e na bancada
    if (P.spill > 0) {
      const k = Math.min(1, P.spill / 0.4);
      $('.ts-puddle').innerHTML = e(166, 264, (24 + 60 * k).toFixed(1), (4 + 5 * k).toFixed(1), TEAS[make.tea].col, 'opacity=".7"')
        + (P.flow > 0.1 ? line(`M${160 + 1.35 * (INNER[make.cup].w + 3)} ${262 + 1.35 * INNER[make.cup].top} q4 30 2 ${-1.35 * INNER[make.cup].top - 4}`, TEAS[make.tea].col, 3, 'opacity=".85"') : '');
    }
  }
  function pourTick(now) {
    if (phase !== 'pour' || !P) return;
    const dt = Math.min(0.05, (now - (P.last || now)) / 1000);
    P.last = now;
    P.ang += ((P.holding ? -42 : 0) - P.ang) * Math.min(1, dt * 9);
    const want = P.holding && P.ang < -28 ? 1 : 0;
    // segurando, o chá vem logo; soltando, ainda escorre um pouquinho (como bule de verdade)
    P.flow += (want - P.flow) * Math.min(1, dt * (want ? 14 : 1 / P.lag));
    if (!want && P.flow < 0.02) P.flow = 0;
    if (P.flow > 0) {
      P.level += P.flow * P.rate * dt;
      if (P.level > 1) {
        P.spill += P.level - 1;
        P.level = 1;
        if (!P.spilled) { P.spilled = true; api.play('splash'); say('Ops! Derramou! 😅 Tudo bem: toque em ✅ Pronto.'); }
      }
    }
    drawPour();
    $('.ts-serve').disabled = P.level < 0.12;
    P.raf = requestAnimationFrame(pourTick);
  }
  function holdOn(ev) {
    if (phase !== 'pour' || !P) return;
    if (ev && ev.cancelable) ev.preventDefault();
    P.holding = true;
    if (!P.started) { P.started = true; api.play('bubble'); }
  }
  function holdOff() { if (P) P.holding = false; }
  function donePour() {
    if (phase !== 'pour' || !P || P.level < 0.12) return;
    cancelAnimationFrame(P.raf);
    P.holding = false;
    phase = 'done';
    const inBand = Math.abs(P.level - BAND) <= P.band / 2;
    const bonus = { pour: inBand && P.spill < 0.02, spilled: P.spill >= 0.02, level: P.level };
    el.classList.remove('ts-pouring');
    $('.ts-pour').innerHTML = '';
    api.play(bonus.pour ? 'coin' : 'tap');
    if (order.leva) startCarry(bonus);
    else serve(bonus);
  }

  // ---------- levar a bandeja (quando o cliente pede) ----------
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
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
    const k = qi;
    C = { bonus, x: 46, x1: 172, t: 0, dur: 6 + 0.4 * k, amp: Math.min(24, 12 + 3 * k), p1: Math.random() * 6, p2: Math.random() * 6,
      ang: 0, tilt: 0, ptr: null, keys: 0, neutral: null, calib: [], spill: 0, drops: [], lastSplash: 0, warned: false, last: 0, level: bonus.level };
    el.classList.add('ts-carrying');
    // o cliente vai para o outro lado, e a bandeja sai da bancada
    $('.ts-guest').setAttribute('transform', 'translate(165 0)');
    $('.ts-cup').setAttribute('display', 'none');
    $('.ts-puddle').innerHTML = '';
    $('.ts-carry').innerHTML = `<g class="ts-tray"><g transform="translate(0 0)">${traySVG()}</g><g transform="scale(.95)">${cupSVG(make, false, bonus.level)}</g></g><g class="ts-drops"></g>`;
    window.addEventListener('devicemotion', onMotion);
    try { if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') DeviceMotionEvent.requestPermission().catch(() => {}); } catch { /* */ }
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
        const lx = side * 0.95 * (INNER[make.cup].w + 3);
        const ly = 0.95 * INNER[make.cup].top;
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
    $('.ts-drops').innerHTML = C.drops.map((d) => e(d.x.toFixed(1), d.y.toFixed(1), 3, 4, TEAS[make.tea].col, `opacity="${Math.max(0, d.life).toFixed(2)}"`)).join('');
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
    phase = 'make';
  }

  // ---------- servir ----------
  function serve(bonus = {}) {
    if (busy || !make.cup || !make.tea) return;
    const G = guest();
    // não existe errar: quanto mais parecido com o pedido, mais estrelinhas (até 3),
    // e mais uma se chegou na medida e sem derramar (enchendo e, se o cliente pediu, levando a bandeja)
    const sameEx = order.extras.length === make.extras.length && order.extras.every((k) => make.extras.includes(k));
    const hits = (make.cup === order.cup ? 1 : 0) + (make.tea === order.tea ? 1 : 0) + (sameEx ? 1 : 0);
    const got = Math.max(1, hits) + (bonus.pour && (!bonus.carried || bonus.carry) ? 1 : 0);
    busy = true;
    served += 1;
    stars += got;
    api.play(got >= 3 ? 'sparkle' : 'pop');
    api.served(got);
    face('h');
    const line = hits === 3 ? pickOne(G.yum) : hits === 2 ? 'Hmm, ficou bem parecido com o que eu pedi! 😄' : 'Hmm, não era bem esse... mas ficou gostoso! 😄';
    const notes = [bonus.pour ? 'Na medida certinha! ✨' : bonus.spilled ? 'Derramou um pouquinho, mas tudo bem!' : '',
      bonus.carried ? (bonus.carry ? 'Que entrega caprichada! 🛎️' : 'Pingou um pouquinho no caminho, mas chegou! 😄') : ''].filter(Boolean).join(' ');
    say(`${G.name}: ${line}${notes ? ` ${notes}` : ''} ${G.thanks}, ${api.nome()}!`, true);
    const st = '⭐'.repeat(got);
    const fx = bonus.carried ? 235 : 70;
    $('.ts-fx').innerHTML = `<text class="ts-pop" x="${fx}" y="40" font-size="${got > 3 ? 22 : 26}" text-anchor="middle">${st}</text>` +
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
    el.querySelectorAll('.ts-queue i').forEach((i, k) => { i.classList.remove('now'); i.classList.toggle('ok', k < served); });
    if (all) api.round();
    api.play(all ? 'reward' : 'pop');
    $('.ts-title').textContent = all ? 'Chá para a família toda! ☕✨' : 'Barraca fechada!';
    $('.ts-res').textContent = served ? `Você serviu ${served} ${served === 1 ? 'chá' : 'chás'} e ganhou ${stars} ${stars === 1 ? 'estrelinha' : 'estrelinhas'}! ⭐ ${all ? 'Todo mundo amou! 💖' : 'Volte quando quiser abrir de novo! 😊'}` : 'Volte quando quiser abrir a barraca! 😊';
    $('.trip-arrive').classList.remove('hidden');
  }

  function close() {
    stopAll();
    window.removeEventListener('pointerup', holdUp);
    window.removeEventListener('pointercancel', holdUp);
    window.removeEventListener('keydown', keyDown);
    window.removeEventListener('keyup', keyUp);
    api.play('tap');
    if (api.stopSpeaking) api.stopSpeaking();
    el.classList.add('bye');
    setTimeout(() => el.remove(), 380);
    if (resolveFn) resolveFn({ served, stars, all: served >= queue.length });
  }

  el.querySelectorAll('.ts-tabs button').forEach((b) => b.addEventListener('click', () => { api.play('tap'); tab = b.dataset.tab; renderItems(); }));
  $('[data-x="serve"]').addEventListener('click', () => { if (phase === 'make') startPour(); else if (phase === 'pour') donePour(); });
  $('[data-x="out"]').addEventListener('click', () => {
    if (busy) return;
    stopAll();
    el.classList.remove('ts-pouring', 'ts-carrying');
    if (served && qi < queue.length) { finish(); return; }
    close();
  });
  // segurar para encher: no botão grande ou na cena; levar: tocar do lado que está caindo
  const hold = $('.ts-hold');
  hold.addEventListener('pointerdown', holdOn);
  hold.addEventListener('contextmenu', (ev) => ev.preventDefault());
  $('.ts-svg').addEventListener('pointerdown', (ev) => { if (phase === 'pour') holdOn(ev); else if (phase === 'carry') ptrAt(ev); });
  $('.ts-svg').addEventListener('pointermove', (ev) => { if (phase === 'carry' && C && C.ptr !== null) ptrAt(ev); });
  // as mãozinhas: segurar o lado que está caindo
  el.querySelectorAll('[data-lift]').forEach((b) => {
    b.addEventListener('pointerdown', (ev) => { if (ev.cancelable) ev.preventDefault(); if (phase === 'carry' && C) { C.keys = +b.dataset.lift; b.classList.add('on'); } });
    b.addEventListener('contextmenu', (ev) => ev.preventDefault());
  });
  const holdUp = () => {
    holdOff();
    if (C) { C.ptr = null; C.keys = 0; }
    el.querySelectorAll('[data-lift].on').forEach((b) => b.classList.remove('on'));
  };
  window.addEventListener('pointerup', holdUp);
  window.addEventListener('pointercancel', holdUp);
  window.addEventListener('keydown', keyDown);
  window.addEventListener('keyup', keyUp);
  $('[data-x="bye"]').addEventListener('click', close);
  nextGuest();
  return new Promise((res) => { resolveFn = res; });
}
