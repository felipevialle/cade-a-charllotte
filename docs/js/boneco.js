// v5.13: ☃️ o boneco de neve do quintal é o boneco dela.
// O corpo tem sempre o mesmo tamanho e o mesmo lugar (atrás dele é um esconderijo da Charllotte): ela troca o chapéu,
// o cachecol, o nariz, o rosto, os braços e um extra. Sem nada salvo, ele fica igualzinho ao de sempre.
// O minijogo tem 3 fases: rolar as bolas na neve (cada uma cresce até o tamanho certo), empilhar e vestir.
// Sem import de art.js (o art.js usa este arquivo para desenhar o boneco no quintal).
import { avatarSVG } from './avatar.js';

const r = (x, y, w, h, fill, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${extra}/>`;
const c = (cx, cy, rr, fill, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="${fill}" ${extra}/>`;
const e = (cx, cy, rx, ry, fill, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
const p = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
const ln = (d, stroke, w, extra = '') => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
function starPath(cx, cy, R, ri) {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? ri : R;
    const a = (-90 + i * 36) * (Math.PI / 180);
    d += `${i ? 'L' : 'M'}${(cx + Math.cos(a) * rad).toFixed(1)} ${(cy + Math.sin(a) * rad).toFixed(1)} `;
  }
  return `${d}Z`;
}
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// ======================= O BONECO =======================
// no quintal ele fica em x = 340: barriga, peito e cabeça
const BALLS = [{ cy: 386, r: 62 }, { cy: 304, r: 46 }, { cy: 238, r: 34 }];
export const DEFAULT_SNOWMAN = { hat: 'cartola', scarf: 'vermelho', nose: 'cenoura', eyes: 'carvao', mouth: 'pontos', arms: 'galhos', extra: 'nenhum' };
// o boneco recém-empilhado ganha só olhos, nariz, boca e bracinhos (a roupa é ela que escolhe)
const FRESH = { hat: 'nenhum', scarf: 'nenhum', nose: 'cenoura', eyes: 'carvao', mouth: 'pontos', arms: 'galhos', extra: 'nenhum' };

const bodySVG = () => c(340, 386, 62, '#FFFFFF') + p('M380 340 Q404 380 384 430 Q360 446 330 448 Q380 420 380 340 Z', '#E3F1FA') +
  c(340, 304, 46, '#FFFFFF') + p('M370 274 Q392 304 372 340 Q356 350 340 350 Q376 320 370 274 Z', '#E3F1FA') + c(340, 238, 34, '#FFFFFF');

// o gorro de elfa é igual ao da Charllotte (vermelho, com as listrinhas e o pompom fofo)
function elfHat() {
  let ribs = '';
  for (let x = -29; x <= 29; x += 5) ribs += r(x, -123, 1.6, 10, '#A9182C', 0.8, 'opacity=".55"');
  let fluff = '';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    fluff += c((Math.cos(a) * 8.5).toFixed(2), (-155 + Math.sin(a) * 8.5).toFixed(2), 4.6, i % 3 === 1 ? '#FFFFFF' : '#D9263D');
  }
  return `<g transform="translate(340 337) scale(1.1)">${p('M-31 -116 Q-31 -150 0 -151 Q31 -150 31 -116 Z', '#D9263D')}${p('M12 -148 Q31 -146 31 -116 L18 -116 Q20 -136 12 -148 Z', '#A9182C', 'opacity=".35"')}` +
    `${r(-33, -124, 66, 12, '#D9263D', 6)}${ribs}${fluff}${c(0, -155, 8, '#D9263D')}${ln('M-5 -158 Q0 -154 5 -159 M-4 -151 Q1 -148 6 -152', '#FFFFFF', 2)}</g>`;
}

// special: 1 e 2 são as peças especiais (chegam com as missões secretas, como os enfeites do modo decorar)
const HATS = {
  nenhum: { name: 'Sem chapéu', svg: () => '' },
  cartola: { name: 'Cartola', svg: () => r(314, 184, 52, 32, '#333', 4) + r(302, 210, 76, 9, '#333', 4.5) + r(314, 202, 52, 7, '#2FA35F') },
  noel: { name: 'Gorro de Noel', svg: () => p('M306 212 C310 170 338 150 370 154 C388 157 398 170 400 188 C388 178 378 178 372 186 C368 196 372 204 374 212 Z', '#D9263D') +
    p('M370 154 C388 157 398 170 400 188 C392 182 386 180 380 181 C382 170 378 160 370 154 Z', '#A9182C', 'opacity=".45"') +
    r(300, 204, 80, 15, '#FFFFFF', 7.5) + c(400, 190, 9, '#FFFFFF') + c(397, 187, 3, '#EAF6FF') },
  trico: { name: 'Gorro de tricô', svg: () => p('M308 212 Q306 168 340 165 Q374 168 372 212 Z', '#3E7CE0') +
    ln('M311 196 Q340 189 369 196', '#FFFFFF', 5) + ln('M316 181 Q340 175 364 181', '#FFFFFF', 5) +
    r(303, 203, 74, 15, '#2E5BD6', 7.5) + [312, 322, 332, 342, 352, 362].map((x) => r(x, 206, 2, 9, '#FFFFFF', 1, 'opacity=".45"')).join('') +
    c(340, 162, 11, '#FFFFFF') + c(336, 158, 4, '#EAF6FF') },
  rena: { name: 'Tiara de rena', svg: () => ln('M318 200 L306 166 M311 182 L296 174 M309 175 L316 160', '#8C5A3C', 5) + ln('M362 200 L374 166 M369 182 L384 174 M371 175 L364 160', '#8C5A3C', 5) +
    ln('M306 218 Q306 196 340 194 Q374 196 374 218', '#D9263D', 6) +
    e(305, 206, 9, 5.5, '#C98B55', 'transform="rotate(-35 305 206)"') + e(375, 206, 9, 5.5, '#C98B55', 'transform="rotate(35 375 206)"') },
  coroa: { name: 'Coroa', svg: () => p('M312 212 L309 180 L324 194 L340 171 L356 194 L371 180 L368 212 Z', '#F2C14E', 'stroke="#C99400" stroke-width="2" stroke-linejoin="round"') +
    c(309, 179, 3.6, '#FFD23F') + c(340, 170, 3.6, '#FFD23F') + c(371, 179, 3.6, '#FFD23F') +
    c(340, 201, 4.5, '#D9263D') + c(324, 204, 3.2, '#3E7CE0') + c(356, 204, 3.2, '#2FBF71') },
  elfa: { name: 'Gorro de elfa', special: 1, svg: elfHat },
};

