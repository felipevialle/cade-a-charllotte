// Fábrica de Brinquedos do Polo Norte: a montagem livre (corpo, jeito de andar, braços, olhos e cor) e o teste.
// Combinação estranha não é erro: vira brinquedo maluco (ursinho-carrinho, foguete pula-pula...) e vai para o Museu.
// Este arquivo NÃO importa o art.js (o art.js importa os cômodos, que importam os desenhos daqui).
const r = (x, y, w, h, f, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''} fill="${f}" ${extra}/>`;
const c = (cx, cy, rad, f, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${f}" ${extra}/>`;
const e = (cx, cy, rx, ry, f, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const p = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const ln = (d, col, w = 2, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const star = (cx, cy, R, ri, n = 5) => {
  let d = '';
  for (let i = 0; i < n * 2; i++) {
    const a = ((-90 + (i * 180) / n) * Math.PI) / 180;
    const rad = i % 2 ? ri : R;
    d += `${i ? 'L' : 'M'}${(cx + Math.cos(a) * rad).toFixed(1)} ${(cy + Math.sin(a) * rad).toFixed(1)} `;
  }
  return d + 'Z';
};
// escurece/clareia uma cor #RRGGBB
function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16);
  const f = (v) => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k)));
  return `#${[n >> 16, (n >> 8) & 255, n & 255].map((v) => f(v).toString(16).padStart(2, '0')).join('')}`;
}

// ---------- as peças ----------
export const FT_BODIES = [
  { id: 'urso', name: 'Ursinho', icon: '🧸' },
  { id: 'robo', name: 'Robô', icon: '🤖' },
  { id: 'carro', name: 'Carrinho', icon: '🚗' },
  { id: 'foguete', name: 'Foguete', icon: '🚀' },
  { id: 'dino', name: 'Dinossauro', icon: '🦕' },
  { id: 'pato', name: 'Patinho', icon: '🐤' },
];
export const FT_LOCS = [
  { id: 'nenhum', name: 'Pezinhos' },
  { id: 'rodas', name: 'Rodas' },
  { id: 'esteira', name: 'Esteira' },
  { id: 'mola', name: 'Mola' },
  { id: 'helice', name: 'Hélice' },
];
export const FT_ARMS = [
  { id: 'nenhum', name: 'Sem braço' },
  { id: 'bracos', name: 'Bracinhos' },
  { id: 'garras', name: 'Garras' },
  { id: 'asas', name: 'Asinhas' },
];
export const FT_EYES = [
  { id: 'botao', name: 'Botão' },
  { id: 'grande', name: 'Arregalados' },
  { id: 'sono', name: 'Sonolentos' },
  { id: 'estrela', name: 'Estrelas' },
  { id: 'visor', name: 'Visor' },
];
export const FT_COLORS = [
  { id: 'vermelho', name: 'Vermelho', c: '#E0313E' },
  { id: 'azul', name: 'Azul', c: '#3E7CE0' },
  { id: 'amarelo', name: 'Amarelo', c: '#F5C030' },
  { id: 'verde', name: 'Verde', c: '#3FB06A' },
  { id: 'rosa', name: 'Rosa', c: '#FF7FB0' },
  { id: 'roxo', name: 'Roxo', c: '#9B6FE0' },
  { id: 'laranja', name: 'Laranja', c: '#FF8C2E' },
  { id: 'marrom', name: 'Marrom', c: '#B07A4A' },
];
export const FT_PATTERNS = [
  { id: 'liso', name: 'Lisinho', icon: '⚪' },
  { id: 'bolinhas', name: 'Bolinhas', icon: '🔵' },
  { id: 'listras', name: 'Listras', icon: '〰️' },
  { id: 'estrelas', name: 'Estrelas', icon: '⭐' },
  { id: 'brilho', name: 'Purpurina', icon: '✨' },
];
const colorOf = (id) => (FT_COLORS.find((k) => k.id === id) || FT_COLORS[0]).c;
export const DEFAULT_TOY = { body: 'urso', loc: 'nenhum', arms: 'bracos', eyes: 'botao', color: 'marrom', pat: 'liso' };

