// Cardápio de festa da barraca de chá (v5.20): bebidas com mais etapas, para quem já faz os chás de olhos fechados.
// Cada pessoa tem a sua favorita, mas as quantidades e as coberturas mudam a cada pedido
// (o pedido aparece em desenhos e números, sem precisar ler).
// 5.20: 🍫 chocolate quente de Natal e 🧋 chá de bolinhas. 5.21: 🌈 chá arco-íris (camadas, devagarinho) e 🍓 vitamina no liquidificador.
// 5.24: as favoritas da família da Lúcia e do Papai Noel (a receita inventada por ela fica em cha.js, nos copos de lá).
// 5.30: mais quatro bebidas (cappuccino com desenho, limonada, milkshake e raspadinha), que moram em bebidas.js e só entram nos pedidos depois de compradas na lojinha.
// Aqui ficam os desenhos, os pedidos e as estrelinhas; o passo a passo (encher, mexer, chacoalhar, bater) fica em cha.js.
import { NOVAS, NOVA_STEPS, NOVA_NAME, NOVA_INNER, novaOrder, novaText, novaHits, novaEmpty, novaSVG, novaBubble } from './bebidas.js';
const isNova = (o) => !!o && NOVAS.includes(o.kind);
const r = (x, y, w, h, f, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''} fill="${f}" ${extra}/>`;
const c = (cx, cy, rad, f, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${f}" ${extra}/>`;
const e = (cx, cy, rx, ry, f, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const p = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const line = (d, col, w = 2, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const pickOne = (a) => a[Math.floor(Math.random() * a.length)];
const rint = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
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
// as frutas da vitamina (v5.21)
export const FRUITS = {
  banana: { name: 'Banana', icon: '🍌', col: '#F2D86A', um: 'banana', varios: 'bananas', borda: 'rodela de banana' },
  morango: { name: 'Morango', icon: '🍓', col: '#EE4F74', um: 'morango', varios: 'morangos', borda: 'morango' },
  manga: { name: 'Manga', icon: '🥭', col: '#F7A12E', um: 'pedaço de manga', varios: 'pedaços de manga', borda: 'fatia de manga' },
};
export const FRUIT_IDS = Object.keys(FRUITS);
// o passo a passo de cada bebida (os chips no alto do painel)
export const DRINK_STEPS = {
  choco: [{ id: 'choc', icon: '🍫', name: 'Chocolate' }, { id: 'leite', icon: '🥛', name: 'Leite' }, { id: 'mexer', icon: '🥄', name: 'Mexer' }, { id: 'cobertura', icon: '🍦', name: 'Cobertura' }],
  bolha: [{ id: 'bolinhas', icon: '⚫', name: 'Bolinhas' }, { id: 'cha', icon: '🍵', name: 'Chá' }, { id: 'leite', icon: '🥛', name: 'Leite' }, { id: 'chacoalhar', icon: '🌀', name: 'Chacoalhar' }],
  arco: [{ id: 'c1', icon: '1️⃣', name: 'Embaixo' }, { id: 'c2', icon: '2️⃣', name: 'No meio' }, { id: 'c3', icon: '3️⃣', name: 'Em cima' }],
  vita: [{ id: 'frutas', icon: '🍌', name: 'Frutas' }, { id: 'leite', icon: '🥛', name: 'Leite' }, { id: 'bater', icon: '🌪️', name: 'Bater' }, { id: 'enfeite', icon: '🍓', name: 'Enfeite' }],
  ...NOVA_STEPS,
};
export const DRINK_NAME = { choco: 'chocolate quente', bolha: 'chá de bolinhas', arco: 'chá arco-íris', vita: 'vitamina', ...NOVA_NAME };
// por dentro dos copos novos (0 = vazio, 1 = na borda), como INNER em cha.js
export const FESTA_INNER = {
  caneca: { bot: -8, top: -62, w: 27, opaque: true },
  bolha: { clip: 'M-23.6 -108 L23.6 -108 L17.7 -3 L-17.7 -3 Z', bot: -3, top: -106, w: 22 },
  arco: { clip: 'M-20 -112 L20 -112 L17.2 -9 L-17.2 -9 Z', bot: -9, top: -110, w: 19 },
  liqui: { clip: 'M-18 -34 L18 -34 L26 -114 L-26 -114 Z', bot: -34, top: -112, w: 24 },
  vitaCopo: { clip: 'M-18.6 -75 L18.6 -75 L15 -3 L-15 -3 Z', bot: -3, top: -74, w: 17 },
  ...NOVA_INNER,
};
export const FESTA_CLIPS = Object.entries(FESTA_INNER).filter(([, v]) => v.clip).map(([k, v]) => `<clipPath id="tsClip-${k}" clipPathUnits="userSpaceOnUse"><path d="${v.clip}"/></clipPath>`).join('');
// onde ficam as faixas douradas (arco: o meio de cada camada; bater: o ponto da vitamina)
export const BANDS = { leite: 0.72, chaBolha: 0.45, leiteBolha: 0.85, arco: [0.28, 0.56, 0.84], leiteVita: 0.62, bater: 0.8 };

// ---------- pedidos ----------
// a favorita de cada um, com quantidades que mudam sempre. null = pede chazinho (o Jack e as gatinhas: nada de chocolate para gato)
// teas: os chás que a barraca tem (v5.24: os da lojinha entram nos pedidos depois de comprados)
// drinks: as bebidas novas que ela já comprou na lojinha (v5.30). Quem tem uma delas como favorita pede quase sempre;
// a família às vezes (1 em 4) troca a de sempre por uma das novas
export function festaOrder(gid, teas = TEA_IDS, drinks = []) {
  const T = teas && teas.length >= 3 ? teas : TEA_IDS;
  const D = (drinks || []).filter((k) => NOVAS.includes(k));
  const fav = (kind, old) => (D.includes(kind) && Math.random() < 0.7 ? novaOrder(kind, gid) : old());
  if (D.length && ['silvana', 'camargo', 'lucas', 'mari'].includes(gid) && Math.random() < 0.25) return novaOrder(pickOne(D), gid);
  if (D.length && gid === 'resmungo' && Math.random() < 0.3) return novaOrder(pickOne(D), gid);
  const choco = (o = {}) => ({ kind: 'choco', cup: 'caneca', spoons: rint(1, 3), chant: rint(0, 3), marsh: rint(0, 3), canela: Math.random() < 0.5, mel: Math.random() < 0.15, ...o });
  const bolha = (o = {}) => ({ kind: 'bolha', cup: 'bolha', pearl: pickOne(Object.keys(PEARLS)), scoops: rint(1, 3), tea: pickOne(T), ice: rint(0, 3), straw: pickOne(Object.keys(STRAWS)), ...o });
  // arco-íris: 3 chás diferentes, em camadas (o primeiro fica embaixo)
  const arco = () => ({ kind: 'arco', cup: 'arco', layers: shuffle(T).slice(0, 3) });
  // vitamina: sempre com banana (a do vô), às vezes com mais uma fruta
  const vita = () => {
    const fruits = { banana: rint(1, 3), morango: 0, manga: 0 };
    if (Math.random() < 0.45) fruits[pickOne(['morango', 'manga'])] = rint(1, 2);
    return { kind: 'vita', cup: 'vitaCopo', fruits, ice: rint(0, 2), garnish: pickOne(FRUIT_IDS) };
  };
  switch (gid) {
    case 'silvana': return choco({ chant: rint(1, 3) });
    case 'camargo': return vita();
    case 'lucas': return bolha(Math.random() < 0.6 ? { tea: 'amora' } : {});
    case 'mari': return arco();
    case 'ossinho': return fav('rasp', () => { const k = Math.random(); return k < 0.34 ? bolha({ pearl: 'manga' }) : k < 0.67 ? choco({ marsh: rint(1, 3) }) : arco(); });
    case 'yaga': return choco({ canela: true, mel: true });
    // v5.24: a família da Lúcia (bolinhas pra Lúcia, muito marshmallow pro Márcio, vitamina de morango pra Jéssica) e o Papai Noel
    // v5.30: cada um tem a sua bebida nova favorita (cappuccino pra Lúcia, limonada azedinha pro Márcio, milkshake pra Jéssica)
    case 'lucia': return fav('capu', () => bolha(Math.random() < 0.5 ? { pearl: 'morango' } : {}));
    case 'marcio': return fav('limo', () => choco({ marsh: rint(2, 3) }));
    case 'jessica': return fav('shake', () => ({ kind: 'vita', cup: 'vitaCopo', fruits: { banana: rint(0, 1), morango: rint(2, 3), manga: 0 }, ice: rint(0, 2), garnish: 'morango' }));
    case 'noel': return choco({ chant: rint(1, 3), marsh: rint(0, 2), canela: Math.random() < 0.6 });
    // v5.25: o Resmungo pede tudo no máximo (e reclama mesmo assim)
    case 'resmungo': {
      const k = Math.random();
      if (k < 0.3) return choco({ spoons: 3, chant: 3, marsh: 3, canela: true, mel: true });
      if (k < 0.55) return { kind: 'vita', cup: 'vitaCopo', fruits: { banana: rint(2, 3), morango: rint(1, 2), manga: rint(1, 2) }, ice: 2, garnish: pickOne(FRUIT_IDS) };
      if (k < 0.8) return bolha({ scoops: 3, ice: 3 });
      return arco();
    }
    default: return null;
  }
}
const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
const joinE = (a) => (a.length <= 1 ? a.join('') : `${a.slice(0, -1).join(', ')} e ${a[a.length - 1]}`);
// o pedido em palavras (para a dica e para ler em voz alta). T: os chás de cha.js ({ id: { name, icon, col } })
export function festaText(o, T = {}) {
  if (isNova(o)) return novaText(o);
  const tn = (id) => (T[id] ? T[id].name.toLowerCase() : id);
  if (o.kind === 'arco') return `um chá arco-íris: ${tn(o.layers[0])} embaixo, ${tn(o.layers[1])} no meio e ${tn(o.layers[2])} em cima`;
  if (o.kind === 'vita') {
    const fr = FRUIT_IDS.filter((id) => o.fruits[id]).map((id) => plural(o.fruits[id], FRUITS[id].um, FRUITS[id].varios));
    return `uma vitamina com ${joinE(fr)}, ${o.ice ? plural(o.ice, 'gelo', 'gelos') : 'sem gelo'} e ${FRUITS[o.garnish].borda} na borda`;
  }
  if (o.kind === 'choco') {
    const it = [plural(o.spoons, 'colher de chocolate', 'colheres de chocolate')];
    if (o.chant) it.push(`chantilly de ${plural(o.chant, 'andar', 'andares')}`);
    if (o.marsh) it.push(plural(o.marsh, 'marshmallow', 'marshmallows'));
    if (o.canela) it.push('canela');
    if (o.mel) it.push('um fio de mel');
    return `um chocolate quente com ${joinE(it)}`;
  }
  const it = [`${plural(o.scoops, 'colher', 'colheres')} de bolinhas de ${PEARLS[o.pearl].name.toLowerCase()}`, `chá de ${tn(o.tea)}`];
  it.push(o.ice ? plural(o.ice, 'gelo', 'gelos') : 'sem gelo');
  it.push(`canudo ${STRAWS[o.straw].name.toLowerCase()}`);
  return `um chá de bolinhas com ${joinE(it)}`;
}
// quantas partes do pedido ela acertou (0 a 3)
export function festaHits(o, m) {
  if (isNova(o)) return novaHits(o, m);
  if (o.kind === 'arco') return o.layers.filter((t, i) => m.layers[i] && m.layers[i].tea === t).length;
  if (o.kind === 'vita') return [FRUIT_IDS.every((id) => (m.fruits[id] || 0) === (o.fruits[id] || 0)), m.ice === o.ice, m.garnish === o.garnish].filter(Boolean).length;
  if (o.kind === 'choco') return [m.spoons === o.spoons, m.chant === o.chant, m.marsh === o.marsh && !!m.canela === o.canela && !!m.mel === o.mel].filter(Boolean).length;
  return [m.pearl === o.pearl && m.scoops === o.scoops, m.tea === o.tea && m.ice === o.ice, m.straw === o.straw].filter(Boolean).length;
}
// o que ela começa a montar
export function emptyMake(o) {
  if (isNova(o)) return novaEmpty(o);
  if (o.kind === 'arco') return { kind: 'arco', cup: 'arco', layers: [], cur: null };
  if (o.kind === 'vita') return { kind: 'vita', cup: 'liqui', fruits: { banana: 0, morango: 0, manga: 0 }, ice: 0, milk: 0, blend: 0, foam: 0, garnish: null };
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
// ---------- chá arco-íris (v5.21) ----------
// o copo alto com as camadas. cur: { tea, col } a camada que está enchendo agora (até lv); mix: o quanto ela já misturou com a de baixo
export function arcoSVG(m, { big = true, lv = null, mix = 0, cur = null } = {}) {
  const IN = FESTA_INNER.arco;
  const ly = (v) => IN.bot + (IN.top - IN.bot) * Math.max(0, Math.min(1, v));
  const L = (m.layers || []).slice();
  if (cur && lv != null) L.push({ ...cur, lv, mix });
  let inside = '';
  let prevLv = 0;
  let prevCol = null;
  L.forEach((x) => {
    if (x.lv <= prevLv + 0.003) return;
    const mx = x.mix || 0;
    const shown = prevCol ? mixCol(x.col, prevCol, mx * 0.5) : x.col;
    const y0 = ly(prevLv);
    const y1 = ly(x.lv);
    inside += r(-30, f1(y1), 60, f1(y0 - y1 + (prevCol ? 0.6 : 4)), shown, 0, 'opacity=".94"');
    if (prevCol && mx > 0.03) {
      // misturou: a divisa fica borrada, cada vez mais alta
      const h = Math.min(y0 - y1, 4 + 30 * mx);
      for (let k = 0; k < 6; k++) inside += r(-30, f1(y0 - (h * (k + 1)) / 6), 60, f1(h / 6 + 0.6), mixCol(prevCol, shown, (k + 1) / 7), 0, 'opacity=".94"');
    } else if (prevCol) inside += line(`M-22 ${f1(y0)} L22 ${f1(y0)}`, '#FFFFFF', 0.9, 'opacity=".45"');
    prevLv = x.lv;
    prevCol = shown;
  });
  let s = `<g clip-path="url(#tsClip-arco)">${inside}</g>`;
  s += p('M-22 -114 L22 -114 L19 -8 Q19 0 11 0 L-11 0 Q-19 0 -19 -8 Z', '#EAF4F7', 'opacity=".3" stroke="#9FB8C4" stroke-width="1.6"');
  s += r(-16, -9, 32, 7, '#FFFFFF', 3, 'opacity=".35"');
  s += line('M-16 -104 L-13 -14', '#FFFFFF', 2.6, 'opacity=".6"');
  // as três cores certinhas, sem misturar: brilha
  if (big && !cur && L.length >= 3 && L.every((x) => (x.mix || 0) < 0.25)) s += `<text x="20" y="-114" font-size="14">✨</text>`;
  return s;
}

// ---------- vitamina no liquidificador (v5.21) ----------
// a cor da vitamina: a mistura das frutas com o leite
export function vitaCol(fr = {}) {
  const tot = FRUIT_IDS.reduce((s0, id) => s0 + (fr[id] || 0), 0);
  if (!tot) return MILK;
  const rgb = [0, 0, 0];
  FRUIT_IDS.forEach((id) => {
    const n = fr[id] || 0;
    if (n) [1, 3, 5].forEach((k, i) => { rgb[i] += (parseInt(FRUITS[id].col.slice(k, k + 2), 16) * n) / tot; });
  });
  return mixCol(MILK, `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`, 0.78);
}
// os pedacinhos de fruta (e o gelo) dentro do liquidificador, a partir do fundo
const CHUNK_AT = [[-9, 0], [6, -1], [-2, -8], [11, -9], [-12, -10], [3, -16], [-7, -18], [13, -19], [-14, -22], [0, -25], [8, -27], [-6, -30]];
function chunkSVG(id, x, y, k = 1, rot = 0) {
  if (k <= 0.05) return '';
  const tr = `transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${k.toFixed(2)})"`;
  if (id === 'banana') return `<g ${tr}>${c(0, 0, 5.5, '#F8EDB8', 'stroke="#E2C96A" stroke-width="1.2"')}${c(0, 0, 1.4, '#C9A64A')}</g>`;
  if (id === 'morango') return `<g ${tr}>${p('M0 6 C-7 1 -6 -5 -2 -5 C-1 -5 0 -4 0 -4 C0 -4 1 -5 2 -5 C6 -5 7 1 0 6 Z', '#E8455F')}${p('M-3 -5 L0 -8 L3 -5 L0 -4 Z', '#4FA35C')}${c(-2, 0, 0.7, '#FFE9A0')}${c(2, 1, 0.7, '#FFE9A0')}</g>`;
  if (id === 'manga') return `<g ${tr}>${r(-4.5, -4.5, 9, 9, '#F7A12E', 2, 'stroke="#E08A18" stroke-width="1"')}</g>`;
  return `<g ${tr}>${r(-5, -5, 10, 10, '#DFF6FF', 2.5, 'stroke="#FFFFFF" stroke-width="1.2" opacity=".9"')}</g>`;
}
// o liquidificador. lv: o leite enquanto ela enche; blend: o quanto já bateu (0 a 1); flow: batendo agora; foam: bateu demais
export function liquiSVG(m, { lv = null, blend = null, flow = 0, foam = 0 } = {}) {
  const IN = FESTA_INNER.liqui;
  const ly = (v) => IN.bot + (IN.top - IN.bot) * Math.max(0, Math.min(1, v));
  const milk = lv != null ? lv : m.milk || 0;
  const bl = Math.min(1, blend != null ? blend : m.blend || 0);
  const col = mixCol(MILK, vitaCol(m.fruits), bl);
  const t = typeof performance !== 'undefined' ? performance.now() / 1000 : 0;
  // as lâminas lá no fundo
  let inside = line('M-10 -37 L10 -40 M-3 -43 L3 -35', '#9AA3AE', 2.4) + c(0, -38.5, 2.2, '#7D8590');
  if (milk > 0.005) inside += r(-30, f1(ly(milk)), 60, f1(IN.bot - ly(milk) + 4), col, 0, 'opacity=".9"');
  // os pedaços somem conforme bate (e rodam enquanto o motor gira)
  const list = [];
  FRUIT_IDS.forEach((id) => { for (let i = 0; i < ((m.fruits && m.fruits[id]) || 0); i++) list.push(id); });
  for (let i = 0; i < (m.ice || 0); i++) list.push('gelo');
  const k = Math.max(0, 1 - bl * 1.2);
  list.slice(0, CHUNK_AT.length).forEach((id, i) => {
    const [x0, y0] = CHUNK_AT[i];
    const w = flow > 0.05 ? flow : 0;
    const dx = w ? Math.sin(t * 14 + i * 1.3) * 4 * w : 0;
    const dy = w ? Math.cos(t * 11 + i * 1.7) * 5 * w - 8 * w : 0;
    inside += chunkSVG(id, x0 * 1.1 + dx, IN.bot - 8 + y0 * 1.4 + dy, k * 1.45, w ? (t * 500 * w + i * 40) % 360 : (i * 37) % 60 - 30);
  });
  // o redemoinho
  if (flow > 0.05 && milk > 0.1) {
    const y = ly(milk);
    inside += `<g opacity="${Math.min(1, flow).toFixed(2)}">${e(0, f1(y + 3), 21, 4.2, mixCol(col, '#FFFFFF', 0.25))}${line(`M-15 ${f1(y + 3)} Q0 ${f1(y + 16)} 15 ${f1(y + 3)}`, '#FFFFFF', 1.6, 'opacity=".55"')}</g>`;
  }
  // bateu demais: espuma subindo
  const fh = Math.min(1, (foam || m.foam || 0) / 0.3);
  if (fh > 0.01 && milk > 0.1) {
    const y = ly(milk);
    const top = y - 6 - 34 * fh;
    const edge = mixCol(col, '#FFFFFF', 0.25);
    inside += r(-30, f1(top), 60, f1(y - top + 2), '#FFFFFF', 0, 'opacity=".96"');
    for (let i = 0; i < 9; i++) inside += c(-24 + i * 6, f1(top + (i % 2) * 2), 3.6 + (i % 3), '#FFFFFF', `stroke="${edge}" stroke-width="1.2"`);
    for (let i = 0; i < 7; i++) inside += c(-18 + i * 6, f1(top + 8 + ((i * 7) % 5) * 3), 2 + (i % 2), 'none', `stroke="${edge}" stroke-width="1"`);
  }
  let s = `<g clip-path="url(#tsClip-liqui)">${inside}</g>`;
  // o copo do liquidificador (com alça e marquinhas), a tampa e o motor
  s += line('M24 -104 Q40 -102 38 -78 Q36 -52 21 -50', '#DDE6EC', 6) + line('M24 -104 Q40 -102 38 -78 Q36 -52 21 -50', '#9FB8C4', 1.2);
  s += p('M-20 -32 L20 -32 L28 -116 L-28 -116 Z', '#EAF4F7', 'opacity=".3" stroke="#9FB8C4" stroke-width="1.6"');
  s += line('M-21 -108 L-14 -40', '#FFFFFF', 2.6, 'opacity=".6"');
  [-60, -80, -100].forEach((y) => { s += line(`M13 ${y} L19 ${y}`, '#9FB8C4', 1.2, 'opacity=".8"'); });
  s += r(-30, -124, 60, 9, '#E5414F', 4, 'stroke="#B81F33" stroke-width="1.4"') + r(-8, -130, 16, 7, '#B81F33', 3);
  s += p('M-26 -32 L26 -32 L31 -4 Q31 0 27 0 L-27 0 Q-31 0 -31 -4 Z', '#F4F1EC', 'stroke="#D8CFC4" stroke-width="1.5"');
  const ka = flow > 0.05 ? -40 + 80 * Math.min(1, flow) : -40;
  s += c(0, -16, 7.5, '#E5414F', 'stroke="#B81F33" stroke-width="1.4"') + line(`M0 -16 L${f1(Math.sin((ka * Math.PI) / 180) * 5.5)} ${f1(-16 - Math.cos((ka * Math.PI) / 180) * 5.5)}`, '#FFFFFF', 1.8);
  s += c(-19, -15, 2.6, flow > 0.05 ? '#7FC8A9' : '#C9C2B8') + c(19, -15, 2.6, '#C9C2B8');
  return s;
}
// o enfeite na borda do copo (no ponto x, y)
export function garnishSVG(id, x, y) {
  if (id === 'banana') return c(x, y, 8, '#F8EDB8', 'stroke="#E8C840" stroke-width="2.2"') + [0, 120, 240].map((a) => c(f1(x + Math.cos((a * Math.PI) / 180) * 2.6), f1(y + Math.sin((a * Math.PI) / 180) * 2.6), 0.9, '#B89640')).join('');
  if (id === 'morango') {
    return p(`M${x} ${y + 9} C${x - 9} ${y + 3} ${x - 8} ${y - 6} ${x - 3} ${y - 6} C${x - 1} ${y - 6} ${x} ${y - 5} ${x} ${y - 5} C${x} ${y - 5} ${x + 1} ${y - 6} ${x + 3} ${y - 6} C${x + 8} ${y - 6} ${x + 9} ${y + 3} ${x} ${y + 9} Z`, '#E8455F')
      + p(`M${x - 5} ${y - 6} L${x} ${y - 11} L${x + 5} ${y - 6} L${x} ${y - 4} Z`, '#4FA35C')
      + [[-3, 0], [3, 1], [0, 4], [-1, -3], [3, -3]].map(([dx, dy]) => c(x + dx, y + dy, 0.8, '#FFE9A0')).join('');
  }
  return p(`M${x - 10} ${y + 2} Q${x} ${y - 13} ${x + 10} ${y + 2} Q${x} ${y - 4} ${x - 10} ${y + 2} Z`, '#F7A12E', 'stroke="#E08A18" stroke-width="1.2"');
}
// o copo americano com a vitamina pronta
export function vitaCopoSVG(m) {
  const IN = FESTA_INNER.vitaCopo;
  const y = IN.bot + (IN.top - IN.bot) * 0.86;
  const col = vitaCol(m.fruits);
  let s = `<g clip-path="url(#tsClip-vitaCopo)">${r(-30, f1(y), 60, f1(IN.bot - y + 3), col, 0, 'opacity=".95"')}${e(0, f1(y), 18, 2.6, mixCol(col, '#FFFFFF', 0.55))}</g>`;
  s += p('M-20 -76 L20 -76 L16 0 L-16 0 Z', '#EAF4F7', 'opacity=".3" stroke="#9FB8C4" stroke-width="1.6"');
  s += line('M-19.2 -56 L19.2 -56', '#9FB8C4', 1.2, 'opacity=".55"');
  // os gominhos do copo
  for (let k = -3; k <= 3; k++) s += line(`M${f1(k * 5.2)} -54 L${f1(k * 4.3)} -4`, '#FFFFFF', 1.4, 'opacity=".4"');
  if (m.garnish) s += garnishSVG(m.garnish, 17, -76);
  return s;
}

export const drinkSVG = (m, opts = {}) => {
  if (isNova(m)) return novaSVG(m, opts);
  if (m.kind === 'choco') return canecaSVG(m, opts);
  if (m.kind === 'arco') return arcoSVG(m, opts);
  if (m.kind === 'vita') return m.cup === 'liqui' ? liquiSVG(m, opts) : vitaCopoSVG(m, opts);
  return bolhaSVG(m, opts);
};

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
const iceCell = (n) => (x, y) => (n ? `<g transform="rotate(-10 ${x - 7} ${y})">${r(x - 14, y - 7, 14, 14, '#DFF6FF', 3, 'stroke="#9FC9DC" stroke-width="1.4"')}</g>${num(x + 3, y + 6, `×${n}`)}` : `<text x="${x}" y="${y + 5}" font-size="11" text-anchor="middle" fill="#9A8A80" font-weight="700">sem gelo</text>`);
// o balão (128..292 × 44..132). T: os chás de cha.js ({ id: { name, icon, col } })
export function festaBubble(o, T = {}) {
  if (isNova(o)) return novaBubble(o);
  let s = '';
  const cells = [];
  if (o.kind === 'arco') {
    const col = (id) => (T[id] ? T[id].col : '#CCCCCC');
    s += `<g transform="translate(160 126) scale(.52)">${arcoSVG({ layers: o.layers.map((id, i) => ({ tea: id, col: col(id), lv: BANDS.arco[i], mix: 0 })) }, { big: false })}</g>`;
    // as três camadas, de cima para baixo, com o chá de cada uma
    [2, 1, 0].forEach((li, row) => {
      const y = 51 + row * 25;
      const id = o.layers[li];
      s += r(198, y, 80, 22, col(id), 9, 'opacity=".9"') + `<text x="238" y="${y + 17}" font-size="16" text-anchor="middle">${T[id] ? T[id].icon : ''}</text>`;
    });
    return s;
  }
  if (o.kind === 'vita') {
    s += `<g transform="translate(160 124) scale(.62)">${vitaCopoSVG({ fruits: o.fruits, garnish: o.garnish })}</g>`;
    FRUIT_IDS.filter((id) => o.fruits[id]).forEach((id) => cells.push((x, y) => `<text x="${x - 7}" y="${y + 8}" font-size="19" text-anchor="middle">${FRUITS[id].icon}</text>${num(x + 4, y + 6, `×${o.fruits[id]}`)}`));
    cells.push(iceCell(o.ice));
    // o enfeite, na beirada de um copinho
    cells.push((x, y) => line(`M${x - 14} ${y + 8} L${x + 2} ${y + 8} L${x + 1} ${y + 14}`, '#9FB8C4', 2) + garnishSVG(o.garnish, x + 2, y + 4));
  } else if (o.kind === 'choco') {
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
    cells.push((x, y) => `<text x="${x}" y="${y + 8}" font-size="21" text-anchor="middle">${T[o.tea] ? T[o.tea].icon : ''}</text>`);
    cells.push(iceCell(o.ice));
  }
  // a vitamina tem desenhos mais largos (fruta + número): duas colunas
  const xs = o.kind === 'vita' ? [214, 266] : [204, 240, 274];
  cells.forEach((fn, i) => { s += fn(xs[i % xs.length], i < xs.length ? 76 : 110); });
  return s;
}
// o cartão virado (pedido de cabeça)
export function cardBackSVG() {
  let s = r(128, 44, 164, 88, '#FFE3EC', 20, 'stroke="#F49AC1" stroke-width="2.4"');
  [[150, 62], [272, 62], [150, 116], [272, 116], [212, 56], [212, 122]].forEach(([x, y]) => { s += `<text x="${x}" y="${y + 4}" font-size="11" text-anchor="middle" opacity=".55">💗</text>`; });
  return s + `<text x="210" y="98" font-size="34" text-anchor="middle">🤔</text><text x="246" y="104" font-size="18" text-anchor="middle">👀</text>`;
}