const SCARVES = {
  vermelho: { name: 'Vermelho', col: '#D9263D' }, verde: { name: 'Verde', col: '#2FA35F' }, azul: { name: 'Azul', col: '#3E7CE0' },
  rosa: { name: 'Rosa', col: '#FF6FA3' }, roxo: { name: 'Roxo', col: '#9B6BF2' }, listrado: { name: 'Listrado', col: '#D9263D', stripes: true },
  nenhum: { name: 'Sem cachecol', col: null },
};
function scarfSVG(id) {
  const sc = SCARVES[id] || SCARVES.vermelho;
  if (!sc.col) return '';
  const w = (x, y, ww, hh) => r(x, y, ww, hh, '#FFFFFF', 0, 'opacity=".92"');
  let s = r(298, 262, 84, 16, sc.col, 8);
  if (sc.stripes) s += w(312, 262, 6, 16) + w(326, 262, 6, 16) + w(340, 262, 6, 16) + w(372, 262, 5, 16);
  s += r(350, 268, 18, 44, sc.col, 6);
  if (sc.stripes) s += w(350, 279, 18, 5) + w(350, 290, 18, 5);
  return s + ln('M352 300 L366 300 M352 306 L366 306', '#FFFFFF', 2);
}

const NOSES = {
  cenoura: { name: 'Cenoura', svg: () => p('M340 240 L378 246 L340 252 Z', '#FF8C42') },
  botao: { name: 'Botão', svg: () => c(342, 246, 6.5, '#3A3A44') + c(340, 246, 1.2, '#8A8A96') + c(344, 246, 1.2, '#8A8A96') + c(339.5, 243, 2, '#FFFFFF', 'opacity=".4"') },
  morango: { name: 'Morango', svg: () => p('M338 239 Q350 236 356 244 Q350 253 341 252 Q335 248 338 239 Z', '#E0213B') + p('M338 240 L332 236 L336 243 L331 246 L339 247 Z', '#2FA35F') +
    [[345, 242], [350, 245], [344, 248.5], [349, 249]].map(([x, y]) => e(x, y, 0.8, 1.2, '#FFE66D')).join('') },
  bolinha: { name: 'Bolinha', svg: () => c(343, 246, 7.5, '#E0213B') + c(340, 243, 2.4, '#FFFFFF', 'opacity=".7"') },
};

const EYES = {
  carvao: { name: 'Carvão', svg: () => c(328, 230, 4.5, '#333') + c(352, 230, 4.5, '#333') },
  brilho: { name: 'Brilhantes', svg: () => c(328, 229, 6, '#2A2A30') + c(352, 229, 6, '#2A2A30') + c(330.2, 226.8, 2, '#FFFFFF') + c(354.2, 226.8, 2, '#FFFFFF') },
  cilios: { name: 'Com cílios', svg: () => c(328, 230, 5, '#2A2A30') + c(352, 230, 5, '#2A2A30') + ln('M323 226 L319 222 M327 224.5 L326 220 M357 226 L361 222 M353 224.5 L354 220', '#2A2A30', 1.8) },
  pisca: { name: 'Piscadinha', svg: () => c(328, 230, 4.5, '#333') + ln('M346 231 Q352 225 358 231', '#333', 3) },
  feliz: { name: 'Felizes', svg: () => ln('M322 232 Q328 225 334 232 M346 232 Q352 225 358 232', '#333', 3) },
};
const EYES_SHUT = ln('M323 230 Q328 234 333 230 M347 230 Q352 234 357 230', '#333', 3);

const MOUTHS = {
  pontos: { name: 'Pontinhos', svg: () => c(326, 254, 2.5, '#333') + c(334, 258, 2.5, '#333') + c(342, 259, 2.5, '#333') + c(350, 256, 2.5, '#333') },
  sorriso: { name: 'Sorriso', svg: () => ln('M325 252 Q339 265 354 252', '#333', 3) },
  banguela: { name: 'Banguela', svg: () => p('M325 251 Q339 270 354 251 Z', '#6B2E2E') + r(329, 251, 7, 4.5, '#FFFFFF', 1.2) + r(342, 251, 7, 4.5, '#FFFFFF', 1.2) },
  lingua: { name: 'Língua de fora', svg: () => p('M335 257 Q341 271 347 257 Z', '#FF6F91') + ln('M325 252 Q339 263 354 252', '#333', 3) },
  oh: { name: 'Surpreso', svg: () => e(340, 257, 5, 6.5, '#6B2E2E') },
};

// braços: o direito fica sempre no mesmo lugar (perto do esconderijo); o esquerdo segura o que tiver
const stickL = () => ln('M296 300 L248 264 M262 274 L250 290', '#8C5A3C', 5);
const stickR = () => ln('M384 300 L432 262 M420 272 L436 284', '#8C5A3C', 5);
const mitten = (x, y, tx, ty, cx, cy, rot) => c(x, y, 9, '#D9263D') + c(tx, ty, 4.6, '#D9263D') + e(cx, cy, 7, 4.2, '#FFFFFF', `transform="rotate(${rot} ${cx} ${cy})"`);
const broom = () => ln('M244 200 L258 424', '#B9855A', 5) + p('M243 412 L271 410 L284 446 L234 448 Z', '#E9C46A') +
  ln('M248 418 L242 446 M257 417 L256 447 M266 416 L274 446', '#C9A34A', 1.5) + r(242, 404, 30, 9, '#D9263D', 3, 'transform="rotate(4 257 408)"');
