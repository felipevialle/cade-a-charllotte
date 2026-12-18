// Bebidas novas do cardápio de festa (v5.30): ☕ cappuccino com desenho, 🍋 limonada, 🍦 milkshake da Rochinha e 🍧 raspadinha.
// Cada uma tem um gesto que a barraca ainda não tinha: desenhar na espuma, espremer tocando rápido,
// fazer a bola de sorvete arrastando a colher no pote e girar a manivela do gelo.
// As receitas são compradas na lojinha e só entram nos pedidos depois disso.
// Aqui ficam os pedidos, os desenhos e as estrelinhas; o passo a passo fica em cha.js (STEP.capu, STEP.limo, STEP.shake, STEP.rasp).
const r = (x, y, w, h, f, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''} fill="${f}" ${extra}/>`;
const c = (cx, cy, rad, f, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${f}" ${extra}/>`;
const e = (cx, cy, rx, ry, f, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const p = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const line = (d, col, w = 2, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const f1 = (v) => Number(v).toFixed(1);
const pickOne = (a) => a[Math.floor(Math.random() * a.length)];
const rint = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
const joinE = (a) => (a.length <= 1 ? a.join('') : `${a.slice(0, -1).join(', ')} e ${a[a.length - 1]}`);
const num = (x, y, n) => `<text x="${x}" y="${y}" font-size="15" font-weight="900" fill="#6B4A3A" font-family="Fredoka, Arial Rounded MT Bold, sans-serif">${n}</text>`;
const nada = (x, y, t) => `<text x="${x}" y="${y + 4}" font-size="10" text-anchor="middle" fill="#9A8A80" font-weight="700">${t}</text>`;
// mistura duas cores (#RRGGBB) na proporção t (0 = a, 1 = b)
function mixCol(a, b, t) {
  const k = clamp01(t);
  const A = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const B = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `#${A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join('')}`;
}
const MILK = '#FFF8EE';

// ---------- cardápio ----------
export const NOVAS = ['capu', 'limo', 'shake', 'rasp'];
export const NOVA_NAME = { capu: 'cappuccino com desenho', limo: 'limonada', shake: 'milkshake da Rochinha', rasp: 'raspadinha' };
export const NOVA_STEPS = {
  capu: [{ id: 'cafe', icon: '☕', name: 'Café' }, { id: 'espuma', icon: '🥛', name: 'Espuma' }, { id: 'desenho', icon: '✏️', name: 'Desenho' }, { id: 'final', icon: '🍬', name: 'Açúcar' }],
  limo: [{ id: 'limoes', icon: '🍋', name: 'Espremer' }, { id: 'acucar', icon: '🥄', name: 'Açúcar' }, { id: 'agua', icon: '💧', name: 'Água' }, { id: 'final', icon: '🧊', name: 'Gelo' }],
  shake: [{ id: 'sorvete', icon: '🍨', name: 'Sorvete' }, { id: 'leite', icon: '🥛', name: 'Leite' }, { id: 'bater', icon: '🌪️', name: 'Bater' }, { id: 'topo', icon: '🍒', name: 'Cobertura' }],
  rasp: [{ id: 'gelo', icon: '❄️', name: 'Ralar o gelo' }, { id: 'caldas', icon: '🎨', name: 'Caldas' }, { id: 'final', icon: '✨', name: 'Enfeite' }],
};
// por dentro dos copos novos (0 = vazio, 1 = na borda), como INNER em cha.js
export const NOVA_INNER = {
  capu: { bot: -12, top: -46, w: 31, opaque: true },
  limo: { clip: 'M-20.4 -91 L20.4 -91 L16.4 -3 L-16.4 -3 Z', bot: -3, top: -91, w: 19 },
  shake: { clip: 'M-22.4 -104 L22.4 -104 L13 -21 L-13 -21 Z', bot: -21, top: -104, w: 20 },
  rasp: { bot: -6, top: -58, w: 27, opaque: true },
};
// as faixas douradas (gelo: o tamanho certo da montanha de gelo da raspadinha)
export const NOVA_BANDS = { cafe: 0.45, espuma: 0.88, agua: 0.8, leiteShake: 0.55, bater: 0.8, gelo: 0.75 };
export const CAFE = '#5A3220';
export const FOAM = '#F2E2CC';
const ART = '#8B5A3C'; // o desenho na espuma
export const WATER = '#DDF1FF';
const LEMON = '#F4D24A';

// os desenhos da espuma (cada traço é uma lista de pontos, numa espuma de raio 50)
export const SHAPES = {
  coracao: { name: 'Coração', art: 'um coração' },
  estrela: { name: 'Estrela', art: 'uma estrela' },
  patinha: { name: 'Patinha', art: 'uma patinha de gato' },
  abobora: { name: 'Abóbora', art: 'uma abóbora' },
  arvore: { name: 'Árvore', art: 'uma árvore de Natal' },
};
export const SHAPE_IDS = Object.keys(SHAPES);
const ring = (cx, cy, rx, ry, n) => Array.from({ length: n + 1 }, (_, i) => { const a = (i / n) * Math.PI * 2; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; });
const STROKES = {
  coracao: [Array.from({ length: 49 }, (_, i) => {
    const t = (i / 48) * Math.PI * 2;
    const s = Math.sin(t);
    return [32 * s * s * s, -2 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) - 5];
  })],
  estrela: [Array.from({ length: 11 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5; const k = i % 2 ? 14 : 34; return [Math.cos(a) * k, Math.sin(a) * k + 3]; })],
  patinha: [ring(0, 13, 16, 13, 20), ring(-23, -9, 7, 8.5, 10), ring(-8.5, -23, 7, 8.5, 10), ring(8.5, -23, 7, 8.5, 10), ring(23, -9, 7, 8.5, 10)],
  abobora: [ring(0, 7, 31, 24, 28), [[-11, -15], [-15, 7], [-11, 29]], [[11, -15], [15, 7], [11, 29]], [[0, -17], [2, -26], [8, -32]]],
  arvore: [[[0, -36], [-14, -16], [-7, -16], [-22, 4], [-12, 4], [-28, 24], [28, 24], [12, 4], [22, 4], [7, -16], [14, -16], [0, -36]], [[-5, 24], [-5, 34], [5, 34], [5, 24]]],
};
const DOTS = {};
// os pontinhos que ela cobre com o dedo (um a cada 7,5)
export function shapeDots(id) {
  if (DOTS[id]) return DOTS[id];
  const out = [];
  STROKES[id].forEach((st) => {
    out.push(st[0]);
    let carry = 0;
    for (let i = 1; i < st.length; i++) {
      const [x0, y0] = st[i - 1];
      const [x1, y1] = st[i];
      const d = Math.hypot(x1 - x0, y1 - y0);
      let t = 7.5 - carry;
      while (t <= d) { out.push([x0 + ((x1 - x0) * t) / d, y0 + ((y1 - y0) * t) / d]); t += 7.5; }
      carry = d - (t - 7.5);
    }
  });
  DOTS[id] = out.filter((q, i) => out.findIndex((o) => Math.hypot(o[0] - q[0], o[1] - q[1]) < 3.5) === i);
  return DOTS[id];
}
const shapeD = (id) => STROKES[id].map((st) => `M${st.map(([x, y]) => `${f1(x)} ${f1(y)}`).join(' L')}`).join(' ');
const traceD = (tr) => tr.filter((st) => st.length > 1).map((st) => `M${st.map(([x, y]) => `${f1(x)} ${f1(y)}`).join(' L')}`).join(' ');
// o desenho para os botões (caixa -40..40)
export const shapeIcon = (id) => c(0, 0, 40, FOAM) + line(shapeD(id), ART, 5);

export const DUSTS = { canela: { name: 'Canela', col: '#8B4A1E' }, choco: { name: 'Chocolate', col: '#3E2212' } };
export const LIMO_GARN = { limao: { name: 'Limão', borda: 'uma rodela de limão' }, morango: { name: 'Morango', borda: 'um morango' }, hortela: { name: 'Hortelã', borda: 'um raminho de hortelã' } };
export const FLAVORS = {
  morango: { name: 'Morango', col: '#F6A6BE', dark: '#E07094' },
  chocolate: { name: 'Chocolate', col: '#8A5232', dark: '#6A3820' },
  creme: { name: 'Creme', col: '#FFF0C4', dark: '#E8CF8E' },
};
export const FLAVOR_IDS = Object.keys(FLAVORS);
export const CALDAS = { choco: { name: 'Chocolate', col: '#4E2612' }, morango: { name: 'Morango', col: '#D9263D' }, caramelo: { name: 'Caramelo', col: '#C8781E' } };
export const SYRUPS = {
  morango: { name: 'Morango', col: '#E8455F' },
  uva: { name: 'Uva', col: '#7E4AB8' },
  laranja: { name: 'Laranja', col: '#F7922E' },
  limao: { name: 'Limão', col: '#5FBF4A' },
  tutti: { name: 'Tutti-frutti', col: '#4EA8F0' },
};
export const SYRUP_IDS = Object.keys(SYRUPS);

// ---------- pedidos ----------
// kind: uma das NOVAS; gid: quem pede (cada um tem o seu jeito)
export function novaOrder(kind, gid = '') {
  const max = gid === 'resmungo'; // o Resmungo pede tudo no máximo
  if (kind === 'capu') {
    return { kind, cup: 'capu', shape: max ? 'estrela' : gid === 'ossinho' ? 'abobora' : pickOne(SHAPE_IDS), sugar: max ? 3 : rint(0, 3), dust: max ? 'choco' : pickOne(['canela', 'choco', null]) };
  }
  if (kind === 'limo') {
    // o Márcio gosta azedinha (muito limão e pouco açúcar)
    if (gid === 'marcio') return { kind, cup: 'limo', lemons: 3, sugar: 1, rosa: Math.random() < 0.4, ice: rint(1, 3), garnish: 'limao' };
    return { kind, cup: 'limo', lemons: max ? 3 : rint(1, 3), sugar: max ? 3 : rint(1, 3), rosa: Math.random() < 0.6, ice: max ? 3 : rint(0, 3), garnish: pickOne(Object.keys(LIMO_GARN)) };
  }
  if (kind === 'shake') {
    const scoops = { morango: 0, chocolate: 0, creme: 0 };
    if (gid === 'jessica') { scoops.morango = rint(2, 3); if (Math.random() < 0.4) scoops.creme = 1; } else if (max) { scoops.morango = 1; scoops.chocolate = 1; scoops.creme = 1; } else if (Math.random() < 0.55) scoops[pickOne(FLAVOR_IDS)] = rint(2, 3);
    else { const [a, b] = shuffle(FLAVOR_IDS); scoops[a] = rint(1, 2); scoops[b] = 1; }
    const calda = gid === 'jessica' ? pickOne(['morango', null]) : max ? 'choco' : pickOne(['choco', 'morango', 'caramelo', null]);
    return { kind, cup: 'shake', scoops, calda, cereja: gid === 'jessica' || max || Math.random() < 0.6 };
  }
  // raspadinha: as caldas em listras, na ordem do desenho (o Ossinho: laranja e roxo, as cores da Vila)
  const syrups = gid === 'ossinho' ? shuffle(['laranja', 'uva']) : shuffle(SYRUP_IDS).slice(0, max ? 3 : rint(2, 3));
  return { kind: 'rasp', cup: 'rasp', syrups, cond: max || Math.random() < 0.5, confeito: max || Math.random() < 0.5 };
}
// o pedido em palavras (para a dica e para ler em voz alta)
export function novaText(o) {
  if (o.kind === 'capu') {
    const it = [o.sugar ? plural(o.sugar, 'cubinho de açúcar', 'cubinhos de açúcar') : 'sem açúcar'];
    if (o.dust) it.push(o.dust === 'canela' ? 'canela por cima' : 'chocolate em pó por cima');
    return `um cappuccino com ${SHAPES[o.shape].art} desenhado na espuma, ${joinE(it)}`;
  }
  if (o.kind === 'limo') {
    return `uma limonada${o.rosa ? ' rosa, com morango,' : ''} de ${plural(o.lemons, 'limão', 'limões')}, ${plural(o.sugar, 'colher de açúcar', 'colheres de açúcar')}, ${o.ice ? plural(o.ice, 'gelo', 'gelos') : 'sem gelo'} e ${LIMO_GARN[o.garnish].borda} na borda`;
  }
  if (o.kind === 'shake') {
    const it = FLAVOR_IDS.filter((f) => o.scoops[f]).map((f) => plural(o.scoops[f], `bola de ${FLAVORS[f].name.toLowerCase()}`, `bolas de ${FLAVORS[f].name.toLowerCase()}`));
    const top = [];
    if (o.calda) top.push(`calda de ${CALDAS[o.calda].name.toLowerCase()}`);
    if (o.cereja) top.push('uma cereja em cima');
    return `um milkshake com ${joinE(it)}${top.length ? `, ${joinE(top)}` : ', sem calda'}`;
  }
  const it = [];
  if (o.cond) it.push('leite condensado');
  if (o.confeito) it.push('confeitos');
  return `uma raspadinha com listras de ${joinE(o.syrups.map((s) => SYRUPS[s].name.toLowerCase()))}, nessa ordem${it.length ? `, com ${joinE(it)}` : ''}`;
}
const countBalls = (m, f) => (m.balls || []).filter((b) => b.f === f).length;
// quantas partes do pedido ela acertou (0 a 3)
export function novaHits(o, m) {
  if (o.kind === 'capu') return [m.shape === o.shape, m.sugar === o.sugar, (m.dust || null) === (o.dust || null)].filter(Boolean).length;
  if (o.kind === 'limo') return [m.lemons === o.lemons, m.sugar === o.sugar && !!m.rosa === !!o.rosa, m.ice === o.ice && m.garnish === o.garnish].filter(Boolean).length;
  if (o.kind === 'shake') return [FLAVOR_IDS.every((f) => countBalls(m, f) === (o.scoops[f] || 0)), (m.calda || null) === (o.calda || null), !!m.cereja === !!o.cereja].filter(Boolean).length;
  return [o.syrups.length === m.syrups.length && o.syrups.every((s, i) => m.syrups[i] === s), !!m.cond === !!o.cond, !!m.confeito === !!o.confeito].filter(Boolean).length;
}
// o que ela começa a montar
export function novaEmpty(o) {
  if (o.kind === 'capu') return { kind: 'capu', cup: 'capu', cafe: 0, foam: 0, shape: null, trace: [], cover: 0, sugar: 0, dust: null };
  if (o.kind === 'limo') return { kind: 'limo', cup: 'limo', lemons: 0, sq: 0, sugar: 0, rosa: false, water: 0, ice: 0, garnish: null };
  if (o.kind === 'shake') return { kind: 'shake', cup: 'shake', balls: [], milk: 0, blend: 0, foam: 0, chant: false, calda: null, cereja: false };
  return { kind: 'rasp', cup: 'rasp', ice: 0, spill: 0, syrups: [], cond: false, confeito: false };
}
// um exemplo pronto de cada bebida (lojinha)
export function novaSample(kind) {
  if (kind === 'capu') return { kind, cup: 'capu', cafe: 0.45, foam: 0.88, shape: 'coracao', perfect: true, sugar: 2, dust: null };
  if (kind === 'limo') return { kind, cup: 'limo', lemons: 2, sugar: 2, rosa: true, water: 0.8, ice: 2, garnish: 'limao' };
  if (kind === 'shake') return { kind, cup: 'shake', balls: [{ f: 'morango', size: 1 }, { f: 'creme', size: 1 }], milk: 0.55, blend: 1, foam: 0, chant: true, calda: 'morango', cereja: true };
  return { kind: 'rasp', cup: 'rasp', ice: 0.75, spill: 0, syrups: ['morango', 'laranja', 'tutti'], cond: true, confeito: false };
}

// ---------- desenhos (origem embaixo, no meio, como os copos de cha.js) ----------
const cube = (x, y, k = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${k})">${r(-3.6, -3.6, 7.2, 7.2, '#FFFFFF', 1.4, 'stroke="#D2C6B8" stroke-width="1"')}${line('M-2 -2 L1.5 -2', '#EDE6DD', 1)}</g>`;
export const cubeArt = (x, y, k = 1) => cube(x, y, k);
function dustDots(id, cx, cy, sx, sy, n = 26) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const a = i * 2.39996;
    const rr = Math.sqrt((i + 0.5) / n);
    s += c(f1(cx + Math.cos(a) * rr * sx), f1(cy + Math.sin(a) * rr * sy), 1.15, DUSTS[id].col, 'opacity=".85"');
  }
  return s;
}
// ☕ a xícara vista de cima (para desenhar na espuma). guide: os pontinhos; hit: os que ela já cobriu; perfect: o desenho certinho
export function capuTopSVG(m, { guide = false, hit = null, perfect = false } = {}) {
  let s = c(0, 0, 70, '#FFFFFF', 'stroke="#DCD2C6" stroke-width="2"') + c(0, 0, 61, 'none', 'stroke="#EFE8DF" stroke-width="1.5"');
  s += r(50, -9, 24, 18, '#FFFFFF', 9, 'stroke="#DCD2C6" stroke-width="2"');
  s += c(0, 0, 55, '#FFFFFF', 'stroke="#DCD2C6" stroke-width="2"') + c(0, 0, 53, 'none', 'stroke="#F49AC1" stroke-width="2.6" opacity=".75"');
  s += c(0, 0, 50, CAFE) + c(0, 0, 46, FOAM);
  if (guide && m.shape) shapeDots(m.shape).forEach(([x, y], i) => { if (!hit || !hit.has(i)) s += c(f1(x), f1(y), 2.6, '#B08A68', 'opacity=".8"'); });
  if ((perfect || m.perfect) && m.shape) s += line(shapeD(m.shape), ART, 4.6);
  const tr = m.trace || [];
  if (tr.length) s += line(traceD(tr), ART, 4.6) + tr.filter((st) => st.length === 1).map((st) => c(f1(st[0][0]), f1(st[0][1]), 2.3, ART)).join('');
  if (m.dust) s += dustDots(m.dust, 0, 0, 38, 38, 34);
  for (let i = 0; i < Math.min(4, m.sugar || 0); i++) {
    const a = ((118 + i * 16) * Math.PI) / 180;
    s += cube(Math.cos(a) * 63, Math.sin(a) * 63, 1.3);
  }
  return s;
}
// ☕ a xícara de lado (na bancada). cafeLv / foamLv: enquanto ela enche
export function capuSVG(m, { cafeLv = null, foamLv = null, big = true } = {}) {
  const cafe = cafeLv != null ? cafeLv : m.cafe || 0;
  const foam = foamLv != null ? Math.max(cafe, foamLv) : m.foam || 0;
  const L = Math.max(cafe, foam);
  let s = e(0, -4, 46, 7.5, '#FFFFFF', 'stroke="#DCD2C6" stroke-width="1.6"') + e(0, -5.5, 30, 4.5, '#F3EEE8');
  [[-38, -7], [-30, -3.5], [-35, -12.5], [-27, -9]].slice(0, Math.min(4, m.sugar || 0)).forEach(([x, y]) => { s += cube(x, y); });
  s += line('M29 -38 Q45 -39 43 -27 Q41 -16 26 -18', '#FFFFFF', 6) + line('M29 -38 Q45 -39 43 -27 Q41 -16 26 -18', '#DCD2C6', 1.3);
  s += p('M-32 -46 L32 -46 Q31 -16 19 -10 L-19 -10 Q-31 -16 -32 -46 Z', '#FFFFFF', 'stroke="#DCD2C6" stroke-width="1.6"');
  s += p('M-31.7 -41 L31.7 -41 L31.3 -36 L-31.3 -36 Z', '#F49AC1', 'opacity=".85"');
  s += p('M-6 -26 C-10 -30 -10 -34 -7 -34 C-6 -34 -6 -33 -6 -33 C-6 -33 -5 -34 -4 -34 C-1 -34 -1 -30 -6 -26 Z', '#F49AC1', 'opacity=".8"');
  s += line('M-25 -32 Q-24 -20 -17 -14', '#FFFFFF', 2.2, 'opacity=".5"');
  s += e(0, -46, 32, 6.5, '#EEE5DA');
  if (L > 0.01) {
    const k = clamp01(L / 0.88);
    const rx = 30 * k;
    const ry = 5.8 * k;
    const cy = -46 + 1.8 * (1 - k);
    s += e(0, f1(cy), f1(rx), f1(ry), CAFE);
    if (foam > cafe + 0.004) {
      const fx = rx * 0.88;
      const fy = ry * 0.86;
      s += e(0, f1(cy), f1(fx), f1(fy), FOAM);
      const art = (m.perfect && m.shape) ? shapeD(m.shape) : traceD(m.trace || []);
      if (art) s += `<g transform="translate(0 ${f1(cy)}) scale(${(fx / 50).toFixed(3)} ${(fy / 50).toFixed(3)})">${line(art, ART, 1.5, 'vector-effect="non-scaling-stroke"')}</g>`;
      if (m.dust) s += dustDots(m.dust, 0, cy, fx * 0.8, fy * 0.7, 18);
    }
  }
  s += e(0, -46, 32, 6.5, 'none', 'stroke="#DCD2C6" stroke-width="1.4"');
  if (big && L > 0.4) s += `<g class="ts-steam">${line('M-9 -52 q-6 -8 0 -16 q6 -8 0 -16', '#FFFFFF', 3, 'opacity=".8"')}${line('M9 -50 q-6 -8 0 -16 q6 -8 0 -16', '#FFFFFF', 3, 'opacity=".6"')}</g>`;
  return s;
}

