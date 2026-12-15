// Cardápio de festa da barraca de chá (v5.20): bebidas com mais etapas, para quem já faz os chás de olhos fechados.
// Cada pessoa tem a sua favorita, mas as quantidades e as coberturas mudam a cada pedido
// (o pedido aparece em desenhos e números, sem precisar ler).
// 5.20: 🍫 chocolate quente de Natal e 🧋 chá de bolinhas. Na 5.21 chegam o chá arco-íris e a vitamina.
// Aqui ficam os desenhos, os pedidos e as estrelinhas; o passo a passo (encher, mexer, chacoalhar) fica em cha.js.
const r = (x, y, w, h, f, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''} fill="${f}" ${extra}/>`;
const c = (cx, cy, rad, f, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${f}" ${extra}/>`;
const e = (cx, cy, rx, ry, f, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const p = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const line = (d, col, w = 2, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const pickOne = (a) => a[Math.floor(Math.random() * a.length)];
const rint = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const f1 = (v) => Number(v).toFixed(1);

// mistura duas cores (#RRGGBB) na proporção t (0 = a, 1 = b)
export function mixCol(a, b, t) {
  const k = Math.max(0, Math.min(1, t));
  const A = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const B = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `#${A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join('')}`;
}

// ---------- cardápio ----------
export const MILK = '#FFF8EE';
const TEA_IDS = ['amora', 'camomila', 'hortela', 'mate'];
export const PEARLS = {
  tapioca: { name: 'Tapioca', col: '#4A2C1C', hi: '#9A7258' },
  morango: { name: 'Morango', col: '#F0608E', hi: '#FFC2D6' },
  manga: { name: 'Manga', col: '#F5A623', hi: '#FFE6A0' },
};
export const STRAWS = {
  rosa: { name: 'Rosa', col: '#FF7FAE' },
  azul: { name: 'Azul', col: '#4EA8F0' },
  verde: { name: 'Verde', col: '#4FBF73' },
};
// o passo a passo de cada bebida (os chips no alto do painel)
export const DRINK_STEPS = {
  choco: [{ id: 'choc', icon: '🍫', name: 'Chocolate' }, { id: 'leite', icon: '🥛', name: 'Leite' }, { id: 'mexer', icon: '🥄', name: 'Mexer' }, { id: 'cobertura', icon: '🍦', name: 'Cobertura' }],
  bolha: [{ id: 'bolinhas', icon: '⚫', name: 'Bolinhas' }, { id: 'cha', icon: '🍵', name: 'Chá' }, { id: 'leite', icon: '🥛', name: 'Leite' }, { id: 'chacoalhar', icon: '🌀', name: 'Chacoalhar' }],
};
export const DRINK_NAME = { choco: 'chocolate quente', bolha: 'chá de bolinhas' };
// por dentro dos copos novos (0 = vazio, 1 = na borda), como INNER em cha.js
export const FESTA_INNER = {
  caneca: { bot: -8, top: -62, w: 27, opaque: true },
  bolha: { clip: 'M-23.6 -108 L23.6 -108 L17.7 -3 L-17.7 -3 Z', bot: -3, top: -106, w: 22 },
};
export const FESTA_CLIPS = `<clipPath id="tsClip-bolha" clipPathUnits="userSpaceOnUse"><path d="${FESTA_INNER.bolha.clip}"/></clipPath>`;
// onde ficam as faixas douradas
export const BANDS = { leite: 0.72, chaBolha: 0.45, leiteBolha: 0.85 };

// ---------- pedidos ----------
// a favorita de cada um, com quantidades que mudam sempre. null = pede chazinho (o Jack e as gatinhas: nada de chocolate para gato)
export function festaOrder(gid) {
  const choco = (o = {}) => ({ kind: 'choco', cup: 'caneca', spoons: rint(1, 3), chant: rint(0, 3), marsh: rint(0, 3), canela: Math.random() < 0.5, mel: Math.random() < 0.15, ...o });
  const bolha = (o = {}) => ({ kind: 'bolha', cup: 'bolha', pearl: pickOne(Object.keys(PEARLS)), scoops: rint(1, 3), tea: pickOne(TEA_IDS), ice: rint(0, 3), straw: pickOne(Object.keys(STRAWS)), ...o });
  switch (gid) {
    case 'silvana': return choco({ chant: rint(1, 3) });
    case 'camargo': return bolha({ tea: 'mate', ice: rint(1, 3) }); // 5.21: vitamina de banana
    case 'lucas': return bolha(Math.random() < 0.6 ? { tea: 'amora' } : {});
    case 'mari': return Math.random() < 0.5 ? bolha({ tea: 'hortela' }) : choco(); // 5.21: chá arco-íris
    case 'ossinho': return Math.random() < 0.5 ? bolha({ pearl: 'manga' }) : choco({ marsh: rint(1, 3) });
    case 'yaga': return choco({ canela: true, mel: true });
    default: return null;
  }
}
const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
const joinE = (a) => (a.length <= 1 ? a.join('') : `${a.slice(0, -1).join(', ')} e ${a[a.length - 1]}`);
// o pedido em palavras (para a dica e para ler em voz alta). teaName: nome do chá (vem de cha.js)
export function festaText(o, teaName = '') {
  if (o.kind === 'choco') {
    const it = [plural(o.spoons, 'colher de chocolate', 'colheres de chocolate')];
    if (o.chant) it.push(`chantilly de ${plural(o.chant, 'andar', 'andares')}`);
    if (o.marsh) it.push(plural(o.marsh, 'marshmallow', 'marshmallows'));
    if (o.canela) it.push('canela');
    if (o.mel) it.push('um fio de mel');
    return `um chocolate quente com ${joinE(it)}`;
  }
  const it = [`${plural(o.scoops, 'colher', 'colheres')} de bolinhas de ${PEARLS[o.pearl].name.toLowerCase()}`, `chá de ${teaName.toLowerCase()}`];
  it.push(o.ice ? plural(o.ice, 'gelo', 'gelos') : 'sem gelo');
  it.push(`canudo ${STRAWS[o.straw].name.toLowerCase()}`);
  return `um chá de bolinhas com ${joinE(it)}`;
}
// quantas partes do pedido ela acertou (0 a 3)
export function festaHits(o, m) {
  if (o.kind === 'choco') return [m.spoons === o.spoons, m.chant === o.chant, m.marsh === o.marsh && !!m.canela === o.canela && !!m.mel === o.mel].filter(Boolean).length;
  return [m.pearl === o.pearl && m.scoops === o.scoops, m.tea === o.tea && m.ice === o.ice, m.straw === o.straw].filter(Boolean).length;
}
// o que ela começa a montar
export function emptyMake(o) {
  if (o.kind === 'choco') return { kind: 'choco', cup: 'caneca', spoons: 0, milk: 0, mix: 0, stir: 0, spoonIn: false, chant: 0, marsh: 0, canela: false, mel: false };
  return { kind: 'bolha', cup: 'bolha', pearl: null, scoops: 0, ice: 0, tea: null, teaCol: null, teaLv: 0, milkLv: 0, shake: 0, lid: false, straw: null, jig: 0 };
}

// ---------- desenhos (origem embaixo, no meio, como os copos de cha.js) ----------
const chocoCol = (n) => (n >= 3 ? '#6A3820' : n === 2 ? '#8A5232' : '#B07A52');
const flake = (x, y, s, col = '#FFFFFF') => [0, 60, 120].map((a) => {
  const dx = Math.cos((a * Math.PI) / 180) * s;
  const dy = Math.sin((a * Math.PI) / 180) * s;
  return line(`M${f1(x - dx)} ${f1(y - dy)} L${f1(x + dx)} ${f1(y + dy)}`, col, 1.3);
}).join('');
const marshSVG = (x, y, i) => `<g transform="rotate(${i % 2 ? 14 : -12} ${x} ${y})">${r(x - 5, y - 4, 10, 8, i % 3 === 1 ? '#FFD3E2' : '#FFFFFF', 3, 'stroke="#EFC3D3" stroke-width="1"')}</g>`;
// os marshmallows em cima (no chantilly, se tiver)
const MARSH_AT = [[-9, 0], [8, -2], [0, -6], [-14, -5], [14, -6]];
// a caneca de Natal com o chocolate. m: o que ela montou; lv: o leite enquanto ela enche
export function canecaSVG(m, { big = true, lv = null, spoon = false } = {}) {
  const milk = lv != null ? lv : m.milk || 0;
  let s = c(33, -34, 13, 'none', 'stroke="#B81F33" stroke-width="7"') + c(33, -34, 13, 'none', 'stroke="#E5414F" stroke-width="2.5"');
  s += p('M-31 -64 L31 -64 L29 -7 Q29 0 22 0 L-22 0 Q-29 0 -29 -7 Z', '#D9263D', 'stroke="#B81F33" stroke-width="1.5"');
  s += r(-30.6, -45, 61.2, 15, '#FFFFFF', 0, 'opacity=".96"');
  [-20, 0, 20].forEach((x) => { s += p(`M${x} -48 L${x + 6} -33 L${x - 6} -33 Z`, '#2E9E5B') + r(x - 1.2, -33, 2.4, 3, '#8A5A2B'); });
  [-10, 10].forEach((x) => { s += c(x, -38, 1.4, '#D9263D'); });
  s += flake(-17, -56, 4.6) + flake(15, -55, 4) + flake(-6, -16, 4) + flake(19, -14, 3.6) + flake(-22, -18, 3);
  s += line('M-25 -58 L-24 -12', '#FFFFFF', 2.4, 'opacity=".35"');
  // a boca da caneca
  s += e(0, -64, 31, 6.5, '#7A1424');
  const base = m.spoons ? mixCol(MILK, chocoCol(m.spoons), m.mix || 0) : MILK;
  if (milk > 0.01) {
    const k = Math.max(0, Math.min(1, milk / 0.72));
    const rx = 29 * k;
    const ry = 5.6 * k;
    const cy = -64 + 1.6 * (1 - k);
    s += e(0, f1(cy), f1(rx), f1(ry), base);
    // o chocolate ainda sem mexer: redemoinhos marrons no leite
    if (m.spoons && (m.mix || 0) < 1 && k > 0.2) {
      const sw = 'M0 0 C6 -6 14 -2 12 6 C10 14 -4 16 -12 8 C-18 0 -14 -14 0 -17 C10 -19 18 -12 19 -4';
      s += `<g transform="translate(0 ${f1(cy)}) scale(${f1(rx / 20)} ${(ry / 20).toFixed(3)})" opacity="${(1 - (m.mix || 0)).toFixed(2)}"><g transform="rotate(${f1(m.stir || 0)})">${line(sw, chocoCol(m.spoons), 5)}${c(-6, -4, 3.5, chocoCol(m.spoons))}</g></g>`;
    }
  } else if (m.spoons) {
    // o chocolate em pó no fundo
    s += e(0, -63, 5 + 5 * Math.min(3, m.spoons), 1.6 + 0.9 * Math.min(3, m.spoons), '#6A3820');
  }
  s += e(0, -64, 31, 6.5, 'none', 'stroke="#FFFFFF" stroke-width="1.4" opacity=".5"');
  // a colher de mexer
  if (spoon) {
    const a = ((m.stir || 0) * Math.PI) / 180;
    const sx = Math.cos(a) * 14;
    const sy = -64 + Math.sin(a) * 2.6;
    s += line(`M${f1(sx)} ${f1(sy)} L${f1(sx + 10)} ${f1(sy - 46)}`, '#C9CED6', 4) + line(`M${f1(sx)} ${f1(sy)} L${f1(sx + 10)} ${f1(sy - 46)}`, '#EEF1F5', 1.4);
  }
  // cobertura
  let top = -64;
  for (let i = 0; i < (m.chant || 0); i++) {
    const y = -67 - i * 8;
    const w = 25 - i * 5;
    s += e(0, y, w, 6.5, '#FFFFFF', 'stroke="#EADFD2" stroke-width="1.2"') + line(`M${-w + 5} ${y + 1} Q0 ${y + 5} ${w - 5} ${y + 1}`, '#EADFD2', 1);
    top = y - 3;
  }
  if (m.chant) s += p(`M-5 ${top + 2} Q0 ${top - 9} 5 ${top + 2} Z`, '#FFFFFF', 'stroke="#EADFD2" stroke-width="1.2"');
  if (m.mel) s += line(`M-14 ${top + 3} Q-6 ${top - 1} 2 ${top + 3} Q8 ${top + 6} 14 ${top + 2}`, '#F5A623', 2.6, 'opacity=".95"') + p('M28 -63 Q31 -52 29 -47 Q26 -52 28 -63 Z', '#F5A623');
  for (let i = 0; i < Math.min(5, m.marsh || 0); i++) { const [x, y] = MARSH_AT[i]; s += marshSVG(x, top + y + 1, i); }
  if (m.canela) [[-12, 1], [-4, -3], [5, 1], [12, -2], [-8, -6], [2, -8], [9, -6], [-15, -3]].forEach(([x, y]) => { s += c(x, top + y + 1, 1.2, '#8B4A1E'); });
  // fumacinha (o chocolate está quente)
  if (big && !m.chant && milk > 0.4) s += `<g class="ts-steam">${line('M-8 -70 q-6 -8 0 -16 q6 -8 0 -16', '#FFFFFF', 3, 'opacity=".8"')}${line('M8 -68 q-6 -8 0 -16 q6 -8 0 -16', '#FFFFFF', 3, 'opacity=".6"')}</g>`;
  return s;
}

// o copo alto do chá de bolinhas. m: o que ela montou; tLv / mLv: o chá e o leite enquanto ela enche
const PEARL_AT = (() => {
  const out = [];
  for (let row = 0; row < 6; row++) for (let i = 0; i < 4; i++) out.push([-12 + i * 8 + (row % 2 ? 4 : 0) + ((i * 7 + row * 3) % 3) - 1, -7.5 - row * 7]);
  return out;
})();
export function bolhaSVG(m, { big = true, tLv = null, mLv = null } = {}) {
  const IN = FESTA_INNER.bolha;
  const ly = (v) => IN.bot + (IN.top - IN.bot) * Math.max(0, Math.min(1, v));
  const tea = tLv != null ? tLv : m.teaLv || 0;
  const milk = Math.max(tea, mLv != null ? mLv : m.milkLv || 0);
  const tc = m.teaCol || '#C2813E';
  const mixed = mixCol(tc, MILK, 0.45);
  const sh = m.shake || 0;
  let inside = '';
  if (tea > 0.005) inside += r(-30, f1(ly(tea)), 60, f1(IN.bot - ly(tea) + 3), mixCol(tc, mixed, sh), 0, 'opacity=".93"');
  if (milk > tea + 0.005) inside += r(-30, f1(ly(milk)), 60, f1(ly(tea) - ly(milk) + 0.5), mixCol(MILK, mixed, sh), 0, 'opacity=".95"');
  // as bolinhas no fundo (balançam enquanto ela chacoalha)
  if (m.pearl && m.scoops) {
    const P = PEARLS[m.pearl];
    const j = m.jig || 0;
    PEARL_AT.slice(0, Math.min(24, m.scoops * 7)).forEach(([x, y], i) => {
      const dx = j ? Math.sin(i * 2.3 + j) * 2.2 : 0;
      const dy = j ? Math.cos(i * 1.7 + j) * 1.6 : 0;
      inside += c(f1(x + dx), f1(y + dy), 4.1, P.col) + c(f1(x + dx - 1.4), f1(y + dy - 1.4), 1.2, P.hi, 'opacity=".85"');
    });
  }
  // gelo: boiando lá em cima (ou em cima das bolinhas, se ainda não tem nada)
  const iy = milk > 0.05 ? ly(milk) + 7 : -10 - Math.min(5, Math.ceil(((m.scoops || 0) * 7) / 4)) * 7;
  for (let i = 0; i < Math.min(4, m.ice || 0); i++) {
    const x = [-9, 7, -1, 12][i];
    const y = iy + [0, 3, 9, 10][i];
    inside += `<g transform="rotate(${i % 2 ? 12 : -10} ${x} ${f1(y)})">${r(x - 6.5, f1(y - 6.5), 13, 13, '#DFF6FF', 3, 'opacity=".9" stroke="#FFFFFF" stroke-width="1.4"')}</g>`;
  }
  let s = `<g clip-path="url(#tsClip-bolha)">${inside}</g>`;
  // o canudão (por baixo da tampa, saindo lá em cima)
  if (m.straw) {
    const col = STRAWS[m.straw].col;
    s += `<g transform="rotate(10 0 -40)">${r(-5, -138, 10, 130, col, 4, 'opacity=".95"')}${line('M-2 -134 L-2 -14', '#FFFFFF', 2, 'opacity=".45"')}</g>`;
  }
  s += p('M-26 -110 L26 -110 L19.5 0 L-19.5 0 Z', '#EAF4F7', 'opacity=".3" stroke="#9FB8C4" stroke-width="1.6"');
  s += line('M-19 -100 L-14 -10', '#FFFFFF', 2.6, 'opacity=".6"') + e(0, 0, 19.5, 2.4, '#9FB8C4', 'opacity=".4"');
  if (m.lid) s += p('M-27 -110 Q0 -138 27 -110 Z', '#EAF4F7', 'opacity=".55" stroke="#9FB8C4" stroke-width="1.6"') + r(-28.5, -113, 57, 5, '#DDEAF0', 2, 'stroke="#9FB8C4" stroke-width="1"');
  if (big && m.lid && sh >= 1) s += `<text x="30" y="-118" font-size="14">✨</text>`;
  return s;
}
export const drinkSVG = (m, opts = {}) => (m.kind === 'choco' ? canecaSVG(m, opts) : bolhaSVG(m, opts));

// a jarra de leite (origem no meio; o bico aponta para a esquerda, para o copo)
export const JUG_SPOUT = [-31, -31];
export function jugSVG() {
  return line('M20 -18 Q38 -16 36 4 Q34 20 20 18', '#FFFFFF', 7) + line('M20 -18 Q38 -16 36 4 Q34 20 20 18', '#C9D6E2', 1.4)
    + p('M-22 -28 L-31 -32 L-26 -21 Z', '#FFFFFF', 'stroke="#C9D6E2" stroke-width="1.4"')
    + p('M-22 -28 L20 -28 L24 25 Q24 30 18 30 L-17 30 Q-23 30 -23 25 Z', '#FFFFFF', 'stroke="#C9D6E2" stroke-width="1.5"')
    + r(-22.4, -14, 45, 6, '#7FB3E0', 0, 'opacity=".9"') + r(-22, 10, 45.6, 4, '#7FB3E0', 0, 'opacity=".7"')
    + e(-1, -28, 21, 3.4, MILK, 'stroke="#C9D6E2" stroke-width="1.2"');
}

// ---------- o pedido em desenhos ----------
const spoonIcon = (x, y, col = '#6A3820') => line(`M${x - 9} ${y + 8} L${x + 2} ${y - 1}`, '#B9C0CA', 3) + e(x + 5, y - 4, 7, 4.6, '#C9CED6', `transform="rotate(-38 ${x + 5} ${y - 4})"`) + e(x + 5, y - 5.5, 5, 3.2, col, `transform="rotate(-38 ${x + 5} ${y - 5.5})"`);
const chantIcon = (x, y, n) => {
  let s = '';
  for (let i = 0; i < n; i++) s += e(x, y + 6 - i * 6, 12 - i * 3, 4.6, '#FFFFFF', 'stroke="#D9CCBE" stroke-width="1.1"');
  return s + p(`M${x - 3} ${y + 7 - n * 6} Q${x} ${y - n * 6} ${x + 3} ${y + 7 - n * 6} Z`, '#FFFFFF', 'stroke="#D9CCBE" stroke-width="1.1"');
};
const canelaIcon = (x, y) => `<g transform="rotate(-30 ${x} ${y})">${r(x - 11, y - 3.5, 22, 7, '#A0522D', 3.5, 'stroke="#6E3415" stroke-width="1"')}${line(`M${x - 8} ${y} L${x + 8} ${y}`, '#6E3415', 1)}</g>`;
const num = (x, y, n) => `<text x="${x}" y="${y}" font-size="15" font-weight="900" fill="#6B4A3A" font-family="Fredoka, Arial Rounded MT Bold, sans-serif">${n}</text>`;
// o balão (128..292 × 44..132). teaIcon: o emoji do chá (vem de cha.js)
export function festaBubble(o, teaIcon = '') {
  let s = '';
  const cells = [];
  if (o.kind === 'choco') {
    s += `<g transform="translate(160 122) scale(.62)">${canecaSVG({ ...emptyMake(o), spoons: o.spoons, milk: 0.72, mix: 1, chant: o.chant, marsh: o.marsh, canela: o.canela, mel: o.mel }, { big: false })}</g>`;
    cells.push((x, y) => spoonIcon(x - 6, y) + num(x + 7, y + 6, `×${o.spoons}`));
    if (o.chant) cells.push((x, y) => chantIcon(x, y - 2, o.chant));
    if (o.marsh) cells.push((x, y) => `<g transform="rotate(-10 ${x - 7} ${y})">${r(x - 15, y - 6.5, 16, 13, '#FFFFFF', 4.5, 'stroke="#E9A8C0" stroke-width="1.6"')}${r(x - 15, y + 1, 16, 5.5, '#FFD3E2', 2.5)}</g>${num(x + 3, y + 6, `×${o.marsh}`)}`);
    if (o.canela) cells.push((x, y) => canelaIcon(x, y));
    if (o.mel) cells.push((x, y) => `<text x="${x}" y="${y + 8}" font-size="20" text-anchor="middle">🍯</text>`);
  } else {
    s += `<g transform="translate(160 126) scale(.52)">${bolhaSVG({ ...emptyMake(o), pearl: o.pearl, scoops: o.scoops, ice: o.ice, teaLv: 0.45, milkLv: 0.85, shake: 1, lid: true, straw: o.straw, teaCol: o.teaCol }, { big: false })}</g>`;
    const P = PEARLS[o.pearl];
    cells.push((x, y) => c(x - 6, y, 6, P.col) + c(x - 8, y - 2, 1.8, P.hi) + num(x + 3, y + 6, `×${o.scoops}`));
    cells.push((x, y) => `<text x="${x}" y="${y + 8}" font-size="21" text-anchor="middle">${teaIcon}</text>`);
    cells.push((x, y) => (o.ice ? `<g transform="rotate(-10 ${x - 7} ${y})">${r(x - 14, y - 7, 14, 14, '#DFF6FF', 3, 'stroke="#9FC9DC" stroke-width="1.4"')}</g>${num(x + 3, y + 6, `×${o.ice}`)}` : `<text x="${x}" y="${y + 5}" font-size="11" text-anchor="middle" fill="#9A8A80" font-weight="700">sem gelo</text>`));
  }
  const xs = [204, 240, 274];
  cells.forEach((fn, i) => { s += fn(xs[i % 3], i < 3 ? 76 : 110); });
  return s;
}
// o cartão virado (pedido de cabeça)
export function cardBackSVG() {
  let s = r(128, 44, 164, 88, '#FFE3EC', 20, 'stroke="#F49AC1" stroke-width="2.4"');
  [[150, 62], [272, 62], [150, 116], [272, 116], [212, 56], [212, 122]].forEach(([x, y]) => { s += `<text x="${x}" y="${y + 4}" font-size="11" text-anchor="middle" opacity=".55">💗</text>`; });
  return s + `<text x="210" y="98" font-size="34" text-anchor="middle">🤔</text><text x="246" y="104" font-size="18" text-anchor="middle">👀</text>`;
}