// o que cada brinquedo tem "de verdade": o resto vira brinquedo maluco
const NATURAL = {
  urso: { loc: ['nenhum'], arms: ['bracos'] },
  robo: { loc: ['nenhum', 'rodas', 'esteira'], arms: ['bracos', 'garras'] },
  carro: { loc: ['rodas'], arms: ['nenhum'] },
  foguete: { loc: ['nenhum'], arms: ['nenhum', 'asas'] },
  dino: { loc: ['nenhum'], arms: ['bracos'] },
  pato: { loc: ['nenhum', 'rodas'], arms: ['asas'] },
};
const BASE_NAME = { urso: 'Ursinho', robo: 'Robô', carro: 'Carrinho', foguete: 'Foguete', dino: 'Dino', pato: 'Patinho' };
const LOC_SUFFIX = { nenhum: ' de pezinho', rodas: '-carrinho', esteira: '-trator', mola: ' pula-pula', helice: '-helicóptero' };
const ARM_SUFFIX = { nenhum: ' sem braço', bracos: ' abraçador', garras: '-robô', asas: ' voador' };
export function isCrazy(t) {
  const n = NATURAL[t.body] || NATURAL.urso;
  return !n.loc.includes(t.loc) || !n.arms.includes(t.arms);
}
export function toyName(t) {
  const base = BASE_NAME[t.body] || 'Brinquedo';
  if (!isCrazy(t)) return base;
  const n = NATURAL[t.body] || NATURAL.urso;
  let name = base;
  if (!n.loc.includes(t.loc)) name += LOC_SUFFIX[t.loc] || '';
  if (!n.arms.includes(t.arms)) name += ARM_SUFFIX[t.arms] || '';
  return name;
}
// os dados podem vir de um progresso salvo: só passam peças que existem
export function normToy(t) {
  const has = (list, v) => list.some((x) => x.id === v);
  const o = t && typeof t === 'object' ? t : {};
  return {
    body: has(FT_BODIES, o.body) ? o.body : DEFAULT_TOY.body,
    loc: has(FT_LOCS, o.loc) ? o.loc : DEFAULT_TOY.loc,
    arms: has(FT_ARMS, o.arms) ? o.arms : DEFAULT_TOY.arms,
    eyes: has(FT_EYES, o.eyes) ? o.eyes : DEFAULT_TOY.eyes,
    color: has(FT_COLORS, o.color) ? o.color : DEFAULT_TOY.color,
    pat: has(FT_PATTERNS, o.pat) ? o.pat : 'liso',
  };
}

