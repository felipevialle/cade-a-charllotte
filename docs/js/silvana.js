// Casa da vó Silvana (Piratininga, Niterói): os moradores e o que dá para fazer com eles.
// Vó Silvana (chanel loiro curtinho, blusa verde de florzinhas) fica na sala; vô Camargo (o rei do churrasco) na churrasqueira;
// tio Lucas (cachos e barba ruivos, o "locutor" da família) perto da barraca de chá; tia Mari (pontas do cabelo azuis, colar de pentagrama) na piscina.
// O jeitinho de cada um: a vó serve a famosa "Torta Que Não Deu Certo" (torta de limão com o merengue meio derretido);
// a tia Mari fala muito inglês e faz poções de bruxinha num caldeirão; o tio Lucas tem os bordões "Calma aí que vou pegar
// um biricutico" e "Só mais 5 minutos de Marinha" (quando algo vai demorar).
// Também: a piscina (pular, nadar, trocar de boia, mergulhar) e a barraca de chá (v5.10: pedidos da família, em cha.js).
// As gatas vêm junto, mas não entram na área da piscina. O main.js entrega as ferramentas dele em `api`.
import { RW, ROOMS } from './art.js';
import { SV, SV_POOL } from './silvana-rooms.js';
import { runTeaStand } from './cha.js';