const ARMS = {
  galhos: { name: 'Galhos', hand: [248, 264], L: stickL, R: stickR },
  luvas: { name: 'Luvas', hand: [248, 264], L: () => stickL() + mitten(245, 261, 252, 252, 253, 268, -53), R: () => stickR() + mitten(435, 259, 428, 251, 427, 267, 52) },
  oi: { name: 'Dando oi', hand: [266, 234], L: () => ln('M296 298 L266 234 M274 252 L259 247', '#8C5A3C', 5), R: stickR },
  vassoura: { name: 'Vassoura', hand: [248, 264], L: () => broom() + stickL(), R: stickR },
};

function flower(x, y) {
  let s = e(x - 10, y + 6, 5.5, 2.6, '#2FA35F', `transform="rotate(-30 ${x - 10} ${y + 6})"`);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    s += c((x + Math.cos(a) * 5).toFixed(1), (y + Math.sin(a) * 5).toFixed(1), 4.4, '#FF6FA3');
  }
  return s + c(x, y, 3.4, '#FFD23F');
}
const bag = ([hx, hy]) => ln(`M${hx} ${hy + 4} L${hx - 9} ${hy + 26} M${hx} ${hy + 4} L${hx + 9} ${hy + 26}`, '#E0559A', 2.4) +
  r(hx - 14, hy + 24, 28, 22, '#FF6FA3', 6) + r(hx - 14, hy + 24, 28, 7, '#E0559A', 3) + c(hx, hy + 31, 2.6, '#FFD23F');
const sparkle = (x, y, s) => p(`M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s} Z`, '#FFE66D');
const wand = ([hx, hy]) => ln(`M${hx + 2} ${hy + 3} L${hx - 18} ${hy - 31}`, '#5A3A2A', 4) +
  p(starPath(hx - 21, hy - 37, 11, 4.8), '#FFD23F', 'stroke="#F2A900" stroke-width="1.5" stroke-linejoin="round"') +
  sparkle(hx - 40, hy - 46, 5) + sparkle(hx - 6, hy - 54, 4) + sparkle(hx - 36, hy - 20, 3.5);

// layer: onde o extra entra (no rosto, no peito ou na mão esquerda, que acena junto)
const VB_FACE = '304 204 72 72';
const VB_LEFT = '204 170 150 150';
const EXTRAS = {
  nenhum: { name: 'Nada', vb: '196 170 288 288', svg: () => '' },
  oculos: { name: 'Óculos', layer: 'face', vb: VB_FACE, svg: () => c(328, 230, 9.5, '#BFE6FF', 'fill-opacity=".35" stroke="#3A3A44" stroke-width="2.6"') +
    c(352, 230, 9.5, '#BFE6FF', 'fill-opacity=".35" stroke="#3A3A44" stroke-width="2.6"') + ln('M337.5 229 L342.5 229 M318.5 228 L308 224 M361.5 228 L372 224', '#3A3A44', 2.6) },
  flor: { name: 'Flor', layer: 'chest', vb: '282 256 92 92', svg: () => flower(316, 296) },
  bolsa: { name: 'Bolsinha', layer: 'hand', vb: VB_LEFT, svg: bag },
  balas: { name: 'Botões de bala', vb: '284 270 112 112', svg: () => '' },
  varinha: { name: 'Varinha mágica', layer: 'hand', special: 2, vb: VB_LEFT, svg: wand },
};
function buttonsSVG(candy) {
  const ys = [292, 314, 370];
  if (!candy) return ys.map((y) => c(340, y, 5, '#333')).join('');
  const cols = ['#D9263D', '#2FA35F', '#F2C14E'];
  return ys.map((y, i) => c(340, y, 5.6, cols[i]) + c(338.2, y - 1.9, 1.7, '#FFFFFF', 'opacity=".75"')).join('');
}

const TABLES = { hat: HATS, scarf: SCARVES, nose: NOSES, eyes: EYES, mouth: MOUTHS, arms: ARMS, extra: EXTRAS };
// lê qualquer boneco salvo (peça que não existe mais volta para a do boneco de sempre)
export function normalizeSnowman(sm) {
  const s = { ...DEFAULT_SNOWMAN, ...(sm && typeof sm === 'object' ? sm : {}) };
  Object.keys(TABLES).forEach((k) => { if (!TABLES[k][s[k]]) s[k] = DEFAULT_SNOWMAN[k]; });
  return s;
}

// o boneco inteiro, no lugar dele no quintal (grupos .sm-hop, .sm-eo/.sm-es e .sm-armL para ele ganhar vida;
// v5.25: .sm-nose e .sm-hat para o Resmungo esconder o nariz e o chapéu só por cima, sem mudar o boneco salvo)
export function snowmanSVG(smIn) {
  const sm = normalizeSnowman(smIn);
  const arms = ARMS[sm.arms];
  const ex = EXTRAS[sm.extra];
  return `<g class="sm-hop">${bodySVG()}<g class="sm-eo">${EYES[sm.eyes].svg()}</g><g class="sm-es" display="none">${EYES_SHUT}</g>` +
    (ex.layer === 'face' ? ex.svg() : '') + MOUTHS[sm.mouth].svg() + `<g class="sm-nose">${NOSES[sm.nose].svg()}</g>` + buttonsSVG(sm.extra === 'balas') + scarfSVG(sm.scarf) +
    (ex.layer === 'chest' ? ex.svg() : '') + `<g class="sm-hat">${HATS[sm.hat].svg()}</g>` +
    `<g class="sm-armL">${arms.L()}${ex.layer === 'hand' ? ex.svg(arms.hand) : ''}</g><g class="sm-armR">${arms.R()}</g></g>`;
}

