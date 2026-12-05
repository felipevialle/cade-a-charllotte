// A criança dentro da casa: anda, é carregada pelo dedo, senta, deita, dança, come...
// Coordenadas da casa inteira (x de 0 até 7 x 1100). Os pés ficam em (x, y).
import { avatarSVG } from './avatar.js';
import { RW } from './art.js';

export const GROUND_MIN = 430;
export const GROUND_MAX = 524;
const SVGNS = 'http://www.w3.org/2000/svg';
export const scaleFor = (y) => 0.8 + ((Math.min(GROUND_MAX, Math.max(GROUND_MIN, y)) - GROUND_MIN) / (GROUND_MAX - GROUND_MIN)) * 0.14;
export const clampGround = (y) => Math.min(GROUND_MAX, Math.max(GROUND_MIN, y));

// pos: stand (em pé), sit (sentada, pernas aparecendo), hidden (sentada atrás de algo), lie (deitada),
//      tub (em pé num lugar fixo, pernas escondidas: banheira, piscina), air (em pé num lugar fixo, no ar: pulando)
// objetos que aparecem na mão só durante uma ação (origem = mão)
const TOOLS = {
  toothbrush: '<g class="tb-scrub">' +
    '<rect x="-56" y="-2.8" width="62" height="5.6" rx="2.8" fill="#5DADE2"/>' +
    '<rect x="-18" y="-3.2" width="16" height="6.4" rx="3.2" fill="#FF8FB8"/>' +
    '<rect x="-72" y="-3.4" width="19" height="6.8" rx="3" fill="#FFFFFF" stroke="#BFD3E2" stroke-width="1"/>' +
    '<rect x="-71" y="3" width="16" height="5" rx="1.4" fill="#E6F5FF" stroke="#9CC9E6" stroke-width=".8"/>' +
    '<circle cx="-70" cy="-6" r="3.4" fill="#FFFFFF"/><circle cx="-63" cy="-7.5" r="2.8" fill="#FFFFFF"/><circle cx="-75" cy="1" r="2.6" fill="#FFFFFF"/><circle cx="-57" cy="9" r="2.2" fill="#FFFFFF"/>' +
    '</g>',
  wand: '<g class="tb-scrub">' +
    '<rect x="-50" y="-2.4" width="54" height="4.8" rx="2.4" fill="#B58CF2"/>' +
    '<circle cx="-60" cy="-4" r="10" fill="#E9F7FF" fill-opacity=".45" stroke="#7FD6C4" stroke-width="3"/>' +
    '<circle cx="-64" cy="-8" r="2.4" fill="#FFFFFF" opacity=".8"/></g>',
  bowl: '<g transform="translate(-10 4)">' +
    '<path d="M-22 -10 L22 -10 Q20 12 0 14 Q-20 12 -22 -10 Z" fill="#FFFFFF" stroke="#D6E4EE" stroke-width="1.5"/>' +
    '<ellipse cx="0" cy="-10" rx="22" ry="5" fill="#F2D9A6"/><path d="M6 -10 L18 -34" stroke="#C98B45" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M-16 -2 L16 -2" stroke="#7FD6C4" stroke-width="3"/></g>',
  book: '<g transform="translate(-14 -6)">' +
    '<path d="M0 0 L-20 -6 L-20 16 L0 22 Z" fill="#FFFFFF" stroke="#D9C9B0" stroke-width="1.2"/>' +
    '<path d="M0 0 L20 -6 L20 16 L0 22 Z" fill="#FFFDF6" stroke="#D9C9B0" stroke-width="1.2"/>' +
    '<path d="M-22 -8 L0 -2 L22 -8 L22 18 L0 24 L-22 18 Z" fill="none" stroke="#E5533D" stroke-width="2.4"/>' +
    '<path d="M-16 2 L-4 5 M-16 8 L-4 11 M4 5 L16 2 M4 11 L16 8" stroke="#B8AA98" stroke-width="1.4"/></g>',
  spool: '<g><rect x="-7" y="-9" width="14" height="18" rx="4" fill="#E9C79A"/><rect x="-9" y="-3" width="18" height="6" rx="2" fill="#E5533D"/></g>',
  // hashi (jantar japonês na casa da Lúcia)
  hashi: '<g transform="rotate(-18)"><rect x="-50" y="-5" width="54" height="3.2" rx="1.6" fill="#D9B07A"/><rect x="-48" y="0.5" width="52" height="3.2" rx="1.6" fill="#C99A5C"/>' +
    '<rect x="-8" y="-5.5" width="12" height="9.5" rx="2" fill="#B5844A" opacity=".55"/></g>',
  // varinha de pena para brincar com o Jack (v5.10): a peninha balança pendurada na ponta
  feather: '<g><animateTransform attributeName="transform" type="rotate" values="-9;11;-9" dur="1.1s" repeatCount="indefinite"/>' +
    '<g transform="rotate(-35)"><rect x="-6" y="-3" width="128" height="6" rx="3" fill="#B58CF2"/><rect x="-4" y="-3.6" width="18" height="7.2" rx="3" fill="#7E57C2"/></g>' +
    '<g transform="translate(100 -70)"><circle r="4" fill="#FFD23F"/><g><animateTransform attributeName="transform" type="rotate" values="-26;26;-26" dur=".8s" repeatCount="indefinite"/>' +
    '<path d="M0 0 Q-5 9 0 18" stroke="#8C8A96" stroke-width="1.6" fill="none"/>' +
    '<path d="M0 16 Q-15 27 -6 50 Q8 33 0 16 Z" fill="#FF6FA3"/><path d="M0 17 Q-4 32 -6 49" stroke="#C2185B" stroke-width="1.3" fill="none"/>' +
    '<path d="M1 17 Q13 24 14 41 Q3 35 1 17 Z" fill="#5EC8D8"/><path d="M-1 17 Q-14 20 -18 34 Q-6 30 -1 17 Z" fill="#FFD23F"/></g></g></g>',
  // petisco de peixinho para o Jack (v5.10)
  treat: '<g transform="translate(8 -4) scale(2)"><path d="M-9 0 Q-3 -6 4 -1 L9 -5 L8 0 L9 5 L4 1 Q-3 6 -9 0 Z" fill="#E8A55A" stroke="#B8732E" stroke-width="1"/>' +
    '<circle cx="-5" cy="-1" r="1.1" fill="#5A3A1E"/></g>',
  // microfone rosa de brinquedo (cantar)
  mic: '<g transform="rotate(-10)">' +
    '<rect x="-42" y="-4" width="44" height="8" rx="4" fill="#FF6FA3"/><rect x="-14" y="-4.5" width="5" height="9" rx="2" fill="#FFD23F"/>' +
    '<circle cx="-49" cy="0" r="9.5" fill="#D5DAE2" stroke="#8C939E" stroke-width="1.6"/>' +
    '<path d="M-55 -4.5 L-43 -4.5 M-57.5 0 L-40.5 0 M-55 4.5 L-43 4.5 M-49 -9 L-49 9" stroke="#8C939E" stroke-width="1"/>' +
    '<circle cx="-52" cy="-4" r="2" fill="#FFFFFF" opacity=".8"/></g>',
};