// ---------- o desenho (base no chão em 0,0; uns 110 de largura) ----------
// onde ficam os olhos, os braços, o topo (hélice) e a área para a pintura, em cada corpo
const GEO = {
  urso: { eyes: [[-9, -86], [9, -86]], arm: [27, -46], top: -112, deco: [0, -36, 18, 18], bottom: -12 },
  robo: { eyes: [[-10, -90], [10, -90]], arm: [29, -54], top: -120, deco: [0, -42, 20, 16], bottom: -14 },
  carro: { eyes: [[-2, -50], [16, -50]], arm: [44, -34], top: -66, deco: [-16, -28, 22, 7], bottom: -12 },
  foguete: { eyes: [[-8, -82], [8, -82]], arm: [22, -52], top: -126, deco: [0, -50, 12, 18], bottom: -18 },
  dino: { eyes: [[32, -96], [44, -96]], arm: [24, -48], top: -114, deco: [-4, -38, 24, 13], bottom: -14 },
  pato: { eyes: [[14, -78], [26, -78]], arm: [28, -36], top: -94, deco: [-6, -32, 20, 12], bottom: -12 },
};
function bodyArt(body, col) {
  const dk = shade(col, -0.25);
  const lt = shade(col, 0.45);
  switch (body) {
    case 'robo':
      return ln('M0 -108 L0 -118', '#5A6270', 3) + c(0, -120, 4, '#FF5C7A') +
        r(-22, -108, 44, 38, col, 8) + r(-22, -80, 44, 10, dk, 4) + r(-6, -72, 12, 8, '#9AA7B4', 2) +
        r(-28, -66, 56, 52, col, 9) + r(-18, -58, 36, 26, lt, 5) + c(-8, -45, 4, '#FF5C7A') + c(4, -45, 4, '#FFD23F') + c(14, -45, 3, '#7CF29C') + r(-28, -24, 56, 10, dk, 4);
    case 'carro':
      return p('M-52 -14 L-52 -34 Q-50 -42 -40 -44 L-26 -46 L-12 -64 Q-8 -68 0 -68 L26 -68 Q34 -68 38 -60 L46 -44 Q56 -42 56 -32 L56 -14 Z', col) +
        p('M-8 -60 L-18 -46 L4 -46 L4 -60 Z', '#CFEFFF') + p('M10 -60 L10 -46 L36 -46 L30 -58 Q28 -60 24 -60 Z', '#CFEFFF') +
        r(-52, -24, 108, 6, dk, 3) + c(50, -34, 4, '#FFF4B0') + r(-54, -32, 6, 6, '#FF5C7A', 2);
    case 'foguete':
      return p('M-22 -34 L-38 -16 L-34 -12 L-20 -22 Z', dk) + p('M22 -34 L38 -16 L34 -12 L20 -22 Z', dk) +
        p('M0 -126 Q26 -98 22 -32 L-22 -32 Q-26 -98 0 -126 Z', col) + p('M0 -126 Q14 -112 18 -96 L-18 -96 Q-14 -112 0 -126 Z', '#FFFFFF', 'opacity=".9"') +
        c(0, -78, 14, '#FFFFFF') + c(0, -78, 10, '#CFEFFF') + r(-12, -32, 24, 12, '#9AA7B4', 3) + r(-22, -40, 44, 6, dk, 3);
    case 'dino':
      return p('M-26 -30 Q-56 -32 -66 -16 Q-46 -22 -30 -18 Z', col) +
        e(-4, -36, 32, 22, col) + p('M12 -50 Q20 -80 30 -92 L44 -90 Q34 -74 28 -46 Z', col) + e(38, -94, 15, 11, col) +
        e(-4, -30, 22, 12, lt) + [[-22, -56], [-10, -60], [2, -60], [14, -56]].map(([x, y]) => p(`M${x - 6} ${y + 4} L${x} ${y - 8} L${x + 6} ${y + 4} Z`, dk)).join('') +
        ln('M42 -88 Q48 -86 52 -90', dk, 2);
    case 'pato':
      return p('M-36 -38 L-48 -50 L-34 -46 Z', col) + e(-4, -32, 34, 22, col) + e(-2, -28, 24, 14, lt) +
        c(18, -74, 18, col) + p('M32 -74 Q50 -72 50 -66 Q44 -62 32 -66 Z', '#FF8C1A') + p('M32 -70 L48 -68', '#D96B00');
    default: // urso
      return c(-20, -100, 10, col) + c(20, -100, 10, col) + c(-20, -100, 5, lt) + c(20, -100, 5, lt) +
        e(0, -36, 28, 26, col) + e(0, -32, 18, 16, lt) + c(0, -80, 26, col) + e(0, -72, 12, 9, lt) + e(0, -76, 5, 3.6, '#3B2A2A') + ln('M0 -73 L0 -69 M-4 -67 Q0 -64 4 -67', '#3B2A2A', 1.6);
  }
}
function eyesArt(body, kind) {
  const [[x1, y1], [x2, y2]] = (GEO[body] || GEO.urso).eyes;
  switch (kind) {
    case 'grande': return [[x1, y1], [x2, y2]].map(([x, y]) => c(x, y, 6.5, '#FFFFFF', 'stroke="#2B2B2B" stroke-width="1.2"') + c(x + 1, y + 1, 2.4, '#2B2B2B')).join('');
    case 'sono': return [[x1, y1], [x2, y2]].map(([x, y]) => c(x, y, 4.2, '#FFFFFF') + p(`M${x - 5} ${y - 1} Q${x} ${y - 7} ${x + 5} ${y - 1} Z`, '#3B2A2A', 'opacity=".75"') + c(x, y + 1, 1.8, '#2B2B2B')).join('');
    case 'estrela': return [[x1, y1], [x2, y2]].map(([x, y]) => p(star(x, y, 6.5, 2.8), '#FFD23F', 'stroke="#E0A800" stroke-width="1"')).join('');
    case 'visor': return r(Math.min(x1, x2) - 8, y1 - 5, Math.abs(x2 - x1) + 16, 10, '#2B3545', 5) + r(Math.min(x1, x2) - 4, y1 - 2, Math.abs(x2 - x1) + 8, 4, '#5FE3FF', 2, 'class="ft-visor"');
    default: return [[x1, y1], [x2, y2]].map(([x, y]) => c(x, y, 3.6, '#2B2B2B') + c(x + 1.2, y - 1.2, 1.2, '#FFFFFF')).join('');
  }
}
function armsArt(body, kind, col) {
  const [ax, ay] = (GEO[body] || GEO.urso).arm;
  const dk = shade(col, -0.25);
  const side = (s) => {
    const x = ax * s;
    switch (kind) {
      case 'bracos': return `<g class="ft-arm" style="transform-origin:${x}px ${ay}px">${e(x + 8 * s, ay + 8, 8, 14, col, `transform="rotate(${-30 * s} ${x + 8 * s} ${ay + 8})"`)}${c(x + 14 * s, ay + 18, 5, shade(col, 0.4))}</g>`;
      case 'garras': return `<g class="ft-arm" style="transform-origin:${x}px ${ay}px">${ln(`M${x} ${ay} L${x + 14 * s} ${ay + 6} L${x + 20 * s} ${ay + 20}`, '#8D99A8', 6)}${c(x + 14 * s, ay + 6, 3.4, '#5A6270')}${ln(`M${x + 20 * s} ${ay + 20} l${-6 * s} 8 M${x + 20 * s} ${ay + 20} l${6 * s} 7`, '#5A6270', 4)}</g>`;
      case 'asas': return `<g class="ft-wing" style="transform-origin:${x}px ${ay}px">${p(`M${x} ${ay} Q${x + 30 * s} ${ay - 34} ${x + 40 * s} ${ay - 10} Q${x + 30 * s} ${ay - 8} ${x + 34 * s} ${ay + 4} Q${x + 20 * s} ${ay} ${x + 22 * s} ${ay + 12} Q${x + 10 * s} ${ay + 8} ${x} ${ay + 8} Z`, '#FFFFFF', `stroke="${dk}" stroke-width="1.6"`)}</g>`;
      default: return '';
    }
  };
  return side(-1) + side(1);
}
function locArt(body, kind) {
  const g = GEO[body] || GEO.urso;
  const b = g.bottom;
  switch (kind) {
    case 'rodas': return `<g class="ft-wheels">${[-26, 26].map((x) => `<g class="ft-wheel" style="transform-origin:${x}px ${b + 2}px">${c(x, b + 2, 12, '#2B2B33')}${c(x, b + 2, 5.5, '#C9D2DC')}${ln(`M${x - 9} ${b + 2} L${x + 9} ${b + 2}`, '#8D99A8', 2)}</g>`).join('')}</g>`;
    case 'esteira': return r(-40, b - 6, 80, 20, '#3A3F4A', 10) + [-26, -9, 9, 26].map((x) => c(x, b + 4, 6, '#8D99A8')).join('') + ln(`M-36 ${b - 6} L36 ${b - 6}`, '#5A6270', 2, 'stroke-dasharray="4 4" class="ft-tread"');
    case 'mola': return ln(`M0 ${b} L-10 ${b + 3} L10 ${b + 6} L-10 ${b + 9} L10 ${b + 12}`, '#9AA7B4', 3.4) + r(-16, -2, 32, 4, '#5A6270', 2);
    case 'helice': return '';
    default: // pezinhos (o carro e o foguete ficam no chão mesmo)
      return body === 'carro' ? '' : body === 'foguete' ? r(-6, b, 12, 8, '#FF8C1A', 3) : e(-12, -5, 11, 6, shade('#3B2A2A', 0.2)) + e(12, -5, 11, 6, shade('#3B2A2A', 0.2));
  }
}
function patternArt(body, pat) {
  if (!pat || pat === 'liso') return '';
  const [cx, cy, rx, ry] = (GEO[body] || GEO.urso).deco;
  const pts = [[-0.6, -0.4], [0.5, -0.5], [0, 0.1], [-0.5, 0.55], [0.6, 0.5]].map(([u, v]) => [cx + u * rx, cy + v * ry]);
  switch (pat) {
    case 'bolinhas': return pts.map(([x, y]) => c(x.toFixed(1), y.toFixed(1), 3.4, '#FFFFFF', 'opacity=".9"')).join('');
    case 'listras': return [-0.5, 0, 0.5].map((v) => ln(`M${(cx - rx * 0.9).toFixed(1)} ${(cy + v * ry).toFixed(1)} L${(cx + rx * 0.9).toFixed(1)} ${(cy + v * ry).toFixed(1)}`, '#FFFFFF', 3, 'opacity=".85"')).join('');
    case 'estrelas': return pts.slice(0, 4).map(([x, y]) => p(star(x, y, 5, 2.2), '#FFE45C', 'stroke="#E0A800" stroke-width=".8"')).join('');
    default: return pts.map(([x, y], i) => p(star(x, y, i % 2 ? 2.6 : 3.8, 1), i % 2 ? '#FFFFFF' : '#FFF1A8', 'class="ft-glit"')).join('');
  }
}
// t = { body, loc, arms, eyes, color, pat }
export function toySVG(tIn) {
  const t = normToy(tIn);
  const col = colorOf(t.color);
  const g = GEO[t.body] || GEO.urso;
  const lift = t.loc === 'rodas' ? -12 : t.loc === 'esteira' ? -12 : t.loc === 'mola' ? -12 : 0;
  const heli = t.loc === 'helice'
    ? `${ln(`M0 ${g.top + 6} L0 ${g.top - 6}`, '#5A6270', 3)}<g class="ft-heli" style="transform-origin:0px ${g.top - 7}px">${e(0, g.top - 7, 30, 4, '#FF5C7A')}${e(0, g.top - 7, 30, 4, '#FFD23F', `transform="rotate(90 0 ${g.top - 7})" opacity=".0"`)}</g>${c(0, g.top - 7, 3.4, '#2B2B33')}` : '';
  const behindArms = t.body === 'dino' ? armsArt(t.body, t.arms, col) : '';
  return `<g class="ft-toy">${e(0, 2, 40, 6, '#000', 'opacity=".14"')}${locArt(t.body, t.loc)}<g transform="translate(0 ${lift})">${behindArms}${t.arms === 'asas' ? armsArt(t.body, t.arms, col) : ''}${bodyArt(t.body, col)}${patternArt(t.body, t.pat)}${eyesArt(t.body, t.eyes)}${t.arms !== 'asas' && t.body !== 'dino' ? armsArt(t.body, t.arms, col) : ''}${heli}</g></g>`;
}
// miniatura de uma peça para o botão (desenha o brinquedo com aquela peça trocada)
function thumbSVG(t) {
  return `<svg viewBox="-62 -132 124 140" aria-hidden="true">${toySVG(t)}</svg>`;
}

