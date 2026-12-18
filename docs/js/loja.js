// Lojinha da barraca de chá (v5.24): os clientes pagam em moedinhas de chocolate 🪙 e ela compra enfeites e ingredientes novos.
// Os enfeites aparecem só na tela da barraca (a churrasqueira da casa da vó continua igual).
// Aqui ficam o catálogo, os desenhos dos enfeites (no palco de 300 × 300 da barraca) e as palavras para dar nome à receita dela.
// Os copos, os chás e o passo a passo ficam em cha.js.
const r = (x, y, w, h, f, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''} fill="${f}" ${extra}/>`;
const c = (cx, cy, rad, f, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${f}" ${extra}/>`;
const e = (cx, cy, rx, ry, f, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const p = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const line = (d, col, w = 2, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const f1 = (v) => Number(v).toFixed(1);
const esc = (t) => String(t).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
const FONT = 'font-family="Fredoka, Arial Rounded MT Bold, sans-serif"';

// ---------- catálogo ----------
// tab: 'deco' (enfeites), 'ing' (ingredientes) ou 'drink' (v5.30: receitas de festa, de bebidas.js). slot: o lugar do enfeite (só um de cada no mesmo lugar). kind: tea | extra | cup | drink
export const SHOP = [
  { id: 'toldoRosa', tab: 'deco', slot: 'toldo', name: 'Toldo rosa', price: 10 },
  { id: 'toldoAzul', tab: 'deco', slot: 'toldo', name: 'Toldo azul', price: 12 },
  { id: 'toldoNatal', tab: 'deco', slot: 'toldo', name: 'Toldo de Natal', price: 15 },
  { id: 'toldoArco', tab: 'deco', slot: 'toldo', name: 'Toldo arco-íris', price: 20 },
  { id: 'bandNatal', tab: 'deco', slot: 'band', name: 'Bandeirinhas de Natal', price: 10 },
  { id: 'bandArco', tab: 'deco', slot: 'band', name: 'Bandeirinhas arco-íris', price: 12 },
  { id: 'pisca', tab: 'deco', slot: 'pisca', name: 'Pisca-pisca', price: 15 },
  { id: 'placa', tab: 'deco', slot: 'placa', name: 'Placa com seu nome', price: 12 },
  { id: 'balcaoRosa', tab: 'deco', slot: 'balcao', name: 'Balcão rosa', price: 15 },
  { id: 'balcaoAzul', tab: 'deco', slot: 'balcao', name: 'Balcão azul', price: 15 },
  { id: 'balcaoBengala', tab: 'deco', slot: 'balcao', name: 'Balcão de bengalinha', price: 20 },
  { id: 'xicara', tab: 'deco', slot: 'xicara', name: 'Xícara gigante', price: 25 },
  { id: 'vasos', tab: 'deco', slot: 'vasos', name: 'Vasinhos', price: 10 },
  { id: 'sino', tab: 'deco', slot: 'sino', name: 'Sininho', price: 8 },
  { id: 'morango', tab: 'ing', kind: 'tea', name: 'Chá de morango', price: 15 },
  { id: 'maca', tab: 'ing', kind: 'tea', name: 'Maçã com canela', price: 15 },
  { id: 'hibisco', tab: 'ing', kind: 'tea', name: 'Chá de hibisco', price: 15 },
  { id: 'bengala', tab: 'ing', kind: 'extra', name: 'Bengalinha doce', price: 12 },
  { id: 'marsh', tab: 'ing', kind: 'extra', name: 'Marsh\u00ADmallow', price: 12 },
  { id: 'rena', tab: 'ing', kind: 'cup', name: 'Caneca de rena', price: 20 },
  { id: 'estrela', tab: 'ing', kind: 'cup', name: 'Copo de estrela', price: 20 },
  // v5.30: as receitas novas do cardápio de festa (só aparecem nos pedidos depois de compradas)
  { id: 'capu', tab: 'drink', kind: 'drink', name: 'Cappuccino com desenho', price: 35 },
  { id: 'limo', tab: 'drink', kind: 'drink', name: 'Limonada', price: 30 },
  { id: 'shake', tab: 'drink', kind: 'drink', name: 'Milkshake da Rochinha', price: 40 },
  { id: 'rasp', tab: 'drink', kind: 'drink', name: 'Raspadinha', price: 35 },
];
export const SHOP_BY = Object.fromEntries(SHOP.map((it) => [it.id, it]));
// quanto cada bebida paga: a base, mais uma se ficou no capricho e mais uma se lembrou do pedido de cabeça
export const PAY = { cha: 2, festa: 3 };

// ---------- enfeites da barraca (palco 300 × 300; balcão de y 236 para baixo) ----------
const TOLDOS = {
  toldoRosa: ['#F49AC1', '#FFFFFF'],
  toldoAzul: ['#6FB8FF', '#FFFFFF'],
  toldoNatal: ['#D9263D', '#FFFFFF', '#2E9E5B', '#FFFFFF'],
  toldoArco: ['#FF6B6B', '#FFA94D', '#FFD43B', '#69DB7C', '#4DABF7', '#9775FA'],
};
// o toldo listrado lá em cima, com a beirada de ondinhas (até y 21)
export function awningSVG(id) {
  const cols = TOLDOS[id];
  if (!cols) return '';
  const W = 25;
  let s = '';
  for (let i = 0; i < 12; i++) {
    const x = i * W;
    const col = cols[i % cols.length];
    s += r(x, -2, W + 0.6, 12, col) + p(`M${x} 10 A${W / 2} 11 0 0 0 ${x + W} 10 Z`, col, 'stroke="#E2C9B4" stroke-width="1"');
  }
  return s + r(0, -2, 300, 3, '#000', 0, 'opacity=".08"') + line('M0 10 L300 10', '#000', 1, 'opacity=".06"');
}
const BAND_COLS = {
  def: ['#F49AC1', '#7FC8A9', '#FFD166'],
  bandNatal: ['#D9263D', '#2E9E5B', '#F2C14E'],
  bandArco: ['#FF6B6B', '#FFA94D', '#FFD43B', '#69DB7C', '#4DABF7', '#9775FA', '#F783AC'],
};
// as bandeirinhas "CHÁ" (iguais às da barraca de verdade), com o pisca-pisca no cordão; dy: desce um pouco quando tem toldo
export function buntingSVG(id, pisca = false, dy = 0, flags = true) {
  const BF = BAND_COLS[id] || BAND_COLS.def;
  const Y = (t) => (1 - t) * (1 - t) * 8 + 2 * t * (1 - t) * 44 + t * t * 8;
  let s = line('M0 8 Q150 44 300 8', '#B9A07A', 1.5);
  for (let i = 0; i < (flags ? 7 : 0); i++) {
    const t = (i + 0.5) / 7;
    const x = 300 * t;
    const y = Y(t);
    s += p(`M${f1(x - 13)} ${f1(y - 1)} L${f1(x + 13)} ${f1(y - 1)} L${f1(x)} ${f1(y + 24)} Z`, BF[i % BF.length]);
    if (i >= 2 && i <= 4) s += `<text x="${f1(x)}" y="${f1(y + 12)}" font-size="11" font-weight="900" fill="#fff" text-anchor="middle" ${FONT}>${['C', 'H', 'Á'][i - 2]}</text>`;
    else if (id === 'bandNatal') s += `<text x="${f1(x)}" y="${f1(y + 11)}" font-size="9" fill="#fff" text-anchor="middle">★</text>`;
  }
  if (pisca) {
    const COLS = ['#FF5C7A', '#FFD23F', '#5DD39E', '#5DADE2'];
    for (let k = 0; k < 15; k++) {
      const t = (k + 0.5) / 15;
      const x = 300 * t;
      const y = Y(t) + 2;
      s += `<g class="ts-bulb b${k % 2}">${r(f1(x - 1.5), f1(y - 2), 3, 3, '#6B5A40', 1)}${e(f1(x), f1(y + 4), 3, 4, COLS[k % 4])}${c(f1(x - 1), f1(y + 3), 1, '#FFFFFF', 'opacity=".7"')}</g>`;
    }
  }
  return dy ? `<g transform="translate(0 ${dy})">${s}</g>` : s;
}
// o balcão (a madeira de sempre ou um dos coloridos)
export function counterSVG(id) {
  const top = (col) => r(0, 236, 300, 8, col) + r(0, 244, 300, 3, '#000', 0, 'opacity=".08"');
  if (id === 'balcaoRosa') {
    let s = r(0, 236, 300, 64, '#F4A9C6');
    for (let y = 256, row = 0; y < 300; y += 16, row++) for (let x = row % 2 ? 22 : 10; x < 300; x += 26) s += c(x, y, 3.4, '#FFFFFF', 'opacity=".8"');
    return s + top('#F9CFDF');
  }
  if (id === 'balcaoAzul') {
    let s = r(0, 236, 300, 64, '#8DC2EE');
    [[24, 262], [78, 284], [132, 258], [186, 280], [240, 262], [288, 286], [52, 292]].forEach(([x, y]) => {
      s += line(`M${x} ${y - 6} L${x} ${y + 6} M${x - 5.2} ${y - 3} L${x + 5.2} ${y + 3} M${x - 5.2} ${y + 3} L${x + 5.2} ${y - 3}`, '#FFFFFF', 1.6, 'opacity=".85"');
    });
    return s + top('#BFE0FA');
  }
  if (id === 'balcaoBengala') {
    let s = r(0, 236, 300, 64, '#FFFFFF');
    for (let x = -70; x < 300; x += 28) s += p(`M${x} 244 L${x + 13} 244 L${x + 69} 300 L${x + 56} 300 Z`, '#E5414F');
    return s + top('#D9263D');
  }
  return r(0, 236, 300, 64, '#B07A48') + top('#C99260');
}
// a placa com o nome dela, na frente do balcão
export function placaSVG(nome) {
  const t = `Barraca da ${nome}`;
  const fs = Math.max(7, Math.min(12.5, 116 / (t.length * 0.56)));
  const heart = (x) => p(`M${x} 288 C${x - 6} 284 ${x - 4} 279 ${x} 282 C${x + 4} 279 ${x + 6} 284 ${x} 288 Z`, '#F49AC1');
  return line('M96 271 L104 264 M204 271 L196 264', '#B9A07A', 1.6) + r(78, 271, 144, 25, '#FFF6EC', 9, 'stroke="#E5B400" stroke-width="2"') +
    heart(88) + heart(212) + `<text x="150" y="${f1(287.5)}" font-size="${f1(fs)}" font-weight="900" fill="#D9263D" text-anchor="middle" ${FONT}>${esc(t)}</text>`;
}
// dois vasinhos com florzinhas, nos cantos da frente do balcão
export function vasosSVG() {
  const fl = (x, y, col) => [0, 72, 144, 216, 288].map((a) => c(f1(x + Math.cos((a * Math.PI) / 180) * 3.6), f1(y + Math.sin((a * Math.PI) / 180) * 3.6), 2.7, col)).join('') + c(x, y, 1.8, '#E0A030');
  const pot = (x, col) => line(`M${x} 277 Q${x - 3} 262 ${x - 10} 255 M${x} 277 Q${x + 2} 262 ${x + 9} 252 M${x} 277 L${x} 258`, '#4FA35C', 2.6) +
    e(x - 10, 256, 5, 2.6, '#5DB37E', `transform="rotate(-30 ${x - 10} 256)"`) + e(x + 10, 253, 5, 2.6, '#5DB37E', `transform="rotate(30 ${x + 10} 253)"`) +
    fl(x, 254, col) + fl(x - 9, 262, '#FFD166') +
    p(`M${x - 12} 278 L${x + 12} 278 L${x + 9} 296 L${x - 9} 296 Z`, '#D9824F') + r(x - 13.5, 275, 27, 5, '#C46E3D', 2) + line(`M${x - 7} 285 L${x + 7} 285`, '#F2B48A', 1.6, 'opacity=".7"');
  return pot(20, '#F49AC1') + pot(280, '#7FC8A9');
}
// o sininho de balcão (dá para tocar); origem em cima do balcão
export function sinoSVG() {
  return `<g class="ts-bell" transform="translate(236 240)">${e(0, 0, 15, 3.2, '#B9A07A')}${r(-14, -3, 28, 3.6, '#E0A92E', 1.8)}` +
    `<g class="ts-bell-top">${p('M-11 -3 Q-11 -17 0 -17 Q11 -17 11 -3 Z', '#F2C14E', 'stroke="#C2922A" stroke-width="1.2"')}${r(-1.2, -21, 2.4, 4, '#C2922A')}${c(0, -21.5, 2.6, '#C2922A')}${p('M-6 -6 Q-6 -13 -1 -14', 'none', 'stroke="#FFF6D0" stroke-width="2" stroke-linecap="round" opacity=".8"')}</g>` +
    `${r(-18, -26, 36, 30, '#fff', 0, 'fill-opacity="0"')}</g>`;
}

// ---------- miniaturas para os botões da lojinha ----------
export function decoIcon(id, nome) {
  const it = SHOP_BY[id];
  if (!it) return '';
  const svg = (vb, s) => `<svg viewBox="${vb}" aria-hidden="true">${s}</svg>`;
  if (it.slot === 'toldo') return svg('0 -3 62 40', `<g transform="scale(1 1.5)">${awningSVG(id)}</g>`);
  if (it.slot === 'band') return svg('20 -2 100 44', buntingSVG(id));
  if (it.slot === 'pisca') return svg('40 6 90 34', buntingSVG(null, true, 0, false));
  if (it.slot === 'placa') return svg('76 262 148 36', placaSVG(nome));
  if (it.slot === 'balcao') return svg('0 232 120 68', counterSVG(id));
  if (it.slot === 'vasos') return svg('2 246 36 52', vasosSVG());
  if (it.slot === 'sino') return svg('214 210 44 34', sinoSVG());
  return '';
}

// ---------- a receita dela (v5.24) ----------
// a cor mágica (uma pitadinha de pó mágico que muda a cor da bebida)
export const MAGIC = {
  rosa: { name: 'Rosa', col: '#FF8FC8' },
  azul: { name: 'Azul', col: '#6FB8FF' },
  roxo: { name: 'Roxo', col: '#A77BF0' },
  verde: { name: 'Verde', col: '#5FD39A' },
  dourado: { name: 'Dourado', col: '#F5C842' },
};
// as coberturas (até 3). shop: só aparece depois de comprar na lojinha
export const TOPS = {
  chant: { name: 'Chantilly' },
  granul: { name: 'Granulado' },
  estrel: { name: 'Estrelinhas', icon: '⭐' },
  marsh: { name: 'Marsh\u00ADmallow' },
  bengala: { name: 'Bengalinha', shop: true },
  gelo: { name: 'Gelo', icon: '🧊' },
  mel: { name: 'Mel', icon: '🍯' },
  bolacha: { name: 'Bolachinha', icon: '🍪' },
};
export const TOP_IDS = Object.keys(TOPS);
// o nome, juntando 3 palavras prontas (sem digitar). A primeira diz se é "o" ou "a"
export const NAME1 = [
  { id: 'cha', w: 'Chá', g: 'm' }, { id: 'pocao', w: 'Poção', g: 'f' }, { id: 'suco', w: 'Suco', g: 'm' }, { id: 'leite', w: 'Leite', g: 'm' },
  { id: 'bebida', w: 'Bebida', g: 'f' }, { id: 'delicia', w: 'Delícia', g: 'f' }, { id: 'chocolate', w: 'Chocolate', g: 'm' }, { id: 'nectar', w: 'Néctar', g: 'm' },
  { id: 'elixir', w: 'Elixir', g: 'm' }, { id: 'vitamina', w: 'Vitamina', g: 'f' },
];
export const NAME2 = [
  { id: 'estrelado', m: 'Estrelado', f: 'Estrelada' }, { id: 'magico', m: 'Mágico', f: 'Mágica' }, { id: 'encantado', m: 'Encantado', f: 'Encantada' },
  { id: 'brilhante', m: 'Brilhante', f: 'Brilhante' }, { id: 'fofinho', m: 'Fofinho', f: 'Fofinha' }, { id: 'colorido', m: 'Colorido', f: 'Colorida' },
  { id: 'gelado', m: 'Gelado', f: 'Gelada' }, { id: 'doce', m: 'Doce', f: 'Doce' }, { id: 'risonho', m: 'Risonho', f: 'Risonha' },
  { id: 'voador', m: 'Voador', f: 'Voadora' }, { id: 'dourado', m: 'Dourado', f: 'Dourada' }, { id: 'secreto', m: 'Secreto', f: 'Secreta' },
];
export const NAME3 = [
  { id: 'eu', w: (nome) => `da ${nome}` }, { id: 'natal', w: 'de Natal' }, { id: 'vovo', w: 'da Vovó' }, { id: 'lua', w: 'da Lua' },
  { id: 'estrelas', w: 'das Estrelas' }, { id: 'arco', w: 'do Arco-íris' }, { id: 'ceu', w: 'do Céu' }, { id: 'polo', w: 'do Polo Norte' },
  { id: 'ossinho', w: 'do Ossinho' }, { id: 'unicornio', w: 'do Unicórnio' }, { id: 'sereia', w: 'da Sereia' }, { id: 'floresta', w: 'da Floresta' },
];
const find = (list, id) => list.find((x) => x.id === id) || list[0];
export const nameParts = (name = []) => [find(NAME1, name[0]), find(NAME2, name[1]), find(NAME3, name[2])];
export function recipeName(name, nome) {
  const [a, b, d] = nameParts(name);
  return `${a.w} ${b[a.g]} ${typeof d.w === 'function' ? d.w(nome) : d.w}`;
}
export const recipeArt = (name) => (nameParts(name)[0].g === 'f' ? 'a' : 'o');