const ACTS = {
  sleep: { pos: 'lie', dur: Infinity },
  draw: { pos: 'sit', dur: 7 },
  sofa: { pos: 'sit', dur: Infinity },
  ride: { pos: 'sit', dur: Infinity },
  sled: { pos: 'sit', dur: 2.6 },
  eat: { pos: 'hidden', dur: 5 },
  bath: { pos: 'tub', dur: Infinity },
  warm: { pos: 'stand', dur: 5 },
  dance: { pos: 'stand', dur: 8 },
  jump: { pos: 'stand', dur: 1.3 },
  wave: { pos: 'stand', dur: 2.2 },
  hug: { pos: 'stand', dur: 2.4 },
  pet: { pos: 'stand', dur: 2.6 },
  brush: { pos: 'stand', dur: 5 },
  look: { pos: 'stand', dur: 4 },
  piano: { pos: 'stand', dur: 2.2 },
  munch: { pos: 'stand', dur: 2.4 },
  read: { pos: 'stand', dur: 4.5 },
  throw: { pos: 'stand', dur: 0.55 },
  shake: { pos: 'stand', dur: 1.3 },
  twirl: { pos: 'stand', dur: 1.3 },
  reach: { pos: 'stand', dur: 0.5 },
  oops: { pos: 'stand', dur: 1.2 },
  chairRide: { pos: 'sit', dur: Infinity },
  call: { pos: 'sit', dur: 8 },
  type: { pos: 'sit', dur: 6 },
  futonRead: { pos: 'sit', dur: 6 },
  yoga: { pos: 'stand', dur: 7 },
  // Casa de Praia
  swim: { pos: 'tub', dur: Infinity },
  bounce: { pos: 'air', dur: 6 },
  cannon: { pos: 'air', dur: 1.05 },
  dig: { pos: 'stand', dur: 2.2 },
  sunbathe: { pos: 'lie', dur: Infinity },
  grill: { pos: 'stand', dur: 3 },
  // brincadeiras do balão (v5.2)
  angel: { pos: 'lie', dur: 3.4 },
  kite: { pos: 'stand', dur: 14 },
  sea: { pos: 'tub', dur: Infinity },
  bury: { pos: 'tub', dur: Infinity },
  lotion: { pos: 'stand', dur: 2.4 },
  blow: { pos: 'stand', dur: 5.5 },
  stir: { pos: 'stand', dur: Infinity },
  // ações 11 a 14 do balão (v5.5)
  snake: { pos: 'stand', dur: 3.2 },
  cartwheel: { pos: 'stand', dur: 1.15 },
  flip: { pos: 'stand', dur: 1.3 },
  sing: { pos: 'stand', dur: 12 },
  laugh: { pos: 'stand', dur: 2.6 },
  yawn: { pos: 'stand', dur: 3 },
  sneeze: { pos: 'stand', dur: 2.4 },
  scare: { pos: 'stand', dur: 2.1 },
  // casa da Lúcia (v5.6): deitada na cama vendo desenho
  watch: { pos: 'lie', dur: Infinity },
  // brincar com o Jack (v5.10): varinha de pena, petisco com truque e cochilo sentada com ele no colo
  tease: { pos: 'stand', dur: 5 },
  treat: { pos: 'stand', dur: 5 },
  nap: { pos: 'sit', dur: Infinity },
};
const smooth = (k) => { const u = Math.min(1, Math.max(0, k)); return u * u * (3 - 2 * u); };