// ---------- CSS do editor e do teste ----------
const CSS = `
.trip.treeed.fabed{background:radial-gradient(circle at 30% 40%,#FFF6E0,#F4D6A8)}
.fabed .te-svg{background:linear-gradient(#E9F6FF,#CFE6F5);border-radius:22px}
.fabed .te-it svg{background:#FFF3DC}
.fabed .fm-wish{margin:0;font-size:14px;font-weight:600;color:#2E6B57;background:#E3F6EC;border-radius:12px;padding:4px 10px}
.fabed .te-it.dot svg{background:none}
.fabed .fm-dot{width:34px;height:34px;border-radius:50%;border:3px solid #fff;box-shadow:0 2px 0 rgba(0,0,0,.15)}
.ft-heli{animation:ftHeli .25s linear infinite}
@keyframes ftHeli{from{transform:scaleX(1)}50%{transform:scaleX(.15)}to{transform:scaleX(1)}}
.ft-wing{animation:ftWing .5s ease-in-out infinite alternate}
@keyframes ftWing{from{transform:rotate(-8deg)}to{transform:rotate(14deg)}}
.ft-glit{animation:tw 1s ease-in-out infinite alternate}
.ft-visor{animation:ftVisor 1.6s ease-in-out infinite alternate}
@keyframes ftVisor{from{opacity:.5}to{opacity:1}}
.fm-toy{transition:transform .25s}
.fm-test .fm-run-rodas{animation:fmRodas 2.6s ease-in-out}
@keyframes fmRodas{0%{transform:translateX(0)}35%{transform:translateX(70px)}70%{transform:translateX(-70px)}100%{transform:translateX(0)}}
.fm-test .fm-run-rodas .ft-wheel,.fm-test .fm-run-esteira .ft-wheel{animation:fmSpin .4s linear infinite}
@keyframes fmSpin{to{transform:rotate(360deg)}}
.fm-test .fm-run-esteira{animation:fmEsteira 2.6s linear}
@keyframes fmEsteira{0%{transform:translateX(-40px)}100%{transform:translateX(40px)}}
.fm-test .fm-run-esteira .ft-tread{animation:fmTread .3s linear infinite}
@keyframes fmTread{to{stroke-dashoffset:-8}}
.fm-test .fm-run-mola{animation:fmMola .52s ease-in-out 5}
@keyframes fmMola{0%,100%{transform:translateY(0) scaleY(1)}20%{transform:translateY(0) scaleY(.85)}55%{transform:translateY(-46px) scaleY(1.05)}}
.fm-test .fm-run-helice{animation:fmHelice 2.6s ease-in-out}
@keyframes fmHelice{0%{transform:translateY(0) rotate(0)}40%{transform:translateY(-60px) rotate(-6deg)}70%{transform:translateY(-50px) rotate(8deg)}100%{transform:translateY(0) rotate(0)}}
.fm-test .fm-run-voa{animation:fmVoa 2.6s ease-in-out}
@keyframes fmVoa{0%{transform:translate(0,0)}30%{transform:translate(-20px,-40px)}60%{transform:translate(24px,-56px)}100%{transform:translate(0,0)}}
.fm-test .fm-run-foguete{animation:fmFoguete 2.6s ease-in}
@keyframes fmFoguete{0%{transform:translateY(0)}20%{transform:translateY(4px)}80%{transform:translateY(-120px)}81%{transform:translateY(80px)}100%{transform:translateY(0)}}
.fm-test .fm-run-danca{animation:fmDanca .5s ease-in-out 5 alternate}
@keyframes fmDanca{from{transform:rotate(-10deg)}to{transform:rotate(10deg)}}
.fm-test .fm-run-crazy{animation:fmCrazy 2.6s ease-in-out}
@keyframes fmCrazy{0%{transform:translate(0,0) rotate(0)}20%{transform:translate(40px,-30px) rotate(20deg)}40%{transform:translate(-50px,-10px) rotate(-30deg)}60%{transform:translate(30px,-50px) rotate(200deg)}80%{transform:translate(-10px,-20px) rotate(340deg)}100%{transform:translate(0,0) rotate(360deg)}}
.fm-fire{opacity:0}.fm-test .fm-run-foguete .fm-fire{opacity:1;animation:flick .12s ease-in-out infinite alternate}
.fm-stamp{position:absolute;left:50%;top:44%;translate:-50% -50%;font:900 30px Fredoka,Arial,sans-serif;color:#2FA35F;border:5px solid #2FA35F;border-radius:14px;padding:4px 14px;background:rgba(255,255,255,.85);rotate:-12deg;animation:fmStamp .35s cubic-bezier(.34,1.56,.64,1);pointer-events:none}
@keyframes fmStamp{from{scale:2.4;opacity:0}to{scale:1;opacity:1}}
.fm-laugh{position:absolute;font-size:30px;animation:fmLaugh 1.3s ease-out forwards;pointer-events:none}
@keyframes fmLaugh{from{transform:translateY(0);opacity:1}to{transform:translateY(-70px);opacity:0}}
.fm-end .trip-arrive-card{max-height:calc(100% - 16px);overflow:auto;padding-top:8px;padding-bottom:8px}
.fm-end .trip-arrive-card>svg{width:104px;height:104px;display:block;margin:0 auto}
.fm-end .fm-faces{display:flex;justify-content:center;gap:4px;margin:-2px 0 2px}
.fm-end .fm-faces svg{width:40px;height:56px}
.fm-end p{margin:2px 0}
.fm-end .fm-big{font:800 22px Fredoka,Arial,sans-serif;color:#D9263D;margin:2px 0}
`;
let cssOn = false;
function addCSS() {
  if (cssOn) return;
  cssOn = true;
  const s = document.createElement('style');
  s.textContent = CSS;
  document.head.appendChild(s);
}

