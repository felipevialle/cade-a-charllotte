// As gatinhas da casa: Jack, Cereja e Amora.
// Desenho de lado, olhando para a direita, com origem no chão (embaixo do corpo).

export const CATS = [
  {
    id: 'jack', name: 'Jack', fur: '#26232D', dark: '#15131A', hi: '#3B3747', eye: '#B5D94A', slim: 1,
    white: { chest: true, muzzle: true, paws: true }, collar: '#F2C14E', charm: 'star', special: true,
    lines: ['Prrr... estou sempre pertinho de você ⭐', 'Miau! Vamos brincar de bolinha?', 'Te peguei! Hihi 😼', 'Miau! A sua cama é o meu lugar preferido!', 'Prrr... adoro quando você me faz carinho!'],
  },
  {
    id: 'cereja', name: 'Cereja', fur: '#1F1D25', dark: '#121016', hi: '#34313D', eye: '#F2C14E', slim: 0.8,
    white: {}, collar: '#D9263D', charm: 'cherry',
    lines: ['Miau! Eu sou a Cereja! 🍒', 'Prrrr... que cafuné gostoso!', 'Miau! Eu sou a mais rápida da casa!'],
  },
  {
    id: 'amora', name: 'Amora', fur: '#25222C', dark: '#141218', hi: '#3A3645', eye: '#7FD67A', slim: 1,
    white: { paws: true }, collar: '#8E44AD', charm: 'bell',
    lines: ['Miaau! Eu sou a Amora! 💜', 'Prrrr... olha minhas meinhas brancas!', 'Miau! Vamos brincar de bolinha?'],
  },
];