export function createPlayer(layer, opts) {
  const o = {
    look: {}, x: 300, y: 480, minX: () => 0, maxX: () => RW, onRoom: () => {}, sort: () => {}, ...opts,
  };
  const P = {
    x: o.x, y: clampGround(o.y), dir: 1, mode: 'idle', act: null, path: null, held: null, heldSVG: '', toolSVG: '',
    walked: 0, last: performance.now(), carry: null, fall: null, room: Math.floor(o.x / RW), sortT: 0,
  };
  const el = document.createElementNS(SVGNS, 'g');
  el.setAttribute('class', 'player');
  layer.appendChild(el);
  let parts = {};
  let cache = new Map();
  let raf = 0;
  let running = false;

  function render() {
    el.innerHTML = avatarSVG(o.look, { held: P.toolSVG || P.heldSVG, hit: false }) +
      `<g class="pl-zz" display="none" fill="#8E86D6" font-family="Arial Rounded MT Bold, Arial, sans-serif" font-weight="900"><text x="0" y="0" font-size="22">z</text><text x="14" y="-22" font-size="30">Z</text><text x="32" y="-50" font-size="38">Z</text></g>`;
    const q = (s) => el.querySelector(s);
    parts = {
      rig: q('.av-rig'), head: q('.av-head'), hairb: q('.av-hairb'), legL: q('.av-legL'), legR: q('.av-legR'),
      armL: q('.av-armL'), armR: q('.av-armR'), held: q('.av-held'), stand: q('.av-stand'), sit: q('.av-sit'),
      eo: q('.av-eo'), ec: q('.av-ec'), eh: q('.av-eh'), ew: q('.av-ew'), ms: q('.av-ms'), mo: q('.av-mo'), mc: q('.av-mc'), my: q('.av-my'),
      shadow: q('.av-shadow'), zz: q('.pl-zz'), snake: q('.av-snake'), tongue: q('.av-tongue'), snakeUp: q('.av-snakeUp'), tongueUp: q('.av-tongueUp'),
    };
    cache = new Map();
  }

  function set(node, attr, val) {
    if (!node) return;
    const k = node;
    let m = cache.get(k);
    if (!m) { m = {}; cache.set(k, m); }
    if (m[attr] === val) return;
    m[attr] = val;
    node.setAttribute(attr, val);
  }

  const f1 = (v) => v.toFixed(1);

  // ---------- pose a cada quadro ----------
  function pose(t) {
    // rp: altura do pivô do giro do corpo; sn: giro da cobrinha levantada (null = deitada no pescoço); tg: tamanho da linguinha
    const q = { legL: 0, legR: 0, armL: 5, armR: -5, head: 0, rx: 0, ry: 0, rr: 0, rp: -40, legs: 'stand', eyes: 'o', mouth: 's', sx: 1, sn: null, tg: 0.001 };
    if (t % 4.1 < 0.13) q.eyes = 'c';
    // a píton mostra a linguinha de vez em quando
    if (t % 5.3 < 0.45) q.tg = Math.sin(t * 40) > 0 ? 1 : 0.4;
    const name = P.mode === 'act' ? P.act.name : P.mode;
    const at = P.mode === 'act' ? t - P.act.t0 : t;
    switch (name) {
      case 'idle':
        q.armL = 5 + Math.sin(t * 1.6) * 2;
        q.armR = -5 - Math.sin(t * 1.6) * 2;
        q.head = Math.sin(t * 0.7) * 2.5;
        q.ry = Math.sin(t * 1.6) * 0.8;
        break;
      case 'walk': {
        const ph = P.walked / 22;
        q.legL = Math.sin(ph) * 20;
        q.legR = -q.legL;
        q.armL = 6 - Math.sin(ph) * 14;
        q.armR = -6 - Math.sin(ph) * 14;
        q.ry = -Math.abs(Math.cos(ph)) * 4;
        q.head = Math.sin(ph) * 2;
        if (P.path && P.path.run) { q.mouth = 'o'; q.eyes = 'h'; }
        break;
      }
      case 'carried':
        q.armL = 150 + Math.sin(t * 5) * 10;
        q.armR = -150 - Math.sin(t * 5) * 10;
        q.legL = Math.sin(t * 6) * 14;
        q.legR = -Math.sin(t * 6) * 14;
        q.rr = Math.sin(t * 4) * 6;
        q.eyes = 'h';
        q.mouth = 'o';
        break;
      case 'fall':
        q.armL = 140;
        q.armR = -140;
        q.mouth = 'o';
        break;
      case 'sleep':
        q.eyes = 'c';
        q.armL = 8;
        q.armR = -8;
        q.ry = Math.sin(t * 1.4) * 1.2;
        break;
      case 'sofa':
      case 'ride':
        q.armL = 14;
        q.armR = -14;
        q.head = Math.sin(t * 0.8) * 3;
        if (name === 'ride') { q.rr = Math.sin(at * 2.42) * 5; q.armL = -30; q.armR = 30; q.eyes = 'h'; q.mouth = 'o'; }
        break;
      case 'draw':
        q.armL = -24;
        q.armR = 42 + Math.sin(at * 9) * 10;
        q.head = 6;
        q.mouth = at % 2 < 1 ? 's' : 'o';
        break;
      case 'sled':
        q.armL = 150;
        q.armR = -150;
        q.eyes = 'h';
        q.mouth = 'o';
        break;
      case 'eat':
      case 'munch': {
        const k = (1 - Math.cos(at * 3.6)) / 2;
        q.armR = 20 + k * 118;
        q.armL = name === 'eat' ? -20 : 6;
        q.mouth = k > 0.75 ? 'o' : 'c';
        q.eyes = 'h';
        q.head = Math.sin(at * 7) * 2;
        break;
      }
      case 'bath':
        // chuveiro: esfrega o cabelo com xampu, de olhos fechados, cantando
        q.armL = 166 + Math.sin(at * 9) * 9;
        q.armR = -166 - Math.sin(at * 9 + 1.2) * 9;
        q.eyes = 'c';
        q.mouth = at % 1.6 < 0.8 ? 'o' : 's';
        q.rr = Math.sin(at * 2) * 1.5;
        q.head = Math.sin(at * 3) * 2;
        break;
      case 'warm':
        q.armL = -52 + Math.sin(at * 6) * 5;
        q.armR = 52 - Math.sin(at * 6) * 5;
        q.eyes = 'h';
        break;
      case 'dance': {
        const k = Math.sin(at * 5);
        q.armL = 90 + 70 * k;
        q.armR = -(90 - 70 * k);
        q.rr = k * 8;
        q.ry = -Math.abs(Math.sin(at * 10)) * 7;
        q.legL = k * 10;
        q.legR = k * 10;
        q.head = k * 7;
        q.eyes = 'h';
        q.mouth = 'o';
        break;
      }
      case 'jump':
        q.ry = -Math.abs(Math.sin(at * Math.PI * 1.55)) * 46;
        q.armL = 160;
        q.armR = -160;
        q.legL = 12;
        q.legR = -12;
        q.eyes = 'h';
        q.mouth = 'o';
        break;
      case 'wave':
        q.armR = -150 + Math.sin(at * 11) * 16;
        q.eyes = 'h';
        q.mouth = 'o';
        q.head = 5;
        break;
      case 'hug':
        q.armL = -44;
        q.armR = 44;
        q.head = 9;
        q.eyes = 'c';
        q.mouth = 's';
        q.rr = Math.sin(at * 3) * 4;
        break;
      case 'pet':
        q.armR = -38 + Math.sin(at * 8) * 10;
        q.rr = 5;
        q.head = 6;
        q.eyes = 'h';
        break;
      case 'brush':
        // cotovelo para fora, escova atravessando até a boca
        q.armR = -124 + Math.sin(at * 16) * 3;
        q.armL = 6;
        q.mouth = 'o';
        q.eyes = at % 2.4 < 1.2 ? 'o' : 'h';
        q.head = Math.sin(at * 3) * 1.5;
        break;
      case 'look':
        q.armR = 150;
        q.armL = -30;
        q.head = -6;
        q.ry = -2;
        break;
      case 'piano':
        q.armL = -26 + Math.sin(at * 13) * 7;
        q.armR = 26 - Math.sin(at * 13 + 1.3) * 7;
        q.eyes = 'h';
        q.head = Math.sin(at * 4) * 4;
        break;
      case 'read':
        q.armL = -46;
        q.armR = 46;
        q.head = 8;
        q.mouth = at % 1.4 < 0.7 ? 's' : 'o';
        break;
      case 'throw': {
        const k = Math.min(1, at / 0.55);
        q.armR = k < 0.45 ? -100 - k * 160 : -170 + (k - 0.45) * 220;
        q.mouth = 'o';
        q.rr = k < 0.45 ? -4 : 5;
        break;
      }
      case 'shake':
        q.armR = 30 + Math.sin(at * 22) * 18;
        q.head = Math.sin(at * 9) * 5;
        q.eyes = 'h';
        break;
      case 'twirl':
        q.sx = Math.cos(at * Math.PI * 3.1);
        q.armL = 70;
        q.armR = -70;
        q.eyes = 'h';
        q.mouth = 'o';
        break;
      case 'reach':
        q.armR = -165;
        q.ry = -6;
        q.mouth = 'o';
        break;
      case 'chairRide': {
        const moving = at < 1.7;
        q.sx = moving ? Math.cos(at * 11) : 1;
        q.armL = moving ? 140 : 14;
        q.armR = moving ? -140 : -14;
        q.eyes = moving ? 'h' : q.eyes;
        q.mouth = moving ? 'o' : 's';
        q.head = moving ? 0 : Math.sin(t * 0.8) * 3;
        break;
      }
      case 'call':
        if (at < 2.2) { q.armR = -150 + Math.sin(at * 11) * 14; q.eyes = 'h'; q.mouth = 'o'; } else { q.armR = -14; q.mouth = at % 0.5 < 0.25 ? 'o' : 's'; }
        q.armL = 14;
        q.head = Math.sin(at * 2) * 4;
        break;
      case 'type':
        q.armL = -32 + Math.sin(at * 22) * 6;
        q.armR = 32 - Math.sin(at * 22 + 1.4) * 6;
        q.head = 5;
        q.mouth = 's';
        break;
      case 'futonRead':
        q.armL = -46;
        q.armR = 46;
        q.head = 8;
        q.mouth = at % 1.4 < 0.7 ? 's' : 'o';
        break;
      case 'yoga':
        q.armL = 172 + Math.sin(at * 1.5) * 3;
        q.armR = -172 - Math.sin(at * 1.5) * 3;
        q.legR = -40;
        q.legL = 2;
        q.eyes = 'c';
        q.mouth = 's';
        q.rr = Math.sin(at * 1.2) * 2.5;
        break;
      case 'swim': {
        const k = Math.sin(at * 4.6);
        q.armL = 42 + k * 48;
        q.armR = -42 + k * 48;
        q.head = Math.sin(at * 2.3) * 3;
        q.rr = Math.sin(at * 2.3) * 2;
        q.ry = Math.sin(at * 3) * 2;
        q.eyes = 'h';
        q.mouth = at % 3 < 1.5 ? 's' : 'o';
        break;
      }
      case 'bounce':
        q.armL = 150 + Math.sin(at * 9) * 14;
        q.armR = -150 - Math.sin(at * 9) * 14;
        q.legL = 16;
        q.legR = -16;
        q.eyes = 'h';
        q.mouth = 'o';
        break;
      case 'cannon':
        q.armL = -44;
        q.armR = 44;
        q.legL = 28;
        q.legR = -28;
        q.eyes = 'c';
        q.mouth = 'o';
        q.rr = Math.min(1, at / 0.9) * 360;
        break;
      case 'dig':
        q.rr = 9;
        q.ry = 5;
        q.armR = 28 + Math.sin(at * 11) * 26;
        q.armL = 16 + Math.sin(at * 11 + 1.4) * 22;
        q.head = 8;
        q.mouth = at % 1 < 0.5 ? 's' : 'o';
        break;
      case 'sunbathe':
        q.armL = 158;
        q.armR = -158;
        q.eyes = 'c';
        q.mouth = 's';
        q.ry = Math.sin(t * 1.2) * 1;
        break;
      case 'grill':
        q.armR = 58 + Math.sin(at * 7) * 22;
        q.armL = 10;
        q.head = 7;
        q.eyes = 'h';
        break;
      case 'angel': {
        const k = (1 + Math.sin(at * 6)) / 2;
        q.armL = 40 + k * 110;
        q.armR = -q.armL;
        q.legL = 6 + k * 18;
        q.legR = -q.legL;
        q.eyes = 'h';
        q.mouth = 'o';
        break;
      }
      case 'kite':
        q.armR = -150 + Math.sin(at * 2.2) * 6;
        q.armL = 10;
        q.head = -5 + Math.sin(at * 1.4) * 2;
        q.eyes = 'h';
        q.mouth = at % 2.4 < 1.2 ? 's' : 'o';
        break;
      case 'sea': {
        const jump = P.act && P.act.jumping;
        q.armL = jump ? 160 : 70 + Math.sin(at * 3) * 25;
        q.armR = jump ? -160 : -70 - Math.sin(at * 3) * 25;
        q.eyes = 'h';
        q.mouth = jump ? 'o' : 's';
        q.rr = Math.sin(at * 1.8) * 2;
        break;
      }
      case 'bury':
        q.armL = 0;
        q.armR = 0;
        q.eyes = at % 2 < 1.4 ? 'h' : 'o';
        q.mouth = at % 0.7 < 0.35 ? 'o' : 's';
        q.head = Math.sin(at * 3) * 6;
        break;
      case 'lotion':
        q.armL = 162 + Math.sin(at * 12) * 8;
        q.armR = -162 - Math.sin(at * 12 + 1) * 8;
        q.eyes = 'c';
        q.mouth = 's';
        break;
      case 'blow':
        q.armR = -124 + Math.sin(at * 3) * 3;
        q.armL = 6;
        q.mouth = 'o';
        q.eyes = at % 1.6 < 1.2 ? 'o' : 'h';
        q.head = Math.sin(at * 2) * 2;
        break;
      case 'stir':
        q.armR = 44 + Math.sin(at * 8) * 14;
        q.armL = -36;
        q.head = 8;
        q.eyes = 'h';
        q.mouth = at % 1.4 < 0.7 ? 's' : 'o';
        break;
      case 'snake':
        // carinho na cobrinha: a mão faz carinho no corpo, ela levanta a cabeça até a bochecha e mostra a língua
        q.armR = 60 + Math.sin(at * 8) * 10;
        q.armL = 8;
        q.head = -8 + Math.sin(at * 2) * 2;
        q.eyes = 'h';
        q.mouth = at % 1 < 0.5 ? 's' : 'o';
        q.sn = Math.sin(at * 3) * 7 - 2;
        q.tg = (at * 6) % 1 < 0.5 ? 1.35 : 0.25;
        break;
      case 'cartwheel': {
        // estrela: gira de lado em volta da cintura, com braços e pernas abertos
        const k = smooth(at / 1.15);
        q.rr = 360 * k;
        q.rp = -110;
        q.rx = 150 * k;
        // como uma roda: a ponta mais baixa (mão ou pé) sempre encosta no chão
        const th = (q.rr * Math.PI) / 180;
        const low = Math.max(...[[-34, -63], [34, -63], [-46, 104], [46, 104]].map(([px, py]) => px * Math.sin(th) + py * Math.cos(th)));
        q.ry = 110 - low - 6;
        q.armL = 170;
        q.armR = -170;
        q.legL = 28;
        q.legR = -28;
        q.eyes = 'h';
        q.mouth = 'o';
        break;
      }
      case 'flip': {
        // cambalhota: agacha, rola encolhidinha para a frente e termina de braços para cima
        const k = at / 1.3;
        if (k < 0.2) {
          const u = k / 0.2;
          q.ry = 16 * u;
          q.armL = 30 * u;
          q.armR = -30 * u;
          q.head = 8 * u;
          q.legL = -10 * u;
          q.legR = -10 * u;
        } else if (k < 0.88) {
          const u = smooth((k - 0.2) / 0.68);
          q.rr = 360 * u;
          q.rp = -100;
          q.rx = 110 * u;
          q.ry = 16 * (1 - u) - Math.sin(Math.PI * u) * 64;
          q.legL = -75;
          q.legR = -68;
          q.armL = -40;
          q.armR = -40;
          q.head = 14;
          q.eyes = 'c';
          q.mouth = 'o';
        } else {
          q.rx = 110;
          q.ry = Math.sin(Math.PI * Math.min(1, (k - 0.88) / 0.12)) * 5;
          q.armL = 150;
          q.armR = -150;
          q.eyes = 'h';
          q.mouth = 'o';
        }
        break;
      }
      case 'sing':
        // microfone na boca, o outro braço acompanhando a música
        q.armR = -122 + Math.sin(at * 2) * 4;
        q.armL = 40 + Math.sin(at * 1.6) * 40;
        q.head = Math.sin(at * 2) * 5;
        q.rr = Math.sin(at * 2) * 3;
        q.ry = -Math.abs(Math.sin(at * 4)) * 2;
        if (at % 3 > 2.2) { q.mouth = 'y'; q.eyes = 'c'; } else { q.mouth = at % 0.5 < 0.3 ? 'o' : 's'; q.eyes = 'h'; }
        break;
      case 'laugh':
        // gargalhada: mãos na barriga, sacudindo
        q.ry = -Math.abs(Math.sin(at * 14)) * 4;
        q.rr = Math.sin(at * 7) * 3 - 3;
        q.armL = -34 + Math.sin(at * 14) * 4;
        q.armR = 34 - Math.sin(at * 14) * 4;
        q.head = -6 + Math.sin(at * 14) * 3;
        q.eyes = 'h';
        q.mouth = (at * 7) % 1 < 0.5 ? 'o' : 'y';
        break;
      case 'yawn':
        if (at < 1.7) {
          // espreguiça na ponta do pé, bocão aberto
          const e = smooth(at / 0.6);
          q.armL = 165 * e + Math.sin(at * 3) * 4;
          q.armR = -165 * e - Math.sin(at * 3) * 4;
          q.head = -8 * e;
          q.ry = -5 * e;
          q.mouth = 'y';
          q.eyes = 'c';
        } else {
          const e = smooth((at - 1.7) / 0.7);
          q.armL = 165 * (1 - e) + 5 * e;
          q.armR = -165 * (1 - e) - 5 * e;
          q.head = 6 * e;
          q.eyes = (at % 1.1) < 0.55 ? 'c' : 'o';
          q.mouth = 's';
        }
        break;
      case 'sneeze':
        if (at < 1.1) {
          // "Aaa... aaa...": a cabeça vai para trás
          const u = at / 1.1;
          q.head = -12 * u;
          q.rr = -4 * u;
          q.ry = -3 * u;
          q.armL = 18;
          q.armR = -18;
          q.eyes = 'c';
          q.mouth = u > 0.3 ? 'y' : 'o';
        } else if (at < 1.5) {
          // ATCHIM!
          q.head = 14;
          q.rr = 7;
          q.ry = 3;
          q.armL = -24;
          q.armR = 24;
          q.eyes = 'c';
          q.mouth = 'o';
        } else {
          q.armR = 30 + Math.sin(at * 12) * 8;
          q.head = 3;
          q.eyes = 'h';
          q.mouth = 's';
        }
        break;
      case 'scare':
        if (at < 0.25) {
          // pulinho para trás, mãos para cima
          const u = at / 0.25;
          q.rx = -26 * u;
          q.ry = -Math.sin(Math.PI * u) * 30;
          q.armL = 150;
          q.armR = -150;
          q.eyes = 'w';
          q.mouth = 'y';
        } else if (at < 1.35) {
          // tremendo de susto
          q.rx = -26 + Math.sin(at * 50) * 1.6;
          q.armL = 130 + Math.sin(at * 40) * 6;
          q.armR = -130 - Math.sin(at * 40) * 6;
          q.legL = 6;
          q.legR = -6;
          q.eyes = 'w';
          q.mouth = 'y';
        } else {
          // ufa! mão no peito
          q.rx = -26;
          q.armR = 36;
          q.armL = 8;
          q.head = 4;
          q.eyes = 'h';
          q.mouth = 's';
        }
        break;
      case 'watch':
        // mãos atrás da cabeça, olhando a TV e rindo de vez em quando
        q.armL = 150;
        q.armR = -150;
        q.ry = Math.sin(t * 1.2) * 0.8;
        if (at % 6 < 1.3) { q.eyes = 'h'; q.mouth = 'o'; } else q.mouth = 's';
        break;
      case 'oops':
        q.armL = 40;
        q.armR = -40;
        q.mouth = 'o';
        q.head = -6;
        break;
      case 'tease':
        // balança a varinha de pena para o Jack pular
        q.armR = -100 + Math.sin(at * 5.5) * 18;
        q.armL = 10;
        q.head = 5 + Math.sin(at * 2.7) * 3;
        q.eyes = 'h';
        q.mouth = at % 1.8 < 0.9 ? 'o' : 's';
        q.rr = Math.sin(at * 5.5) * 2;
        break;
      case 'treat': {
        // mostra o petisco lá no alto ("senta!") e depois abaixa para dar
        const give = P.act.giveAt || 3.2;
        q.armL = 8;
        if (at < give) { q.armR = -128 + Math.sin(at * 3) * 6; q.head = -4; q.mouth = at % 1.2 < 0.6 ? 'o' : 's'; } else { q.armR = -40; q.head = 10; q.rr = 5; q.eyes = 'h'; }
        break;
      }
      case 'nap':
        // cochilando sentada, com o Jack no colo
        q.armL = 30;
        q.armR = -30;
        q.eyes = 'c';
        q.head = 10 + Math.sin(t * 1.3) * 1.5;
        q.ry = Math.sin(t * 1.3) * 0.8;
        break;
      default:
        break;
    }
    if (P.held && !['throw', 'eat', 'munch', 'hug', 'read', 'futonRead', 'type', 'call', 'yoga', 'chairRide', 'shake', 'reach', 'carried', 'fall', 'sleep', 'bath', 'brush', 'dance', 'sled', 'twirl', 'wave', 'jump', 'swim', 'bounce', 'cannon', 'sunbathe', 'dig', 'grill', 'angel', 'kite', 'sea', 'bury', 'lotion', 'blow', 'stir', 'snake', 'cartwheel', 'flip', 'sing', 'laugh', 'yawn', 'sneeze', 'scare', 'watch', 'tease', 'treat', 'nap'].includes(name)) {
      // segurando algo: braço um pouco para a frente
      q.armR = Math.max(q.armR, 26);
    }
    return q;
  }

  function apply(t) {
    const q = pose(t);
    const A = P.mode === 'act' ? P.act : null;
    const pos = A ? A.pos : 'stand';
    let x = P.x;
    let y = P.y;
    let s = scaleFor(P.y);
    let rig = '';
    let dir = P.dir;
    if (A && pos !== 'stand' && A.at) {
      [x, y] = A.at;
      s = A.s || 0.9;
    }
    if (P.mode === 'carried') s = scaleFor(GROUND_MAX - 30);
    if (pos === 'lie') { rig = `rotate(-90) translate(0 ${f1(q.ry)})`; dir = 1; } else if (pos === 'sit' || pos === 'hidden') {
      rig = `translate(${f1(q.rx)} ${f1(80 + q.ry)}) rotate(${f1(q.rr)} 0 -80)`;
    } else rig = `translate(${f1(q.rx)} ${f1(q.ry)}) rotate(${f1(q.rr)} 0 ${q.rp})`;
    if (P.fall) y = P.fall.y;
    set(el, 'transform', `translate(${f1(x)} ${f1(y)}) scale(${(dir * s * q.sx).toFixed(3)} ${s.toFixed(3)})`);
    set(parts.rig, 'transform', rig);
    set(parts.head, 'transform', `rotate(${f1(q.head)} 0 -134)`);
    set(parts.hairb, 'transform', `rotate(${f1(q.head)} 0 -134)`);
    set(parts.legL, 'transform', `rotate(${f1(q.legL)})`);
    set(parts.legR, 'transform', `rotate(${f1(q.legR)})`);
    set(parts.armL, 'transform', `rotate(${f1(q.armL)})`);
    set(parts.armR, 'transform', `rotate(${f1(q.armR)})`);
    set(parts.held, 'transform', `translate(0 50) rotate(${f1(-q.armR)})`);
    const legs = pos === 'stand' || pos === 'lie' || pos === 'air' ? 'stand' : pos === 'sit' ? 'sit' : 'none';
    set(parts.stand, 'display', legs === 'stand' ? 'inline' : 'none');
    set(parts.sit, 'display', legs === 'sit' ? 'inline' : 'none');
    set(parts.eo, 'display', q.eyes === 'o' ? 'inline' : 'none');
    set(parts.ec, 'display', q.eyes === 'c' ? 'inline' : 'none');
    set(parts.eh, 'display', q.eyes === 'h' ? 'inline' : 'none');
    set(parts.ew, 'display', q.eyes === 'w' ? 'inline' : 'none');
    set(parts.my, 'display', q.mouth === 'y' ? 'inline' : 'none');
    const snakeUp = q.sn != null;
    set(parts.snake, 'display', snakeUp ? 'none' : 'inline');
    set(parts.snakeUp, 'display', snakeUp ? 'inline' : 'none');
    if (snakeUp) set(parts.snakeUp, 'transform', `rotate(${f1(q.sn)} -17 -110)`);
    set(parts.tongue, 'transform', `scale(${q.tg.toFixed(3)} 1)`);
    set(parts.tongueUp, 'transform', `scale(${q.tg.toFixed(3)} 1)`);
    set(parts.ms, 'display', q.mouth === 's' ? 'inline' : 'none');
    set(parts.mo, 'display', q.mouth === 'o' ? 'inline' : 'none');
    set(parts.mc, 'display', q.mouth === 'c' ? 'inline' : 'none');
    set(parts.shadow, 'display', pos === 'stand' && P.mode !== 'carried' ? 'inline' : 'none');
    set(parts.shadow, 'transform', `translate(${f1(q.rx)} 0)`);
    const sleeping = A && A.name === 'sleep';
    set(parts.zz, 'display', sleeping ? 'inline' : 'none');
    if (sleeping) set(parts.zz, 'transform', `translate(-96 ${f1(-34 - (t % 2) * 8)}) scale(.8)`);
    el.__y = A && A.z != null ? A.z : P.mode === 'carried' ? 2000 : y;
  }

  // ---------- movimento ----------
  function tick(t) {
    if (!running) return;
    const now = t / 1000;
    const dt = Math.min(0.05, Math.max(0, (t - P.last) / 1000));
    P.last = t;
    if (P.mode === 'walk' && P.path) {
      const { x: tx, y: ty, speed } = P.path;
      const dx = tx - P.x;
      const dy = ty - P.y;
      const dist = Math.hypot(dx, dy);
      const step = speed * dt;
      if (dist <= step) {
        P.x = tx;
        P.y = ty;
        const then = P.path.then;
        P.path = null;
        P.mode = 'idle';
        if (then) then();
      } else {
        P.x += (dx / dist) * step;
        P.y += (dy / dist) * step;
        P.walked += step;
        if (Math.abs(dx) > 2) P.dir = dx > 0 ? 1 : -1;
      }
      const room = Math.floor(P.x / RW);
      if (room !== P.room) { P.room = room; o.onRoom(room); }
    }
    if (P.fall) {
      const k = Math.min(1, (t - P.fall.t0) / P.fall.dur);
      const bounce = k < 0.8 ? 0 : Math.sin(((k - 0.8) / 0.2) * Math.PI) * 10;
      P.fall.y = P.fall.y0 + (P.fall.y1 - P.fall.y0) * (k * k) - bounce;
      if (k >= 1) { P.y = P.fall.y1; P.fall = null; P.mode = 'idle'; if (o.onLand) o.onLand(); }
    }
    if (P.mode === 'act') {
      const A = P.act;
      if (A.update) { try { A.update(Math.max(0, now - A.t0), A); } catch (err) { console.error(err); } }
      if (now - A.t0 >= A.dur) endAct();
    }
    apply(now);
    P.sortT += dt;
    if (P.sortT > 0.15) { P.sortT = 0; o.sort(); }
    raf = requestAnimationFrame(tick);
  }

  function endAct(silent = false) {
    const A = P.act;
    if (!A) return;
    P.act = null;
    P.mode = 'idle';
    if (A.stand) { P.x = A.stand[0]; P.y = clampGround(A.stand[1]); }
    if (A.tool) { P.toolSVG = ''; render(); }
    if (!silent && A.then) A.then(A);
    if (A.onEnd) A.onEnd(A);
  }

  render();
  apply(performance.now() / 1000);

  const api = {
    el,
    get x() { return P.x; },
    get y() { return P.y; },
    get room() { return P.room; },
    get mode() { return P.mode; },
    get act() { return P.act ? P.act.name : null; },
    get held() { return P.held; },
    get dir() { return P.dir; },
    get running() { return P.mode === 'walk' && !!P.path && !!P.path.run; },
    get actInfo() { return P.act; },
    fade(v) { el.style.opacity = v; },
    start() {
      if (running) return;
      running = true;
      P.last = performance.now();
      raf = requestAnimationFrame(tick);
    },
    stop() { running = false; cancelAnimationFrame(raf); },
    destroy() { api.stop(); el.remove(); },
    setLook(look) { o.look = look; render(); },
    face(d) { if (d) P.dir = d > 0 ? 1 : -1; },
    // anda até (x,y) no chão; run = correndo
    walkTo(x, y, then, { run = false } = {}) {
      if (P.mode === 'act') endAct(true);
      if (P.mode === 'carried') return;
      const tx = Math.max(o.minX() + 40, Math.min(o.maxX() - 40, x));
      P.path = { x: tx, y: clampGround(y), speed: run ? 430 : 250, run, then };
      P.mode = 'walk';
    },
    // faz uma ação (veja ACTS). opts: at (onde o corpo fica), s, z, stand (onde volta a ficar em pé), dur, then, onEnd, update
    doAct(name, opts = {}) {
      if (P.mode === 'act') endAct(true);
      const def = ACTS[name] || { pos: 'stand', dur: 2 };
      P.path = null;
      P.fall = null;
      P.mode = 'act';
      P.act = { name, pos: def.pos, dur: def.dur, t0: performance.now() / 1000, ...opts };
      if (P.act.face) P.dir = P.act.face > 0 ? 1 : -1;
      if (P.act.tool) { P.toolSVG = TOOLS[P.act.tool] || P.act.tool; render(); }
      apply(performance.now() / 1000);
      o.sort();
    },
    endAct,
    // arrastar com o dedo
    carryStart(px, py) {
      if (P.mode === 'act') endAct(true);
      P.path = null;
      P.fall = null;
      P.mode = 'carried';
      P.carry = { dx: P.x - px, dy: Math.max(60, P.y - py) };
    },
    carryMove(px, py) {
      if (P.mode !== 'carried') return;
      P.x = Math.max(o.minX() + 30, Math.min(o.maxX() - 30, px + P.carry.dx));
      P.y = py + P.carry.dy;
      const room = Math.floor(P.x / RW);
      if (room !== P.room) { P.room = room; o.onRoom(room); }
    },
    // solta: cai até o chão
    drop() {
      if (P.mode !== 'carried') return;
      P.mode = 'fall';
      const y1 = clampGround(P.y < GROUND_MIN ? GROUND_MIN + 24 : P.y);
      P.fall = { y0: P.y, y1, y: P.y, t0: performance.now(), dur: Math.max(160, Math.min(520, (y1 - P.y) * 2.2)) };
      if (P.fall.y1 <= P.fall.y0) { P.y = y1; P.fall = null; P.mode = 'idle'; }
    },
    teleport(x, y) {
      if (P.mode === 'act') endAct(true);
      P.path = null;
      P.fall = null;
      P.mode = 'idle';
      P.x = x;
      P.y = clampGround(y);
      P.room = Math.floor(x / RW);
      apply(performance.now() / 1000);
    },
    hold(def, svg) {
      P.held = def;
      P.heldSVG = def ? `<g transform="scale(1.05)">${svg}</g>` : '';
      render();
      apply(performance.now() / 1000);
    },
    // topo da cabeça (para balões de fala)
    headPoint() {
      const A = P.mode === 'act' ? P.act : null;
      if (A && A.pos === 'lie' && A.at) return { x: A.at[0] - 150, y: A.at[1] - 40 };
      if (A && A.at && (A.pos === 'tub' || A.pos === 'air')) { const s = A.s || 0.9; return { x: A.at[0], y: A.at[1] - 236 * s }; }
      if (A && A.at && A.pos !== 'stand') { const s = A.s || 0.9; return { x: A.at[0], y: A.at[1] - 160 * s }; }
      const s = scaleFor(P.y);
      return { x: P.x, y: (P.fall ? P.fall.y : P.y) - 236 * s };
    },
    handPoint() {
      const s = scaleFor(P.y);
      return { x: P.x + P.dir * 40 * s, y: P.y - 80 * s };
    },
  };
  return api;
}