// como o brinquedo se mexe no teste
function testMove(t) {
  if (isCrazy(t)) return 'crazy';
  if (t.loc === 'rodas') return 'rodas';
  if (t.loc === 'esteira') return 'esteira';
  if (t.body === 'foguete') return 'foguete';
  if (t.arms === 'asas') return 'voa';
  return 'danca';
}

const TABS = [
  { id: 'body', icon: '🧸', name: 'Corpo', list: FT_BODIES },
  { id: 'loc', icon: '🛞', name: 'Andar', list: FT_LOCS },
  { id: 'arms', icon: '🦾', name: 'Braços', list: FT_ARMS },
  { id: 'eyes', icon: '👀', name: 'Olhos', list: FT_EYES },
  { id: 'color', icon: '🎨', name: 'Cor', list: FT_COLORS },
];
const TIPS = {
  body: 'Escolha o corpo do brinquedo.',
  loc: 'Como ele anda? Rodas, esteira, mola... ou hélice!',
  arms: 'Bracinhos, garras de robô ou asinhas?',
  eyes: 'Que olhinhos ele vai ter?',
  color: 'Qual é a cor dele?',
};

// opts: { wish: { body, color, kid }, sfx(name), laughs: [svg de elfo rindo] }
// resolve { toy, crazy, name } ou null (saiu sem testar)
export function openMontagem({ wish = null, sfx = () => {}, start = null, title = '🔧 Montar o brinquedo', elfFace = '', onCrazy = null } = {}) {
  addCSS();
  return new Promise((resolve) => {
    const t = normToy(start || (wish ? { ...DEFAULT_TOY, body: wish.body, color: wish.color, ...(NATURAL[wish.body] ? { loc: NATURAL[wish.body].loc[0], arms: NATURAL[wish.body].arms[0] } : {}) } : DEFAULT_TOY));
    let tab = 'body';
    const el = document.createElement('div');
    el.className = 'trip treeed fabed';
    el.innerHTML = `<div class="te-stage" style="position:relative"><svg class="te-svg" viewBox="-130 -178 260 214" preserveAspectRatio="xMidYMid meet">
        ${r(-130, 2, 260, 40, '#B5763E')}${r(-130, 2, 260, 6, '#8C5A33')}${[-110, -60, -10, 40, 90].map((x) => r(x, 14, 2, 22, '#8C5A33', 0, 'opacity=".5"')).join('')}
        ${c(-96, -140, 3, '#FFFFFF', 'opacity=".8"')}${c(96, -150, 2.5, '#FFFFFF', 'opacity=".8"')}${c(80, -110, 2, '#FFFFFF', 'opacity=".7"')}
        <g class="fm-toy"><g class="fm-mover">${p('M-10 -14 Q0 26 10 -14 Z', '#FF8C1A', 'class="fm-fire"')}<g class="fm-art"></g></g></g></svg></div>
      <div class="te-side">
        <h2>${title}</h2>
        ${wish ? `<p class="fm-wish">📮 Pedido de ${wish.kid}: ${(FT_BODIES.find((b) => b.id === wish.body) || {}).icon || '🎁'} ${(FT_BODIES.find((b) => b.id === wish.body) || {}).name || ''} ${(FT_COLORS.find((k) => k.id === wish.color) || {}).name.toLowerCase()}</p>` : ''}
        <div class="te-tabs">${TABS.map((x) => `<button data-tab="${x.id}">${x.icon} ${x.name}</button>`).join('')}</div>
        <div class="te-items"></div>
        <p class="te-tip"></p>
        <div class="te-tools"><button data-t="rand">🎲 Surpresa</button></div>
        <div class="te-btns"><button class="big-btn grey" data-x="out">Sair</button><button class="big-btn red" data-x="test">▶️ Testar!</button></div>
      </div>`;
    document.getElementById('app').appendChild(el);
    const $ = (s) => el.querySelector(s);
    const draw = () => { $('.fm-art').innerHTML = toySVG(t); };
    function items() {
      const T = TABS.find((x) => x.id === tab);
      $('.te-tabs').querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.tab === tab));
      $('.te-tip').textContent = TIPS[tab];
      $('.te-items').innerHTML = T.list.map((it) => {
        if (tab === 'color') return `<button class="te-it dot ${t.color === it.id ? 'on' : ''}" data-v="${it.id}"><span class="fm-dot" style="background:${it.c}"></span><small>${it.name}</small></button>`;
        return `<button class="te-it ${t[tab] === it.id ? 'on' : ''}" data-v="${it.id}">${thumbSVG({ ...t, [tab]: it.id })}<small>${it.name}</small></button>`;
      }).join('');
    }
    $('.te-tabs').addEventListener('click', (ev) => {
      const b = ev.target.closest('button');
      if (!b) return;
      sfx('tap');
      tab = b.dataset.tab;
      items();
    });
    $('.te-items').addEventListener('click', (ev) => {
      const b = ev.target.closest('.te-it');
      if (!b) return;
      sfx('pop');
      t[tab] = b.dataset.v;
      draw();
      items();
    });
    $('.te-tools').addEventListener('click', () => {
      sfx('boing');
      const pick = (list) => list[Math.floor(Math.random() * list.length)].id;
      t.body = pick(FT_BODIES); t.loc = pick(FT_LOCS); t.arms = pick(FT_ARMS); t.eyes = pick(FT_EYES); t.color = pick(FT_COLORS);
      draw();
      items();
    });
    const close = (val) => {
      el.classList.add('bye');
      setTimeout(() => el.remove(), 350);
      resolve(val);
    };
    let testing = false;
    $('.te-btns').addEventListener('click', (ev) => {
      const b = ev.target.closest('button');
      if (!b || testing) return;
      if (b.dataset.x === 'out') { sfx('tap'); close(null); return; }
      // ▶️ teste: o brinquedo anda, voa, pula... e o resultado aparece
      testing = true;
      sfx('whoosh');
      const mv = testMove(t);
      const mover = $('.fm-mover');
      mover.setAttribute('class', `fm-mover fm-run-${mv}`);
      el.classList.add('fm-test');
      const crazy = isCrazy(t);
      const name = toyName(t);
      const stage = $('.te-stage');
      if (crazy) {
        // os elfos rolando de rir
        setTimeout(() => {
          sfx('boing');
          ['😂', '🤣', '😆', '😂'].forEach((ch, i) => setTimeout(() => {
            const s = document.createElement('span');
            s.className = 'fm-laugh';
            s.textContent = ch;
            s.style.left = `${15 + i * 22}%`;
            s.style.top = '60%';
            stage.appendChild(s);
            setTimeout(() => s.remove(), 1400);
          }, i * 180));
        }, 900);
      }
      setTimeout(() => {
        el.classList.remove('fm-test');
        mover.setAttribute('class', 'fm-mover');
        if (!crazy) {
          sfx('reward');
          const st = document.createElement('div');
          st.className = 'fm-stamp';
          st.textContent = 'APROVADO ✔';
          stage.appendChild(st);
        }
        const end = document.createElement('div');
        end.className = 'trip-arrive fm-end';
        end.innerHTML = `<div class="trip-arrive-card">
          <svg viewBox="-70 -140 140 150" aria-hidden="true">${toySVG(t)}</svg>
          <p class="fm-big">${crazy ? `🤪 ${name}!` : `⭐ ${name} aprovado pela Chefe!`}</p>
          <p>${crazy ? 'Brinquedo maluco! Os elfos estão rolando de rir. Ele vai para o <b>Museu dos Brinquedos Malucos</b>!' : 'Funcionou direitinho no teste. Carimbado e aprovado!'}</p>
          ${elfFace ? `<div class="fm-faces">${elfFace}</div>` : ''}
          <div class="te-btns"><button class="big-btn grey" data-e="again">🔧 Montar outro</button><button class="big-btn red" data-e="ok">${crazy ? '🏛️ Pro Museu!' : '✅ Pronto!'}</button></div></div>`;
        setTimeout(() => { el.appendChild(end); sfx(crazy ? 'gift' : 'found'); }, crazy ? 200 : 900);
        end.addEventListener('click', (e2) => {
          const bb = e2.target.closest('button');
          if (!bb) return;
          sfx('tap');
          const result = { toy: { ...t }, crazy, name };
          if (bb.dataset.e === 'ok') { close(result); return; }
          // montar outro: o maluco já foi para o Museu (quem chamou guarda) e o editor recomeça
          end.remove();
          const stp = stage.querySelector('.fm-stamp');
          if (stp) stp.remove();
          testing = false;
          if (crazy && onCrazy) onCrazy(result);
        });
      }, 2700);
    });
    draw();
    items();
  });
}

// ---------- miniatura para listas (museu, quadro) ----------
export function toyThumb(t, size = 64) {
  return `<svg viewBox="-62 -132 124 140" width="${size}" height="${size}" aria-hidden="true">${toySVG(t)}</svg>`;
}
export { shade };