const r = (x, y, w, h, f, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}"/>`;
const e = (cx, cy, rx, ry, f, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const tailPath = (d, col, w) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;

function eye(c, x, y) {
  return e(x, y, 4.2, 5.2, c.eye) + e(x + 1, y + 0.3, 1.6, 4, '#111') + `<circle cx="${x - 1.2}" cy="${y - 2}" r="1.3" fill="#fff"/>`;
}

function head(c, closed = false) {
  const k = c.slim < 1 ? 0.92 : 1;
  const mouthCol = c.white.muzzle ? '#6B6675' : '#8C8A96';
  let s = `<g transform="scale(${k})">`;
  s += `<path d="M-15 -6 L-13 -28 L-1 -14 Z" fill="${c.fur}"/><path d="M-12.5 -9 L-11.5 -22 L-4 -14 Z" fill="#F4A6B8"/>`;
  s += `<path d="M1 -15 L14 -28 L16 -6 Z" fill="${c.fur}"/><path d="M4 -14 L12.5 -22 L13.5 -9 Z" fill="#F4A6B8"/>`;
  s += `<circle r="17" fill="${c.fur}"/><circle cx="-6" cy="-7" r="7" fill="${c.hi}" opacity=".55"/>`;
  if (c.white.muzzle) s += `<path d="M3 -9 Q7 -3 6 3 L10 3 Q10 -4 7 -10 Z" fill="#fff"/>${e(8, 7, 10, 7.5, '#fff')}`;
  if (closed) {
    s += `<path d="M-7 -1 Q-3 2.5 1 -1 M6 -1 Q10 2.5 14 -1" stroke="#9A97A6" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
  } else {
    s += eye(c, -2, -2) + eye(c, 10, -2);
  }
  s += `<path d="M13 3 L18 3 L15.5 6 Z" fill="#F4A6B8"/>`;
  s += `<path d="M15.5 6 Q14 9 11.5 8.5 M15.5 6 Q17 9 19.5 8.5" stroke="${mouthCol}" stroke-width="1.3" fill="none" stroke-linecap="round"/>`;
  s += `<path d="M18 6 L32 3 M18 8 L32 9.5 M4 6 L-10 3 M4 8 L-10 9.5" stroke="#C9C9D2" stroke-width="1" stroke-linecap="round" opacity=".9"/>`;
  return s + '</g>';
}

function collar(c, x, y, rot = 0) {
  if (!c.collar) return '';
  let charm = '';
  if (c.charm === 'cherry') {
    charm = `<path d="M${x + 1} ${y + 2} Q${x + 3} ${y - 4} ${x + 7} ${y - 3}" stroke="#2FA35F" stroke-width="1.5" fill="none"/><circle cx="${x - 1}" cy="${y + 4}" r="3.2" fill="#E0213B"/><circle cx="${x + 4}" cy="${y + 5}" r="3.2" fill="#C41E3A"/>`;
  } else if (c.charm === 'star') {
    charm = `<path d="M${x} ${y - 1} L${x + 1.8} ${y + 2.6} L${x + 5.6} ${y + 3} L${x + 2.8} ${y + 5.6} L${x + 3.6} ${y + 9.4} L${x} ${y + 7.4} L${x - 3.6} ${y + 9.4} L${x - 2.8} ${y + 5.6} L${x - 5.6} ${y + 3} L${x - 1.8} ${y + 2.6} Z" fill="#FFE066" stroke="#E0A800" stroke-width="1"/>`;
  } else if (c.charm === 'bell') {
    charm = `<circle cx="${x}" cy="${y + 4}" r="3.6" fill="#F2C14E"/><circle cx="${x}" cy="${y + 5.2}" r="1" fill="#8C6A10"/>`;
  }
  return `<g transform="rotate(${rot} ${x} ${y})"><path d="M${x - 9} ${y - 7} Q${x} ${y + 2} ${x + 9} ${y - 5}" stroke="${c.collar}" stroke-width="4.5" fill="none" stroke-linecap="round"/>${charm}</g>`;
}

function leg(c, x, cls, far) {
  const col = far ? c.dark : c.fur;
  const paw = c.white.paws ? (far ? '#E2E2EA' : '#FFFFFF') : col;
  return `<g class="leg ${cls}">${r(x - 4.5, -31, 9, 30, col, 4.5)}${e(x + 1.5, -2.5, 6, 3.8, paw)}</g>`;
}

function walkPose(c) {
  const k = c.slim;
  return `<g class="cp cp-walk">
    ${leg(c, -20, 'lb', true)}${leg(c, 22, 'la', true)}
    <g class="tail">${tailPath('M-30 -38 Q-50 -42 -54 -60 Q-57 -74 -47 -80', c.fur, 7.5 * (k < 1 ? 0.85 : 1))}</g>
    ${e(0, -32, 36 * (k < 1 ? 0.96 : 1), 17 * k, c.fur)}${e(-6, -40, 20, 6 * k, c.hi, 'opacity=".5"')}
    ${c.white.chest ? e(24, -26, 12, 11, '#FFFFFF') : ''}
    ${leg(c, -27, 'la', false)}${leg(c, 30, 'lb', false)}
    ${collar(c, 30, -40, -30)}
    <g transform="translate(36 ${-50 + (1 - k) * 8})">${head(c)}</g>
  </g>`;
}

function sitPose(c) {
  const k = c.slim;
  return `<g class="cp cp-sit">
    ${e(-8, -16, 22 * (k < 1 ? 0.9 : 1), 16, c.fur)}
    ${e(2, -36, 17 * (k < 1 ? 0.85 : 1), 24, c.fur)}${e(-4, -44, 8, 13, c.hi, 'opacity=".45"')}
    ${c.white.chest ? e(10, -34, 9, 15, '#FFFFFF') : ''}
    ${tailPath('M-26 -6 Q-32 6 -6 4 Q14 3 24 -3', c.fur, 7.5 * (k < 1 ? 0.85 : 1))}
    ${leg(c, 4, '', true)}${leg(c, 13, 'fl', false)}
    ${collar(c, 12, -52, 0)}
    <g class="purr-head" transform="translate(9 -66)">${head(c)}</g>
  </g>`;
}

function sleepPose(c) {
  const paw = c.white.paws || c.white.chest ? '#FFFFFF' : c.fur;
  return `<g class="cp cp-sleep">
    ${e(0, -16, 35, 16 * (c.slim < 1 ? 0.85 : 1), c.fur)}${e(-8, -24, 20, 6, c.hi, 'opacity=".5"')}
    ${tailPath('M-32 -8 Q-36 6 -6 5 Q18 4 30 -2', c.fur, 7.5 * (c.slim < 1 ? 0.85 : 1))}
    ${e(18, -3, 6, 3.6, paw)}${e(30, -3, 6, 3.6, paw)}
    ${collar(c, 21, -6, -50)}
    <g transform="translate(26 -18) scale(.95)">${head(c, true)}</g>
  </g>`;
}

export function catSVG(c) {
  const glow = c.special ? '<ellipse class="jglow" cx="0" cy="-36" rx="62" ry="46" fill="#FFF1A8"/>' : '';
  const yarn = c.special ? `<g class="yarn"><g class="yarn-in"><circle r="8" fill="#E0213B"/><path d="M-6 -3 Q0 -8 6 -3 M-7 2 Q0 -3 7 2 M-5 6 Q0 2 5 6" stroke="#9E1030" stroke-width="1.4" fill="none"/></g><path d="M-8 2 Q-20 8 -26 0" stroke="#E0213B" stroke-width="1.6" fill="none"/></g>` : '';
  return `<g class="cat walk" data-cat="${c.id}">${glow}
    <g class="flip"><g class="hopper">${walkPose(c)}${sitPose(c)}${sleepPose(c)}${yarn}</g></g>
    <g class="zz" fill="#8E86D6" font-family="Arial Rounded MT Bold, Arial, sans-serif" font-weight="900"><text x="-4" y="-42" font-size="13">z</text><text x="6" y="-56" font-size="17">Z</text></g>
    <rect x="-60" y="-90" width="120" height="92" fill="#fff" fill-opacity="0"/>
  </g>`;
}

// retrato para a apresentação
export function catPortrait(c, pose = 'sit') {
  if (pose === 'sleep') return `<svg viewBox="-42 -50 84 56" aria-hidden="true"><g class="cat sleep">${sleepPose(c)}</g></svg>`;
  return `<svg viewBox="-45 -100 90 104" aria-hidden="true"><g class="cat sit">${sitPose(c)}</g></svg>`;
}

export const CAT_CSS = `
.cat{cursor:pointer}
.cat .cp{display:none}
.cat.walk .cp-walk,.cat.sit .cp-sit,.cat.sleep .cp-sleep{display:inline}
.cat .leg{transform-box:fill-box;transform-origin:50% 0%}
.cat.walk .la{animation:catleg .42s ease-in-out infinite alternate}
.cat.walk .lb{animation:catleg .42s ease-in-out infinite alternate-reverse}
@keyframes catleg{from{transform:rotate(24deg)}to{transform:rotate(-24deg)}}
.cat .tail{transform-box:fill-box;transform-origin:100% 100%;animation:cattail 1.6s ease-in-out infinite alternate}
@keyframes cattail{from{transform:rotate(-10deg)}to{transform:rotate(12deg)}}
.cat.walk .cp-walk{animation:catbob .21s ease-in-out infinite alternate}
@keyframes catbob{from{transform:translateY(0)}to{transform:translateY(-2px)}}
.cat .zz{display:none}
.cat.sleep .zz{display:inline;animation:catzz 2.2s ease-in-out infinite}
@keyframes catzz{0%{opacity:0;transform:translateY(4px)}40%{opacity:1}100%{opacity:0;transform:translateY(-12px)}}
.cat .purr-head{transform-box:fill-box;transform-origin:50% 100%}
.cat.petted .purr-head{animation:catpurr .18s ease-in-out 10 alternate}
.jglow{opacity:.22;animation:jglow 2.4s ease-in-out infinite alternate}
@keyframes jglow{from{opacity:.12}to{opacity:.32}}
.cat .yarn{display:none}
.cat.play .cp-sit,.cat.play .yarn{display:inline}
.cat .yarn{transform:translate(30px,-8px)}
.cat .yarn-in{transform-box:fill-box;transform-origin:50% 50%;animation:yarn 1s ease-in-out infinite alternate}
@keyframes yarn{from{transform:translateX(-6px) rotate(-90deg)}to{transform:translateX(10px) rotate(120deg)}}
.cat .hopper{transform-box:fill-box;transform-origin:50% 100%}
.cat.pounce .hopper{animation:pounce .45s ease-out}
@keyframes pounce{40%{transform:translateY(-22px) rotate(-8deg)}100%{transform:translateY(0)}}
@keyframes catpurr{from{transform:translate(9px,-66px) rotate(-5deg)}to{transform:translate(9px,-66px) rotate(5deg)}}
.cat.paw .cp-sit,.cat.roll .cp-sleep{display:inline}
.cat.paw .fl{animation:catpaw .5s ease-out forwards}
@keyframes catpaw{0%{transform:rotate(0)}60%{transform:rotate(-86deg)}100%{transform:rotate(-74deg)}}
.cat.roll .cp-sleep{transform-box:fill-box;transform-origin:50% 60%;animation:catroll 1.1s ease-in-out}
@keyframes catroll{0%{transform:rotate(0)}45%{transform:translateY(-10px) rotate(190deg)}100%{transform:rotate(360deg)}}
.cat.reach .hopper{transform:rotate(-22deg)}
.cat.snug .cp-sleep{transform-box:fill-box;transform-origin:50% 100%;animation:catsnug 1.7s ease-in-out infinite alternate}
@keyframes catsnug{from{transform:scale(1,1)}to{transform:scale(1.03,1.07)}}
`;

// ---------- profundidade: quem está mais embaixo na tela fica na frente ----------
export function depthSort(layer) {
  const kids = [...layer.children];
  const sorted = kids.slice().sort((a, b) => (a.__y ?? -1) - (b.__y ?? -1));
  if (sorted.some((el, i) => kids[i] !== el)) sorted.forEach((el) => layer.appendChild(el));
}

// ---------- passeio pela casa ----------
// avoid: () => x do esconderijo do dia (ou null): as gatas não param na frente da Charllotte
export function createCats(layer, { bounds, starts, jack = false, bed = null, groundMin = 448, groundMax = 518, nooks = [], away = false, avoid = null }) {
  const cats = CATS.map((c, i) => ({
    ...c, x: starts[i][0], y: starts[i][1], dir: i % 2 ? -1 : 1, state: 'walk',
    tx: starts[i][0], ty: starts[i][1], until: 0, speed: 50, s: 0.7, el: null, hop: null, onBed: false,
  })).filter((c) => !away && (!c.special || jack));
  // o Jack começa cochilando na cama
  const J = cats.find((c) => c.special);
  if (J && bed) {
    Object.assign(J, { x: bed.x, y: bed.y, tx: bed.x, ty: bed.y, onBed: true, state: 'sleep', until: performance.now() + 5000 });
  }
  layer.innerHTML = cats.map(catSVG).join('');
  cats.forEach((c) => {
    c.el = layer.querySelector(`[data-cat="${c.id}"]`);
    c.flip = c.el.querySelector('.flip');
    c.el.classList.remove('walk');
    c.el.classList.add(c.state);
  });

  let raf = 0;
  let last = 0;
  let running = false;
  let ball = null; // bolinha de lã jogada para o Jack

  function ballSVG() {
    return `<g class="yarnball"><g class="yb-in"><circle r="11" fill="#E0213B"/><path d="M-8 -4 Q0 -11 8 -4 M-10 3 Q0 -4 10 3 M-7 8 Q0 3 7 8" stroke="#9E1030" stroke-width="1.8" fill="none"/></g>
      <circle r="26" fill="#fff" fill-opacity="0"/></g>`;
  }

  // x longe do esconderijo do dia (lo/hi: limites onde pode ficar)
  function safe(x, lo, hi) {
    const h = avoid ? avoid() : null;
    if (h == null || Math.abs(x - h) >= 190) return x;
    const opts = [h - 210, h + 210].filter((v) => v >= lo && v <= hi);
    if (!opts.length) return x;
    return opts.sort((p, q) => Math.abs(p - x) - Math.abs(q - x))[0];
  }
  const unsafeHere = (c) => { const h = avoid ? avoid() : null; return h != null && Math.abs(c.x - h) < 170; };

  // joga a bolinha e o Jack corre atrás (from/dir: quando é a criança que joga; range: [min, max] do cômodo dela)
  function toss(from = null, dir = 0, range = null) {
    const J = cats.find((c) => c.special);
    if (!J) return null;
    const [minX, maxX] = range || bounds();
    const now = performance.now();
    if (J.perch) J.perch = null;
    endPlan(J);
    const fromX = from ? from.x : ball ? ball.x : J.x + J.dir * 30;
    const fromY = from ? from.y : ball ? ball.y : J.y - 40;
    const far = range ? 140 + Math.random() * 160 : 180 + Math.random() * 260;
    let tx = fromX + (dir || (Math.random() < 0.5 ? -1 : 1)) * far;
    if (tx < minX + 60 || tx > maxX - 60) tx = fromX - (tx - fromX);
    tx = Math.max(minX + 60, Math.min(maxX - 60, tx));
    tx = safe(tx, minX + 60, maxX - 60);
    const ty = groundMin + 10 + Math.random() * (groundMax - groundMin - 10);
    if (!ball) {
      layer.insertAdjacentHTML('beforeend', ballSVG());
      ball = { el: layer.lastElementChild };
    }
    Object.assign(ball, { x0: fromX, y0: fromY, x1: tx, y1: ty, x: fromX, y: fromY, t0: now, dur: 900, landed: false });
    // o Jack sai da cama e vai atrás
    J.goBed = false;
    if (J.onBed) {
      J.hop = { x0: J.x, y0: J.y, x1: J.x + 80, y1: groundMin + 20, t0: now, dur: 500, onBed: false };
      J.chaseAfterHop = true;
      setState(J, 'walk');
    } else {
      J.chase = true;
    }
    return J;
  }

  function updateBall(t) {
    if (!ball || !ball.el) return;
    const k = Math.min(1, (t - ball.t0) / ball.dur);
    if (!ball.landed) {
      ball.x = ball.x0 + (ball.x1 - ball.x0) * k;
      ball.y = ball.y0 + (ball.y1 - ball.y0) * k - Math.sin(Math.PI * k) * 90;
      if (k >= 1) ball.landed = true;
    }
    ball.el.setAttribute('transform', `translate(${ball.x.toFixed(1)} ${(ball.y - 10).toFixed(1)}) scale(.8)`);
    ball.el.__y = ball.y;
    ball.el.querySelector('.yb-in').setAttribute('transform', `rotate(${((t / 3) % 360).toFixed(0)})`);
  }

  function removeBall() {
    if (ball && ball.el) ball.el.remove();
    ball = null;
  }
  let orderTimer = 0;

  const scaleFor = (y) => Math.max(0.72, 0.72 + ((y - groundMin) / (groundMax - groundMin)) * 0.16);

  function place(c) {
    c.s = scaleFor(c.y);
    c.el.__y = c.perch ? c.perch.z : c.y;
    c.el.setAttribute('transform', `translate(${c.x.toFixed(1)} ${c.y.toFixed(1)}) scale(${c.s.toFixed(3)})`);
    c.flip.setAttribute('transform', `scale(${c.dir} 1)`);
  }

  function setState(c, st) {
    if (c.state === st) return;
    c.el.classList.remove(c.state);
    c.el.classList.add(st);
    c.state = st;
  }

  function hopTo(c, x, y, onBed, now) {
    c.hop = { x0: c.x, y0: c.y, x1: x, y1: y, t0: now, dur: 650, onBed };
    c.dir = x >= c.x ? 1 : -1;
    setState(c, 'walk');
    c.el.classList.add('pounce');
    setTimeout(() => c.el.classList.remove('pounce'), 460);
  }

  function decideJack(c, now) {
    if (c.onBed) {
      hopTo(c, c.x + 90, groundMin + 26, false, now);
      return;
    }
    const roll = Math.random();
    if (bed && roll < 0.24) {
      c.goBed = true;
      c.tx = bed.x - 70;
      c.ty = groundMin + 10;
      c.speed = 95;
      setState(c, 'walk');
    } else if (roll < 0.46 && !unsafeHere(c)) {
      setState(c, 'play');
      c.until = now + 3000 + Math.random() * 3000;
    } else {
      const [minX, maxX] = bounds();
      let tx = c.x + (Math.random() < 0.5 ? -1 : 1) * (200 + Math.random() * 900);
      if (tx < minX + 50 || tx > maxX - 50) tx = c.x - (tx - c.x);
      c.tx = safe(Math.max(minX + 50, Math.min(maxX - 50, tx)), minX + 50, maxX - 50);
      c.ty = groundMin + Math.random() * (groundMax - groundMin);
      c.speed = 85 + Math.random() * 45;
      setState(c, 'walk');
    }
  }

  function decide(c, now) {
    // saindo da caixinha de papelão
    if (c.onBed && c.perch && c.perch.nook) {
      c.perch = null;
      hopTo(c, c.x + 80 * (Math.random() < 0.5 ? -1 : 1), groundMin + 22, false, now);
      return;
    }
    if (c.special) return decideJack(c, now);
    // de vez em quando vai cochilar na caixa de papelão
    if (nooks.length && !c.onBed && Math.random() < 0.16) {
      const n = nooks.find((nk) => !cats.some((k) => k.perch && k.perch.x === nk.x));
      if (n) {
        const side = c.x < n.x ? 1 : -1;
        c.perch = { ...n, nook: true, until: now + 14000 + Math.random() * 12000 };
        c.goPerch = true;
        c.tx = n.x - side * 80;
        c.ty = groundMin + 16;
        c.speed = 70;
        setState(c, 'walk');
        return;
      }
    }
    const roll = Math.random();
    if (roll < 0.58 || unsafeHere(c)) {
      const [minX, maxX] = bounds();
      let tx = c.x + (Math.random() < 0.5 ? -1 : 1) * (180 + Math.random() * 800);
      if (tx < minX + 50 || tx > maxX - 50) tx = c.x - (tx - c.x);
      c.tx = safe(Math.max(minX + 50, Math.min(maxX - 50, tx)), minX + 50, maxX - 50);
      c.ty = groundMin + Math.random() * (groundMax - groundMin);
      c.speed = (c.id === 'cereja' ? 62 : 46) + Math.random() * 22;
      setState(c, 'walk');
    } else if (roll < 0.86) {
      setState(c, 'sit');
      c.until = now + 2500 + Math.random() * 4500;
    } else {
      setState(c, 'sleep');
      c.until = now + 7000 + Math.random() * 7000;
    }
  }

  function reorder() {
    depthSort(layer);
  }

  // ---- brincadeiras com a criança: uma lista de passos que a gata segue (v5.10) ----
  // go {x, y, speed} · hop {dx, h, dur} · pose {state, ms, cls, face} · sleep (fica até unperch)
  // cada passo pode ter on(c), chamado quando ele começa
  function startPlan(c, steps, onDone = null) {
    endPlan(c);
    c.plan = steps.slice();
    c.planDone = onDone;
    nextStep(c, performance.now());
  }
  function endPlan(c) {
    if (!c.plan) return;
    if (c.step && c.step.cls) c.el.classList.remove(c.step.cls);
    c.el.classList.remove('reach', 'snug');
    c.plan = null;
    c.step = null;
    c.planDone = null;
  }
  function nextStep(c, t) {
    if (c.step && c.step.cls) c.el.classList.remove(c.step.cls);
    c.el.classList.remove('reach');
    const st = c.plan.shift();
    c.step = st || null;
    if (!st) {
      const done = c.planDone;
      c.plan = null;
      c.planDone = null;
      decide(c, t);
      if (done) done(c);
      return;
    }
    if (st.face) c.dir = st.face > 0 ? 1 : -1;
    if (st.do === 'go') {
      // quem está muito longe entra correndo pela porta do lado
      if (Math.abs(c.x - st.x) > 900) { c.x = st.x - Math.sign(st.x - c.x) * 640; c.y = st.y; }
      setState(c, 'walk');
    } else if (st.do === 'hop') {
      Object.assign(st, { x0: c.x, y0: c.y, t0: t, dur: st.dur || 600, h: st.h ?? 40 });
      setState(c, 'walk');
      c.el.classList.add('reach');
    } else if (st.do === 'pose') {
      setState(c, st.state || 'sit');
      st.until = t + (st.ms || 1000);
      if (st.cls) { c.el.classList.remove(st.cls); void c.el.getBoundingClientRect(); c.el.classList.add(st.cls); }
    } else if (st.do === 'sleep') {
      setState(c, 'sleep');
      c.el.classList.add('snug');
    }
    if (st.on) st.on(c);
  }
  function runPlan(c, t, dt) {
    const st = c.step;
    if (!st) return;
    if (st.do === 'go') {
      const dx = st.x - c.x;
      const dy = st.y - c.y;
      const d = Math.hypot(dx, dy);
      const step = (st.speed || 150) * dt;
      if (d <= step) { c.x = st.x; c.y = st.y; nextStep(c, t); return; }
      c.x += (dx / d) * step;
      c.y += (dy / d) * step;
      if (Math.abs(dx) > 1) c.dir = dx > 0 ? 1 : -1;
    } else if (st.do === 'hop') {
      const k = Math.min(1, (t - st.t0) / st.dur);
      c.x = st.x0 + (st.dx || 0) * k;
      c.y = st.y0 - Math.sin(Math.PI * k) * st.h;
      if (k >= 1) { c.y = st.y0; nextStep(c, t); }
    } else if (st.do === 'pose' && t >= st.until) nextStep(c, t);
  }

  function tick(t) {
    if (!running) return;
    const dt = Math.min(0.05, Math.max(0, (t - last) / 1000));
    last = t;
    updateBall(t);
    for (const c of cats) {
      if (c.plan) { runPlan(c, t, dt); place(c); continue; }
      if (c.special && c.chase && ball) {
        c.tx = ball.x;
        c.ty = Math.max(groundMin, ball.y);
        c.speed = 175;
        if (c.state !== 'walk') setState(c, 'walk');
        const dx = ball.x - c.x;
        if (ball.landed && Math.abs(dx) < 22) {
          c.chase = false;
          removeBall();
          c.el.classList.add('pounce');
          setTimeout(() => c.el.classList.remove('pounce'), 460);
          setState(c, 'play');
          c.until = t + 3500 + Math.random() * 2000;
          place(c);
          continue;
        }
      }
      if (c.hop) {
        const k = Math.min(1, (t - c.hop.t0) / c.hop.dur);
        c.x = c.hop.x0 + (c.hop.x1 - c.hop.x0) * k;
        c.y = c.hop.y0 + (c.hop.y1 - c.hop.y0) * k - Math.sin(Math.PI * k) * 70;
        if (k >= 1) {
          c.onBed = c.hop.onBed;
          c.hop = null;
          if (c.chaseAfterHop) { c.chaseAfterHop = false; c.chase = true; place(c); continue; }
          c.tx = c.x;
          c.ty = c.y;
          // soneca especial: dá voltinhas, encosta e dorme ronronando
          if (c.onBed && c.perch && c.perch.circle) {
            const d = c.dir;
            const settle = c.perch.onSettle;
            startPlan(c, [
              { do: 'pose', state: 'walk', ms: 300, face: -d }, { do: 'pose', state: 'walk', ms: 300, face: d },
              { do: 'pose', state: 'walk', ms: 300, face: -d }, { do: 'pose', state: 'sit', ms: 600, face: c.perch.face || d },
              { do: 'sleep', on: () => settle && settle(c) },
            ]);
            place(c);
            continue;
          }
          if (c.onBed) { setState(c, 'sleep'); c.until = c.perch ? (c.perch.until || Infinity) : t + 6000 + Math.random() * 6000; } else decide(c, t);
        }
        place(c);
        continue;
      }
      if (c.state === 'walk') {
        if (c.special && Math.random() < dt * 0.5) {
          c.el.classList.remove('pounce');
          void c.el.getBoundingClientRect();
          c.el.classList.add('pounce');
        }
        const dx = c.tx - c.x;
        const step = c.speed * dt;
        if (Math.abs(dx) <= step && !c.chase) {
          c.x = c.tx;
          if (c.goBed && bed) { c.goBed = false; hopTo(c, bed.x, bed.y, true, t); place(c); continue; }
          if (c.goPerch && c.perch) { c.goPerch = false; hopTo(c, c.perch.x, c.perch.y, true, t); place(c); continue; }
          // chamada pela criança: senta pertinho e fica olhando para ela
          if (c.called) { c.called = false; if (c.lookAt != null) c.dir = c.lookAt >= c.x ? 1 : -1; setState(c, 'sit'); c.until = t + 6500; place(c); continue; }
          decide(c, t);
        } else if (Math.abs(dx) > step) {
          c.x += Math.sign(dx) * step;
          c.dir = dx > 0 ? 1 : -1;
        }
        if (!c.onBed) c.y += (c.ty - c.y) * Math.min(1, dt * 0.8);
        place(c);
      } else if (t > c.until) {
        decide(c, t);
        place(c);
      }
    }
    orderTimer += dt;
    if (orderTimer > 0.6) { orderTimer = 0; reorder(); }
    raf = requestAnimationFrame(tick);
  }

  cats.forEach(place);
  reorder();

  return {
    start() {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    },
    toss,
    // brincadeira com a criança (veja startPlan); a gata para o que estava fazendo
    routine(id, steps, onDone) {
      const c = cats.find((k) => k.id === id);
      if (!c || c.hop) return null;
      c.chase = false;
      c.goBed = false;
      c.goPerch = false;
      c.called = false;
      c.perch = null;
      if (c.onBed) { c.onBed = false; c.y = groundMin + 16; }
      if (c.special) removeBall();
      startPlan(c, steps, onDone);
      place(c);
      return c;
    },
    busy(id) {
      const c = cats.find((k) => k.id === id);
      return !!(c && (c.plan || c.chase || c.hop));
    },
    // a gata vem deitar no colo / na cama perto da criança e fica até unperch
    // opts.circle: soneca especial (voltinhas, ronrona); opts.onSettle(c) quando ela deita; opts.face: para onde olha
    perch(id, x, y, z, opts = {}) {
      const c = cats.find((k) => k.id === id);
      if (!c || c.hop) return null;
      endPlan(c);
      c.goBed = false;
      c.chase = false;
      const side = c.x < x ? 1 : -1;
      if (Math.abs(c.x - x) > 460) { c.x = x - side * 460; c.y = groundMin + 20; }
      c.perch = { x, y, z, ...opts };
      c.goPerch = true;
      c.tx = x - side * 80;
      c.ty = groundMin + 16;
      c.speed = 130;
      if (c.onBed) { c.onBed = false; c.y = groundMin + 16; }
      setState(c, 'walk');
      place(c);
      return c;
    },
    unperch(id) {
      const c = cats.find((k) => k.id === id);
      if (!c || !c.perch) return;
      const wasOn = c.onBed;
      endPlan(c);
      c.perch = null;
      c.goPerch = false;
      if (wasOn && !c.hop) hopTo(c, c.x + 90 * (Math.random() < 0.5 ? -1 : 1), groundMin + 24, false, performance.now());
      else decide(c, performance.now());
    },
    list() {
      return cats;
    },
    find(id) {
      return cats.find((x) => x.id === id) || null;
    },
    stop() {
      running = false;
      cancelAnimationFrame(raf);
    },
    // canção de ninar: as gatas desse pedaço da casa tiram um cochilo
    doze(minX, maxX, ms) {
      const now = performance.now();
      cats.forEach((c) => {
        if (c.hop || c.plan || c.perch || c.chase || c.onBed || c.x < minX || c.x > maxX) return;
        setState(c, 'sleep');
        c.until = now + ms;
        place(c);
      });
    },
    // "Chamar as gatas": todas vêm correndo para perto de (x, y). Devolve false se ela está fora do alcance delas.
    come(x, y) {
      const [minX, maxX] = bounds();
      const tx0 = Math.max(minX + 60, Math.min(maxX - 60, x));
      const now = performance.now();
      cats.forEach((c, i) => {
        if (c.hop) return;
        endPlan(c);
        c.perch = null;
        c.goPerch = false;
        c.goBed = false;
        c.chase = false;
        if (c.onBed) { c.onBed = false; c.y = groundMin + 16; }
        const side = i % 2 ? 1 : -1;
        c.tx = Math.max(minX + 40, Math.min(maxX - 40, tx0 + side * (64 + i * 36)));
        c.ty = Math.max(groundMin, Math.min(groundMax, y + (i - 1) * 9));
        // quem está muito longe entra correndo pela porta do lado
        if (Math.abs(c.x - c.tx) > 900) c.x = c.tx - Math.sign(c.tx - c.x) * 640;
        c.speed = 150 + i * 18;
        c.called = true;
        c.lookAt = tx0;
        c.until = now + 20000;
        setState(c, 'walk');
        place(c);
      });
      return Math.abs(tx0 - x) < 2;
    },
    pet(id) {
      const c = cats.find((x) => x.id === id);
      if (!c) return null;
      if (c.hop) return c;
      // no meio de uma brincadeira ou da soneca: só ganha o carinho
      if (c.plan) {
        c.el.classList.remove('petted');
        void c.el.getBoundingClientRect();
        c.el.classList.add('petted');
        setTimeout(() => c.el.classList.remove('petted'), 2000);
        return c;
      }
      setState(c, c.special && !c.onBed ? 'play' : 'sit');
      c.until = c.perch ? Infinity : performance.now() + 4000;
      c.el.classList.remove('petted');
      void c.el.getBoundingClientRect();
      c.el.classList.add('petted');
      setTimeout(() => c.el.classList.remove('petted'), 2000);
      place(c);
      return c;
    },
  };
}