// 🍋 limonada
export const juiceLv = (m) => Math.min(0.4, (m.lemons || 0) * 0.09);
const juiceCol = (m) => (m.rosa ? '#F27FA0' : LEMON);
export function limoCol(m, lv = null) {
  const j = juiceLv(m);
  const w = lv != null ? lv : m.water || 0;
  if (w <= j + 0.01) return juiceCol(m);
  return mixCol(juiceCol(m), m.rosa ? '#F7A9C0' : '#F8EDA2', Math.min(1, (w - j) / Math.max(0.1, 0.8 - j)));
}
// o enfeite da borda (no ponto x, y)
export function limoGarnSVG(id, x, y) {
  if (id === 'limao') {
    let s = c(x, y, 9, '#F4D24A', 'stroke="#E2B400" stroke-width="1.6"') + c(x, y, 6.6, '#FFF1A8');
    for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; s += line(`M${x} ${y} L${f1(x + Math.cos(a) * 6.4)} ${f1(y + Math.sin(a) * 6.4)}`, '#F4D24A', 1); }
    return s;
  }
  if (id === 'morango') {
    return p(`M${x} ${y + 9} C${x - 9} ${y + 3} ${x - 8} ${y - 6} ${x - 3} ${y - 6} C${x - 1} ${y - 6} ${x} ${y - 5} ${x} ${y - 5} C${x} ${y - 5} ${x + 1} ${y - 6} ${x + 3} ${y - 6} C${x + 8} ${y - 6} ${x + 9} ${y + 3} ${x} ${y + 9} Z`, '#E8455F')
      + p(`M${x - 5} ${y - 6} L${x} ${y - 11} L${x + 5} ${y - 6} L${x} ${y - 4} Z`, '#4FA35C') + [[-3, 0], [3, 1], [0, 4]].map(([dx, dy]) => c(x + dx, y + dy, 0.8, '#FFE9A0')).join('');
  }
  return p(`M${x} ${y + 6} Q${x - 11} ${y + 1} ${x - 8} ${y - 8} Q${x - 1} ${y - 4} ${x} ${y + 6} Z`, '#4FBF73', 'stroke="#2E8F4E" stroke-width="1"')
    + p(`M${x} ${y + 6} Q${x + 11} ${y} ${x + 7} ${y - 9} Q${x + 1} ${y - 4} ${x} ${y + 6} Z`, '#5FCF83', 'stroke="#2E8F4E" stroke-width="1"');
}
// o espremedor em cima do copo (sq: o quanto já espremeu o limão de agora)
function juicerSVG(sq, drip) {
  let s = e(0, -94, 27, 5, '#EAF4F7', 'opacity=".9" stroke="#9FB8C4" stroke-width="1.4"');
  s += p('M-12 -96 L0 -110 L12 -96 Z', '#EAF4F7', 'stroke="#9FB8C4" stroke-width="1.3"') + line('M-5 -97 L0 -108 M5 -97 L0 -108', '#9FB8C4', 1);
  const k = 1 - 0.38 * clamp01(sq);
  s += `<g transform="translate(0 ${f1(-103 + 4 * clamp01(sq))}) scale(${(1 + 0.12 * clamp01(sq)).toFixed(2)} ${k.toFixed(2)})">${p('M-17 0 A17 15 0 0 1 17 0 Z', LEMON, 'stroke="#E2B400" stroke-width="1.6"')}${e(0, -6, 7, 3, '#FFF6B8', 'opacity=".55"')}</g>`;
  if (drip) s += [[-4, -86], [3, -80], [-1, -72]].map(([x, y]) => e(x, y, 1.6, 2.4, LEMON)).join('');
  return s;
}
export function limoSVG(m, { lv = null, juicer = false, drip = false } = {}) {
  const IN = NOVA_INNER.limo;
  const ly = (v) => IN.bot + (IN.top - IN.bot) * clamp01(v);
  const level = Math.max(juiceLv(m), lv != null ? lv : m.water || 0);
  const col = limoCol(m, lv);
  let inside = '';
  if (level > 0.005) {
    const y0 = ly(level);
    inside += r(-30, f1(y0), 60, f1(IN.bot - y0 + 4), col, 0, 'opacity=".9"');
    const hgt = IN.bot - y0;
    for (let i = 0; i < 9; i++) {
      const y = IN.bot - 4 - ((i * 23) % Math.max(4, hgt - 5));
      if (y > y0 + 3) inside += e(-12 + ((i * 29) % 24), f1(y), 1.8, 1, m.rosa ? '#FFD0DC' : '#FFF7C2', 'opacity=".85"');
    }
  }
  const iy = level > 0.08 ? ly(level) + 6 : IN.bot - 9;
  for (let i = 0; i < Math.min(4, m.ice || 0); i++) {
    const x = [-8, 7, -1, 11][i];
    const y = iy + [0, 3, 9, 10][i];
    inside += `<g transform="rotate(${i % 2 ? 12 : -10} ${x} ${f1(y)})">${r(x - 6, f1(y - 6), 12, 12, '#E8F8FF', 3, 'opacity=".9" stroke="#FFFFFF" stroke-width="1.4"')}</g>`;
  }
  let s = `<g clip-path="url(#tsClip-limo)">${inside}</g>`;
  // o canudinho listrado (depois da água)
  if ((m.water || 0) > 0.1) s += `<g transform="rotate(-12 0 -40)">${r(-3, -114, 6, 104, '#FFFFFF', 3, 'stroke="#F2C94C" stroke-width="1"')}${[0, 1, 2, 3, 4, 5].map((i) => r(-3, -110 + i * 17, 6, 7, '#F2C94C')).join('')}</g>`;
  s += p('M-21 -92 L21 -92 L17 0 L-17 0 Z', '#EAF4F7', 'opacity=".3" stroke="#9FB8C4" stroke-width="1.6"');
  s += line('M-17 -84 L-13 -10', '#FFFFFF', 2.6, 'opacity=".6"') + e(0, 0, 17, 2.2, '#9FB8C4', 'opacity=".4"');
  if (m.garnish) s += limoGarnSVG(m.garnish, 18, -92);
  if (juicer) s += juicerSVG(m.sq || 0, drip);
  return s;
}
// limão cortado (para os desenhos do pedido)
export const lemonArt = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${p('M-9 0 A9 9 0 0 1 9 0 Z', LEMON, 'stroke="#E2B400" stroke-width="1.4"')}${p('M-6.5 0 A6.5 6.5 0 0 1 6.5 0 Z', '#FFF1A8')}${line('M0 0 L0 -6 M0 0 L-4.5 -4.5 M0 0 L4.5 -4.5', LEMON, 1)}</g>`;
export const sugarSpoonArt = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${line('M-9 8 L2 -1', '#B9C0CA', 3)}${e(5, -4, 7, 4.6, '#C9CED6', 'transform="rotate(-38 5 -4)"')}${e(5, -5.5, 5, 3.2, '#FFFFFF', 'transform="rotate(-38 5 -5.5)" stroke="#E5DED6" stroke-width=".8"')}</g>`;