// ======================= O MINIJOGO =======================
const SPECIAL_AT = { 1: 3, 2: 6 }; // quantos especiais do modo decorar ela já ganhou
const GROUND = 440; // onde as bolas encostam no chão
const KID_Y = 448;
const KID_S = 0.82;
const R0 = 14;
const GROW = 0.045; // quanto a bola cresce a cada pedacinho rolado
const TARGET = BALLS.map((b) => b.r);
const PARK = [300, 452, 578]; // onde cada bola fica quando fica pronta
const LO = [90, 380, 520]; // a bola nova rola à direita das que já estão prontas
const HI = 930;
const START_X = [640, 720, 780];
const STACK_Y = [GROUND - 62, GROUND - 62 - 82, GROUND - 62 - 82 - 66]; // a barriga, o peito em cima e a cabeça em cima
const DONE_MSG = ['Barriga pronta! ✨', 'Peito pronto! ✨', 'Cabeça pronta! ✨'];
const ROLL_MSG = ['Role a barriga: arraste o dedo para os lados!', 'Agora o peito, um pouco menor!', 'E a cabeça, pequenininha!'];
const STACK_MSG = ['Arraste o peito para cima da barriga ☝️', 'Agora a cabeça lá no alto ☝️'];

const CSS = `
.trip.snowgame{background:#BFE3F7}
.sg-svg{position:absolute;inset:0;width:100%;height:100%;touch-action:none;overflow:visible}
.sg-top{position:absolute;top:calc(var(--st) + 8px);left:calc(var(--sl) + 10px);right:calc(var(--sr) + 10px);display:flex;align-items:center;gap:8px;pointer-events:none}
.sg-x{pointer-events:auto;border:0;background:rgba(255,255,255,.94);border-radius:50%;width:40px;height:40px;font-size:17px;box-shadow:0 3px 0 rgba(0,0,0,.12);flex:0 0 auto}
.sg-msg{flex:1;text-align:center;background:rgba(255,255,255,.94);border-radius:16px;padding:6px 14px;font-weight:700;font-size:16px;color:var(--ink);box-shadow:0 3px 0 rgba(0,0,0,.12)}
.sg-steps{display:flex;gap:5px;background:rgba(255,255,255,.94);border-radius:16px;padding:8px 10px;box-shadow:0 3px 0 rgba(0,0,0,.12);flex:0 0 auto}
.sg-steps i{width:13px;height:13px;border-radius:50%;background:#D6E8F5}
.sg-steps i.on{background:var(--red)}
.sg-steps i.ok{background:var(--green)}
.sg-hint{position:absolute;left:50%;translate:-50% 0;bottom:calc(var(--sb) + 12px);background:rgba(255,255,255,.94);border-radius:16px;padding:6px 14px;font-weight:700;font-size:15px;color:#3A6A8C;pointer-events:none;box-shadow:0 3px 0 rgba(0,0,0,.12);white-space:nowrap}
.sg-menu{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(30,60,100,.28);padding:10px}
.sg-card{background:#fff;border-radius:22px;padding:14px 18px;display:flex;gap:14px;align-items:center;max-width:min(540px,94vw);box-shadow:0 6px 0 rgba(0,0,0,.14)}
.sg-card svg{width:112px;height:160px;flex:0 0 auto;background:#E6F3FC;border-radius:16px}
.sg-card h2{margin:0 0 2px;color:var(--red);font-size:20px}
.sg-card p{margin:0 0 4px;font-weight:600;color:#5A7A90}
.sg-card .big-btn{display:block;width:100%;margin:7px 0 0;padding:9px 12px;font-size:16px;white-space:nowrap}
.sg-dress{position:absolute;inset:0;display:flex;background:radial-gradient(circle at 30% 40%,#F4FBFF,#CFE6F5)}
.sg-dress .te-stage{flex-basis:40%}
.sg-dress .te-it svg{background:#E6F3FC}
.sg-dress .te-it.locked svg{opacity:.4}
.sg-dress .te-it .lk{position:absolute;top:1px;right:3px;font-size:13px}
.sd-lab{flex-basis:100%;margin:2px 0 -2px;font-size:13px;font-weight:700;color:#5A7A90}
.sd-svg{width:100%;height:100%}
.sg-puff{animation:sgpuff .7s ease-out forwards}
@keyframes sgpuff{to{transform:translateY(-24px);opacity:0}}
.sg-target{animation:sgpulse 1.1s ease-in-out infinite}
@keyframes sgpulse{50%{opacity:.3}}
.sg-flake{animation:sgfall linear infinite}
@keyframes sgfall{from{transform:translateY(-60px)}to{transform:translateY(560px)}}
@media (max-height:380px){.sg-msg{font-size:14px;padding:5px 10px}.sg-card svg{width:90px;height:128px}}
`;
let cssOn = false;
function addCSS() {
  if (cssOn) return;
  cssOn = true;
  const st = document.createElement('style');
  st.textContent = CSS;
  document.head.appendChild(st);
}

// o quintal de fundo (desenhado além da área do jogo, para cobrir telas mais largas ou mais altas)
function yardBG() {
  let fence = r(-1000, 262, 3000, 10, '#E3CDB3', 3) + r(-1000, 300, 3000, 10, '#E3CDB3', 3);
  for (let x = -990; x < 2000; x += 44) fence += r(x + 6, 236, 30, 98, '#F4E7D8', 8) + r(x + 4, 230, 34, 12, '#FFFFFF', 6);
  let pines = '';
  [[60, 230, 30], [160, 236, 24], [520, 226, 28], [600, 232, 22], [860, 228, 30], [960, 234, 22], [-120, 232, 26], [1120, 230, 28]].forEach(([x, y, s]) => {
    pines += p(`M${x} ${y - s * 2.6} L${x + s} ${y} L${x - s} ${y} Z`, '#A8D1BC');
  });
  let flakes = '';
  for (let i = 0; i < 26; i++) {
    const x = ((i * 397) % 1180) - 90;
    flakes += c(x, -10, 2.2 + (i % 4) * 0.8, '#FFFFFF', `class="sg-flake" style="animation-duration:${(7 + (i % 5) * 1.3).toFixed(1)}s;animation-delay:${(-(i * 1.7) % 12).toFixed(1)}s" opacity=".9"`);
  }
  return r(-1000, -1000, 3000, 1400, '#BFE3F7') + c(880, 70, 40, '#FFF6C9', 'opacity=".8"') +
    p('M-1000 230 L0 230 Q160 176 330 220 Q520 166 700 214 Q880 170 1000 210 L2000 210 L2000 340 L-1000 340 Z', '#EAF4FA') + pines + fence +
    r(-1000, 322, 3000, 1400, '#FFFFFF') + e(500, 468, 600, 44, '#EEF6FB') + `<g>${flakes}</g>`;
}

