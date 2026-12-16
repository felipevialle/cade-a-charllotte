// Casa da Lúcia (Botafogo): os moradores e o que dá para fazer com eles.
// Lúcia (dona da casa), Márcio (implicante, mas muito legal), Jéssica (loira de olhos verdes)
// e o bebê Tomás, que fica na cadeirinha de balançar e chora muito (mais ou menos a cada minuto).
// As gatas NÃO vêm para cá: o Tomás ainda não pode ter contato com animais.
// O main.js entrega as ferramentas dele em `api`.
import { RW } from './art.js';
import { openJapaBuilder, runHashi, dishSVG } from './japa.js';

const r = (x, y, w, h, f, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''} fill="${f}" ${extra}/>`;
const c = (cx, cy, rad, f, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${f}" ${extra}/>`;
const e = (cx, cy, rx, ry, f, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const p = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const line = (d, col, w = 2, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const pickOne = (a) => a[Math.floor(Math.random() * a.length)];

// cômodos (portaria, sala, quarto da Lúcia, quarto do Tomás); ELEV_X = porta do elevador na portaria, DOOR_X = porta de entrada da sala
export const LC = { PORT: 14, SALA: 15, QL: 16, QT: 17, ELEV_X: 1015, DOOR_X: 106 };
const X = (room, lx) => room * RW + lx;

// onde cada um fica (coordenadas do cômodo; y = pés)
export const NPC_SPOTS = {
  lucia: { room: LC.SALA, x: 360, y: 486, dir: 1 },
  marcio: { room: LC.SALA, x: 730, y: 480, dir: -1 },
  jessica: { room: LC.QT, x: 450, y: 488, dir: 1 },
};
export const SWING = { room: LC.QT, x: 670, y: 468 };
const NPC_S = 0.78;

// ======================= desenhos =======================
const SKIN = '#F1C7A5';
const SKIN_SH = '#DDA886';
const LOOKS = {
  lucia: { shirt: '#F2CF5B', stripes: '#FFFFFF', pants: '#4A6FA5', shoes: '#C98B55', hair: '#C9A15A', hairSh: '#A87E3E', hairHi: '#E8C987', eye: '#5B3A26', lips: '#C96A6A' },
  marcio: { shirt: '#2F7F7A', pants: '#CDB89A', shoes: '#F2F2F2', hair: '#2A201C', hairSh: '#1A1412', eye: '#3B2A22', lips: '#B5485A' },
  jessica: { shirt: '#FFFFFF', top: '#A8703F', pants: '#E2D3BC', shoes: '#C98B55', hair: '#E3BE72', hairSh: '#C99F4E', hairHi: '#F5DA9A', eye: '#4FA36B', lips: '#E0848C' },
};

function hairBackSVG(id, L) {
  if (id === 'lucia') return p('M-41 -330 C-50 -296 -48 -268 -40 -258 Q-24 -252 -10 -262 L10 -262 Q24 -252 40 -258 C48 -268 50 -296 41 -330 Z', L.hairSh);
  if (id === 'jessica') return p('M-42 -330 C-58 -280 -56 -220 -46 -186 Q-32 -176 -22 -192 L22 -192 Q32 -176 46 -186 C56 -220 58 -280 42 -330 Z', L.hairSh);
  return '';
}
function hairFrontSVG(id, L) {
  if (id === 'lucia') {
    return p('M-38 -318 C-42 -358 -16 -366 4 -364 C28 -362 44 -348 40 -314 C34 -334 18 -344 -4 -344 C-18 -340 -30 -332 -38 -318 Z', L.hair) +
      p('M-38 -324 C-46 -298 -44 -276 -36 -264 L-30 -270 C-34 -288 -34 -306 -30 -326 Z', L.hair) + p('M38 -324 C46 -298 44 -276 36 -264 L30 -270 C34 -288 34 -306 30 -326 Z', L.hair) +
      line('M-22 -354 Q-6 -360 12 -356 M-30 -340 Q-34 -320 -34 -300', L.hairHi, 3, 'opacity=".8"');
  }
  if (id === 'marcio') {
    return p('M-34 -322 C-38 -356 -18 -368 2 -366 C26 -366 40 -352 35 -320 C31 -336 22 -342 8 -342 C-6 -346 -24 -338 -34 -322 Z', L.hair) +
      p('M-35 -322 L-33 -306 L-30 -320 Z M35 -322 L33 -306 L30 -320 Z', L.hair) + line('M-14 -358 Q2 -366 18 -358', '#4A3A32', 2.4, 'opacity=".7"');
  }
  // Jéssica: repartido de lado, mechas compridas descendo pelos lados do rosto
  return p('M-37 -322 C-40 -360 -14 -366 6 -364 C30 -362 44 -346 38 -316 C30 -336 12 -346 -10 -342 C-22 -338 -32 -330 -37 -322 Z', L.hair) +
    p('M-37 -326 C-48 -290 -46 -246 -38 -214 L-28 -222 C-34 -256 -34 -296 -29 -326 Z', L.hair) + p('M37 -324 C48 -288 46 -246 38 -214 L28 -222 C34 -256 34 -294 29 -324 Z', L.hair) +
    line('M-20 -354 Q-2 -360 16 -354 M-34 -300 Q-40 -262 -36 -230 M34 -300 Q40 -262 36 -230', L.hairHi, 3, 'opacity=".75"');
}
function faceSVG(id, L) {
  const eyeO = id === 'jessica'
    ? [-13, 13].map((x) => e(x, -318, 6.5, 7, '#FFFFFF') + c(x, -317.5, 4.6, L.eye) + c(x, -317.5, 2.2, '#1A1410') + c(x + 1.6, -319.5, 1.3, '#FFFFFF')).join('') +
      line('M-20 -322 Q-13 -327 -6 -322 M6 -322 Q13 -327 20 -322', '#3B2A22', 1.6)
    : [-13, 13].map((x) => c(x, -318, 4.4, L.eye) + c(x + 1.4, -319.4, 1.4, '#FFFFFF')).join('');
  const eyeC = line('M-19 -317 Q-13 -312 -7 -317 M7 -317 Q13 -312 19 -317', '#3B2A22', 2.4);
  const eyeH = line('M-19 -316 Q-13 -323 -7 -316 M7 -316 Q13 -323 19 -316', '#3B2A22', 2.4);
  const brows = line(`M-21 -332 Q-13 ${id === 'marcio' ? -337 : -336} -6 -333 M6 -333 Q13 ${id === 'marcio' ? -337 : -336} 21 -332`, id === 'marcio' ? '#2A201C' : L.hairSh, id === 'marcio' ? 3.2 : 2.4);
  let s = e(-33, -316, 6, 9, SKIN) + e(33, -316, 6, 9, SKIN) + e(0, -318, 33, 37, SKIN) + p('M18 -350 Q34 -336 33 -316 Q32 -296 22 -286 Q30 -316 18 -350 Z', SKIN_SH, 'opacity=".35"');
  s += `<g class="lc-eo">${eyeO}</g><g class="lc-ec" display="none">${eyeC}</g><g class="lc-eh" display="none">${eyeH}</g>${brows}`;
  s += line('M-2 -306 Q0 -302 3 -306', SKIN_SH, 2.4);
  s += e(-22, -300, 6.5, 4, '#FF9AAE', 'opacity=".3"') + e(22, -300, 6.5, 4, '#FF9AAE', 'opacity=".3"');
  if (id === 'marcio') {
    // barba aparada e bigode
    s += p('M-33 -322 Q-35 -290 -14 -280 Q0 -274 14 -280 Q35 -290 33 -322 Q28 -300 16 -296 Q8 -300 0 -299 Q-8 -300 -16 -296 Q-28 -300 -33 -322 Z', '#3B2A22', 'opacity=".9"');
    s += p('M-14 -298 Q0 -304 14 -298 Q8 -294 0 -296 Q-8 -294 -14 -298 Z', '#3B2A22');
  }
  s += `<g class="lc-ms">${line('M-9 -292 Q0 -285 9 -292', L.lips, 2.8)}</g><g class="lc-mo" display="none">${p('M-9 -293 Q0 -280 9 -293 Q0 -291 -9 -293 Z', '#7A2E3C')}${p('M-7 -292.6 L7 -292.6 L6 -290 L-6 -290 Z', '#FFFFFF')}</g>`;
  // óculos
  if (id === 'lucia') s += c(-13, -318, 11.5, 'none', 'stroke="#8A5A3C" stroke-width="2.4"') + c(13, -318, 11.5, 'none', 'stroke="#8A5A3C" stroke-width="2.4"') + line('M-2 -320 Q0 -322 2 -320 M-24 -320 L-33 -322 M24 -320 L33 -322', '#8A5A3C', 2.2);
  if (id === 'marcio') s += r(-26, -329, 23, 19, 'none', 6, 'stroke="#1E1E22" stroke-width="2.8"') + r(3, -329, 23, 19, 'none', 6, 'stroke="#1E1E22" stroke-width="2.8"') + line('M-3 -321 L3 -321 M-26 -322 L-33 -324 M26 -322 L33 -324', '#1E1E22', 2.6);
  return s;
}
function torsoSVG(id, L) {
  const torso = 'M-38 -264 Q-44 -262 -44 -250 L-38 -150 L38 -150 L44 -250 Q44 -262 38 -264 Z';
  let s = r(-9, -286, 18, 26, SKIN) + p(torso, L.shirt);
  if (id === 'lucia') {
    for (let x = -34; x <= 34; x += 9) s += line(`M${x} -258 L${x * 0.9} -152`, L.stripes, 2.2, 'opacity=".65"');
    s += p('M-12 -264 L0 -246 L12 -264 Z', SKIN) + line('M-12 -264 L0 -246 L12 -264', '#E5B640', 2);
  } else if (id === 'jessica') {
    s += p('M-16 -264 L0 -232 L16 -264 L14 -150 L-14 -150 Z', L.top) + p('M-12 -264 L0 -240 L12 -264 Z', SKIN) + line('M-16 -264 L-14 -150 M16 -264 L14 -150', '#E9E2D6', 2.4);
  } else {
    s += e(0, -262, 12, 5, SKIN) + line('M-12 -262 Q0 -254 12 -262', '#256764', 2.6);
  }
  s += p('M24 -262 Q44 -262 44 -250 L38 -150 L24 -150 Q30 -200 24 -262 Z', '#000', 'opacity=".07"');
  return s;
}
function legSVG(L, sign) {
  return `<g transform="translate(${sign * 14} -152)"><g class="${sign < 0 ? 'lc-legL' : 'lc-legR'}">${r(-12, 0, 24, 146, L.pants, 10)}${e(sign * 3, 148, 16, 8, L.shoes)}</g></g>`;
}
function armSVG(L, side, extra = '') {
  return `<g transform="translate(${side * 40} -254)"><g class="${side < 0 ? 'lc-armL' : 'lc-armR'}">${r(-9, -4, 18, 104, SKIN, 9)}${r(-11, -8, 22, 40, L.shirt, 10)}${c(0, 104, 10.5, SKIN)}${extra}</g></g>`;
}
export function adultSVG(id) {
  const L = LOOKS[id];
  const nose = id === 'marcio' ? `<g class="lc-nose" display="none">${c(0, 112, 8, SKIN, 'stroke="#DDA886" stroke-width="1.4"')}${c(-6, 106, 5, SKIN)}</g>` : '';
  return `<g class="lc-body">
    ${e(0, 2, 44, 9, '#000', 'opacity=".13"')}
    <g class="lc-rig">
      <g class="lc-hairb">${hairBackSVG(id, L)}</g>
      ${legSVG(L, -1)}${legSVG(L, 1)}
      ${torsoSVG(id, L)}
      <g class="lc-head">${faceSVG(id, L)}${hairFrontSVG(id, L)}</g>
      ${armSVG(L, -1)}${armSVG(L, 1, nose)}
      ${id === 'jessica' ? `<g class="lc-babyheld" display="none">${babySVG({ held: true })}</g>` : ''}
    </g>
    <rect class="lc-hit" x="-50" y="-370" width="100" height="372" fill="#fff" fill-opacity="0"/>
  </g>`;
}

// v5.24: retrato (cabeça e ombros) para a barraca de chá da vó Silvana, no mesmo tamanho do svPortrait (silvana.js).
// Corta tudo abaixo dos ombros (o cabelo comprido da Jéssica não fica solto no ar).
export function luciaPortrait(id) {
  const L = LOOKS[id];
  let body = p('M-44 -250 Q-44 -264 -30 -266 L30 -266 Q44 -264 44 -250 L44 -240 L-44 -240 Z', L.shirt);
  if (id === 'lucia') body += [-30, -20, -10, 0, 10, 20, 30].map((x) => line(`M${x} -265 L${x * 1.04} -240`, L.stripes, 2.2, 'opacity=".65"')).join('');
  if (id === 'jessica') body += p('M-44 -250 Q-44 -264 -30 -266 L-13 -266 L-9 -240 L-44 -240 Z', L.top) + p('M44 -250 Q44 -264 30 -266 L13 -266 L9 -240 L44 -240 Z', L.top);
  const neck = r(-9, -286, 18, 22, SKIN) + (id === 'marcio' ? e(0, -264, 12, 5, SKIN) : p('M-12 -266 L0 -248 L12 -266 Z', SKIN));
  return `<defs><clipPath id="lcPortClip-${id}"><rect x="-80" y="-400" width="160" height="160"/></clipPath></defs>` +
    `<g clip-path="url(#lcPortClip-${id})">${hairBackSVG(id, L)}${body}${neck}${faceSVG(id, L)}${hairFrontSVG(id, L)}</g>`;
}

// bebê Tomás (macacão azulzinho e touquinha)
function babySVG({ held = false } = {}) {
  const face = `<g class="tb-calm">${c(-7, -114, 2.6, '#2A1A12')}${c(7, -114, 2.6, '#2A1A12')}${line('M-5 -104 Q0 -100 5 -104', '#B5485A', 2)}</g>
    <g class="tb-cry" display="none">${line('M-11 -116 L-5 -113 L-11 -110 M11 -116 L5 -113 L11 -110', '#2A1A12', 2.2)}${e(0, -101, 6.5, 6, '#7A2E3C')}${e(0, -98.5, 3.5, 2, '#FF8FA0')}
      ${e(-16, -106, 5, 3, '#FF6F7F', 'opacity=".5"')}${e(16, -106, 5, 3, '#FF6F7F', 'opacity=".5"')}
      <g class="tb-tear">${p('M-12 -108 Q-14 -102 -12 -100 Q-10 -102 -12 -108 Z', '#7CC4F2')}${p('M12 -108 Q10 -102 12 -100 Q14 -102 12 -108 Z', '#7CC4F2')}</g></g>
    <g class="tb-sleep" display="none">${line('M-10 -113 Q-7 -110 -4 -113 M4 -113 Q7 -110 10 -113', '#2A1A12', 2)}${c(0, -103, 2.2, '#B5485A')}</g>
    <g class="tb-laugh" display="none">${line('M-10 -112 Q-7 -117 -4 -112 M4 -112 Q7 -117 10 -112', '#2A1A12', 2.2)}${p('M-6 -105 Q0 -96 6 -105 Z', '#7A2E3C')}</g>
    <g class="tb-paci" display="none">${c(0, -102, 5.5, '#9AD0F5')}${c(0, -102, 3, '#FF8FB8')}${c(0, -96, 3.4, 'none', 'stroke="#FF8FB8" stroke-width="1.6"')}</g>`;
  return `<g class="tb-baby"${held ? ' transform="translate(-60 -196) rotate(90) scale(.8)"' : ''}>
    <g class="tb-feet">${e(-9, -50, 7, 9, '#A8D4F5')}${e(9, -50, 7, 9, '#A8D4F5')}</g>
    ${e(0, -76, 21, 27, '#A8D4F5')}${[[-8, -84], [8, -72], [-4, -64]].map(([x, y]) => c(x, y, 2.2, '#FFFFFF', 'opacity=".9"')).join('')}
    ${e(-19, -84, 6, 8, '#A8D4F5')}${e(19, -84, 6, 8, '#A8D4F5')}${c(-21, -78, 4.6, SKIN)}${c(21, -78, 4.6, SKIN)}
    ${c(0, -110, 19, SKIN)}${p('M-19 -112 Q-18 -132 0 -132 Q18 -132 19 -112 Q10 -122 0 -122 Q-10 -122 -19 -112 Z', '#DCEEFF')}${c(0, -133, 4, '#DCEEFF')}
    ${face}
  </g>`;
}
// cadeirinha de balançar elétrica, vista de frente
function swingSVG() {
  const toys = [[-26, '#FFD23F', 'star'], [0, '#FF8FB8', 'heart'], [26, '#7FD6C4', 'moon']].map(([x, col]) =>
    line(`M${x} -196 L${x} -184`, '#C9CED6', 1.6) + c(x, -179, 6, col)).join('');
  return `<g class="tb-swing">
    ${e(0, 2, 82, 12, '#000', 'opacity=".12"')}${e(0, -4, 74, 12, '#E6E9EE')}${e(0, -7, 60, 7, '#F7F8FA')}
    ${line('M-64 -8 L-48 -198 M64 -8 L48 -198 M-48 -198 L48 -198', '#F2F4F7', 11)}${line('M-64 -8 L-48 -198 M64 -8 L48 -198', '#DDE2E8', 3, 'opacity=".8"')}
    ${r(-24, -216, 48, 28, '#DDE2E8', 9)}${c(-8, -202, 4, '#7FC4EA')}${c(8, -202, 4, '#FF8FB8', 'class="tb-led"')}
    ${toys}
    <g class="tb-seat">
      ${line('M-24 -196 L-34 -98 M24 -196 L34 -98', '#C9CED6', 3)}
      ${p('M-48 -102 Q-52 -40 0 -34 Q52 -40 48 -102 Q0 -90 -48 -102 Z', '#BFD8F0')}${line('M-48 -102 Q0 -90 48 -102', '#FFFFFF', 3)}
      ${p('M-44 -98 Q-46 -46 0 -40 Q46 -46 44 -98', 'none', 'stroke="#FFFFFF" stroke-width="2" stroke-dasharray="4 5" opacity=".8"')}
      <g class="tb-in">${babySVG()}</g>
    </g>
    <rect class="lc-hit" x="-80" y="-230" width="160" height="232" fill="#fff" fill-opacity="0"/>
  </g>`;
}

// ======================= falas =======================
const LINES = {
  lucia: ['Que bom que você veio! 💛', 'Você cresceu tanto! 😍', 'Quer um pedaço de bolo? 🍰', 'Vamos ver um desenho no meu quarto? 📺', 'O Tomás adora quando você está aqui!',
    'Hoje tem comida japonesa! Você gosta de sushi? 🍣', 'Viu as carpas lá embaixo? Estão enormes! 🐟', 'Fala baixinho que o Tomás está quase dormindo... 🤫', 'Me conta: o que você pediu para o Papai Noel? 🎁'],
  marcio: ['E aí, campeã? 😜', 'Aposto que eu corro mais rápido que você! 😏', 'Cadê seu nariz? Ih, sumiu! 👃', 'Quem chegou primeiro: você ou a bike? 🚲',
    'Hoje o jantar quem paga é você, tá? Hehe! 😜', 'Aqueles mosquitos lá embaixo são meus seguranças! 🦟', 'Quem comeu meu bolo? Foi você ou o Tomás? 🍰', 'Ih, olha quem chegou: a dona da casa! 😎'],
  jessica: ['Oi, linda! Que bom te ver! 💛', 'Quer que eu faça um penteado em você? 💇‍♀️', 'O Tomás fica calminho quando você canta! 🎶', 'Vamos tirar uma selfie? 🤳',
    'Tomás, olha quem chegou! Dá tchauzinho! 👋', 'Me ajuda a escolher a roupinha do Tomás? 👶', 'Me ensina uma música de Natal? 🎄', 'Seus olhos estão brilhando igual pisca-pisca! ✨'],
};
const DARES = [
  { want: 'acro', ask: 'Duvido você dar uma estrela! 🤸' },
  { want: 'jump', ask: 'Aposto que você não pula bem alto! 😏' },
  { want: 'dance', ask: 'Duvido você dançar no meio da sala! 💃' },
  { want: 'sing', ask: 'Aposto que você não sabe cantar uma música de Natal! 🎤' },
  { want: 'face:scare', ask: 'Duvido você fazer uma cara de susto! 😱' },
  { want: 'face:laugh', ask: 'Duvido você rir mais alto que eu! 😂' },
];

export function initLucia(api) {
  const P = () => api.player();
  const G = () => api.G;
  const here = () => G().loc === 'lucia';
  const layer = () => api.actorsLayer();
  const sayHead = (txt) => { const h = api.headClient(); api.floatLabel(txt, h.x, h.y); };
  const burstAt = (x, y, chars, n = 10) => { const pt = api.svgToClient(x, y); api.burst(pt.x, pt.y, chars, n); };
  const st = () => { api.state.lucia = api.state.lucia || {}; return api.state.lucia; };

  let active = false;
  let raf = 0;
  let npcs = {};
  let baby = null;
  let dare = null;
  let cryN = 0;
  // portaria: muitos mosquitos (zumbido de vez em quando e uma picada por visita)
  let portSince = 0;
  let bitten = false;
  let nextBuzz = 0;

  // ======================= montagem =======================
  function setup() {
    teardown();
    if (!here()) return;
    active = true;
    Object.entries(NPC_SPOTS).forEach(([id, sp]) => {
      layer().insertAdjacentHTML('beforeend', `<g class="lc-npc" data-npc="${id}"><g class="lc-pos">${adultSVG(id)}</g></g>`);
      const el = layer().lastElementChild;
      const q = (s) => el.querySelector(s);
      npcs[id] = {
        id, el, pos: q('.lc-pos'), x: X(sp.room, sp.x), y: sp.y, dir: sp.dir, home: { x: X(sp.room, sp.x), y: sp.y, dir: sp.dir },
        parts: { rig: q('.lc-rig'), head: q('.lc-head'), hairb: q('.lc-hairb'), armL: q('.lc-armL'), armR: q('.lc-armR'), legL: q('.lc-legL'), legR: q('.lc-legR'),
          eo: q('.lc-eo'), ec: q('.lc-ec'), eh: q('.lc-eh'), ms: q('.lc-ms'), mo: q('.lc-mo'), nose: q('.lc-nose'), held: q('.lc-babyheld') },
        act: null, actUntil: 0, talkUntil: 0, path: null, ph: Math.random() * 6,
      };
    });
    layer().insertAdjacentHTML('beforeend', `<g class="lc-swingwrap"><g class="lc-pos">${swingSVG()}</g></g>`);
    const sw = layer().lastElementChild;
    const q = (s) => sw.querySelector(s);
    baby = {
      el: sw, pos: q('.lc-pos'), swing: q('.tb-swing'), seat: q('.tb-seat'), inner: q('.tb-in'), feet: q('.tb-feet'),
      faces: { calm: q('.tb-calm'), cry: q('.tb-cry'), sleep: q('.tb-sleep'), laugh: q('.tb-laugh') }, paci: q('.tb-paci'),
      x: X(SWING.room, SWING.x), y: SWING.y, mood: 'calm', swingOn: false, swingT: 0, held: false,
      nextCry: performance.now() + 25000, cryStart: 0, nextWail: 0, laughUntil: 0, paciUntil: 0, calmAt: 0, sleepUntil: 0,
    };
    baby.pos.setAttribute('transform', `translate(${baby.x} ${baby.y}) scale(.95)`);
    sw.__y = baby.y - 6;
    setMood('calm');
    start();
  }
  function teardown() {
    active = false;
    cancelAnimationFrame(raf);
    Object.values(npcs).forEach((n) => n.el.remove());
    if (baby) baby.el.remove();
    npcs = {};
    baby = null;
    dare = null;
    portSince = 0;
    bitten = false;
  }
  function start() {
    if (!active) return;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(tick);
  }
  function stop() { cancelAnimationFrame(raf); }

  // ======================= quadro a quadro =======================
  function tick(now) {
    if (!active) return;
    const t = now / 1000;
    Object.values(npcs).forEach((n) => poseNpc(n, t, now));
    tickBaby(t, now);
    tickMosquitos(now);
    if (dare && now > dare.until) {
      const m = npcs.marcio;
      say(m, pickOne(['Hahaha, sabia que você não ia conseguir! 😜', 'Ganhei! Ganhei! 😝', 'Ah, ficou com medinho? 😜']));
      dare = null;
    }
    raf = requestAnimationFrame(tick);
  }

  function tickMosquitos(now) {
    const pl = P();
    if (!pl || Math.floor(pl.x / RW) !== LC.PORT) { portSince = 0; return; }
    if (!portSince) portSince = now;
    if (now > nextBuzz) { nextBuzz = now + 5000 + Math.random() * 4000; api.play('buzz'); }
    if (!bitten && now - portSince > 12000 && pl.mode !== 'act' && pl.mode !== 'carried') {
      bitten = true;
      pl.doAct('shake');
      api.play('nope');
      sayHead(pickOne(['Ai! Um mosquito me picou! 🦟', 'Ai, ai! Coça, coça! 🦟']));
    }
  }
  // tocou num mosquito: paf!
  function swat(el, cx, cy) {
    el.classList.add('swat');
    api.play('pop');
    api.floatLabel(pickOne(['Paf! 💥', 'Pegou! 🦟', 'Xô, mosquito! 👋']), cx, cy);
    const pl = P();
    if (pl && pl.mode !== 'act') pl.doAct('reach');
    const s = api.state.stats;
    s.mosquitos = (s.mosquitos || 0) + 1;
    api.save();
    // são muitos: logo chega outro
    setTimeout(() => el.classList.remove('swat'), 9000);
  }

  function setVis(node, on) { if (node) node.setAttribute('display', on ? 'inline' : 'none'); }

  function poseNpc(n, t, now) {
    // andando até algum lugar
    let walking = false;
    if (n.path) {
      const dt = Math.min(0.05, (now - (n.last || now)) / 1000);
      const dx = n.path.x - n.x;
      const dy = n.path.y - n.y;
      const d = Math.hypot(dx, dy);
      const step = 170 * dt;
      if (d <= step) { n.x = n.path.x; n.y = n.path.y; const then = n.path.then; n.path = null; if (then) then(); } else {
        n.x += (dx / d) * step;
        n.y += (dy / d) * step;
        if (Math.abs(dx) > 2) n.dir = dx > 0 ? 1 : -1;
        walking = true;
      }
    }
    n.last = now;
    const A = n.act && now < n.actUntil ? n.act : null;
    if (n.act && now >= n.actUntil) { const end = n.actEnd; n.act = null; n.actEnd = null; if (end) end(); }
    let armL = 6 + Math.sin(t * 1.4 + n.ph) * 2;
    let armR = -6 - Math.sin(t * 1.4 + n.ph) * 2;
    let legL = 0;
    let legR = 0;
    let head = Math.sin(t * 0.6 + n.ph) * 2.5;
    let rr = 0;
    let ry = Math.sin(t * 1.4 + n.ph) * 0.8;
    let eyes = (t + n.ph) % 4.3 < 0.13 ? 'c' : 'o';
    let mouth = now < n.talkUntil ? ((t * 7) % 1 < 0.5 ? 'o' : 's') : 's';
    if (walking) {
      const ph = t * 9;
      legL = Math.sin(ph) * 18;
      legR = -legL;
      armL = 6 - Math.sin(ph) * 12;
      armR = -6 - Math.sin(ph) * 12;
      ry = -Math.abs(Math.cos(ph)) * 3;
    }
    switch (A) {
      case 'wave': armR = -150 + Math.sin(t * 11) * 16; eyes = 'h'; head = 4; break;
      case 'hug': armL = -50; armR = 50; eyes = 'c'; head = 8 * n.dir; rr = Math.sin(t * 3) * 3; break;
      case 'five': armR = -160; eyes = 'h'; mouth = 'o'; break;
      case 'nose': armR = 70 + Math.sin(t * 6) * 6; eyes = 'h'; mouth = 'o'; break;
      case 'laugh': ry = -Math.abs(Math.sin(t * 14)) * 3; armL = -30; armR = 30; eyes = 'h'; mouth = (t * 7) % 1 < 0.5 ? 'o' : 's'; head = -5; break;
      case 'cake': armR = -60; eyes = 'h'; break;
      case 'selfie': armR = -150; armL = -20; eyes = 'h'; mouth = 'o'; head = 8; break;
      case 'think': armR = 120; head = -8; break;
      // sentada na poltrona de amamentação, pés no apoio, balançando devagar com o Tomás no colo
      case 'sit': legL = -88; legR = -84; ry = -32; armL = -30; armR = 34 + Math.sin(t * 2) * 4; head = 8; rr = Math.sin(t * 1.2) * 2; eyes = t % 3 < 2 ? 'c' : 'h'; mouth = 's'; break;
      default: break;
    }
    n.pos.setAttribute('transform', `translate(${n.x.toFixed(1)} ${n.y.toFixed(1)}) scale(${(n.dir * NPC_S).toFixed(3)} ${NPC_S})`);
    n.el.__y = n.y;
    const P2 = n.parts;
    P2.rig.setAttribute('transform', `translate(0 ${ry.toFixed(1)}) rotate(${rr.toFixed(1)} 0 -60)`);
    P2.head.setAttribute('transform', `rotate(${head.toFixed(1)} 0 -282)`);
    if (P2.hairb) P2.hairb.setAttribute('transform', `rotate(${head.toFixed(1)} 0 -282)`);
    P2.armL.setAttribute('transform', `rotate(${armL.toFixed(1)})`);
    P2.armR.setAttribute('transform', `rotate(${armR.toFixed(1)})`);
    P2.legL.setAttribute('transform', `rotate(${legL.toFixed(1)})`);
    P2.legR.setAttribute('transform', `rotate(${legR.toFixed(1)})`);
    setVis(P2.eo, eyes === 'o');
    setVis(P2.ec, eyes === 'c');
    setVis(P2.eh, eyes === 'h');
    setVis(P2.ms, mouth === 's');
    setVis(P2.mo, mouth === 'o');
    if (P2.nose) setVis(P2.nose, A === 'nose');
  }
  function doNpc(n, act, secs, then) {
    n.act = act;
    n.actUntil = performance.now() + secs * 1000;
    n.actEnd = then || null;
  }
  function headOf(n) { return { x: n.x, y: n.y - 372 * NPC_S }; }
  function say(n, txt, ms = 3200) {
    if (!n) return;
    const h = headOf(n);
    api.speechAt(`${NAME[n.id]}: ${txt}`, h.x, h.y + 40, 40);
    n.talkUntil = performance.now() + Math.min(ms, 2600);
  }
  const NAME = { lucia: 'Lúcia', marcio: 'Márcio', jessica: 'Jéssica' };
  function faceKid(n) { const pl = P(); if (pl) n.dir = pl.x > n.x ? 1 : -1; }
  // a criança anda até perto da pessoa (do lado em que ela está)
  function kidTo(n, then) {
    const pl = P();
    if (!pl) return;
    const side = pl.x < n.x ? -1 : 1;
    const tx = n.x + side * 92;
    pl.walkTo(tx, Math.max(452, n.y + 4), () => { pl.face(n.x - pl.x); faceKid(n); if (then) then(); });
  }

  // ======================= bebê =======================
  function setMood(m) {
    if (!baby) return;
    baby.mood = m;
    Object.entries(baby.faces).forEach(([k, el]) => setVis(el, k === m));
    baby.swing.classList.toggle('crying', m === 'cry');
  }
  function tickBaby(t, now) {
    const b = baby;
    if (!b) return;
    if (b.held) return;
    // chora de novo mais ou menos a cada minuto
    if (b.mood !== 'cry' && now > b.nextCry && now > b.paciUntil) startCry();
    if (b.mood === 'cry') {
      if (now > b.nextWail) {
        b.nextWail = now + 2300;
        const kidHere = Math.floor(P().x / RW) === SWING.room;
        api.play(kidHere ? 'cry' : 'cryFar');
      }
      // ninguém ajudou: a Jéssica vem
      if (now - b.cryStart > 28000) nurse(true);
    }
    if (b.mood === 'laugh' && now > b.laughUntil) setMood(b.swingOn ? 'sleep' : 'calm');
    if (b.mood === 'calm' && b.swingOn && now - b.calmAt > 7000) setMood('sleep');
    if (b.paciUntil && now > b.paciUntil) { b.paciUntil = 0; setVis(b.paci, false); }
    // balanço: ligado = vai e vem; chorando = se remexe
    const amp = b.swingOn ? 13 : b.mood === 'cry' ? 3 : 1.2;
    const sp = b.swingOn ? 2.2 : b.mood === 'cry' ? 9 : 1.4;
    b.seat.setAttribute('transform', `rotate(${(Math.sin(t * sp) * amp).toFixed(1)} 0 -198)`);
    const kick = b.mood === 'cry' ? Math.sin(t * 14) * 4 : b.mood === 'laugh' ? Math.sin(t * 10) * 3 : 0;
    b.feet.setAttribute('transform', `translate(0 ${kick.toFixed(1)})`);
  }
  function startCry() {
    const b = baby;
    if (!b || b.mood === 'cry') return;
    setMood('cry');
    b.cryStart = performance.now();
    b.nextWail = 0;
    cryN += 1;
    const kidHere = Math.floor(P().x / RW) === SWING.room;
    burstAt(b.x, b.y - 220, ['💧', '😭'], 4);
    if (!kidHere) api.toast('👶 Buáááá! O Tomás está chorando! Vamos lá acalmar? 🍼', 3200);
    else api.speechAt('Tomás: Buááá! Buááá! 😭', b.x, b.y - 190, 30);
  }
  function calm(how) {
    const b = baby;
    if (!b) return;
    const wasCrying = b.mood === 'cry';
    setMood(how === 'laugh' ? 'laugh' : how === 'sleep' ? 'sleep' : 'calm');
    if (how === 'laugh') b.laughUntil = performance.now() + 3500;
    b.calmAt = performance.now();
    b.nextCry = performance.now() + 55000 + Math.random() * 12000;
    if (wasCrying) {
      api.play('reward');
      burstAt(b.x, b.y - 200, ['💛', '✨', '⭐'], 10);
      const s = api.state.stats;
      s.calmTomas = (s.calmTomas || 0) + 1;
      api.save();
      api.checkMedals();
      setTimeout(() => sayHead(pickOne(['O Tomás parou de chorar! 💛', 'Shhh... ele se acalmou! 😊', 'Que babá boa! 👶'])), 400);
    }
  }
  // a Jéssica pega o Tomás e senta na poltrona de amamentação
  function nurse(auto = false) {
    const b = baby;
    const j = npcs.jessica;
    if (!b || !j || b.held) return;
    if (auto) say(j, 'Deixa que eu pego ele! 🤱');
    else say(j, 'Vem com a mamãe, meu amor! 🤱');
    j.path = { x: b.x - 70, y: b.y + 16, then: () => {
      b.held = true;
      setVis(b.inner, false);
      setVis(j.parts.held, true);
      calm('calm');
      j.path = { x: X(LC.QT, 250), y: 470, then: () => {
        j.dir = 1;
        doNpc(j, 'sit', 9.3);
        say(j, 'Shhh... hora de mamar e dormir. 😴');
        setTimeout(() => {
          if (!active || !baby) return;
          j.path = { x: b.x - 70, y: b.y + 16, then: () => {
            b.held = false;
            setVis(j.parts.held, false);
            setVis(b.inner, true);
            setMood('sleep');
            b.calmAt = performance.now();
            b.nextCry = performance.now() + 60000;
            j.path = { x: j.home.x, y: j.home.y, then: () => { j.dir = j.home.dir; } };
          } };
        }, 9000);
      } };
    } };
  }
  function babyAction(what) {
    const b = baby;
    const pl = P();
    if (!b || !pl) return;
    const go = (then) => pl.walkTo(b.x + (pl.x < b.x ? -96 : 96), b.y + 22, () => { pl.face(b.x - pl.x); then(); });
    switch (what) {
      case 'swing':
        go(() => {
          b.swingOn = !b.swingOn;
          api.play(b.swingOn ? 'beep' : 'click');
          pl.doAct('reach');
          if (b.swingOn) {
            api.playSong('rockabye', { gain: 0.06 });
            sayHead('🎵 Balanço ligado!');
            if (b.mood === 'cry') setTimeout(() => { if (baby && baby.swingOn && baby.mood === 'cry') calm('calm'); }, 3500);
          } else { api.stopSong(); sayHead('Balanço desligado.'); }
        });
        break;
      case 'paci':
        go(() => {
          pl.doAct('reach');
          api.play('pop');
          b.paciUntil = performance.now() + 20000;
          setVis(b.paci, true);
          if (b.mood === 'cry') calm('calm'); else sayHead('🍼 Chupetinha!');
        });
        break;
      case 'diaper':
        go(() => {
          pl.doAct('shake');
          api.play('clean');
          sayHead(pickOne(['Eca! 💩 Fralda trocada! ✨', 'Pronto, fralda limpinha! ✨', 'Ufa! Que cheirinho! 🤢😂']));
          if (b.mood === 'cry') setTimeout(() => calm('calm'), 900);
        });
        break;
      case 'lullaby': {
        go(() => {
          api.sing('rockabye');
          if (b.mood === 'cry') setTimeout(() => { if (baby && baby.mood === 'cry') calm('sleep'); }, 3000);
          else setTimeout(() => { if (baby && baby.mood === 'calm') setMood('sleep'); }, 4000);
        });
        break;
      }
      case 'jessica': nurse(false); break;
      default: break;
    }
  }

  // ======================= pessoas =======================
  function npcAction(id, what) {
    const n = npcs[id];
    const pl = P();
    if (!n || !pl) return;
    switch (what) {
      case 'talk': faceKid(n); doNpc(n, 'wave', 1.2); say(n, pickOne(LINES[id])); api.play('tweet'); break;
      case 'hug':
        kidTo(n, () => {
          pl.doAct('hug');
          doNpc(n, 'hug', 2.4);
          api.play('purr');
          burstAt((pl.x + n.x) / 2, n.y - 200, ['💛', '💖', '✨'], 10);
          say(n, id === 'lucia' ? 'Que abraço gostoso! 💛' : 'Abraço de urso! 🐻');
          if (api.bumpStat) api.bumpStat('hugLucia'); // v5.13: medalha surpresa "Abraço de família"
        });
        break;
      case 'cake':
        kidTo(n, () => {
          doNpc(n, 'cake', 1.6);
          say(n, 'Toma um pedaço de bolo! 🍰');
          setTimeout(() => { pl.doAct('munch'); api.play('nham'); setTimeout(() => sayHead('Nham! Que bolo gostoso! 🍰'), 900); }, 900);
        });
        break;
      case 'dare': {
        faceKid(n);
        const d = pickOne(DARES.filter((x) => !dare || x.want !== dare.want));
        dare = { want: d.want, until: performance.now() + 40000 };
        doNpc(n, 'think', 1.4);
        say(n, d.ask, 4000);
        api.play('tweet');
        break;
      }
      case 'nose':
        kidTo(n, () => {
          doNpc(n, 'nose', 2.6, () => { say(n, 'Tá bom, devolvi! 😂'); pl.doAct('laugh'); api.play('laugh'); });
          say(n, 'Peguei seu nariz! 👃😜');
          pl.doAct('oops');
          api.play('pop');
        });
        break;
      case 'five':
        kidTo(n, () => {
          doNpc(n, 'five', 1.2);
          pl.doAct('wave');
          setTimeout(() => { api.play('pop'); burstAt((pl.x + n.x) / 2, n.y - 260, ['✋', '⭐', '✨'], 8); say(n, 'Toca aqui! ✋'); }, 350);
        });
        break;
      case 'hair':
        faceKid(n);
        say(n, 'Senta aqui que eu faço um penteado lindo! 💇‍♀️');
        setTimeout(() => api.openCloset('eu', { cat: 'cabelo' }).then(() => { if (active) say(n, pickOne(['Ficou linda! 😍', 'Arrasou! ✨', 'Que charme! 💛'])); }), 900);
        break;
      case 'selfie':
        kidTo(n, () => {
          doNpc(n, 'selfie', 2);
          pl.doAct('wave');
          setTimeout(() => {
            api.play('shutter');
            api.flash();
            say(n, 'Selfie! Ficou ótima! 🤳');
          }, 900);
        });
        break;
      case 'nurse': nurse(false); break;
      case 'tv': tv(); break;
      case 'dinner': dinner(); break;
      default: break;
    }
  }
  // ======================= jantar japonês (só na casa da Lúcia) =======================
  let dinnerBusy = false;
  async function dinner() {
    if (dinnerBusy) return;
    dinnerBusy = true;
    const m = npcs.marcio;
    const l = npcs.lucia;
    // o Márcio, implicante, já avisa que não vai pagar
    if (m) { faceKid(m); doNpc(m, 'think', 1.6); say(m, pickOne(['Comida japonesa? Eu é que não vou pagar, hein! 😜', 'Japonês de novo? Hoje eu não pago nem o shoyu! 😝'])); }
    api.play('tweet');
    await wait(2300);
    if (l) { faceKid(l); doNpc(l, 'wave', 1.2); say(l, pickOne(['Deixa, Márcio! Hoje é por minha conta! 😂', 'Pode escolher, querida: a Lúcia paga! 😄'])); }
    await wait(1600);
    const res = await openJapaBuilder(api);
    dinnerBusy = false;
    if (!res) { if (m) say(m, 'Ufa! Economizei! 😂'); return; }
    const s = api.state.stats;
    s.japa = (s.japa || 0) + 1;
    api.save();
    if (res.mode === 'hashi') {
      api.markNew('hashi');
      const r0 = await runHashi(api, res.dish, res.comp);
      const all = r0.caught >= r0.total;
      if (all) { s.hashiMaster = (s.hashiMaster || 0) + 1; api.save(); api.checkMedals(); }
      if (m) say(m, all ? 'Uau, mestre do hashi! Tá bom... o próximo eu pago! 😮' : 'Hahaha, deixou cair! Mas eu também deixo! 😝');
      return;
    }
    eatDinner(res.dish, res.comp);
  }
  function wait(ms) { return new Promise((res) => setTimeout(res, ms)); }
  // ela come na mesa da sala, de hashi
  function eatDinner(dish, comp) {
    const pl = P();
    if (!pl) return;
    const tx = X(LC.SALA, 520);
    pl.walkTo(tx, 450, () => {
      pl.face(1);
      // o prato fica do ladinho dela na mesa (para dar para ver o que ela montou)
      const ov = api.addOverlaySVG(`<g transform="translate(${tx + 96} 332) scale(.62)">${dishSVG(dish, comp)}</g>`, 349);
      sayHead('Itadakimasu! 🙏');
      api.play('nham');
      pl.doAct('munch', { dur: 6, tool: 'hashi', onEnd: () => ov.remove() });
      setTimeout(() => { if (pl.act === 'munch') { api.play('nham'); sayHead(pickOne(['Hmm! Que delícia! 😋', 'Nham nham! 🍣', 'Oishii! 😋'])); } }, 2600);
      setTimeout(() => { sayHead('Gochisousama! 🙏'); const mm = npcs.marcio; if (mm) say(mm, pickOne(['Tá bom, o próximo eu pago... talvez! 😜', 'Sobrou um pedacinho pra mim? 😋'])); }, 6300);
    });
  }

  // ver desenho na cama da Lúcia
  function tv() {
    const tvEl = api.svg.querySelector('[data-toy="tvL"]');
    if (tvEl) tvEl.classList.add('on');
    api.play('click');
    const l = npcs.lucia;
    if (l) {
      say(l, 'Vamos ver um desenho juntas! 📺');
      if (Math.floor(l.x / RW) !== LC.QL) { l.x = X(LC.QL, 40); l.y = 488; }
      l.path = { x: X(LC.QL, LUCIA_TV.x), y: LUCIA_TV.y, then: () => { l.dir = 1; } };
    }
    // ela deita na cama da Lúcia de olhos abertos, vendo o desenho (toque nela para levantar)
    const pl = P();
    if (!pl) return;
    const bx = X(LC.QL, 470);
    pl.walkTo(bx, 452, () => {
      pl.doAct('watch', { at: [X(LC.QL, 505), 352], s: 0.9, z: 380, stand: [bx, 452] });
      setTimeout(() => { if (pl.act === 'watch') sayHead(pickOne(['Que desenho legal! 📺', 'Hahaha! 😂', 'Olha o coelhinho! 🐰'])); }, 1500);
    });
  }

  // ======================= toques =======================
  function tap(target, cx, cy) {
    if (!here()) return false;
    const mq = target.closest && target.closest('.lc-mosq');
    if (mq) { swat(mq, cx, cy); return true; }
    const npcEl = target.closest && target.closest('.lc-npc');
    if (npcEl) { openMenu(npcEl.dataset.npc); return true; }
    if (target.closest && target.closest('.lc-swingwrap')) { openMenu('tomas'); return true; }
    return false;
  }
  const MENUS = {
    lucia: [['dinner', '🍣', 'Jantar'], ['hug', '🤗', 'Abraço'], ['cake', '🍰', 'Bolo'], ['tv', '📺', 'Ver TV'], ['talk', '💬', 'Conversar']],
    marcio: [['dare', '😜', 'Desafio'], ['nose', '👃', 'Nariz'], ['five', '✋', 'Toca aqui'], ['talk', '💬', 'Conversar']],
    jessica: [['hair', '💇‍♀️', 'Penteado'], ['selfie', '🤳', 'Selfie'], ['nurse', '🤱', 'Tomás'], ['talk', '💬', 'Conversar']],
    tomas: [['lullaby', '🎶', 'Ninar'], ['swing', '🎵', 'Balanço'], ['paci', '🍼', 'Chupeta'], ['diaper', '🧷', 'Fralda'], ['jessica', '🤱', 'Jéssica']],
  };
  function openMenu(who) {
    api.closeBubble();
    api.play('tap');
    const isBaby = who === 'tomas';
    const n = npcs[who];
    if (!isBaby && !n) return;
    if (isBaby && baby && baby.held) { api.toast('🤱 A Jéssica está com o Tomás no colo.', 2200); return; }
    // v5.8: se ela embrulhou um presente para esta pessoa, aparece "Presente" primeiro
    const hasGift = api.giftFor && api.giftFor(who);
    const items = (hasGift ? [['gift', '🎁', 'Presente']] : []).concat(MENUS[who]);
    const anchor = isBaby ? { x: baby.x, y: baby.y - 210 } : headOf(n);
    api.bubbleAt(items.map(([id, icon, label]) => ({ id, icon, label: id === 'swing' && baby && baby.swingOn ? 'Desligar' : label, nv: (id === 'dinner' && api.isNew('jantar')) || id === 'gift' })), anchor.x, anchor.y, (id) => {
      if (id === 'dinner') api.markNew('jantar');
      if (id === 'gift') { giveGift(who); return; }
      if (isBaby) babyAction(id); else npcAction(who, id);
    });
    if (n) { faceKid(n); n.talkUntil = 0; }
  }

  // entregar o presente embrulhado lá em casa
  function giveGift(who) {
    const n = npcs[who];
    const pl = P();
    const go = () => {
      if (pl) pl.doAct('wave');
      api.deliverGift(who).then((ok) => {
        if (!ok || !active) return;
        if (n) { doNpc(n, 'hug', 2.4); burstAt(n.x, n.y - 220, ['💛', '🎁', '✨'], 10); }
        else if (baby) burstAt(baby.x, baby.y - 160, ['💛', '🎁', '✨'], 10);
      });
    };
    if (n && pl) kidTo(n, go); else go();
  }

  // brinquedos dos cômodos (devolve true quando já tratou)
  function toy(name, t, cx, cy) {
    if (!here()) return false;
    const pt = api.clientToSvg(cx, cy);
    switch (name) {
      case 'koi': {
        const pond = t;
        pond.classList.add('feed');
        clearTimeout(pond.__ft);
        pond.__ft = setTimeout(() => pond.classList.remove('feed'), 4000);
        for (let i = 0; i < 6; i++) api.floatLabel('•', cx + (Math.random() - 0.5) * 50, cy + (Math.random() - 0.5) * 20);
        api.speechAt(pickOne(['As carpas vieram comer! 🐟', 'Olha a carpa laranja! 🐠', 'Glub glub! 🐟']), pt.x, pt.y - 30, 20);
        const s = api.state.stats;
        s.koi = (s.koi || 0) + 1;
        api.save();
        return false;
      }
      case 'interfone':
        t.classList.add('on');
        setTimeout(() => t.classList.remove('on'), 3000);
        api.speechAt('📞 Porteiro: Pode subir! A Lúcia está esperando! 😊', pt.x, pt.y - 40, 20);
        return false;
      case 'elevador':
        t.classList.add('on');
        setTimeout(() => t.classList.remove('on'), 2600);
        api.play('beep');
        api.elevator(LC.SALA);
        return true;
      case 'bikeL':
        api.toast('🚲 Para voltar de bike, toque em ✈️ Viajar!', 2600);
        return false;
      case 'lustre':
        t.classList.toggle('on');
        return false;
      case 'bolo':
        if (npcs.lucia) npcAction('lucia', 'cake');
        return true;
      case 'flores':
        api.floatLabel('Hmm, que cheirinho! 🌸', cx, cy - 20);
        return false;
      case 'tvL':
        if (t.classList.contains('on')) { t.classList.remove('on'); return false; }
        tv();
        return true;
      case 'pelucia1':
      case 'pelucia2':
        burstAt(pt.x, pt.y - 20, ['💖', '✨'], 6);
        api.floatLabel(name === 'pelucia1' ? 'Fofinho! 💖' : 'Ursinho! 🧸', cx, cy - 30);
        return false;
      case 'mobile':
        t.classList.toggle('on');
        if (t.classList.contains('on')) {
          api.playSong('rockabye', { gain: 0.06 });
          if (baby && baby.mood === 'cry') setTimeout(() => calm('calm'), 2500);
        } else api.stopSong();
        return false;
      case 'trocador':
        babyAction('diaper');
        return true;
      case 'banheira':
        api.floatLabel('A banheirinha do Tomás! 🛁', cx, cy - 30);
        return false;
      case 'berco':
        api.floatLabel('O berço do Tomás! 🌙', cx, cy - 30);
        return false;
      default: return false;
    }
  }

  // ações do balão dela neste cômodo
  function ctx(id) {
    switch (id) {
      case 'abraco': return npcAction('lucia', 'hug');
      case 'jantar': return dinner();
      case 'bolo': return npcAction('lucia', 'cake');
      case 'desafio': return npcAction('marcio', 'dare');
      case 'tv': return tv();
      case 'selfie': return npcAction('jessica', 'selfie');
      case 'penteado': return npcAction('jessica', 'hair');
      default: return babyAction(id);
    }
  }

  // o que ela fez pelo balão (desafio do Márcio e o Tomás reagindo)
  function kidDid(id) {
    if (!here()) return;
    const kind = id.startsWith('sing:') ? 'sing' : id;
    if (dare && dare.want === kind) {
      const m = npcs.marcio;
      dare = null;
      setTimeout(() => {
        if (!active) return;
        doNpc(m, 'laugh', 2);
        say(m, pickOne(['Tá bom, você ganhou! 🏆', 'Uau! Não acredito! 😮', 'Você é demais! Mas da próxima eu ganho! 😜']));
        api.play('reward');
        burstAt(m.x, m.y - 300, ['🏆', '⭐', '✨'], 10);
        const s = api.state.stats;
        s.dares = (s.dares || 0) + 1;
        api.save();
      }, kind === 'sing' ? 3500 : 1400);
    }
    const pl = P();
    if (!baby || !pl || Math.floor(pl.x / RW) !== SWING.room || baby.held) return;
    if (kind.startsWith('face:') || kind === 'acro' || kind === 'dance' || kind === 'snake') {
      setTimeout(() => { if (baby && !baby.held) { const was = baby.mood === 'cry'; calm('laugh'); if (!was) api.speechAt('Tomás: Hihihi! 😆', baby.x, baby.y - 190, 30); } }, 1200);
    } else if (kind === 'sing') {
      setTimeout(() => { if (baby && baby.mood === 'cry') calm('calm'); }, 3000);
    }
  }

  return { setup, teardown, start, stop, tap, toy, ctx, kidDid, babyAction, npcAction, get crying() { return !!(baby && baby.mood === 'cry'); } };
}

// onde a Lúcia fica vendo TV com ela (quarto da Lúcia)
const LUCIA_TV = { x: 190, y: 488 };