// 🍦 milkshake
export function shakeCol(m) {
  const B = m.balls || [];
  if (!B.length) return MILK;
  const rgb = [0, 0, 0];
  const tot = B.reduce((s0, b) => s0 + b.size, 0) || 1;
  B.forEach((b) => [1, 3, 5].forEach((k, i) => { rgb[i] += (parseInt(FLAVORS[b.f].col.slice(k, k + 2), 16) * b.size) / tot; }));
  return mixCol(MILK, `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`, 0.85);
}
// uma bola de sorvete (com as pontinhas derretendo)
export function ballArt(f, x, y, k = 1) {
  const F = FLAVORS[f];
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${k.toFixed(2)})">${c(0, 0, 8, F.col, `stroke="${F.dark}" stroke-width="1.2"`)}${p('M-8 1 Q-6 5 -4 3 Q-2 6 0 3 Q2 6 4 3 Q6 5 8 1 Z', F.col, `stroke="${F.dark}" stroke-width="1"`)}${c(-3, -3, 2, '#FFFFFF', 'opacity=".45"')}${f === 'morango' ? c(3, -1, 0.8, '#E8455F') + c(-1, 2, 0.8, '#E8455F') : f === 'chocolate' ? c(3, -1, 0.9, '#4A2814') : ''}</g>`;
}
export const caldaArt = (id, x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${p('M0 -9 C5 -2 7 2 7 5 C7 9 3 11 0 11 C-3 11 -7 9 -7 5 C-7 2 -5 -2 0 -9 Z', CALDAS[id].col)}${e(-2, 3, 1.6, 2.6, '#FFFFFF', 'opacity=".4"')}</g>`;
export const cherryArt = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${line('M0 -4 Q2 -12 7 -14', '#4FA35C', 1.6)}${c(0, 0, 5.5, '#D9263D', 'stroke="#A8122A" stroke-width="1"')}${c(-1.8, -1.8, 1.5, '#FFFFFF', 'opacity=".6"')}</g>`;
const BALL_AT = [[-6, -31], [7, -32], [0, -44], [-8, -54], [8, -55]];
export function shakeSVG(m, { lv = null, blend = null, flow = 0, foam = 0, spindle = false } = {}) {
  const IN = NOVA_INNER.shake;
  const ly = (v) => IN.bot + (IN.top - IN.bot) * clamp01(v);
  const milk = lv != null ? lv : m.milk || 0;
  const bl = Math.min(1, blend != null ? blend : m.blend || 0);
  const col = mixCol(MILK, shakeCol(m), bl);
  const t = typeof performance !== 'undefined' ? performance.now() / 1000 : 0;
  let inside = '';
  if (milk > 0.005) inside += r(-30, f1(ly(milk)), 60, f1(IN.bot - ly(milk) + 4), col, 0, 'opacity=".9"');
  const k = Math.max(0, 1 - bl * 1.2);
  (m.balls || []).slice(0, BALL_AT.length).forEach((b, i) => {
    const [x0, y0] = BALL_AT[i];
    const w = flow > 0.05 ? flow : 0;
    const dx = w ? Math.sin(t * 13 + i * 1.3) * 3 * w : 0;
    const dy = w ? Math.cos(t * 10 + i * 1.7) * 3 * w : 0;
    if (k > 0.05) inside += `<g opacity="${(0.35 + 0.65 * k).toFixed(2)}">${ballArt(b.f, x0 + dx, y0 + dy, Math.min(1.35, 0.55 + 0.55 * b.size) * Math.max(0.2, k))}</g>`;
  });
  // bateu demais: espuma
  const fh = Math.min(1, (foam || m.foam || 0) / 0.3);
  if (fh > 0.01 && milk > 0.1) {
    const y = ly(milk);
    const top = y - 5 - 26 * fh;
    inside += r(-30, f1(top), 60, f1(y - top + 2), '#FFFFFF', 0, 'opacity=".96"');
    for (let i = 0; i < 8; i++) inside += c(-21 + i * 6, f1(top + (i % 2) * 2), 3.4 + (i % 3), '#FFFFFF', `stroke="${mixCol(col, '#FFFFFF', 0.25)}" stroke-width="1.1"`);
  }
  let s = `<g clip-path="url(#tsClip-shake)">${inside}</g>`;
  // a haste da máquina de milkshake (batendo, ela treme)
  if (spindle) {
    const jx = flow > 0.05 ? Math.sin(t * 40) * 1.6 * flow : 0;
    s += r(f1(-2 + jx), -150, 4, 116, '#C9CED6', 2) + r(f1(-7 + jx), -37, 14, 4, '#9AA3AE', 2) + r(-14, -158, 28, 10, '#E5414F', 4);
  }
  s += p('M-23 -105 L23 -105 L13.5 -20 L-13.5 -20 Z', '#EAF4F7', 'opacity=".3" stroke="#9FB8C4" stroke-width="1.6"');
  s += line('M-17 -96 L-10 -26', '#FFFFFF', 2.6, 'opacity=".6"');
  s += r(-3, -20, 6, 15, '#EAF4F7', 2, 'opacity=".6" stroke="#9FB8C4" stroke-width="1.3"') + e(0, -4, 17, 4.2, '#EAF4F7', 'opacity=".7" stroke="#9FB8C4" stroke-width="1.4"');
  // a cobertura
  let top = -105;
  if (m.chant) {
    s += e(0, -108, 22, 6.5, '#FFFFFF', 'stroke="#EADFD2" stroke-width="1.2"') + e(0, -115, 16, 5.5, '#FFFFFF', 'stroke="#EADFD2" stroke-width="1.2"') + e(0, -121, 10, 4.5, '#FFFFFF', 'stroke="#EADFD2" stroke-width="1.2"');
    s += p('M-4 -123 Q0 -131 4 -123 Z', '#FFFFFF', 'stroke="#EADFD2" stroke-width="1.2"');
    top = -126;
  }
  if (m.calda) {
    const cc = CALDAS[m.calda].col;
    s += line(m.chant ? 'M-18 -109 Q-10 -104 -4 -113 Q2 -120 8 -112 Q13 -106 18 -110' : 'M-19 -104 Q-6 -100 0 -104 Q8 -108 19 -104', cc, 2.6);
    s += line('M-19 -103 L-18 -95 M12 -103 L11 -97', cc, 2.4, 'opacity=".85"');
  }
  if (m.cereja) s += cherryArt(3, top - 3);
  if (m.chant || m.cereja) s += `<g transform="rotate(14 0 -100)">${r(-3, -128, 6, 60, '#FFFFFF', 3, 'stroke="#E5414F" stroke-width="1"')}${[0, 1, 2, 3].map((i) => r(-3, -124 + i * 13, 6, 5, '#E5414F')).join('')}</g>`;
  return s;
}

// 🍧 raspadinha
const DOME_W = 29;
const domeTop = (x, h) => -59 - h * Math.sqrt(Math.max(0, 1 - (x / DOME_W) ** 2));
function domePath(x0, x1, h) {
  const pts = [];
  for (let x = x0; x < x1; x += 2) pts.push(`${f1(x)} ${f1(domeTop(x, h))}`);
  pts.push(`${f1(x1)} ${f1(domeTop(x1, h))}`);
  return `M${f1(x0)} -59 L${pts.join(' L')} L${f1(x1)} -59 Z`;
}
export const syrupArt = (id, x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${p('M0 -9 C5 -2 7 2 7 5 C7 9 3 11 0 11 C-3 11 -7 9 -7 5 C-7 2 -5 -2 0 -9 Z', SYRUPS[id].col)}${e(-2, 3, 1.6, 2.6, '#FFFFFF', 'opacity=".45"')}</g>`;
export const condArt = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${r(-8, -8, 16, 18, '#E8F0FA', 2.5, 'stroke="#9FB2CC" stroke-width="1.2"')}${r(-8, -3, 16, 7, '#4E7BC8')}${p('M-6 -8 Q-2 -14 2 -8 Z', '#FFF6DF', 'stroke="#E9D9B5" stroke-width=".8"')}</g>`;
export const confArt = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${[[-6, -3, '#E8455F', 20], [0, -6, '#4EA8F0', -30], [5, -1, '#FFD23F', 40], [-2, 3, '#5FBF4A', -10], [6, 5, '#B57EDC', 15], [-7, 5, '#F7922E', 60]].map(([cx, cy, col, a]) => `<rect x="${cx - 3}" y="${cy - 1}" width="6" height="2.4" rx="1.2" fill="${col}" transform="rotate(${a} ${cx} ${cy})"/>`).join('')}</g>`;
export function raspSVG(m, { big = true } = {}) {
  const ice = m.ice || 0;
  const h = 46 * Math.min(1.14, ice);
  let s = '';
  // derramou: gelo caindo do lado do copo
  if (ice > 1.01) { const k = Math.min(1, (ice - 1) / 0.2); s += e(-31, -2, 7 + 6 * k, 3 + 2 * k, '#EEF8FF', 'stroke="#CFE6F2" stroke-width="1"') + e(30, -1, 6 + 5 * k, 2.6 + 2 * k, '#EEF8FF', 'stroke="#CFE6F2" stroke-width="1"'); }
  // o copinho de papel listrado
  s += p('M-27 -58 L27 -58 L20 0 L-20 0 Z', '#FFFFFF', 'stroke="#E3C9D2" stroke-width="1.5"');
  for (let i = -2; i <= 2; i += 2) s += p(`M${f1(-27 + (i + 2.5) * 10.8 - 4)} -58 L${f1(-27 + (i + 2.5) * 10.8 + 4)} -58 L${f1(-20 + (i + 2.5) * 8 + 3)} 0 L${f1(-20 + (i + 2.5) * 8 - 3)} 0 Z`, '#F49AC1', 'opacity=".8"');
  if (ice > 0.01) {
    s += p(domePath(-DOME_W, DOME_W, h), '#EEF8FF', 'stroke="#CFE6F2" stroke-width="1.3"');
    const n = (m.syrups || []).length;
    (m.syrups || []).forEach((id, i) => { s += p(domePath(-DOME_W + (i * 2 * DOME_W) / n, -DOME_W + ((i + 1) * 2 * DOME_W) / n, h), SYRUPS[id].col, 'opacity=".82"'); });
    // o gelinho brilhando
    for (let i = 0; i < 12; i++) {
      const x = -24 + ((i * 17) % 48);
      const y = -61 - ((i * 11) % Math.max(3, Math.round(h * 0.8)));
      if (y > domeTop(x, h) + 2) s += c(x, y, 1.2, '#FFFFFF', 'opacity=".9"');
    }
    if (m.cond) {
      const pts = [];
      for (let x = -22; x <= 22; x += 4) pts.push(`${x} ${f1(domeTop(x, h) + 5 + Math.sin(x / 3) * 2.2)}`);
      s += line(`M${pts.join(' L')}`, '#E9D9B5', 4.4) + line(`M${pts.join(' L')}`, '#FFF6DF', 3);
    }
    if (m.confeito) {
      const cols = ['#E8455F', '#4EA8F0', '#FFD23F', '#5FBF4A', '#B57EDC', '#F7922E'];
      for (let i = 0; i < 12; i++) {
        const x = -20 + ((i * 13) % 40);
        const y = domeTop(x, h) + 4 + ((i * 7) % 8);
        s += `<rect x="${x - 2.4}" y="${f1(y - 0.9)}" width="4.8" height="1.8" rx=".9" fill="${cols[i % cols.length]}" transform="rotate(${(i * 47) % 180} ${x} ${f1(y)})"/>`;
      }
    }
    if (big && n) s += `<g transform="rotate(22 12 ${f1(-59 - h * 0.6)})">${r(10, f1(-59 - h * 0.6 - 26), 4, 26, '#7FC8A9', 2)}${e(12, f1(-59 - h * 0.6 - 28), 5, 3.4, '#7FC8A9')}</g>`;
  }
  s += r(-29, -61, 58, 5, '#F7F2EC', 2, 'stroke="#E3C9D2" stroke-width="1"');
  return s;
}

export function novaSVG(m, opts = {}) {
  if (m.kind === 'capu') return capuSVG(m, opts);
  if (m.kind === 'limo') return limoSVG(m, opts);
  if (m.kind === 'shake') return shakeSVG(m, opts);
  return raspSVG(m, opts);
}
// a cor que pinga da bandeja
export function novaLiq(m) {
  if (m.kind === 'capu') return (m.foam || 0) > (m.cafe || 0) ? FOAM : CAFE;
  if (m.kind === 'limo') return limoCol(m);
  if (m.kind === 'shake') return mixCol(MILK, shakeCol(m), m.blend || 0);
  return (m.syrups && m.syrups[0] && SYRUPS[m.syrups[0]].col) || '#EEF8FF';
}
// o desenho da receita na lojinha
const ICON_VB = { capu: '-50 -66 100 70', limo: '-36 -124 72 128', shake: '-40 -136 80 140', rasp: '-38 -116 76 120' };
export const novaIcon = (kind) => `<svg viewBox="${ICON_VB[kind]}" aria-hidden="true">${novaSVG(novaSample(kind), { big: false })}</svg>`;

// ---------- o pedido em desenhos (o balão: 128..292 × 44..132) ----------
const iceCell = (n) => (x, y) => (n ? `<g transform="rotate(-10 ${x - 7} ${y})">${r(x - 14, y - 7, 14, 14, '#DFF6FF', 3, 'stroke="#9FC9DC" stroke-width="1.4"')}</g>${num(x + 3, y + 6, `×${n}`)}` : nada(x, y, 'sem gelo'));
export function novaBubble(o) {
  let s = '';
  const cells = [];
  if (o.kind === 'capu') {
    s += `<g transform="translate(168 88) scale(.54)">${capuTopSVG({ shape: o.shape, dust: o.dust }, { perfect: true })}</g>`;
    cells.push((x, y) => (o.sugar ? cube(x - 6, y, 1.6) + num(x + 4, y + 6, `×${o.sugar}`) : nada(x, y, 'sem açúcar')));
    cells.push((x, y) => (o.dust ? c(x, y + 2, 10, FOAM, 'stroke="#E3CDB0" stroke-width="1.2"') + dustDots(o.dust, x, y + 2, 8, 8, 16) : nada(x, y, 'sem pozinho')));
    cells.forEach((fn, i) => { s += fn(252, 70 + i * 38); });
    return s;
  }
  if (o.kind === 'limo') {
    s += `<g transform="translate(160 128) scale(.6)">${limoSVG({ ...novaEmpty(o), lemons: o.lemons, rosa: o.rosa, water: 0.8, ice: o.ice, garnish: o.garnish })}</g>`;
    cells.push((x, y) => lemonArt(x - 7, y + 4, 1) + num(x + 4, y + 6, `×${o.lemons}`));
    cells.push((x, y) => sugarSpoonArt(x - 6, y, 1) + num(x + 6, y + 6, `×${o.sugar}`));
    if (o.rosa) cells.push((x, y) => `<text x="${x}" y="${y + 8}" font-size="20" text-anchor="middle">🍓</text>`);
    cells.push(iceCell(o.ice));
    cells.push((x, y) => line(`M${x - 14} ${y + 8} L${x + 2} ${y + 8} L${x + 1} ${y + 14}`, '#9FB8C4', 2) + limoGarnSVG(o.garnish, x + 2, y + 3));
  } else if (o.kind === 'shake') {
    s += `<g transform="translate(160 129) scale(.56)">${shakeSVG({ ...novaEmpty(o), balls: FLAVOR_IDS.flatMap((f) => Array.from({ length: o.scoops[f] || 0 }, () => ({ f, size: 1 }))), milk: 0.55, blend: 1, chant: true, calda: o.calda, cereja: o.cereja })}</g>`;
    FLAVOR_IDS.filter((f) => o.scoops[f]).forEach((f) => cells.push((x, y) => ballArt(f, x - 7, y, 1.05) + num(x + 4, y + 6, `×${o.scoops[f]}`)));
    cells.push((x, y) => (o.calda ? caldaArt(o.calda, x, y, 1.1) : nada(x, y, 'sem calda')));
    if (o.cereja) cells.push((x, y) => cherryArt(x, y + 3, 1.3));
  } else {
    s += `<g transform="translate(160 126) scale(.64)">${raspSVG({ ...novaEmpty(o), ice: 0.75, syrups: o.syrups, cond: o.cond, confeito: o.confeito }, { big: false })}</g>`;
    o.syrups.forEach((id, i) => cells.push((x, y) => syrupArt(id, x - 4, y, 1.05) + `<text x="${x + 9}" y="${y + 6}" font-size="11" font-weight="900" fill="#6B4A3A">${i + 1}</text>`));
    if (o.cond) cells.push((x, y) => condArt(x, y, 1.05));
    if (o.confeito) cells.push((x, y) => confArt(x, y, 1.2));
  }
  // duas colunas (com "×3" do lado não cabem três): até 4 desenhos em duas linhas, 5 ou 6 em três
  const ys = cells.length <= 4 ? [72, 106] : [62, 90, 118];
  cells.forEach((fn, i) => { s += fn(i % 2 ? 258 : 210, ys[Math.floor(i / 2)]); });
  return s;
}

// o que cada um diz quando a bebida nova fica igualzinha ao pedido (quem tem a sua favorita fala dela em cha.js)
export const NOVA_YUM = {
  capu: ['Que desenho mais lindo! Dá até dó de beber! ☕💖', 'Cremoso e com desenho! Parece de cafeteria! ☕✨'],
  limo: ['Azedinha e docinha na medida! 🍋💖', 'Que refrescante! Perfeita pro calor! 🍋✨'],
  shake: ['Igualzinho ao da Rochinha! 🍦💖', 'Que milkshake caprichado! 🍦✨'],
  rasp: ['Que geladinha! Brrr! 🍧💖', 'Quantas cores! Que delícia! 🍧🌈'],
};