// uma bola de neve rolando (as manchinhas giram, o brilho fica parado)
function ballSVG(b, shadow = true) {
  let s = shadow && b.y + b.r > GROUND - 4 ? e(b.x, GROUND + 3, b.r * 0.9, 6, '#D6E8F5') : '';
  s += c(b.x.toFixed(1), b.y.toFixed(1), b.r.toFixed(1), '#FFFFFF', 'stroke="#D6E8F5" stroke-width="2"');
  [0, 1.3, 2.5, 3.8, 5.0].forEach((a, i) => {
    const ang = a + b.rot;
    const rr = b.r * (i % 2 ? 0.5 : 0.72);
    s += e((b.x + Math.cos(ang) * rr).toFixed(1), (b.y + Math.sin(ang) * rr).toFixed(1), (b.r * 0.12).toFixed(1), (b.r * 0.08).toFixed(1), '#DCEBF7');
  });
  return s + e((b.x - b.r * 0.3).toFixed(1), (b.y - b.r * 0.36).toFixed(1), (b.r * 0.34).toFixed(1), (b.r * 0.2).toFixed(1), '#EEF7FF');
}

/**
 * Abre o minijogo. Devolve { sm, built } (built = montou do começo) ou null (saiu sem salvar).
 * snowman: o boneco salvo (ou null = o de sempre); look: o visual dela; specials: quantos especiais do modo decorar ela já tem;
 * specialHow: como ganhar os especiais (texto para a dica).
 */