const r = (x, y, w, h, f, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''} fill="${f}" ${extra}/>`;
const c = (cx, cy, rad, f, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${f}" ${extra}/>`;
const e = (cx, cy, rx, ry, f, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const p = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const line = (d, col, w = 2, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const f1 = (v) => (Math.round(v * 10) / 10).toString();
const pickOne = (a) => a[Math.floor(Math.random() * a.length)];
const X = (room, lx) => room * RW + lx;

// onde cada um fica (coordenadas do cômodo; y = pés). Ninguém fica na frente de um esconderijo.
export const SV_NPC_SPOTS = {
  silvana: { room: SV.SALA, x: 700, y: 486, dir: -1 },
  camargo: { room: SV.CHURRAS, x: 150, y: 488, dir: 1 },
  lucas: { room: SV.CHURRAS, x: 1046, y: 490, dir: -1 },
  mari: { room: SV.PISCINA, x: 160, y: 488, dir: 1 },
};
const NPC_S = 0.78;
const NAME = { silvana: 'Vó Silvana', camargo: 'Vô Camargo', lucas: 'Tio Lucas', mari: 'Tia Mari' };

// ======================= desenhos =======================
const SKIN = '#F1C7A5';
const SKIN_SH = '#DDA886';
const LOOKS = {
  silvana: { shirt: '#4F9A6E', shirtSh: '#3F8A5E', pants: '#EFE7D8', shoes: '#C98B55', hair: '#EBD28E', hairSh: '#CDB067', hairHi: '#F8E8B8', eye: '#4A6A8A', lips: '#C96A6A', brow: '#B8995A' },
  camargo: { shirt: '#3F6FB2', collar: '#30599A', shorts: '#3E8C84', shoes: '#22324E', hair: '#CFD2D6', hairSh: '#A9ADB2', eye: '#4A3A2E', lips: '#B56A6A', brow: '#9EA2A6' },
  lucas: { shirt: '#232328', pants: '#3E5C8A', shoes: '#F2F2F2', hair: '#D89A40', hairSh: '#B87C2C', beard: '#C9873A', eye: '#4E6A3A', lips: '#C0706A', brow: '#B87C2C' },
  mari: { shirt: '#FFFFFF', stripes: '#1E1E22', pants: '#1E1E22', shoes: '#1E1E22', hair: '#1F1B1E', hairSh: '#151214', tips: '#2E86E0', eye: '#3B2A22', lips: '#A23A55', brow: '#1F1B1E' },
};

function hairBack(id, L) {
  if (id === 'silvana') return p('M-42 -330 C-52 -300 -50 -272 -42 -262 Q-26 -256 -12 -264 L12 -264 Q26 -256 42 -262 C50 -272 52 -300 42 -330 Z', L.hairSh);
  if (id === 'mari') {
    return p('M-42 -330 C-60 -282 -58 -214 -48 -178 Q-32 -170 -22 -186 L22 -186 Q32 -170 48 -178 C58 -214 60 -282 42 -330 Z', L.hairSh) +
      p('M-56 -220 C-55 -202 -52 -188 -48 -178 Q-32 -170 -22 -186 L22 -186 Q32 -170 48 -178 C52 -188 55 -202 56 -220 Q30 -210 0 -212 Q-30 -210 -56 -220 Z', L.tips);
  }
  if (id === 'lucas') return [[-38, -300], [38, -300], [-41, -316], [41, -316]].map(([x, y]) => c(x, y, 9, L.hairSh)).join('');
  return '';
}
function hairFront(id, L) {
  if (id === 'silvana') {
    // chanel loiro curtinho com franja de lado
    return p('M-39 -318 C-43 -358 -16 -368 4 -366 C30 -364 46 -348 41 -312 C36 -334 20 -344 -2 -342 C-16 -346 -30 -334 -39 -318 Z', L.hair) +
      p('M-40 -326 C-48 -300 -46 -276 -38 -264 L-30 -270 C-34 -290 -34 -306 -31 -326 Z', L.hair) + p('M40 -326 C48 -300 46 -276 38 -264 L30 -270 C34 -290 34 -306 31 -326 Z', L.hair) +
      p('M-34 -334 Q-8 -362 26 -344 Q6 -342 -10 -330 Q-22 -322 -33 -320 Z', L.hair) +
      line('M-20 -354 Q-2 -362 16 -356 M-36 -312 Q-38 -294 -36 -280', L.hairHi, 3, 'opacity=".8"');
  }
  if (id === 'camargo') {
    // grisalho, curtinho, com entradas
    return p('M-35 -318 C-38 -352 -20 -366 0 -364 C22 -364 38 -352 35 -318 C33 -330 28 -336 20 -338 C12 -346 -12 -346 -20 -338 C-28 -336 -33 -330 -35 -318 Z', L.hair) +
      p('M-35 -320 L-34 -302 L-29 -318 Z M35 -320 L34 -302 L29 -318 Z', L.hair) + line('M-12 -356 Q2 -362 16 -356', '#E6E8EA', 2.4, 'opacity=".8"');
  }
  if (id === 'lucas') {
    // cachos ruivos
    let s = p('M-37 -318 C-40 -356 -14 -370 4 -368 C30 -366 44 -350 38 -316 C32 -336 16 -344 -4 -342 C-20 -340 -32 -332 -37 -318 Z', L.hair);
    for (let k = 0; k <= 10; k++) {
      const a = Math.PI * (1.05 + k * 0.09);
      s += c(f1(Math.cos(a) * 34), f1(-330 + Math.sin(a) * 34), 9.5, k % 2 ? L.hair : L.hairSh);
    }
    s += c(-37, -318, 8, L.hair) + c(37, -318, 8, L.hairSh) +
      [[-20, -352], [0, -358], [20, -350], [-8, -344], [12, -342]].map(([x, y]) => c(x, y, 4, 'none', `stroke="${L.hairSh}" stroke-width="1.6" opacity=".7"`)).join('');
    return s;
  }
  // Mari: repartido no meio, mechas compridas com as pontas azuis
  return p('M-38 -320 C-40 -360 -14 -368 0 -362 C14 -368 40 -360 38 -320 C32 -340 14 -350 0 -346 C-14 -350 -32 -340 -38 -320 Z', L.hair) +
    p('M-38 -326 C-50 -290 -48 -240 -42 -200 L-30 -206 C-36 -246 -36 -290 -30 -326 Z', L.hair) + p('M38 -326 C50 -290 48 -240 42 -200 L30 -206 C36 -246 36 -290 30 -326 Z', L.hair) +
    p('M-46.5 -228 C-46 -216 -44 -207 -42 -200 L-30 -206 C-32 -212 -33 -220 -33.6 -230 Z', L.tips) + p('M46.5 -228 C46 -216 44 -207 42 -200 L30 -206 C32 -212 33 -220 33.6 -230 Z', L.tips) +
    line('M-4 -360 Q-16 -356 -28 -344 M4 -360 Q16 -356 28 -344', '#3A3438', 2, 'opacity=".7"');
}
function faceSVG(id, L) {
  const eyeO = [-13, 13].map((x) => c(x, -318, 4.4, L.eye) + c(x + 1.4, -319.4, 1.4, '#FFFFFF')).join('');
  const eyeC = line('M-19 -317 Q-13 -312 -7 -317 M7 -317 Q13 -312 19 -317', '#3B2A22', 2.4);
  const eyeH = line('M-19 -316 Q-13 -323 -7 -316 M7 -316 Q13 -323 19 -316', '#3B2A22', 2.4);
  const brows = line('M-21 -332 Q-13 -336 -6 -333 M6 -333 Q13 -336 21 -332', L.brow, id === 'camargo' || id === 'lucas' ? 3 : 2.4);
  let s = e(-33, -316, 6, 9, SKIN) + e(33, -316, 6, 9, SKIN) + e(0, -318, 33, 37, SKIN) + p('M18 -350 Q34 -336 33 -316 Q32 -296 22 -286 Q30 -316 18 -350 Z', SKIN_SH, 'opacity=".35"');
  if (id === 'camargo') s += line('M-14 -344 Q0 -348 14 -344', SKIN_SH, 1.4, 'opacity=".6"');
  s += `<g class="sv-eo">${eyeO}</g><g class="sv-ec" display="none">${eyeC}</g><g class="sv-eh" display="none">${eyeH}</g>${brows}`;
  s += line('M-2 -306 Q0 -302 3 -306', SKIN_SH, 2.4);
  s += e(-22, -300, 6.5, 4, '#FF9AAE', 'opacity=".3"') + e(22, -300, 6.5, 4, '#FF9AAE', 'opacity=".3"');
  if (id === 'lucas') {
    // barba ruiva cheia, bigode e alargadores nas orelhas
    s += p('M-34 -324 Q-38 -286 -16 -272 Q0 -264 16 -272 Q38 -286 34 -324 Q30 -302 18 -296 Q8 -300 0 -299 Q-8 -300 -18 -296 Q-30 -302 -34 -324 Z', L.beard);
    s += p('M-16 -298 Q0 -306 16 -298 Q8 -292 0 -294 Q-8 -292 -16 -298 Z', L.beard);
    s += c(-34, -306, 4, 'none', 'stroke="#2A2A2E" stroke-width="2.6"') + c(34, -306, 4, 'none', 'stroke="#2A2A2E" stroke-width="2.6"');
  }
  if (id === 'silvana') s += c(-34, -305, 2.6, '#F2C14E') + c(34, -305, 2.6, '#F2C14E');
  s += `<g class="sv-ms">${line('M-9 -292 Q0 -285 9 -292', L.lips, 2.8)}</g><g class="sv-mo" display="none">${p('M-9 -293 Q0 -280 9 -293 Q0 -291 -9 -293 Z', '#7A2E3C')}${p('M-7 -292.6 L7 -292.6 L6 -290 L-6 -290 Z', '#FFFFFF')}</g>`;
  // óculos: o do vô é fininho; o da tia Mari é grossão preto
  if (id === 'camargo') s += c(-13, -318, 10.5, 'none', 'stroke="#4A4A52" stroke-width="2"') + c(13, -318, 10.5, 'none', 'stroke="#4A4A52" stroke-width="2"') + line('M-2.5 -320 Q0 -322 2.5 -320 M-23.5 -320 L-33 -322 M23.5 -320 L33 -322', '#4A4A52', 2);
  if (id === 'mari') s += r(-27, -330, 24, 21, 'none', 5, 'stroke="#141414" stroke-width="4"') + r(3, -330, 24, 21, 'none', 5, 'stroke="#141414" stroke-width="4"') + line('M-3 -322 L3 -322 M-27 -322 L-33 -324 M27 -322 L33 -324', '#141414', 3.4);
  return s;
}
// pentagrama prateado (estrela de 5 pontas desenhada com linhas, dentro de um círculo)
function pentagram(cx, cy, rad) {
  const pt = (k) => { const a = ((-90 + k * 72) * Math.PI) / 180; return `${f1(cx + Math.cos(a) * rad)} ${f1(cy + Math.sin(a) * rad)}`; };
  return c(cx, cy, rad + 1.6, '#F4F6F8', 'stroke="#9AA2AC" stroke-width="1.6"') + p(`M${pt(0)} L${pt(2)} L${pt(4)} L${pt(1)} L${pt(3)} Z`, 'none', 'stroke="#7E8792" stroke-width="1.3"');
}
function torsoSVG(id, L) {
  const T = 'M-38 -264 Q-44 -262 -44 -250 L-38 -150 L38 -150 L44 -250 Q44 -262 38 -264 Z';
  let s = r(-9, -286, 18, 26, SKIN) + p(T, L.shirt);
  if (id === 'silvana') {
    // blusa verde de florzinhas, decote em V
    [[-26, -240], [2, -250], [24, -232], [-14, -210], [16, -200], [-28, -180], [4, -172], [28, -168], [-6, -226], [30, -258]].forEach(([x, y], i) => {
      const col = ['#FFFFFF', '#F7D35A', '#F49AC6'][i % 3];
      s += [0, 72, 144, 216, 288].map((a) => c(f1(x + Math.cos((a * Math.PI) / 180) * 3.4), f1(y + Math.sin((a * Math.PI) / 180) * 3.4), 2.4, col)).join('') + c(x, y, 1.6, '#E0A030');
    });
    s += p('M-13 -264 L0 -242 L13 -264 Z', SKIN) + line('M-13 -264 L0 -242 L13 -264', L.shirtSh, 2);
  } else if (id === 'camargo') {
    // camisa polo azul: golinha e botões
    s += e(0, -262, 12, 5, SKIN) + p('M-14 -266 L-2 -256 L-6 -246 L-20 -258 Z', L.collar) + p('M14 -266 L2 -256 L6 -246 L20 -258 Z', L.collar) +
      line('M0 -256 L0 -226', L.collar, 2) + c(0, -246, 1.8, '#FFFFFF') + c(0, -234, 1.8, '#FFFFFF');
  } else if (id === 'lucas') {
    // camiseta preta com um microfone desenhado
    s += e(0, -262, 12, 5, SKIN) + line('M-12 -262 Q0 -254 12 -262', '#3A3A40', 2.6) +
      c(0, -220, 10, '#EDEDED') + line('M-6 -224 L6 -224 M-7 -218 L7 -218 M0 -229 L0 -211', '#B5B5BA', 1.2) + r(-3.5, -210, 7, 24, '#EDEDED', 3) +
      line('M-13 -222 Q-13 -204 0 -204 Q13 -204 13 -222', '#EDEDED', 2.2) +
      ['#FF5C7A', '#FFD23F', '#5DADE2'].map((col, i) => line(`M${-24 + i * 5} -236 q-4 6 0 12`, col, 2) + line(`M${24 - i * 5} -236 q4 6 0 12`, col, 2)).join('');
  } else {
    // blusa branca de listras pretas e o colar de pentagrama
    for (let y = -252; y < -152; y += 12) { const hw = 43 - ((y + 252) / 100) * 6; s += line(`M${f1(-hw)} ${y} L${f1(hw)} ${y}`, L.stripes, 3); }
    s += e(0, -262, 12, 5, SKIN) + line('M-12 -262 Q0 -254 12 -262', '#DDDDDD', 2);
    s += line('M-11 -262 Q-8 -244 0 -239 Q8 -244 11 -262', '#C9CED6', 1.4) + pentagram(0, -230, 7);
  }
  s += p('M24 -262 Q44 -262 44 -250 L38 -150 L24 -150 Q30 -200 24 -262 Z', '#000', 'opacity=".07"');
  return s;
}
function legSVG(id, L, sign) {
  let inner;
  if (id === 'camargo') {
    // bermuda, perna de fora e chinelo
    inner = r(-9, 40, 18, 106, SKIN, 8) + r(-13, 0, 26, 60, L.shorts, 9) + line('M-10 54 L10 54', '#2F7068', 2, 'opacity=".6"') +
      e(sign * 3, 149, 15, 4.6, L.shoes) + line(`M${sign * 3 - 6} 147 L${sign * 3} 140 L${sign * 3 + 6} 147`, '#E6E6E6', 2);
  } else inner = r(-12, 0, 24, 146, L.pants, 10) + e(sign * 3, 148, 16, 8, L.shoes) + (id === 'lucas' ? line('M-7 40 L-5 120', '#33507E', 1.4, 'opacity=".6"') : '');
  return `<g transform="translate(${sign * 14} -152)"><g class="${sign < 0 ? 'sv-legL' : 'sv-legR'}">${inner}</g></g>`;
}
function armSVG(id, L, side, extra = '') {
  // tatuagens da tia Mari (um raminho num braço, estrelinhas no outro)
  const tat = id !== 'mari' ? '' : side < 0
    ? line('M-2 50 Q4 60 -1 70 Q-6 80 0 90', '#2E3A4A', 1.6) + e(3, 58, 3, 1.6, '#2E3A4A', 'transform="rotate(30 3 58)"') + e(-4, 74, 3, 1.6, '#2E3A4A', 'transform="rotate(-30 -4 74)"')
    : p('M0 56 L2 61 L7 61 L3 64 L4 69 L0 66 L-4 69 L-3 64 L-7 61 L-2 61 Z', 'none', 'stroke="#2E3A4A" stroke-width="1.3"') + c(-2, 80, 1.6, '#2E3A4A') + c(3, 86, 1.2, '#2E3A4A');
  const sleeve = r(-11, -8, 22, id === 'silvana' ? 46 : 40, L.shirt, 10) + (id === 'mari' ? line('M-10 10 L10 10 M-10 22 L10 22', L.stripes, 3) : '');
  return `<g transform="translate(${side * 40} -254)"><g class="${side < 0 ? 'sv-armL' : 'sv-armR'}">${r(-9, -4, 18, 104, SKIN, 9)}${tat}${sleeve}${c(0, 104, 10.5, SKIN)}${extra}</g></g>`;
}
// coisas na mão: o pegador do vô e o microfone do tio Lucas
const TONGS = `<g class="sv-tool" display="none">${line('M-3 100 L-9 150 M3 100 L-1 150', '#9AA1A8', 3.4)}${r(-6, 96, 12, 14, '#2A2A2E', 4)}</g>`;
const MIC = `<g class="sv-tool" display="none">${r(-4.5, 96, 9, 30, '#2A2A2E', 3)}${c(0, 130, 9, '#6A6E74')}${line('M-6 126 L6 126 M-7 131 L7 131 M-5 136 L5 136', '#3A3E44', 1.4)}</g>`;
// a Torta Que Não Deu Certo da vó: torta de limão com merengue. Quase sempre o merengue derrete e escorre (e ela fica balançando);
// de vez em quando "dá certo" e o merengue fica em pé, com os biquinhos tostados. Desenhada "nivelada", com o prato em cima da mão.
const PIE_Y = 95;
function pieSVG(ok) {
  const Y = PIE_Y;
  let s = e(0, Y + 2, 36, 7, '#FFFFFF', 'stroke="#D6D0C6" stroke-width="1.6"');
  if (!ok) s += e(17, Y + 1, 15, 3.6, '#F5D53F');
  // massa e recheio de limão
  s += p(`M-27 ${Y - 7} L27 ${Y - 7} L24 ${Y} L-24 ${Y} Z`, '#D9A45A') + line(`M-25 ${Y - 3.5} L25 ${Y - 3.5}`, '#C08A40', 1.2, 'opacity=".6"');
  s += r(-27, Y - 15, 54, 8, '#F5D53F') + e(0, Y - 15, 27, 5, '#F8E27A');
  const top = Y - 15;
  if (ok) {
    // merengue em pé, com os biquinhos tostados
    [[-17, 1], [-6, -2], [6, -1], [17, 1], [0, 3]].forEach(([x, dy]) => {
      s += p(`M${x - 9} ${top + 1} Q${x - 8} ${top - 6 + dy} ${x} ${top - 13 + dy} Q${x + 8} ${top - 6 + dy} ${x + 9} ${top + 1} Z`, '#FFF6E4', 'stroke="#EADFC8" stroke-width="1"') + c(x, top - 12 + dy, 2.2, '#E2A85E');
    });
  } else {
    // merengue derretendo: escorregou de lado, escorre pela borda e a torta toda balança
    s += `<g class="sv-jig"><g transform="translate(3 0)">${p(`M-27 ${top} Q-28 ${top - 6} -14 ${top - 7} Q0 ${top - 10} 12 ${top - 7} Q28 ${top - 6} 26 ${top} Q20 ${top + 3} 11 ${top + 1.5} Q0 ${top + 3.5} -10 ${top + 1.5} Q-20 ${top + 3} -27 ${top} Z`, '#FFF6E4', 'stroke="#EADFC8" stroke-width="1"')}` +
      [[-20, 8], [3, 6], [21, 10]].map(([x, h]) => `<g class="sv-drip">${p(`M${x - 3} ${top} L${x + 3} ${top} L${x + 3} ${top + h - 3} Q${x + 3} ${top + h + 1} ${x} ${top + h + 1} Q${x - 3} ${top + h + 1} ${x - 3} ${top + h - 3} Z`, '#FFF6E4')}</g>`).join('') +
      c(-8, top - 5, 2, '#E2A85E', 'opacity=".7"') + c(9, top - 5, 1.6, '#E2A85E', 'opacity=".7"') + '</g></g>';
  }
  return s;
}
// a vó serve com o braço esticado (rotate -46): a torta gira de volta para ficar reta
const PIE = `<g class="sv-tool" display="none"><g transform="rotate(46 0 104)"><g class="sv-pie-ok" display="none">${pieSVG(true)}</g><g class="sv-pie-melt">${pieSVG(false)}</g></g></g>`;
// a varinha da tia Mari (para as poções)
const WAND = `<g class="sv-tool" display="none">${line('M0 98 L0 150', '#2A2230', 4)}${line('M0 140 L0 150', '#F4F6F8', 4)}` +
  `${p('M0 148 L4 157 L14 158 L6 164 L9 174 L0 168 L-9 174 L-6 164 L-14 158 L-4 157 Z', '#F2C14E', 'stroke="#D9A23A" stroke-width="1.2" transform="translate(0 4)"')}</g>`;
export function svAdultSVG(id) {
  const L = LOOKS[id];
  const tool = { camargo: TONGS, lucas: MIC, silvana: PIE, mari: WAND }[id] || '';
  return `<g class="sv-body">
    ${e(0, 2, 44, 9, '#000', 'opacity=".13"')}
    <g class="sv-rig">
      <g class="sv-hairb">${hairBack(id, L)}</g>
      ${legSVG(id, L, -1)}${legSVG(id, L, 1)}
      ${torsoSVG(id, L)}
      <g class="sv-head">${faceSVG(id, L)}${hairFront(id, L)}</g>
      ${armSVG(id, L, -1)}${armSVG(id, L, 1, tool)}
    </g>
    <rect class="sv-hit" x="-50" y="-372" width="100" height="374" fill="#fff" fill-opacity="0"/>
  </g>`;
}

// retrato (cabeça e ombros) para cartinhas e listas: viewBox="-62 -384 124 132"
export function svPortrait(id) {
  const L = LOOKS[id];
  return `<g>${hairBack(id, L)}${p('M-44 -250 Q-44 -264 -30 -266 L30 -266 Q44 -264 44 -250 L44 -240 L-44 -240 Z', L.shirt)}${r(-9, -286, 18, 24, SKIN)}${faceSVG(id, L)}${hairFront(id, L)}</g>`;
}

// ======================= falas =======================
const LINES = {
  silvana: ['Que saudade, meu amor! 💚', 'Entra, a casa é sua! 🏡', 'Você cresceu tanto! 😍', 'Já viu os lírios da mesa? Estão lindos! 🌺', 'Bebe água, que hoje está calor! 💧',
    'Vem cá me dar um cheiro! 😘', 'Hoje eu acho que a torta vai dar certo... será? 🍋', 'Monta a barraca de chá para a vovó? ☕', 'Passa protetor antes da piscina, tá? ☀️'],
  camargo: ['O churrasco já vai sair! 🔥', 'Quer um queijinho coalho? 🧀', 'Cuidado na piscina, hein! 🏊', 'Quem quer pão de alho? 🥖',
    'Olha a linguicinha saindo! 😋', 'O segredo do churrasco é paciência... e sal grosso! 🧂', 'Ninguém faz churrasco igual ao vovô, hein! 👑', 'Ajuda o vovô a virar a carne? De longe, tá? 🍖'],
  lucas: ['E aí, sobrinha! Toca aqui! ✋', 'Calma aí que vou pegar um biricutico! 😄', 'Piscina? Já vou! Só mais 5 minutos de Marinha! ⏳',
    'Essa casa fica mais animada com você aqui! 🎶', 'Psiu... daqui a pouco eu pego o microfone! 🎤',
    'Atenção, atenção! Notícia urgente: a sobrinha chegou! 🎤', 'Alguém viu meu biricutico? Estava aqui agorinha! 😅',
    'O programa de hoje da rádio é em sua homenagem! 📻', 'Quem quer ser a minha ajudante na rádio? 🎙️'],
  // a tia Mari fala muito inglês (e quase sempre traduz logo depois)
  mari: ['Hi, sweetie! Oi, fofa! Que bom te ver! 💙', 'Do you like my necklace? É uma estrela! ⭐', 'Let\'s swim? Vamos nadar? 🏊',
    'I love your outfit! Amei a sua roupa! ✨', 'Hmm... I smell magic! Vamos fazer uma poção? 🧪', 'Good morning, little witch! Bom dia, bruxinha! 🔮',
    'Look, a rainbow! Olha, um arco-íris! 🌈', 'Bubble, bubble! Borbulha, borbulha! 🫧', 'You are so smart! Você é muito esperta! 💙', 'Let\'s make a wish! Vamos fazer um pedido? ⭐'],
};
const MENUS = {
  silvana: [['torta', '🥧', 'Torta'], ['hug', '🤗', 'Abraço'], ['regar', '🌿', 'Plantas'], ['talk', '💬', 'Conversar']],
  camargo: [['churrasco', '🔥', 'Churrasco'], ['hug', '🤗', 'Abraço'], ['talk', '💬', 'Conversar']],
  lucas: [['mic', '📻', 'Rádio'], ['five', '✋', 'Toca aqui'], ['hug', '🤗', 'Abraço'], ['talk', '💬', 'Conversar']],
  mari: [['pocao', '🧪', 'Poção'], ['nadar', '🏊', 'Nadar'], ['hug', '🤗', 'Abraço'], ['talk', '💬', 'Conversar']],
};

// torta da vó: o que ela diz e o que a criança acha
const PIE_SAY = {
  melt: ['Fiz a famosa Torta Que Não Deu Certo! 🍋 O merengue derreteu de novo... 😅', 'Torta de limão da vovó! Está meio molinha... come de colher! 🥄',
    'Por isso ela se chama Torta Que Não Deu Certo! 😂 Mas o gosto é ótimo! 🍋'],
  ok: ['Olha só! Hoje a Torta Que Não Deu Certo... deu certo! 🎉', 'Milagre! O merengue ficou em pé! 🍋✨'],
};
const PIE_KID = {
  melt: ['Hmm! Molinha, mas é a melhor do mundo! 😋', 'Que delícia, vó! Torta de limão de colher! 🍋'],
  ok: ['Hmm! Que torta linda, vó! 😋', 'Deu certo e está uma delícia! 🍋'],
};
// na mão dela: uma fatia em pé (deu certo) ou uma colherada molinha (não deu)
const PIE_SLICE = '<g transform="translate(-2 -4)">' + e(0, 8, 11, 2.6, '#FFFFFF', 'stroke="#D6D0C6" stroke-width="1"') + r(-9, 3, 18, 4.6, '#D9A45A', 1) + r(-9, -3, 18, 6.4, '#F7DC5A') +
  p('M-9 -3 Q-8 -10 -4 -14 Q-2 -8 0 -5 Q3 -12 5 -15 Q8 -9 9 -3 Z', '#FFF8EC', 'stroke="#EADFC8" stroke-width=".8"') + c(-4, -13.6, 1.4, '#E2A85E') + c(5, -14.6, 1.4, '#E2A85E') + '</g>';
const PIE_SPOON = '<g transform="translate(-2 0)">' + line('M0 10 L0 -12', '#B9C0C8', 2.4) + e(0, -16, 6.4, 4, '#D9DEE4') + e(0, -18, 5.4, 3, '#F7DC5A') +
  p('M-4.6 -19 Q0 -24 4.6 -19 Q2 -17 0 -16.4 Q-2 -17 -4.6 -19 Z', '#FFF8EC') + p('M3 -18 Q5.4 -15 4.4 -11 Q3.4 -10 2.8 -13 Z', '#FFF8EC') + '</g>';

// poções da tia Mari: dois ingredientes no caldeirão, mexe, "Abracadabra!" e a magia pega nela
const INGREDIENTS = [
  { id: 'estrela', icon: '⭐', label: 'Pó de estrela', col: '#F2C14E' },
  { id: 'flor', icon: '🌸', label: 'Pétala', col: '#F27BB4' },
  { id: 'folha', icon: '🍃', label: 'Folha mágica', col: '#4CC26A' },
  { id: 'amora', icon: '🫐', label: 'Amora', col: '#7A4AC2' },
  { id: 'concha', icon: '🐚', label: 'Concha', col: '#2FB8E0' },
  { id: 'pena', icon: '🪶', label: 'Pena de coruja', col: '#A98BE8' },
];
// o primeiro ingrediente decide a poção
const POTIONS = {
  estrela: { en: 'Twinkle Potion', pt: 'Poção do Brilho', fx: ['✨', '⭐', '🌟'], act: 'twirl', kid: 'Eu estou brilhando! ✨' },
  flor: { en: 'Flower Potion', pt: 'Poção do Jardim', fx: ['🌸', '🌷', '🦋'], act: 'twirl', kid: 'Nasceram flores em mim! 🌸' },
  folha: { en: 'Dancing Potion', pt: 'Poção da Dança', fx: ['🍃', '🎶', '💃'], act: 'dance', kid: 'Não consigo parar de dançar! 💃' },
  amora: { en: 'Giggle Potion', pt: 'Poção da Risada', fx: ['😂', '🫐', '🎈'], act: 'laugh', kid: 'Hahaha! Que cócegas! 😂' },
  concha: { en: 'Mermaid Potion', pt: 'Poção da Sereia', fx: ['🫧', '🐚', '🐠'], act: 'twirl', kid: 'Virei uma sereia! 🐠' },
  pena: { en: 'Flying Potion', pt: 'Poção do Voo', fx: ['🪶', '☁️', '🦉'], act: 'jump', kid: 'Eu voei! Quase toquei nas nuvens! ☁️' },
};
const BREW_START = '#8ED8C6';
const mixCol = (a, b) => `#${[1, 3, 5].map((i) => Math.round((parseInt(a.substr(i, 2), 16) + parseInt(b.substr(i, 2), 16)) / 2).toString(16).padStart(2, '0')).join('')}`;
const shuffle = (a) => a.map((v) => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map((v) => v[1]);
// caldeirão (pés no chão em 0,0)
function cauldronSVG(col) {
  return e(0, 2, 40, 7, '#000', 'opacity=".15"') +
    [-24, 0, 24].map((x) => r(x - 4, -10, 8, 12, '#1E1B22', 2)).join('') +
    e(-10, -60, 26, 12, col, 'class="sv-glow"') +
    p('M-36 -50 Q-42 -14 -16 -6 L16 -6 Q42 -14 36 -50 Z', '#26232B') +
    line('M-28 -42 Q-30 -22 -16 -14', '#4A4652', 3, 'opacity=".8"') +
    e(0, -51, 40, 8.5, '#3A3640') + e(0, -52, 33, 5.6, col) +
    [[-14, 0], [6, 0.5], [18, 1]].map(([x, d]) => c(x, -54, 3.4, col, `class="sv-bub" style="animation-delay:${d}s" stroke="#FFFFFF" stroke-opacity=".5"`)).join('');
}

// piscina (coordenadas do cômodo da piscina)
const PO = SV_POOL;
const poolX = (y) => { const k = (y - PO.yb) / (PO.yf - PO.yb); return [PO.xb0 + (PO.xf0 - PO.xb0) * k, PO.xb1 + (PO.xf1 - PO.xb1) * k]; };
const inPool = (lx, ly) => { if (ly < PO.yb + 10 || ly > PO.yf + 6) return false; const [a, b] = poolX(Math.min(ly, PO.yf)); return lx > a && lx < b; };
const SWIM_S = 0.8;
const SWIM_DROP = 72; // pés ficam 72 abaixo da linha d'água
const FLOATS = [null, 'verde', 'listrada'];
const FLOAT_SAY = ['Sem boia!', 'Boia verde! 🛟', 'Boia de listrinhas! 💙'];
function floatFront(kind, x, y) {
  if (!kind) return '';
  const ring = kind === 'verde' ? '#2FB463' : '#FFFFFF';
  let s = p(`M${x - 40} ${y} Q${x - 40} ${y + 18} ${x} ${y + 18} Q${x + 40} ${y + 18} ${x + 40} ${y} Q${x + 30} ${y + 8} ${x} ${y + 8} Q${x - 30} ${y + 8} ${x - 40} ${y} Z`, ring, 'stroke="rgba(0,0,0,.08)" stroke-width="1.5"');
  if (kind === 'listrada') [-26, -9, 9, 26].forEach((dx) => { s += r(f1(x + dx - 4), f1(y + 8 - Math.abs(dx) * 0.12), 8, 8, '#2D5DA1', 2); });
  else s += p(`M${x - 30} ${y + 6} Q${x - 18} ${y + 14} ${x} ${y + 14}`, 'none', 'stroke="#7FE0A2" stroke-width="3" stroke-linecap="round"');
  return s;
}
// chazinho na mão (taça de pé preto com chá de amora)
const TEA_TOOL = '<g transform="translate(-2 -6)">' +
  e(0, 10, 6, 2, '#1E1E22') + line('M0 9 L0 -2', '#1E1E22', 2) + p('M-7 -14 Q-7 -2 0 -2 Q7 -2 7 -14 Z', '#C2458A', 'opacity=".9"') +
  p('M-8 -22 Q-9 -2 0 -2 Q9 -2 8 -22 Z', '#EAF4F7', 'opacity=".4" stroke="#B9CDD6" stroke-width="1"') + '</g>';
const CHEESE_TOOL = '<g transform="translate(-2 0)">' + line('M0 10 L0 -30', '#C9A06A', 2.2) + r(-6, -28, 12, 18, '#F4E2B0', 2) +
  line('M-6 -22 L6 -24 M-6 -16 L6 -18', '#B5762E', 2) + '</g>';

// ---------- susto do vô Camargo (v5.10): o fantasma de lençol e o caranguejo da vela colada ----------
// o lençol cobre o vô inteiro, mas os óculos fininhos dele ficam por cima e o chinelo aparece embaixo
const SHEET = 'M0 -362 C-34 -362 -50 -338 -50 -300 L-52 -246 Q-84 -238 -100 -206 Q-96 -194 -84 -200 Q-70 -212 -56 -214 L-64 -56 Q-51 -44 -38 -56 Q-26 -44 -13 -56 Q0 -44 13 -56 Q26 -44 38 -56 Q51 -44 64 -56 L56 -214 Q70 -212 84 -200 Q96 -194 100 -206 Q84 -238 52 -246 L50 -300 C50 -338 34 -362 0 -362 Z';
// separado em pernas e lençol porque o pinball do sótão (5.11) usa o mesmo fantasma, com o lençol voando sozinho
const ghostFoot = (x) => r(x - 7, -66, 14, 60, SKIN, 6) + e(x + 5, -4, 20, 5.5, LOOKS.camargo.shoes) + e(x + 17, -9, 6, 4.2, SKIN) + line(`M${x - 2} -6 L${x + 9} -13 L${x + 17} -7`, '#7FA3D9', 2.6);
export const ghostFeetSVG = () => ghostFoot(-20) + ghostFoot(20);
export function ghostSheetSVG() {
  const GL = '#4A4A52';
  return e(0, -210, 124, 174, '#FFFFFF', 'opacity=".16"')
    + p(SHEET, '#FFFFFF', 'stroke="#CFCBE0" stroke-width="3" stroke-linejoin="round"')
    + line('M-28 -236 Q-24 -150 -36 -66 M0 -246 Q5 -150 -2 -62 M28 -236 Q24 -150 36 -66', '#E4E0EE', 3)
    + e(-13, -318, 6.5, 8, '#2B2436') + e(13, -318, 6.5, 8, '#2B2436') + e(0, -289, 7, 9, '#2B2436')
    + c(-13, -318, 10.5, 'none', `stroke="${GL}" stroke-width="2"`) + c(13, -318, 10.5, 'none', `stroke="${GL}" stroke-width="2"`)
    + line('M-2.5 -320 Q0 -322 2.5 -320 M-23.5 -320 L-41 -325 M23.5 -320 L41 -325', GL, 2);
}
function ghostSVG() {
  return `<g class="gh-feet">${ghostFeetSVG()}</g><g class="gh-sheet">${ghostSheetSVG()}</g>`;
}
// o caranguejo anda de lado, com a vela colada nas costas (a cera escorrendo e a chaminha tremendo)
const crabLeg = ([sd, k]) => line(`M${sd * 20} ${-10 + k * 6} Q${sd * 38} ${-18 + k * 6} ${sd * 44} ${-1 + k * 5}`, '#C2411F', 4.2);
function crabSVG() {
  const claw = (sd) => line(`M${sd * 22} -16 Q${sd * 36} -24 ${sd * 40} -38`, '#D9502A', 5.5)
    + p(`M${sd * 40} -36 Q${sd * 55} -46 ${sd * 46} -61 Q${sd * 41} -50 ${sd * 35} -54 Q${sd * 33} -44 ${sd * 40} -36 Z`, '#E4572E');
  const eye = (sd) => line(`M${sd * 8} -22 L${sd * 10} -34`, '#C2411F', 3) + c(sd * 10, -37, 4.8, '#FFFFFF') + c(sd * 10.8, -37.4, 2.3, '#1E1A22');
  return '<circle class="cr-glow" cx="0" cy="-84" r="84" fill="url(#svCandleGlow)" pointer-events="none"/>'
    + r(-6.5, -72, 13, 50, '#FFF4D6', 3, 'stroke="#E3D3A6" stroke-width="1.5"') + p('M-6.5 -66 Q-6.5 -56 -3.5 -55 Q-1 -60 0 -66 Z', '#FFFBEA') + line('M0 -72 L0 -77', '#3A2E24', 1.6)
    + `<g class="cr-flame" transform="translate(0 -77)">${p('M0 -18 Q9 -7 6 0 Q0 4 -6 0 Q-9 -7 0 -18 Z', '#FFB52E')}${p('M0 -10 Q4 -4 2.4 0 Q0 2 -2.4 0 Q-4 -4 0 -10 Z', '#FFF2A8')}</g>`
    + `<g class="cr-la">${[[-1, 0], [-1, 2], [1, 1]].map(crabLeg).join('')}</g><g class="cr-lb">${[[1, 0], [1, 2], [-1, 1]].map(crabLeg).join('')}</g>`
    + claw(-1) + claw(1) + e(0, -12, 32, 18, '#E4572E') + e(0, -18, 22, 8, '#F2875F', 'opacity=".7"')
    + eye(-1) + eye(1) + line('M-6 -6 Q0 -1 6 -6', '#9E2F16', 2);
}
const GLOW_DEF = '<defs><radialGradient id="svCandleGlow"><stop offset="0" stop-color="#FFE08A" stop-opacity=".6"/><stop offset="1" stop-color="#FFE08A" stop-opacity="0"/></radialGradient></defs>';

export function initSilvana(api) {
  const P = () => api.player();
  const G = () => api.G;
  const here = () => G().loc === 'silvana';
  const layer = () => api.actorsLayer();
  const roomOf = (x) => Math.floor(x / RW);
  const sayHead = (txt) => { const h = api.headClient(); api.floatLabel(txt, h.x, h.y); };
  const sayAt = (txt, x, y) => { const pt = api.svgToClient(x, y); api.floatLabel(txt, pt.x, pt.y); };
  const burstAt = (x, y, chars, n = 10) => { const pt = api.svgToClient(x, y); api.burst(pt.x, pt.y, chars, n); };
  const st = () => { api.state.silvana = api.state.silvana || {}; return api.state.silvana; };

  let active = false;
  let raf = 0;
  let npcs = {};
  let swim = null; // { ov, x, yw, tx, tyw, float, then }
  let brew = null; // caldeirão da tia Mari: { el, x, y, picks, col, timer, busy }
  let radioEl = null; // faixa da Rádio Biricutico FM (v5.10)
  let radioT = [];
  let autoT = 0;
  let radioLast = 0;
  let teaNext = null; // quem a rádio chamou para a barraca (vem primeiro na fila)
  let autoN = 0; // anúncios sozinhos nesta visita (a cada 3, uma vinheta gravada pela família)
  let radioGen = 0;
  let ghost = null; // susto do vô (v5.10): { room, x, cx, y, dir, t0, revealed, timers, crab, ... }
  let ghostT = 0;
  let armedAt = 0;

  // ======================= montagem =======================
  function setup() {
    teardown();
    if (!here()) return;
    active = true;
    Object.entries(SV_NPC_SPOTS).forEach(([id, sp]) => {
      layer().insertAdjacentHTML('beforeend', `<g class="sv-npc" data-npc="${id}"><g class="sv-pos">${svAdultSVG(id)}</g></g>`);
      const el = layer().lastElementChild;
      const q = (s) => el.querySelector(s);
      npcs[id] = {
        id, el, pos: q('.sv-pos'), x: X(sp.room, sp.x), y: sp.y, dir: sp.dir, home: { x: X(sp.room, sp.x), y: sp.y, dir: sp.dir },
        parts: { rig: q('.sv-rig'), head: q('.sv-head'), hairb: q('.sv-hairb'), armL: q('.sv-armL'), armR: q('.sv-armR'), legL: q('.sv-legL'), legR: q('.sv-legR'),
          eo: q('.sv-eo'), ec: q('.sv-ec'), eh: q('.sv-eh'), ms: q('.sv-ms'), mo: q('.sv-mo'), tool: q('.sv-tool') },
        act: null, actUntil: 0, talkUntil: 0, path: null, ph: Math.random() * 6,
      };
    });
    start();
    // a rádio do tio Lucas entra no ar sozinha mais ou menos a cada 2 minutos (um anúncio curtinho que chama um cliente para a barraca)
    autoT = setTimeout(autoRadio, Math.max(25000, 120000 - (Date.now() - radioLast)));
    // o susto do vô fica de olho: depois da foto do dia, ele aparece uma vez
    armedAt = Date.now();
    ghostT = setTimeout(ghostLoop, 8000);
  }
  function teardown() {
    active = false;
    cancelAnimationFrame(raf);
    clearTimeout(ghostT);
    endGhost(true);
    Object.values(npcs).forEach((n) => n.el.remove());
    npcs = {};
    if (swim) { swim.ov.remove(); swim = null; }
    if (brew) { clearTimeout(brew.timer); brew.el.remove(); brew = null; }
    clearTimeout(autoT);
    radioGen += 1;
    endRadio();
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
    ghostTick(now);
    raf = requestAnimationFrame(tick);
  }
  function setVis(node, on) { if (node) node.setAttribute('display', on ? 'inline' : 'none'); }
  function poseNpc(n, t, now) {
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
    let tool = false;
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
      case 'hug': armL = -50; armR = 50; eyes = 'c'; head = 8; rr = Math.sin(t * 3) * 3; break;
      case 'five': armR = -160; eyes = 'h'; mouth = 'o'; break;
      case 'laugh': ry = -Math.abs(Math.sin(t * 14)) * 3; armL = -30; armR = 30; eyes = 'h'; mouth = (t * 7) % 1 < 0.5 ? 'o' : 's'; head = -5; break;
      case 'point': armR = -78; eyes = 'h'; head = 5; break;
      case 'cheer': armL = 150 + Math.sin(t * 9) * 10; armR = -150 - Math.sin(t * 9) * 10; eyes = 'h'; mouth = 'o'; ry = -Math.abs(Math.sin(t * 9)) * 4; break;
      // o vô virando a carne com o pegador
      case 'grill': armR = 58 + Math.sin(t * 7) * 22; armL = 10; head = 7; eyes = 'h'; tool = true; break;
      case 'give': armR = 70; eyes = 'h'; tool = n.id === 'camargo'; break;
      // o tio Lucas com o microfone lá no alto: "Atenção, atenção!"
      case 'mic': armR = -138 + Math.sin(t * 5) * 6; armL = 30 + Math.sin(t * 5) * 8; eyes = (t % 1.2) < 0.6 ? 'h' : 'o'; mouth = (t * 7) % 1 < 0.5 ? 'o' : 's'; tool = true; ry = -Math.abs(Math.sin(t * 5)) * 2; break;
      // a vó oferecendo a torta (braço esticado; a torta fica reta)
      case 'serve': armR = -46; armL = 14; eyes = 'h'; head = 6; tool = true; break;
      // a tia Mari balançando a varinha em cima do caldeirão
      case 'brew': armR = -118 + Math.sin(t * 9) * 20; armL = 24; eyes = 'h'; mouth = 'o'; head = 5; tool = true; ry = -Math.abs(Math.sin(t * 9)) * 2; break;
      default: break;
    }
    n.pos.setAttribute('transform', `translate(${n.x.toFixed(1)} ${n.y.toFixed(1)}) scale(${(n.dir * NPC_S).toFixed(3)} ${NPC_S})`);
    n.el.__y = n.y;
    const Q = n.parts;
    Q.rig.setAttribute('transform', `translate(0 ${ry.toFixed(1)}) rotate(${rr.toFixed(1)} 0 -60)`);
    Q.head.setAttribute('transform', `rotate(${head.toFixed(1)} 0 -282)`);
    if (Q.hairb) Q.hairb.setAttribute('transform', `rotate(${head.toFixed(1)} 0 -282)`);
    Q.armL.setAttribute('transform', `rotate(${armL.toFixed(1)})`);
    Q.armR.setAttribute('transform', `rotate(${armR.toFixed(1)})`);
    Q.legL.setAttribute('transform', `rotate(${legL.toFixed(1)})`);
    Q.legR.setAttribute('transform', `rotate(${legR.toFixed(1)})`);
    setVis(Q.eo, eyes === 'o');
    setVis(Q.ec, eyes === 'c');
    setVis(Q.eh, eyes === 'h');
    setVis(Q.ms, mouth === 's');
    setVis(Q.mo, mouth === 'o');
    setVis(Q.tool, tool);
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
  function faceKid(n) { const pl = P(); if (pl) n.dir = pl.x > n.x ? 1 : -1; }
  // a criança anda até perto da pessoa (do lado em que ela está)
  function kidTo(n, then, dist = 92) {
    const pl = P();
    if (!pl) return;
    const side = pl.x < n.x ? -1 : 1;
    const tx = n.x + side * dist;
    pl.walkTo(tx, Math.max(452, n.y + 4), () => { pl.face(n.x - pl.x); faceKid(n); if (then) then(); });
  }

  // ======================= pessoas =======================
  function npcAction(id, what) {
    if (ghost && !ghost.revealed && id === 'camargo') { ghostSay('Uuuuh... o vô não está... 👻'); return; }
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
          say(n, { silvana: 'Abraço de vó é o melhor do mundo! 💚', camargo: 'Que abraço apertado! 😄', lucas: 'Abraço de urso! 🐻', mari: 'Big hug! Que abraço gostoso! 💙' }[id]);
          api.bumpStat('hugVo'); // v5.13: medalha surpresa "Abraço de família"
        });
        break;
      case 'torta': {
        // a famosa Torta Que Não Deu Certo (de vez em quando ela dá certo!)
        const ok = Math.random() < 0.25;
        const kind = ok ? 'ok' : 'melt';
        setVis(n.el.querySelector('.sv-pie-ok'), ok);
        setVis(n.el.querySelector('.sv-pie-melt'), !ok);
        kidTo(n, () => {
          if (!active) return;
          doNpc(n, 'serve', 2.8, () => {
            if (!active) return;
            pl.doAct('munch', { tool: ok ? PIE_SLICE : PIE_SPOON, then: () => sayHead(pickOne(PIE_KID[kind])) });
            [300, 1000, 1700].forEach((ms) => setTimeout(() => api.play('nham'), ms));
            api.bumpStat('tortas');
            if (ok) api.bumpStat('tortaCerta'); // v5.13: medalha surpresa "Deu certo!"
          });
          say(n, pickOne(PIE_SAY[kind]), 3800);
          api.play(ok ? 'sparkle' : 'boing');
          setTimeout(() => { if (active) burstAt(n.x + n.dir * 90, n.y - 210, ok ? ['🎉', '🍋', '✨'] : ['🍋', '💛', '😅'], 8); }, 300);
        }, 170);
        break;
      }
      case 'pocao': potion(); break;
      case 'regar':
        // a vó e as plantas dela (samambaia, lírios, lavanda, orelha-de-elefante...)
        kidTo(n, () => {
          doNpc(n, 'point', 1.8);
          say(n, pickOne(['Me ajuda a regar as plantinhas? 🌿', 'As plantas gostam de carinho e de água! 💧']));
          setTimeout(() => {
            if (!active) return;
            pl.doAct('reach', {
              then: () => {
                api.play('splash');
                const h = pl.headPoint ? pl.headPoint() : { x: pl.x, y: pl.y - 150 };
                burstAt(h.x + pl.dir * 40, h.y + 20, ['💧', '💧', '🌿', '🌸'], 10);
                say(n, pickOne(['As plantinhas agradeceram! 🌿', 'Olha como elas ficaram felizes! 🌸']));
                api.bumpStat('plantas');
              },
            });
          }, 900);
        });
        break;
      case 'churrasco':
        // o vô "vira a carne" e dá um queijinho coalho no espeto
        kidTo(n, () => {
          // o tio Lucas, lá do outro lado: "Só mais 5 minutos de Marinha!"
          const lu = npcs.lucas;
          const chime = lu && roomOf(lu.x) === SV.CHURRAS && Math.random() < 0.6;
          if (chime) setTimeout(() => { if (active) { faceKid(lu); doNpc(lu, 'laugh', 1.4); say(lu, 'Só mais 5 minutos de Marinha! ⏳😄', 2000); } }, 1400);
          doNpc(n, 'grill', chime ? 3.4 : 2.2, () => {
            if (!active) return;
            doNpc(n, 'give', 1.2);
            say(n, pickOne(['Toma, um queijinho coalho quentinho! 🧀', 'Primeiro espetinho é seu! 🧀']));
            api.play('crackle');
            setTimeout(() => {
              if (!active) return;
              pl.doAct('munch', { tool: CHEESE_TOOL, then: () => sayHead(pickOne(['Hmm! Queijo coalho do vô! 🧀', 'Que delícia, vô! 😋'])) });
              [300, 1000, 1700].forEach((ms) => setTimeout(() => api.play('nham'), ms));
              api.bumpStat('queijo');
            }, 700);
          });
          say(n, 'Deixa eu ver se já está bom... 🔥');
          api.play('crackle');
        });
        break;
      case 'five':
        kidTo(n, () => {
          doNpc(n, 'five', 1.2);
          pl.doAct('wave');
          setTimeout(() => { api.play('pop'); burstAt((pl.x + n.x) / 2, n.y - 260, ['✋', '⭐', '✨'], 8); say(n, 'Toca aqui! ✋'); }, 350);
        });
        break;
      case 'mic': {
        // v5.10: o microfone virou a Rádio Biricutico FM. Antes, às vezes: "Calma aí que vou pegar um biricutico!"
        faceKid(n);
        api.markNew('radio');
        const announce = () => {
          if (!active) return;
          if (micShow()) { say(n, 'Atenção, atenção! Está no ar a Rádio Biricutico FM! 📻', 2400); setTimeout(() => { if (active) burstAt(n.x, n.y - 330, ['📻', '🎶', '✨'], 8); }, 400); return; }
          doNpc(n, 'mic', 3.4);
          api.play('jingle');
          say(n, pickOne([`Atenção, atenção! A ${api.nome()} chegou na casa da vó! 🎤`, `Alô, alô! Uma salva de palmas para a ${api.nome()}! 👏`,
            'Atenção, atenção! Hoje tem churrasco do vô Camargo! 🎤🔥', 'Atenção! O churrasco sai em só mais 5 minutos de Marinha! 🎤⏳']), 4200);
          setTimeout(() => { if (active) burstAt(n.x, n.y - 330, ['🎤', '🎶', '✨', '👏'], 10); }, 500);
        };
        if (Math.random() < 0.6) {
          doNpc(n, 'five', 1.4);
          say(n, 'Calma aí que vou pegar um biricutico! 😄', 1800);
          api.play('tap');
          setTimeout(announce, 1600);
        } else announce();
        break;
      }
      case 'nadar':
        faceKid(n);
        doNpc(n, 'cheer', 1.6);
        say(n, 'Let\'s go! Pula na piscina! 💦');
        api.play('tweet');
        setTimeout(() => { if (active) jumpIn(Math.max(300, Math.min(700, pl.x - X(SV.PISCINA, 0))), 1); }, 600);
        break;
      default: break;
    }
  }

  // ======================= Rádio Biricutico FM do tio Lucas (v5.10) =======================
  // Uma faixa no alto da tela, com a vinheta e as notícias da família (lidas em voz alta, se estiver ligado).
  // Nunca entra na hora de achar a Charllotte ou de tirar a foto, e nunca tampa a Charllotte.
  // o anúncio que chama um cliente para a barraca
  const CLIENT = { silvana: 'a vó Silvana', camargo: 'o vô Camargo', mari: 'a tia Mari' };
  function adLine() {
    const who = pickOne(Object.keys(CLIENT));
    teaNext = who;
    return pickOne([`Atenção, atenção: ${CLIENT[who]} quer um chá! A barraca de chá da ${api.nome()} está um sucesso! ☕`,
      `Alô, alô! Tem cliente chegando na barraca de chá da ${api.nome()}: ${CLIENT[who]}! ☕🎶`,
      `Promoção da barraca de chá da ${api.nome()}: se não comprar nada, o desconto é maior! E ${CLIENT[who]} já está na fila! ☕😄`]);
  }
  const greet = () => `Alô, alô, ${api.nome()}! Você está ouvindo a Rádio Biricutico FM! 🎶`;
  function radioLines(n) {
    const g = G();
    const nm = api.nome();
    if (n <= 1) return [adLine()];
    const s = api.state.stats || {};
    const pool = [
      'Previsão do tempo: sol em Piratininga e chuva de chá na barraca! ☀️☕',
      'Plantão do churrasco: a carne sai em só mais 5 minutos de Marinha! ⏳🔥',
      'Urgente: a torta da vó derreteu de novo... e continua uma delícia! 🍋',
      'A tia Mari mandou dizer: Have a magic day! Tenha um dia mágico! 🧪',
      'Trânsito na ponte Rio-Niterói: tranquilo, com golfinhos pulando! 🐬',
      'Calma aí que vou pegar um biricutico... Pronto! Voltamos com a programação! 😄',
      `Música pedida: a dança da ${nm} na varanda! 💃`,
      'Promoção da barraca de chá: se não comprar nada, o desconto é maior! 😄',
    ];
    if (s.teaRounds) pool.push('A barraca de chá é sucesso de público em Piratininga! ☕⭐');
    if (s.pocoes) pool.push('Atenção: tem poção mágica borbulhando na piscina! 🧪');
    const lines = [greet()];
    // a notícia da Charllotte (como as gatas, às vezes dá uma pista)
    const room = g.h && ROOMS[g.h.room];
    if (g.found) lines.push(`Notícia boa: a ${nm} achou a Charllotte hoje! Parabéns! 🎉`);
    else if (room && room.loc === 'silvana' && Math.random() < 0.5) lines.push(`Plantão urgente: a Charllotte foi vista ${room.prep}! 🧝`);
    const rest = pool.slice().sort(() => Math.random() - 0.5);
    while (lines.length < n - 1) lines.push(rest.shift());
    lines.push(adLine());
    return lines;
  }
  // a faixa nunca fica em cima da Charllotte: se encostar, desce; se ainda encostar, não aparece
  function placeRadio() {
    const g = G();
    if (g.found || !g.ch) return true;
    const hit = () => {
      const a = radioEl.getBoundingClientRect();
      const b = g.ch.getBoundingClientRect();
      return b.width > 0 && a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
    };
    if (!hit()) return true;
    radioEl.classList.add('low');
    return !hit();
  }
  // vin: uma vinheta gravada pela família ({ text, ms, blob }): toca no lugar do anúncio (n = 1) ou no meio do programa
  function canRadio() { return active && !radioEl && !ghost && !(api.quiet && api.quiet()); }
  function radioShow(n = 3, vin = null) {
    if (!canRadio()) return false;
    const fx = document.getElementById('fx');
    if (!fx) return false;
    const raw = vin ? (n <= 1 ? [vin] : [greet(), vin, adLine()]) : radioLines(n);
    const lines = raw.map((x) => (typeof x === 'string' ? { t: x } : { t: `🎙️ ${x.text}`, vin: x }));
    fx.insertAdjacentHTML('beforeend', `<div class="radio-bar"><span class="rb-face"><svg viewBox="-56 -374 112 138" aria-hidden="true">${svPortrait('lucas')}</svg></span>
      <div class="rb-txt"><b>📻 Rádio Biricutico FM <i>97,5</i></b><span class="rb-line">🎶 🎶 🎶</span></div><span class="rb-eq"><i></i><i></i><i></i><i></i></span></div>`);
    radioEl = fx.lastElementChild;
    if (!placeRadio()) { radioEl.remove(); radioEl = null; return false; }
    radioLast = Date.now();
    api.play('radio');
    // cada frase escrita fica uns 4 s; a vinheta fica o tempo da gravação
    const dur = (L) => (L.vin ? Math.min(13500, Math.max(3200, (L.vin.ms || 4000) + 1200)) : 4300);
    let at = lines.length > 1 ? 1200 : 900;
    lines.forEach((L) => {
      radioT.push(setTimeout(() => {
        if (!radioEl) return;
        if (api.quiet && api.quiet()) { endRadio(); return; }
        const ln = radioEl.querySelector('.rb-line');
        ln.textContent = L.t;
        ln.classList.remove('rb-new');
        void ln.offsetWidth;
        ln.classList.add('rb-new');
        radioEl.classList.toggle('rb-vin', !!L.vin);
        if (L.vin) { if (api.playVin) api.playVin(L.vin); } else if (api.speak) api.speak(L.t);
      }, at));
      at += dur(L);
    });
    radioT.push(setTimeout(endRadio, at));
    const lu = npcs.lucas;
    if (lu) { doNpc(lu, 'mic', at / 1000); lu.talkUntil = performance.now() + at; }
    return true;
  }
  // o programa do menu do tio Lucas: sempre com uma vinheta da família, se tiver alguma gravada
  function micShow() {
    if (!canRadio()) return false;
    const go = (v) => { if (!radioShow(3, v)) radioShow(3); };
    if (api.vinheta) api.vinheta().then(go, () => go(null)); else go(null);
    return true;
  }
  function endRadio() {
    radioT.forEach(clearTimeout);
    radioT = [];
    if (api.stopVin) api.stopVin();
    const lu = npcs.lucas;
    if (lu && lu.act === 'mic') { lu.act = null; lu.talkUntil = 0; }
    if (!radioEl) return;
    const el = radioEl;
    radioEl = null;
    el.classList.add('bye');
    setTimeout(() => el.remove(), 450);
  }
  // sozinha, a cada uns 2 minutos; se for hora de achar ou de tirar foto (ou ela estiver nadando), tenta de novo daqui a pouco.
  // A cada 3 anúncios, se a família gravou vinhetas, toca uma delas no lugar do anúncio.
  function autoRadio() {
    if (!active) return;
    const gen = radioGen;
    const show = (vin) => {
      if (!active || gen !== radioGen) return;
      const ok = !swim && radioShow(1, vin);
      if (ok) autoN += 1;
      autoT = setTimeout(autoRadio, ok ? 120000 : 15000);
    };
    if (autoN % 3 === 2 && api.vinheta && !swim && canRadio()) api.vinheta().then(show, () => show(null));
    else show(null);
  }

  // ======================= barraca de chá (v5.10: a família faz os pedidos; no fim, um chazinho de amora pra ela) =======================
  function tea() {
    const pl = P();
    if (!pl) return;
    const sx = X(SV.CHURRAS, 900);
    pl.walkTo(sx, 456, () => {
      pl.face(1);
      sayHead('Barraca de chá aberta! ☕');
      api.play('jingle');
      api.markNew('barraca');
      api.markNew('festa');
      api.markNew('arcoiris');
      api.markNew('lojinha');
      api.markNew('bebidas');
      setTimeout(() => {
        if (!active) return;
        const first = teaNext;
        teaNext = null;
        runTeaStand({
          play: api.play, nome: api.nome, portrait: svPortrait, speak: api.speak, stopSpeaking: api.stopSpeaking, first,
          extra: api.teaGuests ? api.teaGuests() : [],
          served: () => api.bumpStat('teaServed'), round: () => api.bumpStat('teaRounds'),
          // v5.20: o cardápio de festa
          festa: api.festaOpen ? api.festaOpen() : false, festaServed: () => api.bumpStat('festaServed'), barista: api.baristaGift,
          // v5.24: moedinhas e lojinha, e o Papai Noel (de 20 a 24/12)
          bank: api.teaBank ? api.teaBank() : null, saveBank: api.saveBank, allShop: api.teaAll ? api.teaAll() : false,
          noel: api.noelDue ? api.noelDue() : false, noelServed: api.noelServed,
        }).then(({ served }) => {
          if (!active) return;
          if (served) myTea();
          else promo();
        });
      }, 700);
    });
  }
  // fechou a barraca sem servir ninguém
  function promo() {
    const lu = npcs.lucas;
    const pl = P();
    const line = 'Promoção da barraca: se não comprar nada, o desconto é maior! 😄';
    if (lu && pl && roomOf(lu.x) === roomOf(pl.x)) { faceKid(lu); doNpc(lu, 'mic', 2.6); say(lu, line, 3600); api.play('jingle'); } else api.toast(`🎤 Tio Lucas: ${line}`, 3600);
  }
  // o chazinho dela (antes da 5.10 era a barraca toda)
  function myTea() {
    const pl = P();
    if (!pl) return;
    sayHead('Agora um chazinho pra mim! ☕');
    pl.doAct('stir', {
      dur: 2,
      then: () => {
        api.play('bubble');
        pl.doAct('munch', { tool: TEA_TOOL, then: () => sayHead(pickOne(['Hmm! Chá de amora! 😋', 'Que chazinho gostoso! ☕', 'Chá de frutas vermelhas! 🫐'])) });
        [400, 1200].forEach((ms) => setTimeout(() => api.play('nham'), ms));
        api.bumpStat('chas');
        const lu = npcs.lucas;
        if (lu && roomOf(lu.x) === SV.CHURRAS) setTimeout(() => { if (active) { faceKid(lu); say(lu, pickOne(['Atenção, atenção: essa barraca de chá é um sucesso! 🎤', 'Melhor barraca de chá de Piratininga! 🎤', 'Calma aí que vou pegar um biricutico... pra comemorar! ☕'])); } }, 1800);
      },
    });
  }

  // ======================= poções da tia Mari =======================
  // o caldeirão aparece do lado dela; a criança escolhe 2 ingredientes, mexe, e a tia Mari faz a mágica.
  // Se ela largar no meio, o caldeirão some sozinho depois de um tempinho.
  function renderBrew() {
    if (!brew) return;
    brew.el.innerHTML = `<g transform="translate(${f1(brew.x)} ${f1(brew.y)}) scale(1.1)">${cauldronSVG(brew.col)}</g>`;
    brew.el.__y = brew.y;
  }
  function brewTimer(ms = 16000) {
    if (!brew) return;
    clearTimeout(brew.timer);
    brew.timer = setTimeout(() => endBrew(), ms);
  }
  function endBrew() {
    if (!brew) return;
    const b = brew;
    brew = null;
    clearTimeout(b.timer);
    if (active) burstAt(b.x, b.y - 50, ['💨', '✨'], 6);
    b.el.style.opacity = '0';
    setTimeout(() => b.el.remove(), 520);
  }
  function potion() {
    const n = npcs.mari;
    const pl = P();
    if (!n || !pl || swim) return;
    if (brew) { askIngredient(); return; }
    n.path = null;
    n.dir = 1;
    const el = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    el.setAttribute('class', 'sv-cauldron');
    layer().appendChild(el);
    brew = { el, x: n.x + 82, y: n.y + 6, picks: [], col: BREW_START, timer: 0, busy: false };
    renderBrew();
    api.depthSort(layer());
    api.play('puff');
    burstAt(brew.x, brew.y - 60, ['💨', '✨', '🔮'], 8);
    doNpc(n, 'brew', 1.8);
    say(n, 'Let\'s make a magic potion! Vamos fazer uma poção de bruxinha? 🧪', 3400);
    brewTimer();
    pl.walkTo(brew.x + 84, Math.max(452, brew.y + 2), () => {
      if (!active || !brew) return;
      pl.face(-1);
      setTimeout(askIngredient, 500);
    });
  }
  function askIngredient() {
    if (!brew || !active || brew.busy) return;
    brewTimer();
    const opts = shuffle(INGREDIENTS.filter((i) => !brew.picks.includes(i.id))).slice(0, 3);
    api.bubbleAt(opts.map((i) => ({ id: i.id, icon: i.icon, label: i.label })), brew.x, brew.y - 80, (id) => addIngredient(id));
  }
  function addIngredient(id) {
    const ing = INGREDIENTS.find((i) => i.id === id);
    const n = npcs.mari;
    const pl = P();
    if (!brew || !ing || !n || !pl || brew.busy) return;
    brew.busy = true;
    brewTimer();
    pl.face(-1);
    pl.doAct('throw');
    setTimeout(() => {
      if (!active || !brew) return;
      brew.picks.push(id);
      brew.col = brew.picks.length === 1 ? ing.col : mixCol(brew.col, ing.col);
      renderBrew();
      api.play('bubble');
      burstAt(brew.x, brew.y - 56, [ing.icon, '🫧', ing.icon], 7);
      brew.busy = false;
      if (brew.picks.length === 1) {
        faceKid(n);
        doNpc(n, 'cheer', 1.2);
        say(n, pickOne(['Good choice! Boa escolha! 👍 Mais um?', 'Ooh, nice! Agora mais um ingrediente! ✨', 'Perfect! Falta só mais um! 🧪']), 2600);
        setTimeout(askIngredient, 1300);
      } else finishBrew();
    }, 420);
  }
  function finishBrew() {
    const n = npcs.mari;
    const pl = P();
    if (!brew || !n || !pl) return;
    brew.busy = true;
    clearTimeout(brew.timer);
    const pot = POTIONS[brew.picks[0]];
    const second = INGREDIENTS.find((i) => i.id === brew.picks[1]);
    say(n, 'Now stir it! Agora mexe, mexe! 🥄', 2400);
    pl.doAct('stir', {
      dur: 2.2,
      then: () => {
        if (!active || !brew) return;
        doNpc(n, 'brew', 2.4);
        say(n, 'Abracadabra! ✨', 1800);
        api.play('magic');
        burstAt(brew.x, brew.y - 80, ['✨', '💫', second ? second.icon : '⭐'], 12);
        setTimeout(() => {
          if (!active || !brew) return;
          // a magia pega nela
          const h = pl.headPoint ? pl.headPoint() : { x: pl.x, y: pl.y - 150 };
          burstAt(h.x, h.y, pot.fx.concat(second ? [second.icon] : []), 14);
          api.play('reward');
          pl.doAct(pot.act, pot.act === 'dance' ? { dur: 2.6 } : {});
          setTimeout(() => sayHead(pot.kid), 500);
          faceKid(n);
          say(n, `It's a ${pot.en}! Uma ${pot.pt}! ${pot.fx[0]}`, 3800);
          api.bumpStat('pocoes');
          setTimeout(endBrew, 3000);
        }, 1200);
      },
    });
  }

  // ======================= piscina =======================
  function waterSVG(lx, yw, kind) {
    const off = X(SV.PISCINA, 0);
    // só um pedacinho de água em volta dela (assim nada mais da piscina fica tampado)
    const [a, b] = poolX(yw);
    const x0 = Math.max(a, lx - 60);
    const x1 = Math.min(b, lx + 60);
    const [fa, fb] = poolX(PO.yf);
    const xf0 = Math.max(fa, lx - 60);
    const xf1 = Math.min(fb, lx + 60);
    let s = p(`M${f1(x0)} ${f1(yw)} L${f1(x1)} ${f1(yw)} L${f1(xf1)} ${PO.yf} L${f1(xf0)} ${PO.yf} Z`, '#3CC4E6');
    s += r(f1(xf0 - 2), PO.yf, f1(xf1 - xf0 + 4), 12, '#F2EEE6') + r(f1(xf0 - 2), PO.yf + 10, f1(xf1 - xf0 + 4), 3, '#000', 0, 'opacity=".07"');
    s += e(f1(lx), f1(yw + 2), 34, 7, 'none', 'stroke="#FFFFFF" stroke-width="2.4" opacity=".85"');
    s += floatFront(kind, lx, yw);
    return `<g transform="translate(${off} 0)">${s}</g>`;
  }
  function renderWater() {
    if (!swim) return;
    swim.ov.innerHTML = waterSVG(swim.x - X(SV.PISCINA, 0), swim.yw, FLOATS[swim.float]);
    swim.ov.__y = 701 + swim.yw;
  }
  function clampSwim(lx, yw) {
    const y = Math.max(376, Math.min(408, yw));
    const [a, b] = poolX(y);
    return [Math.max(a + 40, Math.min(b - 40, lx)), y];
  }
  function startSwim(lx, yw, float) {
    const pl = P();
    const [x0, y0] = clampSwim(lx, yw);
    const ov = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    ov.setAttribute('class', 'overlay');
    ov.setAttribute('pointer-events', 'none');
    layer().appendChild(ov);
    swim = { ov, x: X(SV.PISCINA, x0), yw: y0, tx: X(SV.PISCINA, x0), tyw: y0, float: float ?? (swim && swim.float ? swim.float : 0) };
    renderWater();
    pl.doAct('swim', {
      at: [swim.x, swim.yw + SWIM_DROP], s: SWIM_S, z: 700 + swim.yw, face: pl.dir, stand: [swim.x, 446],
      update: (t, A) => {
        if (!swim) return;
        const dt = Math.min(0.25, Math.max(0, t - (swim.lastT ?? t)));
        swim.lastT = t;
        const dx = swim.tx - swim.x;
        const dy = swim.tyw - swim.yw;
        const d = Math.hypot(dx, dy);
        if (d > 1.5) {
          const step = Math.min(d, 130 * dt);
          swim.x += (dx / d) * step;
          swim.yw += (dy / d) * step;
          if (Math.abs(dx) > 2) pl.face(dx);
          renderWater();
          A.z = 700 + swim.yw;
        } else if (swim.then) { const fn = swim.then; swim.then = null; fn(); if (!swim) return; }
        A.at = [swim.x, swim.yw + SWIM_DROP];
        A.stand = [swim.x, 446];
      },
      onEnd: () => { if (swim) { swim.ov.remove(); swim = null; } pl.fade(1); },
    });
    api.depthSort(layer());
  }
  function jumpIn(lx, float) {
    const pl = P();
    if (!pl) return;
    if (swim) { swimTo(lx, 392); return; }
    const [x0, yw] = clampSwim(lx, 392);
    const sx = X(SV.PISCINA, x0);
    pl.walkTo(sx, 444, () => {
      pl.face(1);
      const A0 = [sx, 444];
      const B0 = [sx, yw + SWIM_DROP];
      api.play('whoosh');
      pl.doAct('cannon', {
        at: [...A0], s: SWIM_S, z: 900,
        update: (t, A) => {
          const k = Math.max(0, Math.min(1, t / 0.9));
          A.at = [A0[0], A0[1] + (B0[1] - A0[1]) * k - Math.sin(Math.PI * k) * 120];
        },
        then: () => {
          api.play('splash');
          setTimeout(() => api.play('splash'), 120);
          burstAt(sx, yw, ['💦', '💧', '🌊', '💦'], 14);
          sayHead(pickOne(['Bomba! 💦', 'Tchibum! 💦']));
          startSwim(x0, yw, float);
          api.bumpStat('svSwims');
          const mari = npcs.mari;
          if (mari) setTimeout(() => { if (active) { faceKid(mari); doNpc(mari, 'cheer', 1.4); say(mari, pickOne(['Nice jump! Que pulo! 💙', 'Wow! Nota 10! 🏅', 'Yay! Splash! 💦'])); } }, 900);
          if (!st().swimTip) { st().swimTip = true; api.save(); api.toast('🏊 Toque na água para nadar e em você para trocar a boia, mergulhar ou sair!', 4400); }
        },
      });
    });
  }
  function swimTo(lx, ly, then) {
    if (!swim) return;
    const [x, yw] = clampSwim(lx, ly);
    swim.tx = X(SV.PISCINA, x);
    swim.tyw = yw;
    swim.then = then || null;
  }
  function climbOut(then) {
    if (!swim) { if (then) then(); return; }
    swimTo(swim.x - X(SV.PISCINA, 0), 408, () => {
      const pl = P();
      api.play('splash');
      pl.endAct();
      pl.teleport(swim ? swim.x : pl.x, 446);
      if (then) then();
    });
  }
  function dive(then) {
    const pl = P();
    api.play('bubble');
    pl.fade(0.18);
    burstAt(swim ? swim.x : pl.x, swim ? swim.yw - 10 : pl.y - 60, ['🫧', '🫧', '💧'], 6);
    setTimeout(() => { pl.fade(1); if (then) then(); }, 900);
  }

  // ======================= susto do vô Camargo (v5.10) =======================
  // Só depois que ela achou a Charllotte do dia e tirou a foto, uma vez por dia, no cômodo em que ela está.
  // A luz cai para uma penumbra (nunca breu: a Charllotte continua aparecendo), o vô vira fantasma de lençol
  // e o caranguejo da vela colada passa pelo chão. Tocar no lençol: "Buuu! Era o vô!" e a medalha.
  // Se ela sair do cômodo, abrir a câmera ou uma brincadeira, o susto acaba quietinho.
  // duas camadas logo acima do véu da noite: a penumbra (sozinha num grupo, senão o Chrome às vezes não repinta)
  // e, por cima dela, o fantasma e o caranguejo, que ficam claros no escuro
  function spookLayer() {
    if (!api.svg.querySelector('#spook')) {
      const v = api.svg.querySelector('#veil');
      if (!v) return null;
      v.insertAdjacentHTML('afterend', '<g id="spookdim"></g><g id="spook"></g>');
    }
    return { dim: api.svg.querySelector('#spookdim'), lay: api.svg.querySelector('#spook') };
  }
  // onde está a Charllotte (para o fantasma não ficar na frente dela)
  function chX(room) {
    const g = G();
    if (!g.ch || !g.h || g.h.room !== room) return null;
    const b = g.ch.getBoundingClientRect();
    if (!b.width) return X(room, g.h.x || RW / 2);
    return api.clientToSvg(b.x + b.width / 2, b.y + b.height / 2).x;
  }
  function ghostReady(force) {
    const g = G();
    const pl = P();
    if (!active || !here() || ghost || !pl || swim || brew || radioEl || ['act', 'carried', 'fall'].includes(pl.mode)) return false;
    if (api.quiet && api.quiet()) return false;
    if (force) return true;
    if (!g.found || st().ghostDay === api.dayKey()) return false;
    const shot = api.photoAt ? api.photoAt() : 0;
    return shot > 0 && Date.now() - shot > 15000 && Date.now() - armedAt > 20000;
  }
  function ghostLoop() {
    if (!active) return;
    if (Math.random() < 0.5 && startGhost(false)) return;
    ghostT = setTimeout(ghostLoop, 6000);
  }
  // a penumbra (nunca breu: a Charllotte continua aparecendo). Cada passo é um retângulo novo, já com a opacidade certa:
  // mudar a opacidade aos poucos às vezes não repinta no Chrome
  function setDim(gh, v) {
    const d = api.svg.querySelector('#spookdim');
    if (d) d.innerHTML = v > 0 ? `<rect class="sv-dim" x="${X(gh.room, 0)}" y="-900" width="${RW}" height="2000" fill="#1B1838" fill-opacity="${v}" pointer-events="none"/>` : '';
  }
  function ghostSay(txt) {
    if (ghost) api.speechAt(`Fantasma: ${txt}`, ghost.cx, ghost.y - 362 * NPC_S + 40, 40);
  }
  function startGhost(force) {
    if (!ghostReady(force)) return false;
    const L = spookLayer();
    if (!L) return false;
    const pl = P();
    const room = roomOf(pl.x);
    const x0 = X(room, 0);
    if (!force) { st().ghostDay = api.dayKey(); api.save(); }
    api.closeBubble();
    // o fantasma aparece longe dela e longe da Charllotte
    const chx = chX(room);
    const opts = [190, 400, 700, 910].map((lx) => x0 + lx).filter((x) => Math.abs(x - pl.x) > 260 && (chx === null || Math.abs(x - chx) > 190));
    const gx = opts.length ? pickOne(opts) : (pl.x - x0 < RW / 2 ? x0 + 910 : x0 + 190);
    // o vô some de fininho para se vestir de fantasma
    const vo = npcs.camargo;
    if (vo) { vo.path = null; vo.act = null; vo.talkUntil = 0; vo.el.setAttribute('display', 'none'); }
    L.lay.innerHTML = `${GLOW_DEF}<g class="sv-ghost" opacity="0"><g class="gh-pos">${ghostSVG()}</g></g><g class="sv-crab" opacity="0">${crabSVG()}</g>`;
    const q = (s) => L.lay.querySelector(s);
    const now = performance.now();
    const left = gx < x0 + RW / 2;
    ghost = {
      room, x: gx, cx: gx, y: 484, dir: pl.x > gx ? 1 : -1, t0: now, last: now, revealed: 0, timers: [],
      el: q('.sv-ghost'), pos: q('.gh-pos'), sheet: q('.gh-sheet'), feet: q('.gh-feet'),
      crab: { el: q('.sv-crab'), x: x0 + (left ? 80 : RW - 80), dir: left ? 1 : -1, a: 0, la: q('.cr-la'), lb: q('.cr-lb'), flame: q('.cr-flame'), glow: q('.cr-glow') },
    };
    const gh = ghost;
    const at = (ms, fn) => gh.timers.push(setTimeout(() => { if (ghost === gh && !gh.revealed) fn(); }, ms));
    // a luz pisca e cai para a penumbra
    setDim(gh, 0.2);
    api.play('click');
    [[150, 0.06], [300, 0.3], [480, 0.12], [640, 0.42]].forEach(([ms, v]) => at(ms, () => setDim(gh, v)));
    at(640, () => api.play('click'));
    at(900, () => api.play('boo'));
    at(1500, () => {
      const p2 = P();
      if (!p2) return;
      p2.face(gh.cx - p2.x);
      p2.doAct('oops');
      api.play('scare');
      sayHead('Aaah! Um fantasma! 😱');
    });
    at(3000, () => ghostSay('Uuuuuuh! Uuuuuuh! 👻'));
    at(6500, () => sayHead('Ué... esse fantasma usa óculos? E chinelo? 🤔'));
    at(10500, () => { api.play('boo'); ghostSay('Uuuuh... quem tem coragem de tocar no fantasma? 👻'); });
    // se ela não tocar, o vô cansa e tira o lençol sozinho (sem medalha)
    at(32000, () => revealGhost(false));
    return true;
  }
  function revealGhost(byTap) {
    const gh = ghost;
    if (!gh || gh.revealed) return;
    gh.revealed = performance.now();
    gh.timers.forEach(clearTimeout);
    gh.timers = [];
    gh.feet.setAttribute('display', 'none');
    api.play('whoosh');
    // a luz volta
    setDim(gh, 0);
    api.play('click');
    burstAt(gh.cx, gh.y - 220, ['😄', '✨', '💛'], 8);
    const vo = npcs.camargo;
    if (vo) {
      Object.assign(vo, { x: gh.cx, y: gh.y, dir: gh.dir, path: null });
      vo.el.setAttribute('display', 'inline');
      doNpc(vo, 'laugh', 2.8);
      api.depthSort(layer());
    }
    const at = (ms, fn) => gh.timers.push(setTimeout(() => { if (ghost === gh) fn(); }, ms));
    at(250, () => { api.play('laugh'); if (vo) say(vo, 'Buuu! Era o vô! Hahaha! 😄'); });
    at(2000, () => {
      const pl = P();
      if (!pl) return;
      pl.face(gh.cx - pl.x);
      pl.doAct('jump');
      sayHead(byTap ? 'Vôôô! Eu descobri você! 😂' : 'Era o vô o tempo todo! 😂');
    });
    if (byTap) at(2600, () => api.bumpStat('ghosts'));
    at(3800, () => { if (vo) { faceKid(vo); doNpc(vo, 'point', 2.4); say(vo, 'E o meu ajudante é o caranguejo da vela colada! 🦀🕯️'); } });
    at(7800, () => endGhost(false));
  }
  // quick: acaba na hora (o vô volta direto para a churrasqueira); senão ele volta andando
  function endGhost(quick) {
    const gh = ghost;
    if (!gh) return;
    ghost = null;
    gh.timers.forEach(clearTimeout);
    api.svg.querySelectorAll('#spook, #spookdim').forEach((g) => { g.innerHTML = ''; });
    const vo = npcs.camargo;
    if (!vo) return;
    vo.el.setAttribute('display', 'inline');
    const h = vo.home;
    if (quick || !gh.revealed) Object.assign(vo, { x: h.x, y: h.y, dir: h.dir, path: null, act: null });
    else vo.path = { x: h.x, y: h.y, then: () => { vo.dir = h.dir; } };
  }
  function ghostTick(now) {
    const gh = ghost;
    if (!gh) return;
    const pl = P();
    if (!gh.revealed && (!pl || roomOf(pl.x) !== gh.room || swim || (api.quiet && api.quiet()))) { endGhost(true); return; }
    const dt = Math.min(0.05, (now - gh.last) / 1000);
    gh.last = now;
    const t = (now - gh.t0) / 1000;
    const rt = gh.revealed ? (now - gh.revealed) / 1000 : -1;
    // o fantasma surge flutuando e balança de um lado para o outro
    if (rt < 0) gh.cx = gh.x + Math.sin(t * 0.9) * 16;
    const fin = Math.max(0, Math.min(1, (t - 0.5) / 1.3));
    gh.el.setAttribute('opacity', fin.toFixed(2));
    gh.pos.setAttribute('transform', `translate(${gh.cx.toFixed(1)} ${gh.y}) scale(${(gh.dir * NPC_S).toFixed(3)} ${NPC_S})`);
    if (rt < 0) {
      const bob = Math.sin(t * 2.4) * 6 - (1 - fin) * 40;
      gh.sheet.setAttribute('transform', `translate(0 ${bob.toFixed(1)}) rotate(${(Math.sin(t * 1.7) * 2).toFixed(1)} 0 -60)`);
    } else {
      // o lençol voa para cima e some
      const k = Math.min(1, rt / 0.9);
      gh.sheet.setAttribute('transform', `translate(${(k * 60).toFixed(1)} ${(-k * 380).toFixed(1)}) rotate(${(k * 40).toFixed(1)} 0 -200)`);
      gh.sheet.setAttribute('opacity', (1 - k).toFixed(2));
    }
    // o caranguejo entra depois do fantasma e anda de lado de uma parede à outra; quando o vô aparece, ele vai embora
    const cr = gh.crab;
    if (t > 2) {
      cr.x += cr.dir * (rt >= 0 ? 95 : 55) * dt;
      const lo = X(gh.room, 70);
      const hi = X(gh.room, RW - 70);
      if (rt < 0 && (cr.x < lo || cr.x > hi)) { cr.dir *= -1; cr.x = Math.max(lo, Math.min(hi, cr.x)); }
      cr.a += dt * 14;
    }
    const lg = Math.sin(cr.a) * 3;
    cr.la.setAttribute('transform', `translate(0 ${lg.toFixed(1)})`);
    cr.lb.setAttribute('transform', `translate(0 ${(-lg).toFixed(1)})`);
    const cin = Math.max(0, Math.min(1, t - 2));
    const cout = rt >= 0 ? Math.max(0, Math.min(1, 1 - (rt - 3) / 2)) : 1;
    cr.el.setAttribute('opacity', Math.min(cin, cout).toFixed(2));
    cr.el.setAttribute('transform', `translate(${cr.x.toFixed(1)} ${(516 - Math.abs(Math.sin(cr.a)) * 1.5).toFixed(1)})`);
    const fl = 0.9 + Math.sin(now / 70) * 0.07 + Math.sin(now / 37) * 0.05;
    cr.flame.setAttribute('transform', `translate(0 -77) scale(${(0.96 + Math.sin(now / 53) * 0.05).toFixed(2)} ${fl.toFixed(2)})`);
    cr.glow.setAttribute('opacity', (0.78 + Math.sin(now / 90) * 0.18).toFixed(2));
  }

  // ======================= toques =======================
  // pessoas e a água da piscina (antes dos móveis). A Charllotte, as falsas e a chave já foram vistas antes no main.
  function tap(target, cx, cy) {
    if (!active || !here()) return false;
    if (ghost && target.closest) {
      if (!ghost.revealed && target.closest('.sv-ghost')) { api.play('tap'); revealGhost(true); return true; }
      if (target.closest('.sv-crab')) {
        api.play('tap');
        sayAt(pickOne(['Um caranguejo com uma vela colada nas costas! 🦀🕯️', 'O caranguejo da vela! Ele ilumina o caminho 🦀🕯️']), ghost.crab.x, 400);
        return true;
      }
    }
    const npcEl = target.closest && target.closest('.sv-npc');
    if (npcEl && !swim) { openMenu(npcEl.dataset.npc); return true; }
    if (brew && !swim && target.closest && target.closest('.sv-cauldron')) { api.play('tap'); askIngredient(); return true; }
    const pl = P();
    const pt = api.clientToSvg(cx, cy);
    const lx = pt.x - X(SV.PISCINA, 0);
    const inThisPool = roomOf(pt.x) === SV.PISCINA && inPool(lx, pt.y);
    if (swim) {
      // nadando: toque na água = nadar até lá; fora da água = sair
      if (inThisPool) { swimTo(lx, pt.y); return true; }
      if (target.closest('.toy, .ctr') && roomOf(pt.x) !== SV.PISCINA) return false;
      climbOut(() => { if (roomOf(pt.x) === SV.PISCINA && pt.y > 430) pl.walkTo(pt.x, api.clampGround(pt.y)); });
      return true;
    }
    if (inThisPool && !target.closest('.ctr')) { jumpIn(lx, target.closest('[data-toy="boiaVerde"]') ? 1 : undefined); return true; }
    return false;
  }
  function openMenu(who) {
    api.closeBubble();
    api.play('tap');
    const n = npcs[who];
    if (!n) return;
    // se ela embrulhou um presente para esta pessoa, aparece "Presente" primeiro
    const hasGift = api.giftFor && api.giftFor(who);
    const items = (hasGift ? [['gift', '🎁', 'Presente']] : []).concat(MENUS[who]);
    const anchor = headOf(n);
    api.bubbleAt(items.map(([id, icon, label]) => ({ id, icon, label, nv: id === 'gift' || (id === 'mic' && api.isNew('radio')) })), anchor.x, anchor.y, (id) => {
      if (id === 'gift') { giveGift(who); return; }
      npcAction(who, id);
    });
    faceKid(n);
    n.talkUntil = 0;
  }
  // entregar o presente embrulhado lá em casa
  function giveGift(who) {
    const n = npcs[who];
    const pl = P();
    const go = () => {
      if (pl) pl.doAct('wave');
      api.deliverGift(who).then((ok) => {
        if (!ok || !active || !n) return;
        doNpc(n, 'hug', 2.4);
        burstAt(n.x, n.y - 220, ['💛', '🎁', '✨'], 10);
      });
    };
    if (n && pl) kidTo(n, go); else go();
  }

  // brinquedos dos cômodos (true = já cuidou de tudo)
  function toy(name, t, cx, cy) {
    if (!here()) return false;
    const pt = api.clientToSvg(cx, cy);
    switch (name) {
      case 'barraca': tea(); return true;
      case 'lirios': sayAt(pickOne(['Que lírios lindos! 🌺', 'Flores laranjas no vaso azul! 🌺']), pt.x, pt.y - 30); return false;
      case 'garca': sayAt('A garça azul da vó! Ela é de enfeite 🐦', pt.x, pt.y - 30); return false;
      case 'samambaia': sayAt('Uma samambaia pendurada! 🌿', pt.x, pt.y + 40); return false;
      case 'orelha': sayAt('Que folha gigante! 🌿', pt.x, pt.y - 20); return false;
      case 'pufe': sayAt('Que pufe fofinho! 💙', pt.x, pt.y - 30); return false;
      case 'boiaVerde':
        if (swim) { swim.float = 1; renderWater(); sayHead(FLOAT_SAY[1]); return true; }
        jumpIn(626, 1);
        return true;
      default: return false;
    }
  }

  // atalhos do balão (ela vai sozinha até lá)
  function ctx(id) {
    const pl = P();
    switch (id) {
      case 'cha': tea(); return true;
      case 'churrasco': npcAction('camargo', 'churrasco'); return true;
      case 'microfone': npcAction('lucas', 'mic'); return true;
      case 'abraco': npcAction('silvana', 'hug'); return true;
      case 'plantas': npcAction('silvana', 'regar'); return true;
      case 'torta': npcAction('silvana', 'torta'); return true;
      case 'pocao': npcAction('mari', 'pocao'); return true;
      case 'piscina': if (pl) jumpIn(Math.max(300, Math.min(700, pl.x - X(SV.PISCINA, 0)))); return true;
      case 'boia': jumpIn(626, 1); return true;
      default: return false;
    }
  }

  // nadando: o balão dela vira boia / mergulhar / sair
  function swimBubbleItems() {
    return [{ id: 'float', icon: '🛟', label: 'Boia' }, { id: 'dive', icon: '🤿', label: 'Mergulhar' }, { id: 'out', icon: '🪜', label: 'Sair' }];
  }
  function bubbleAction(id) {
    if (id === 'float') {
      if (!swim) return true;
      swim.float = (swim.float + 1) % FLOATS.length;
      renderWater();
      api.play('pop');
      sayHead(FLOAT_SAY[swim.float]);
      return true;
    }
    if (id === 'dive') { if (swim) dive(); return true; }
    if (id === 'out') { climbOut(); return true; }
    return false;
  }

  // o que ela fez pelo balão: a família reage
  function kidDid(id) {
    if (!here() || !active) return;
    const pl = P();
    if (!pl) return;
    const room = roomOf(pl.x);
    const near = Object.values(npcs).filter((n) => roomOf(n.x) === room);
    if (!near.length) return;
    const n = pickOne(near);
    const kind = id.startsWith('sing:') ? 'sing' : id.startsWith('face:') ? 'face' : id;
    const lines = {
      sing: { lucas: 'Que voz! Vou te contratar para a minha rádio! 🎤', silvana: 'Que lindo, meu amor! 👏', camargo: 'Bravo! Bravo! 👏', mari: 'Beautiful! Arrasou na música! 🎶' },
      dance: { lucas: 'Olha os passinhos! 🕺', silvana: 'Que dançarina! 💃', camargo: 'Essa aí puxou o vô! 😄', mari: 'Let\'s dance! Dança comigo! 💃' },
      acro: { lucas: 'Nota 10! 🤸', silvana: 'Cuidado, meu amor! 😅', camargo: 'Que estrela! ⭐', mari: 'Wow, amazing! 🤸' },
      face: { lucas: 'Hahaha! Que careta! 😂', silvana: 'Hihihi! 😂', camargo: 'Hahaha! Essa foi boa! 😂', mari: 'Hahaha! So funny! 😝' },
    }[kind];
    if (!lines) return;
    setTimeout(() => {
      if (!active) return;
      faceKid(n);
      doNpc(n, kind === 'face' ? 'laugh' : 'cheer', 1.6);
      say(n, lines[n.id]);
    }, kind === 'sing' ? 3200 : 1300);
  }

  return {
    setup, teardown, start, stop, tap, toy, ctx, kidDid, npcAction, swimBubbleItems, bubbleAction, radio: micShow, ghost: () => startGhost(true),
    get swimming() { return !!swim; },
  };
}