export function openSnowGame({ snowman = null, look = null, sfx = () => {}, specials = 0, specialHow = 'cumprir mais missões secretas' } = {}) {
  addCSS();
  return new Promise((resolve) => {
    const el = document.createElement('div');
    el.className = 'trip snowgame';
    el.innerHTML = `<div class="sg-play">
        <svg class="sg-svg" viewBox="0 0 1000 460" preserveAspectRatio="xMidYMid meet">${yardBG()}<g class="sg-trails"></g><g class="sg-guide"></g><g class="sg-balls"></g><g class="sg-kid"></g><g class="sg-fx"></g></svg>
        <div class="sg-top"><button class="sg-x" aria-label="Sair">✖</button><div class="sg-msg"></div><div class="sg-steps"><i></i><i></i><i></i></div></div>
        <div class="sg-hint hidden">👆 Arraste o dedo para os lados</div>
      </div>
      <div class="sg-dress hidden">
        <div class="te-stage"><svg class="sd-svg" viewBox="200 132 280 330" preserveAspectRatio="xMidYMid meet">
          <clipPath id="sd-clip"><rect x="204" y="136" width="272" height="322" rx="22"/></clipPath>
          <g clip-path="url(#sd-clip)">${r(200, 132, 280, 330, '#BFE3F7')}${p('M200 330 Q260 310 340 322 Q420 310 480 326 L480 470 L200 470 Z', '#EAF4FA')}${r(200, 400, 280, 70, '#FFFFFF')}
          ${e(340, 446, 120, 14, '#E3F1FA')}${[[226, 170], [452, 200], [250, 290], [440, 330], [300, 150], [420, 160]].map(([x, y]) => c(x, y, 3, '#FFFFFF', 'opacity=".9"')).join('')}</g>
          <g class="sd-man"></g></svg></div>
        <div class="te-side">
          <h2>☃️ Vestir o boneco</h2>
          <div class="te-tabs"></div>
          <div class="te-items"></div>
          <p class="te-tip"></p>
          <div class="te-tools"><button data-t="rand">🎲 Surpresa</button><button data-t="classic">🎩 O de sempre</button></div>
          <div class="te-btns"><button class="big-btn grey" data-x="out">Sair</button><button class="big-btn red" data-x="ok">✅ Pronto!</button></div>
        </div>
      </div>
      <div class="sg-menu hidden"><div class="sg-card"><svg viewBox="228 136 224 324" aria-hidden="true">${snowmanSVG(snowman)}</svg><div>
        <h2>☃️ O seu boneco de neve</h2><p>O que vamos fazer?</p>
        <button class="big-btn blue" data-m="roll">⛄ Montar do começo</button>
        <button class="big-btn red" data-m="dress">👒 Só trocar a roupa</button>
        <button class="big-btn grey" data-m="out">Voltar</button></div></div></div>`;
    document.getElementById('app').appendChild(el);
    const $ = (s) => el.querySelector(s);
    const svgEl = $('.sg-svg');
    const ballsG = $('.sg-balls');
    const trailsG = $('.sg-trails');
    const guideG = $('.sg-guide');
    const fxG = $('.sg-fx');
    const msg = (t) => { $('.sg-msg').textContent = t; };

    // ---------- a criança (o mesmo desenho do jogo) ----------
    $('.sg-kid').innerHTML = `<g>${avatarSVG(look, { hit: false })}</g>`;
    const kidEl = $('.sg-kid').firstElementChild;
    const part = (cls) => kidEl.querySelector(`.${cls}`);
    const limbs = { aL: part('av-armL'), aR: part('av-armR'), lL: part('av-legL'), lR: part('av-legR') };
    const kid = { x: 470, dir: 1, phase: 0, cheer: 0 };
    const setT = (node, t) => { if (node) node.setAttribute('transform', t); };
    function drawKid(mode) {
      const bob = mode === 'push' ? Math.abs(Math.sin(kid.phase)) * 4 : 0;
      kidEl.setAttribute('transform', `translate(${kid.x.toFixed(1)} ${(KID_Y - bob).toFixed(1)}) scale(${kid.dir * KID_S} ${KID_S})`);
      if (kid.cheer > 0) { setT(limbs.aL, 'rotate(150)'); setT(limbs.aR, 'rotate(-150)'); setT(limbs.lL, ''); setT(limbs.lR, ''); return; }
      if (mode === 'push') {
        const sw = (Math.sin(kid.phase) * 18).toFixed(1);
        setT(limbs.aL, 'rotate(-74)'); setT(limbs.aR, 'rotate(-82)'); setT(limbs.lL, `rotate(${sw})`); setT(limbs.lR, `rotate(${-sw})`);
      } else { setT(limbs.aL, ''); setT(limbs.aR, ''); setT(limbs.lL, ''); setT(limbs.lR, ''); }
    }

    // ---------- estado ----------
    let phase = 'menu';
    let built = false;
    let raf = 0;
    let last = 0;
    const balls = [];
    let bi = 0; // bola rolando agora
    let si = 1; // próxima bola a empilhar
    const ptr = { down: false, x: 0, y: 0, id: null, sx: 0, sy: 0, drag: null };
    const keys = { dir: 0 };
    let soundAcc = 0;
    let puffAcc = 0;
    let movedOnce = false;

    function steps() {
      const done = phase === 'stack' || phase === 'dress' ? 3 : bi;
      el.querySelectorAll('.sg-steps i').forEach((d, i) => { d.className = i < done ? 'ok' : i === done && phase === 'roll' ? 'on' : ''; });
    }
    function svgPt(ev) {
      const m = svgEl.getScreenCTM();
      if (!m) return { x: 0, y: 0 };
      const pt = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse());
      return { x: pt.x, y: pt.y };
    }
    function puff(x, y, n = 3) {
      for (let i = 0; i < n; i++) {
        fxG.insertAdjacentHTML('beforeend', c((x + (Math.random() - 0.5) * 24).toFixed(1), (y - Math.random() * 8).toFixed(1), (3 + Math.random() * 4).toFixed(1), '#FFFFFF', 'class="sg-puff" stroke="#D6E8F5" stroke-width="1.2"'));
        const node = fxG.lastElementChild;
        setTimeout(() => node.remove(), 750);
      }
    }
    function sparkleAt(x, y) {
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        fxG.insertAdjacentHTML('beforeend', `<g class="sg-puff">${p(starPath(x + Math.cos(a) * 46, y + Math.sin(a) * 46, 8, 3.5), i % 2 ? '#FFD23F' : '#9FD8FF')}</g>`);
        const node = fxG.lastElementChild;
        setTimeout(() => node.remove(), 750);
      }
    }

    function render() {
      trailsG.innerHTML = balls.filter((b) => b.tmax > b.tmin).map((b) => r(b.tmin.toFixed(1), GROUND - 4, (b.tmax - b.tmin).toFixed(1), 10, '#E2EEF8', 5)).join('');
      ballsG.innerHTML = balls.map((b) => ballSVG(b)).join('');
      let g = '';
      if (phase === 'roll' && balls[bi] && !balls[bi].park) {
        const b = balls[bi];
        g = c(b.x.toFixed(1), (GROUND - TARGET[bi]).toFixed(1), TARGET[bi], 'none', 'class="sg-target" stroke="#7FB8E0" stroke-width="3" stroke-dasharray="8 7"');
      } else if (phase === 'stack' && si < 3) {
        g = c(PARK[0], STACK_Y[si], TARGET[si], '#FFFFFF', 'class="sg-target" fill-opacity=".35" stroke="#7FB8E0" stroke-width="3" stroke-dasharray="8 7"');
      }
      guideG.innerHTML = g;
    }

    // ---------- fase 1: rolar ----------
    function newBall(i) {
      const b = { x: START_X[i], y: GROUND - R0, r: R0, rot: 0, dist: 0, tmin: START_X[i], tmax: START_X[i], park: null, wait: 0 };
      balls[i] = b;
      puff(b.x, GROUND, 5);
      msg(ROLL_MSG[i]);
      steps();
    }
    function startRoll() {
      phase = 'roll';
      built = true;
      balls.length = 0;
      bi = 0;
      si = 1;
      $('.sg-menu').classList.add('hidden');
      $('.sg-hint').classList.remove('hidden');
      newBall(0);
      kid.x = START_X[0] - R0 - 52;
      kid.dir = 1;
      sfx('whoosh');
    }
    function rollBy(b, dx) {
      b.x += dx;
      b.rot += dx / b.r;
      b.tmin = Math.min(b.tmin, b.x);
      b.tmax = Math.max(b.tmax, b.x);
      kid.phase += Math.abs(dx) * 0.06;
      puffAcc += Math.abs(dx);
      if (puffAcc > 46) { puffAcc = 0; puff(b.x - Math.sign(dx) * b.r * 0.8, GROUND, 1); }
    }
    function stepRoll(dt) {
      const b = balls[bi];
      if (!b) return;
      let mode = 'stand';
      if (b.wait > 0) b.wait -= dt;
      else if (b.park !== null) {
        // a bola pronta vai sozinha para o lugar dela (ela empurra)
        const want = b.park - b.x;
        const dx = clamp(want, -480 * dt, 480 * dt);
        if (Math.abs(dx) > 0.01) { kid.dir = Math.sign(want) || kid.dir; rollBy(b, dx); mode = 'push'; }
        if (Math.abs(b.park - b.x) < 0.6) {
          b.x = b.park;
          b.park = null;
          b.parked = true;
          bi += 1;
          if (bi >= 3) startStack(); else newBall(bi);
        }
      } else {
        let want = 0;
        if (ptr.down) want = ptr.x - b.x;
        else if (keys.dir) want = keys.dir * 300;
        if (Math.abs(want) > 3) {
          const lo = LO[bi] + b.r;
          const hi = HI - b.r;
          const nx = clamp(b.x + clamp(want, -760 * dt, 760 * dt), lo, hi);
          const real = nx - b.x;
          if (Math.abs(real) > 0.01) {
            kid.dir = Math.sign(real);
            rollBy(b, real);
            mode = 'push';
            b.dist += Math.abs(real);
            b.r = Math.min(TARGET[bi], R0 + b.dist * GROW);
            b.y = GROUND - b.r;
            b.x = clamp(b.x, LO[bi] + b.r, HI - b.r);
            soundAcc += Math.abs(real);
            if (soundAcc > 210) { soundAcc = 0; sfx('scrub'); }
            if (!movedOnce && b.dist > 60) { movedOnce = true; $('.sg-hint').classList.add('hidden'); }
            if (b.r >= TARGET[bi]) {
              sfx('sparkle');
              sparkleAt(b.x, b.y);
              msg(DONE_MSG[bi]);
              b.park = PARK[bi];
              b.wait = 0.6;
              ptr.down = false;
            }
          }
        }
      }
      // ela fica atrás da bola, do lado contrário de para onde está empurrando
      const tx = b.x - kid.dir * (b.r + 50);
      kid.x += (tx - kid.x) * Math.min(1, dt * 9);
      drawKid(mode);
      render();
    }

    // ---------- fase 2: empilhar ----------
    function startStack() {
      phase = 'stack';
      si = 1;
      msg(STACK_MSG[0]);
      steps();
      $('.sg-hint').classList.add('hidden');
    }
    const tweens = [];
    function tween(b, tx, ty, dur, arc, done) {
      tweens.push({ b, fx: b.x, fy: b.y, tx, ty, t: 0, dur, arc, done });
    }
    function placed() {
      sfx('puff');
      puff(PARK[0], STACK_Y[si] + TARGET[si], 6);
      kid.cheer = 0.9;
      si += 1;
      if (si >= 3) {
        msg('Ficou de pé! Agora vamos vestir! 👒');
        sfx('reward');
        setTimeout(() => sparkleAt(PARK[0], STACK_Y[2] - 10), 150);
        setTimeout(() => { if (phase === 'stack') startDress(FRESH); }, 1500);
      } else msg(STACK_MSG[1]);
    }
    function stepStack(dt) {
      for (let i = tweens.length - 1; i >= 0; i--) {
        const tw = tweens[i];
        tw.t = Math.min(1, tw.t + dt / tw.dur);
        const k = 1 - (1 - tw.t) ** 2;
        tw.b.x = tw.fx + (tw.tx - tw.fx) * k;
        tw.b.y = tw.fy + (tw.ty - tw.fy) * k - Math.sin(Math.PI * tw.t) * tw.arc;
        if (tw.t >= 1) { tweens.splice(i, 1); if (tw.done) tw.done(); }
      }
      if (kid.cheer > 0) kid.cheer -= dt;
      const tx = 760;
      kid.dir = -1;
      const moving = Math.abs(tx - kid.x) > 4;
      if (moving) { kid.x += clamp(tx - kid.x, -260 * dt, 260 * dt); kid.phase += 260 * dt * 0.06; }
      drawKid(moving ? 'push' : 'stand');
      render();
    }
    function stackDown(pt) {
      const hit = [2, 1, 0].find((i) => balls[i] && Math.hypot(pt.x - balls[i].x, pt.y - balls[i].y) <= balls[i].r + 10);
      if (hit === undefined || tweens.length) return;
      if (hit !== si) {
        if (hit > si) { msg(si === 1 ? 'Primeiro o peito! Ele é o do meio 😉' : STACK_MSG[1]); sfx('nope'); }
        return;
      }
      const b = balls[si];
      ptr.drag = { b, ox: pt.x - b.x, oy: pt.y - b.y, moved: false };
      sfx('tap');
    }
    function stackMove(pt) {
      const d = ptr.drag;
      if (!d) return;
      if (Math.hypot(pt.x - ptr.sx, pt.y - ptr.sy) > 10) d.moved = true;
      d.b.x = clamp(pt.x - d.ox, 40, 960);
      d.b.y = clamp(pt.y - d.oy, 60, GROUND - d.b.r);
    }
    function stackUp() {
      const d = ptr.drag;
      ptr.drag = null;
      if (!d) return;
      const tx = PARK[0];
      const ty = STACK_Y[si];
      if (!d.moved) { sfx('whoosh'); tween(d.b, tx, ty, 0.6, 70, placed); return; }
      if (Math.hypot(d.b.x - tx, d.b.y - ty) < 80) tween(d.b, tx, ty, 0.14, 0, placed);
      else { msg('Quase! Solte em cima do boneco 😉'); sfx('boing'); tween(d.b, PARK[si], GROUND - d.b.r, 0.35, 20, null); }
    }

    // ---------- fase 3: vestir ----------
    let cur = null;
    let tab = 'hat';
    let outArmed = 0;
    const TABS = [['hat', '🎩 Chapéu'], ['scarf', '🧣 Cachecol'], ['nose', '🥕 Nariz'], ['face', '😊 Rosto'], ['arms', '🖐️ Braços'], ['extra', '✨ Extras']];
    const VB = { hat: '282 138 132 132', scarf: '288 224 104 104', nose: '308 210 76 76', eyes: VB_FACE, mouth: VB_FACE, arms: '196 172 288 288' };
    const locked = (it) => it.special && specials < SPECIAL_AT[it.special];
    const prev = (sm, vb) => `<svg viewBox="${vb}" aria-hidden="true">${snowmanSVG(sm)}</svg>`;
    function drawMan() { $('.sd-man').innerHTML = snowmanSVG(cur); }
    function itemsOf(key) {
      return Object.entries(TABLES[key]).map(([id, it]) => {
        const vb = key === 'extra' ? it.vb : VB[key];
        const lk = locked(it);
        return `<button class="te-it ${cur[key] === id ? 'on' : ''}${lk ? ' locked' : ''}" data-k="${key}" data-id="${id}">${prev({ ...cur, [key]: id }, vb)}${lk ? '<span class="lk">🔒</span>' : ''}<small>${it.name}</small></button>`;
      }).join('');
    }
    function renderTabs() {
      $('.sg-dress .te-tabs').innerHTML = TABS.map(([id, label]) => `<button data-tab="${id}" class="${tab === id ? 'on' : ''}">${label}</button>`).join('');
      el.querySelectorAll('.sg-dress .te-tabs button').forEach((b) => b.addEventListener('click', () => { sfx('tap'); tab = b.dataset.tab; renderTabs(); renderItems(); }));
    }
    function tipFor() {
      return { hat: 'Escolha o chapéu do boneco!', scarf: 'Um cachecol para ele não passar frio 🧣', nose: 'Que nariz ele vai ter?', face: 'Escolha os olhos e a boca!', arms: 'E os bracinhos?', extra: 'Um enfeite especial!' }[tab];
    }
    function renderItems() {
      const box = $('.sg-dress .te-items');
      box.innerHTML = tab === 'face' ? `<p class="sd-lab">Olhos</p>${itemsOf('eyes')}<p class="sd-lab">Boca</p>${itemsOf('mouth')}` : itemsOf(tab);
      box.querySelectorAll('.te-it').forEach((b) => b.addEventListener('click', () => {
        const it = TABLES[b.dataset.k][b.dataset.id];
        if (locked(it)) { sfx('locked'); $('.sg-dress .te-tip').textContent = `🔒 ${it.name} é especial: chega quando você ${specialHow}!`; return; }
        sfx(b.dataset.k === 'hat' || b.dataset.k === 'extra' ? 'sparkle' : 'pop');
        cur[b.dataset.k] = b.dataset.id;
        drawMan();
        renderItems();
      }));
      $('.sg-dress .te-tip').textContent = tipFor();
    }
    function startDress(sm0) {
      phase = 'dress';
      cur = normalizeSnowman(sm0);
      $('.sg-play').classList.add('hidden');
      $('.sg-menu').classList.add('hidden');
      $('.sg-dress').classList.remove('hidden');
      tab = 'hat';
      drawMan();
      renderTabs();
      renderItems();
    }
    // tocar no boneco: ele pisca
    $('.sd-svg').addEventListener('pointerdown', () => {
      const eo = $('.sd-man .sm-eo');
      const es = $('.sd-man .sm-es');
      if (!eo || !es) return;
      sfx('boing');
      eo.setAttribute('display', 'none');
      es.setAttribute('display', 'inline');
      setTimeout(() => { eo.removeAttribute('display'); es.setAttribute('display', 'none'); }, 260);
    });
    el.querySelectorAll('.sg-dress .te-tools button').forEach((b) => b.addEventListener('click', () => {
      sfx('tap');
      if (b.dataset.t === 'classic') cur = { ...DEFAULT_SNOWMAN };
      else {
        const pick = (key) => { const ids = Object.entries(TABLES[key]).filter(([, it]) => !locked(it)).map(([id]) => id); return ids[Math.floor(Math.random() * ids.length)]; };
        cur = Object.fromEntries(Object.keys(TABLES).map((k) => [k, pick(k)]));
        sfx('magic');
      }
      drawMan();
      renderItems();
    }));

    // ---------- toque e teclado ----------
    svgEl.addEventListener('pointerdown', (ev) => {
      if (phase !== 'roll' && phase !== 'stack') return;
      const pt = svgPt(ev);
      ptr.down = true;
      ptr.id = ev.pointerId;
      ptr.x = pt.x; ptr.y = pt.y; ptr.sx = pt.x; ptr.sy = pt.y;
      try { svgEl.setPointerCapture(ev.pointerId); } catch { /* */ }
      if (phase === 'stack') stackDown(pt);
    });
    svgEl.addEventListener('pointermove', (ev) => {
      if (!ptr.down || ev.pointerId !== ptr.id) return;
      const pt = svgPt(ev);
      ptr.x = pt.x; ptr.y = pt.y;
      if (phase === 'stack') stackMove(pt);
    });
    const up = (ev) => {
      if (ev.pointerId !== ptr.id) return;
      ptr.down = false;
      ptr.id = null;
      if (phase === 'stack') stackUp();
    };
    svgEl.addEventListener('pointerup', up);
    svgEl.addEventListener('pointercancel', up);
    const onKey = (ev) => {
      if (phase !== 'roll') return;
      if (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight') { keys.dir = ev.type === 'keydown' ? (ev.key === 'ArrowLeft' ? -1 : 1) : 0; ev.preventDefault(); }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('keyup', onKey);

    function loop(t) {
      raf = requestAnimationFrame(loop);
      const dt = last ? Math.min(0.05, (t - last) / 1000) : 0.016;
      last = t;
      if (phase === 'roll') stepRoll(dt);
      else if (phase === 'stack') stepStack(dt);
    }

    // ---------- abrir e fechar ----------
    function close(val) {
      cancelAnimationFrame(raf);
      phase = 'closed';
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('keyup', onKey);
      el.classList.add('bye');
      setTimeout(() => el.remove(), 380);
      resolve(val);
    }
    $('.sg-x').addEventListener('click', () => { sfx('tap'); close(null); });
    el.querySelectorAll('[data-m]').forEach((b) => b.addEventListener('click', () => {
      sfx('tap');
      if (b.dataset.m === 'roll') startRoll();
      else if (b.dataset.m === 'dress') startDress(snowman);
      else close(null);
    }));
    $('[data-x="out"]').addEventListener('click', (ev) => {
      sfx('tap');
      // dois toques para sair sem salvar (para não perder o boneco sem querer)
      if (Date.now() - outArmed > 2600) { outArmed = Date.now(); ev.currentTarget.textContent = 'Sair sem salvar?'; const btn = ev.currentTarget; setTimeout(() => { btn.textContent = 'Sair'; }, 2600); return; }
      close(null);
    });
    $('[data-x="ok"]').addEventListener('click', () => { sfx('tap'); close({ sm: normalizeSnowman(cur), built }); });

    // começa mostrando o boneco de agora e as duas escolhas
    kid.x = 760;
    kid.dir = -1;
    drawKid('stand');
    msg('Vamos brincar na neve! ❄️');
    steps();
    $('.sg-menu').classList.remove('hidden');
    raf = requestAnimationFrame(loop);
  });
}
