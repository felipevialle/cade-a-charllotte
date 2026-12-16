// O avatar da criança — desenhado em SVG, de frente, estilo "chibi".
// Origem (0,0) = entre os pés, no chão. Cabeça para cima (y negativo). Altura ~230.
// Partes que mexem (o player.js anima): pernas, braços, cabeça, corpo inteiro.
// O nome da criança NÃO fica aqui: ele vem do que foi digitado no celular.

// ---------- cores ----------
export const SKINS = [
  { id: 's1', name: 'Bem clara', c: '#FFE6D6', sh: '#F2C7B0' },
  { id: 's2', name: 'Clara', c: '#F9D5BE', sh: '#E9B699' },
  { id: 's3', name: 'Morena clara', c: '#E8B48C', sh: '#D29670' },
  { id: 's4', name: 'Morena', c: '#C88D61', sh: '#AD744B' },
  { id: 's5', name: 'Marrom', c: '#9A6443', sh: '#7E4E31' },
  { id: 's6', name: 'Escura', c: '#6C442D', sh: '#553421' },
];

export const HAIR_COLORS = [
  { id: 'castanhoClaro', name: 'Castanho claro', c: '#8E6442', sh: '#6C4A2F', hi: '#C49A6A' },
  { id: 'mel', name: 'Mel', c: '#B47C45', sh: '#906034', hi: '#DDB07A' },
  { id: 'loiro', name: 'Loiro', c: '#E3BE78', sh: '#C49D57', hi: '#F7DFA5' },
  { id: 'castanho', name: 'Castanho', c: '#5C3B25', sh: '#452B1A', hi: '#82593A' },
  { id: 'preto', name: 'Preto', c: '#2C2329', sh: '#1B1519', hi: '#4D424B' },
  { id: 'ruivo', name: 'Ruivo', c: '#C4562E', sh: '#9E4020', hi: '#E8845A' },
  { id: 'rosa', name: 'Rosa', c: '#F29BC4', sh: '#D77CA8', hi: '#FFCBE2' },
  { id: 'azul', name: 'Azul', c: '#6DB7EE', sh: '#4C97D2', hi: '#AEDBFF' },
  { id: 'roxo', name: 'Roxo', c: '#A57DE0', sh: '#845CC3', hi: '#CDB3F6' },
];

export const EYE_COLORS = [
  { id: 'castanho', name: 'Castanho', c: '#6B4426' },
  { id: 'mel', name: 'Mel', c: '#A7722F' },
  { id: 'verde', name: 'Verde', c: '#4F9A5C' },
  { id: 'azul', name: 'Azul', c: '#4A8FD8' },
  { id: 'cinza', name: 'Cinza', c: '#7D8A98' },
  { id: 'roxo', name: 'Roxo', c: '#8E5CD8' },
];

// ---------- catálogo ----------
// free: já vem liberado. nov: chega na "novidade do dia" com esse id.
export const HAIR_STYLES = [
  { id: 'solto', name: 'Solto', free: true },
  { id: 'franja', name: 'Com franja', free: true },
  { id: 'rabo', name: 'Rabo de cavalo', free: true },
  { id: 'marias', name: 'Maria-chiquinha', free: true },
  { id: 'trancas', name: 'Tranças', free: true },
  { id: 'coque', name: 'Coque', free: true },
  { id: 'chanel', name: 'Curtinho', free: true },
  { id: 'cachos', name: 'Cacheado', free: true },
];

export const MOUTHS = [
  { id: 'sorriso', name: 'Sorriso', icon: '🙂', free: true },
  { id: 'dentes', name: 'Sorrisão', icon: '😁', free: true },
  { id: 'aparelho', name: 'Aparelho', icon: '😬', free: true },
  { id: 'janelinha', name: 'Janelinha', icon: '😄', free: true },
];

export const TOPS = [
  { id: 'blusaVermelha', name: 'Blusa vermelha', icon: '👚', free: true, c: '#D8283F', sh: '#B21D31', sleeve: 'short' },
  { id: 'moletom', name: 'Moletom cinza', icon: '🧥', free: true, c: '#A3A8AE', sh: '#868B92', sleeve: 'long' },
  { id: 'jaqueta', name: 'Jaqueta azul', icon: '🧥', free: true, c: '#2E4C8A', sh: '#22396A', sleeve: 'long' },
  { id: 'camiseta', name: 'Camiseta estrela', icon: '👕', free: true, c: '#FFFFFF', sh: '#DDE3EC', sleeve: 'short' },
  { id: 'listrada', name: 'Listrada', icon: '👕', free: true, c: '#FF8DB5', sh: '#E5739B', sleeve: 'long' },
  { id: 'cobra', name: 'Camiseta cobrinha', icon: '🐍', free: true, c: '#7CC97A', sh: '#5FAE5E', sleeve: 'short' },
  { id: 'sueterNatal', name: 'Suéter de Natal', icon: '🎄', free: true, c: '#C9203A', sh: '#A0172C', sleeve: 'long' },
  { id: 'sueterRena', name: 'Suéter de rena', icon: '🦌', nov: 'reindeer', c: '#8A5A3B', sh: '#6E452C', sleeve: 'long' },
];

export const BOTTOMS = [
  { id: 'jeans', name: 'Calça jeans', icon: '👖', free: true, kind: 'pants', c: '#4D72AA', sh: '#3B5C8E' },
  { id: 'legging', name: 'Legging', icon: '🩱', free: true, kind: 'pants', c: '#8C9199', sh: '#737880' },
  { id: 'saiaRosa', name: 'Saia de tule', icon: '🩰', free: true, kind: 'skirt', c: '#FFA9CC', sh: '#F286B4' },
  { id: 'saiaArcoIris', name: 'Saia arco-íris', icon: '🌈', free: true, kind: 'skirt', c: '#FFE36B', sh: '#F0C640' },
  { id: 'shorts', name: 'Shorts', icon: '🩳', free: true, kind: 'shorts', c: '#6E95C9', sh: '#557BB0' },
];

// vestidos e fantasias cobrem a blusa e a parte de baixo
export const DRESSES = [
  { id: 'nenhum', name: 'Sem vestido', icon: '✖️', free: true },
  { id: 'vestidoNatal', name: 'Vestido de Natal', icon: '👗', free: true, c: '#C9203A', sh: '#A0172C', sleeve: 'long', kind: 'dress' },
  { id: 'vestidoFada', name: 'Vestido de fada', icon: '🧚', free: true, c: '#B38AF0', sh: '#9570D6', sleeve: 'short', kind: 'dress' },
  { id: 'elfa', name: 'Roupa de elfa', icon: '🧝‍♀️', free: true, c: '#D9263D', sh: '#A9182C', sleeve: 'long', kind: 'dress' },
  { id: 'vestidoArcoIris', name: 'Vestido arco-íris', icon: '🌈', nov: 'fofos', c: '#FF7A9A', sh: '#E25F80', sleeve: 'short', kind: 'dress' },
  { id: 'pijamaNatal', name: 'Pijama de Natal', icon: '🎅', nov: 'inverno', c: '#D23A3A', sh: '#AB2B2B', sleeve: 'long', kind: 'suit' },
  // v5.12: presente do Papai Noel na manhã de Natal (state.unlocks.natal)
  { id: 'pijamaEstrelas', name: 'Pijama de estrelinhas', icon: '⭐', unlock: 'natal', c: '#2D4290', sh: '#213273', sleeve: 'long', kind: 'suit' },
  { id: 'esqueleto', name: 'Fantasia de esqueleto', icon: '💀', nov: 'halloween', c: '#2A2533', sh: '#1A1620', sleeve: 'long', kind: 'suit' },
  // praia
  { id: 'maio', name: 'Maiô de bolinhas', icon: '🩱', free: true, c: '#FF7F6B', sh: '#E5604D', sleeve: 'none', kind: 'swim' },
  { id: 'biquini', name: 'Biquíni de frutinhas', icon: '👙', free: true, c: '#3FC1C9', sh: '#2A9FA7', sleeve: 'none', kind: 'bikini' },
  { id: 'saidaPraia', name: 'Saída de praia', icon: '🌺', free: true, c: '#BFE8F2', sh: '#97D3E2', sleeve: 'short', kind: 'dress' },
];

export const SHOES = [
  { id: 'tenisBranco', name: 'Tênis branco', icon: '👟', free: true, c: '#FFFFFF', sh: '#D5DCE6', sole: '#B8C2CF' },
  { id: 'tenisRosa', name: 'Tênis rosa', icon: '👟', free: true, c: '#FF8FBA', sh: '#E36F9C', sole: '#FFFFFF' },
  { id: 'botas', name: 'Botas vermelhas', icon: '👢', free: true, c: '#C9203A', sh: '#A0172C', sole: '#7A1020', boot: true },
  { id: 'galochas', name: 'Galochas', icon: '🥾', free: true, c: '#FFD23F', sh: '#E0B21C', sole: '#C99A10', boot: true },
  { id: 'pantufas', name: 'Pantufas de coelho', icon: '🐰', free: true, c: '#FFFFFF', sh: '#E8DDF0', sole: '#F7B6CF', bunny: true },
  { id: 'sapatilha', name: 'Sapatilha', icon: '🥿', free: true, c: '#2D2A33', sh: '#1C1A21', sole: '#1C1A21' },
  { id: 'chinelo', name: 'Chinelo', icon: '🩴', free: true, c: '#FFD23F', sh: '#E0B21C', sole: '#FFD23F', flip: true },
];

export const BLUSH = [
  { id: 'nenhum', name: 'Sem blush', icon: '✖️', free: true },
  { id: 'rosa', name: 'Blush rosa', c: '#FF8FB0', free: true },
  { id: 'pessego', name: 'Blush pêssego', c: '#FFA77F', free: true },
];
export const LIPS = [
  { id: 'nenhum', name: 'Sem batom', icon: '✖️', free: true },
  { id: 'rosa', name: 'Batom rosa', c: '#F25C93', free: true },
  { id: 'vermelho', name: 'Batom vermelho', c: '#D9263D', free: true },
  { id: 'roxo', name: 'Batom roxo', c: '#9B4FC9', free: true },
];
export const SHADOW = [
  { id: 'nenhum', name: 'Sem sombra', icon: '✖️', free: true },
  { id: 'azul', name: 'Sombra azul', c: '#7CC4F2', free: true },
  { id: 'rosa', name: 'Sombra rosa', c: '#F7A6D0', free: true },
  { id: 'dourada', name: 'Sombra dourada', c: '#F2C14E', free: true },
  { id: 'roxa', name: 'Sombra roxa', c: '#B58CF2', free: true },
];
export const PAINT = [
  { id: 'nenhum', name: 'Sem pintura', icon: '✖️', free: true },
  { id: 'glitter', name: 'Glitter', icon: '✨', free: true },
  { id: 'sardas', name: 'Sardinhas', icon: '🟤', free: true },
  { id: 'floco', name: 'Floco de neve', icon: '❄️', free: true },
  { id: 'estrela', name: 'Estrela', icon: '⭐', free: true },
  { id: 'coracao', name: 'Coração', icon: '❤️', free: true },
  { id: 'gatinho', name: 'Bigodes de gato', icon: '🐱', free: true },
  { id: 'cobrinha', name: 'Cobrinha', icon: '🐍', free: true },
  { id: 'narizRena', name: 'Nariz de rena', icon: '🔴', free: true },
  { id: 'protetor', name: 'Protetor solar', icon: '🧴', free: true },
];

export const HEADWEAR = [
  { id: 'nenhum', name: 'Nada', icon: '✖️', free: true },
  { id: 'tiara', name: 'Tiara rosa', icon: '🎀', free: true },
  { id: 'laco', name: 'Laço', icon: '🎀', free: true },
  { id: 'orelhasGato', name: 'Orelhas de gato', icon: '🐱', free: true },
  { id: 'coroaFlores', name: 'Coroa de flores', icon: '🌸', free: true },
  { id: 'coroa', name: 'Coroa', icon: '👑', free: true },
  { id: 'gorro', name: 'Gorro de Noel', icon: '🎅', free: true },
  { id: 'rena', name: 'Tiara de rena', icon: '🦌', nov: 'antlers' },
  { id: 'lacoPresente', name: 'Laço de presente', icon: '🎁', nov: 'bow' },
  { id: 'fone', name: 'Fone de ouvido', icon: '🎧', unlock: 'fone' },
  { id: 'palha', name: 'Chapéu de palha', icon: '👒', unlock: 'palha' },
  { id: 'touca', name: 'Touca de dormir', icon: '🌙', unlock: 'natal' },
  // v5.13: presentes da Charllotte por juntar medalhas (10 e 30 medalhas)
  { id: 'tiaraEstrelas', name: 'Tiara de estrelas', icon: '🌟', unlock: 'premio10' },
  { id: 'louros', name: 'Coroa de louros', icon: '🌿', unlock: 'premio30' },
  // v5.18: presente da Vovó Yaga depois do Voo do pilão
  { id: 'lencoFlorido', name: 'Lenço florido', icon: '🌼', unlock: 'yaga' },
  // v5.25: presente da Fábrica de Brinquedos do Polo Norte (ela é a Elfa-Chefe)
  { id: 'gorroChefe', name: 'Gorro de Elfa-Chefe', icon: '⭐', unlock: 'chefe' },
];
export const EARS = [
  { id: 'normal', name: 'Orelhas normais', icon: '👂', free: true },
  { id: 'elfa', name: 'Orelhas de elfa', icon: '🧝‍♀️', free: true },
];
export const GLASSES = [
  { id: 'nenhum', name: 'Sem óculos', icon: '✖️', free: true },
  { id: 'redondos', name: 'Óculos redondos', icon: '👓', free: true },
  { id: 'coracao', name: 'Óculos de coração', icon: '😍', free: true },
  { id: 'estrela', name: 'Óculos de estrela', icon: '🤩', nov: 'glasses' },
  { id: 'sol', name: 'Óculos de sol', icon: '🕶️', free: true },
  { id: 'dourados', name: 'Óculos dourados', icon: '✨', unlock: 'premio20' }, // v5.13: 20 medalhas
];
export const NECK = [
  { id: 'nenhum', name: 'Nada', icon: '✖️', free: true },
  { id: 'cobra', name: 'Cobra de estimação', icon: '🐍', free: true },
  { id: 'colar', name: 'Colar de pérolas', icon: '📿', free: true },
  { id: 'estrela', name: 'Colar de estrela', icon: '⭐', free: true },
  { id: 'cachecol', name: 'Cachecol listrado', icon: '🧣', nov: 'scarf' },
  { id: 'medalha', name: 'Medalha de ouro', icon: '🏅', unlock: 'medal' },
  { id: 'avental', name: 'Avental de barista', icon: '🧋', unlock: 'barista' }, // v5.20: 10 bebidas do cardápio de festa
];
export const WRIST = [
  { id: 'nenhum', name: 'Nada', icon: '✖️', free: true },
  { id: 'relogio', name: 'Relógio rosa', icon: '⌚', free: true },
  { id: 'pulseira', name: 'Pulseira de miçangas', icon: '📿', free: true },
  { id: 'boiaBraco', name: 'Boia de braço', icon: '🛟', free: true },
  { id: 'medalhinhas', name: 'Pulseira de medalhinhas', icon: '🏅', unlock: 'premio40' }, // v5.13: 40 medalhas
];

// visual inicial: inspirado nas fotos (cabelo castanho claro comprido, olhos castanhos,
// blusa vermelha, orelhas de elfa, a cobra no pescoço e o relógio rosa)
export const DEFAULT_LOOK = {
  skin: 's2', eyes: 'castanho', mouth: 'sorriso', hair: 'solto', hairColor: 'castanhoClaro',
  top: 'blusaVermelha', bottom: 'jeans', dress: 'nenhum', shoes: 'tenisBranco',
  blush: 'nenhum', lips: 'nenhum', shadow: 'nenhum', paint: 'nenhum',
  head: 'nenhum', ears: 'elfa', glasses: 'nenhum', neck: 'cobra', wrist: 'relogio',
};

// grupos do provador (a ordem é a das abas)
export const CLOSET = [
  { id: 'corpo', icon: '🙂', name: 'Eu', groups: [
    { key: 'skin', name: 'Pele', type: 'color', list: SKINS },
    { key: 'eyes', name: 'Olhos', type: 'color', list: EYE_COLORS },
    { key: 'mouth', name: 'Sorriso', type: 'item', list: MOUTHS },
    { key: 'ears', name: 'Orelhas', type: 'item', list: EARS },
  ] },
  { id: 'cabelo', icon: '💇‍♀️', name: 'Cabelo', groups: [
    { key: 'hair', name: 'Penteado', type: 'hair', list: HAIR_STYLES },
    { key: 'hairColor', name: 'Cor', type: 'color', list: HAIR_COLORS },
  ] },
  { id: 'roupa', icon: '👚', name: 'Roupas', groups: [
    { key: 'top', name: 'Blusas', type: 'item', list: TOPS },
    { key: 'bottom', name: 'Calças e saias', type: 'item', list: BOTTOMS },
    { key: 'dress', name: 'Vestidos e fantasias', type: 'item', list: DRESSES },
  ] },
  { id: 'sapatos', icon: '👟', name: 'Sapatos', groups: [
    { key: 'shoes', name: 'Sapatos', type: 'item', list: SHOES },
  ] },
  { id: 'make', icon: '💄', name: 'Maquiagem', groups: [
    { key: 'blush', name: 'Blush', type: 'item', list: BLUSH },
    { key: 'lips', name: 'Batom', type: 'item', list: LIPS },
    { key: 'shadow', name: 'Sombra', type: 'item', list: SHADOW },
    { key: 'paint', name: 'Pintura no rosto', type: 'item', list: PAINT },
  ] },
  { id: 'acess', icon: '🎀', name: 'Acessórios', groups: [
    { key: 'head', name: 'Cabeça', type: 'item', list: HEADWEAR },
    { key: 'glasses', name: 'Óculos', type: 'item', list: GLASSES },
    { key: 'neck', name: 'Pescoço', type: 'item', list: NECK },
    { key: 'wrist', name: 'Pulso', type: 'item', list: WRIST },
  ] },
];

export const LISTS = Object.fromEntries(CLOSET.flatMap((c) => c.groups.map((g) => [g.key, g.list])));

// itens que chegam numa novidade do dia (id da novidade → itens)
export function avItemsForNovelty(novId) {
  const out = [];
  CLOSET.forEach((c) => c.groups.forEach((g) => g.list.forEach((it) => { if (it.nov === novId) out.push({ key: g.key, ...it }); })));
  return out;
}

const pick = (list, id) => list.find((x) => x.id === id) || list[0];

export function normalizeLook(look) {
  const L = { ...DEFAULT_LOOK, ...(look || {}) };
  Object.keys(DEFAULT_LOOK).forEach((k) => { if (!LISTS[k].some((x) => x.id === L[k])) L[k] = DEFAULT_LOOK[k]; });
  return L;
}

// ---------- helpers ----------
const R = (x, y, w, h, f, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''} fill="${f}" ${extra}/>`;
const C = (cx, cy, r, f, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}" ${extra}/>`;
const E = (cx, cy, rx, ry, f, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const P = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const L = (d, col, w = 2, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

function star(cx, cy, R1, r1, n = 5, rot = -90) {
  let d = '';
  for (let i = 0; i < n * 2; i++) {
    const rad = i % 2 ? r1 : R1;
    const a = ((rot + (i * 180) / n) * Math.PI) / 180;
    d += `${i ? 'L' : 'M'}${(cx + Math.cos(a) * rad).toFixed(1)} ${(cy + Math.sin(a) * rad).toFixed(1)} `;
  }
  return d + 'Z';
}
const heart = (x, y, s) => `M${x} ${y + s * 0.35} C${x - s} ${y - s * 0.5} ${x - s * 0.45} ${y - s * 1.15} ${x} ${y - s * 0.55} C${x + s * 0.45} ${y - s * 1.15} ${x + s} ${y - s * 0.5} ${x} ${y + s * 0.35} Z`;

// medidas do corpo
const HEAD_Y = -176; // centro do rosto
const NECK_Y = -134; // pivô da cabeça
const SH_X = 25; const SH_Y = -124; // ombros (pivô dos braços)
const HIP_X = 11; const HIP_Y = -80; // quadris (pivô das pernas)

// ---------- cabelo ----------
function hairBack(style, h) {
  switch (style) {
    case 'solto':
    case 'franja':
      return P('M-47 -188 C-64 -150 -62 -112 -58 -86 Q-52 -80 -47 -87 Q-41 -79 -35 -88 L35 -88 Q41 -79 47 -87 Q52 -80 58 -86 C62 -112 64 -150 47 -188 Z', h.sh) +
        P('M-60 -112 C-60 -100 -59 -92 -58 -86 Q-52 -80 -47 -87 Q-41 -79 -35 -88 L35 -88 Q41 -79 47 -87 Q52 -80 58 -86 C59 -92 60 -100 60 -112 Z', h.hi, 'opacity=".55"');
    case 'chanel':
      return P('M-48 -188 C-60 -160 -58 -142 -54 -130 Q-40 -126 -30 -132 L30 -132 Q40 -126 54 -130 C58 -142 60 -160 48 -188 Z', h.sh);
    case 'cachos': {
      let s = '';
      [[-50, -200], [-58, -176], [-60, -150], [-56, -126], [-48, -108], [50, -200], [58, -176], [60, -150], [56, -126], [48, -108], [-32, -104], [32, -104], [0, -102], [-16, -100], [16, -100]]
        .forEach(([x, y]) => { s += C(x, y, 17, h.sh); });
      return s;
    }
    case 'rabo':
      return P('M26 -212 C64 -224 78 -184 70 -146 C66 -126 74 -110 64 -98 C52 -118 50 -150 40 -176 C36 -188 30 -196 26 -200 Z', h.c) +
        L('M44 -190 C56 -170 58 -140 62 -112', h.sh, 2.5) + L('M54 -200 C66 -180 68 -150 68 -126', h.hi, 2, 'opacity=".7"');
    case 'marias':
      return ['-1', '1'].map((sg) => {
        const k = +sg;
        return P(`M${k * 40} -192 C${k * 78} -190 ${k * 86} -152 ${k * 76} -120 C${k * 70} -104 ${k * 60} -106 ${k * 62} -120 C${k * 66} -150 ${k * 58} -172 ${k * 40} -176 Z`, h.c) +
          L(`M${k * 58} -178 C${k * 72} -160 ${k * 74} -140 ${k * 68} -120`, h.sh, 2.5);
      }).join('');
    default:
      return '';
  }
}

function hairFront(style, h) {
  const capMiddle = P('M-45 -158 C-50 -208 -25 -230 0 -230 C25 -230 50 -208 45 -158 C41 -182 27 -200 7 -206 Q2 -200 0 -197 Q-2 -200 -7 -206 C-27 -200 -41 -182 -45 -158 Z', h.c);
  const capBangs = P('M-45 -154 C-50 -208 -25 -230 0 -230 C25 -230 50 -208 45 -154 L41 -190 Q31 -186 24 -192 Q14 -186 4 -193 Q-6 -186 -16 -192 Q-27 -186 -41 -190 Z', h.c);
  const capSmooth = P('M-45 -160 C-50 -210 -25 -230 0 -230 C25 -230 50 -210 45 -160 C40 -190 24 -204 0 -205 C-24 -204 -40 -190 -45 -160 Z', h.c);
  const shine = L('M-28 -218 Q-16 -226 -4 -226', h.hi, 4, 'opacity=".8"');
  const sides = (len) => P(`M-45 -172 C-52 -140 -50 -${len + 20} -44 -${len} C-38 -${len + 16} -37 -140 -37 -168 Z`, h.c) +
    P(`M45 -172 C52 -140 50 -${len + 20} 44 -${len} C38 -${len + 16} 37 -140 37 -168 Z`, h.c);
  switch (style) {
    case 'solto':
      return sides(96) + capMiddle + shine + L('M-46 -140 Q-42 -124 -46 -110 M46 -140 Q42 -124 46 -110', h.sh, 2);
    case 'franja':
      return sides(96) + capBangs + shine;
    case 'chanel':
      return P('M-45 -176 C-50 -158 -50 -142 -45 -132 L-33 -135 C-36 -150 -36 -164 -36 -176 Z', h.c) +
        P('M45 -176 C50 -158 50 -142 45 -132 L33 -135 C36 -150 36 -164 36 -176 Z', h.c) + capBangs + shine;
    case 'cachos': {
      let s = capSmooth;
      [[-40, -186], [-30, -204], [-14, -214], [4, -216], [20, -210], [34, -198], [42, -182], [-44, -166], [44, -166]].forEach(([x, y]) => { s += C(x, y, 11, h.c); });
      return s + C(-18, -216, 4, h.hi, 'opacity=".7"') + C(8, -218, 3.5, h.hi, 'opacity=".7"');
    }
    case 'rabo':
      return capSmooth + shine + C(30, -204, 6, '#FF6FA3') + P('M-45 -170 C-48 -158 -46 -150 -42 -146 L-38 -150 C-40 -158 -40 -164 -40 -170 Z', h.c);
    case 'marias':
      return capMiddle + shine + C(-42, -184, 6, '#FF6FA3') + C(42, -184, 6, '#FF6FA3');
    case 'trancas': {
      let s = '';
      [-1, 1].forEach((k) => {
        for (let i = 0; i < 6; i++) s += E(k * (44 + (i % 2 ? 2 : -1)), -168 + i * 12, 8, 7.5, i % 2 ? h.c : h.sh);
        s += C(k * 44, -96, 5, '#FF6FA3') + P(`M${k * 40} -94 L${k * 44} -84 L${k * 48} -94 Z`, h.c);
      });
      return s + capMiddle + shine;
    }
    case 'coque':
      return C(0, -234, 19, h.c) + L('M-10 -240 Q0 -246 10 -240', h.hi, 3, 'opacity=".8"') + R(-14, -220, 28, 6, '#FF6FA3', 3) + capSmooth + shine;
    default:
      return capMiddle;
  }
}

// ---------- rosto ----------
function eyesOpen(eye) {
  const one = (x) => E(x, -173, 8.6, 9.6, '#fff') + C(x + 0.4, -172, 6.6, eye.c) + C(x + 0.4, -172, 3.4, '#2A1A12') +
    C(x + 2.8, -175, 2.1, '#fff') + C(x - 1.8, -169.5, 1, '#fff') +
    L(`M${x - 8.6} -175 Q${x} -185 ${x + 8.6} -175`, '#3B2418', 2) + L(`M${x + (x < 0 ? -8.4 : 8.4)} -176 L${x + (x < 0 ? -11.5 : 11.5)} -179`, '#3B2418', 1.7);
  return one(-15) + one(15);
}
const eyesClosed = () => L('M-22 -172 Q-15 -166 -8 -172 M8 -172 Q15 -166 22 -172', '#3B2418', 2.4);
const eyesHappy = () => L('M-22 -170 Q-15 -179 -8 -170 M8 -170 Q15 -179 22 -170', '#3B2418', 2.6);
// arregalados (susto): mais brancos e pupila pequenininha
const eyesWide = () => [-15, 15].map((x) => E(x, -174, 10, 11.5, '#fff', 'stroke="#3B2418" stroke-width="1.4"') + C(x, -173, 3.2, '#2A1A12') + C(x + 1.4, -174.4, 1, '#fff')).join('');

function mouthSVG(kind, look, lipC) {
  const lip = lipC || '#B5485A';
  const teeth = (gap, braces) => {
    let t = P('M-9 -155 Q0 -152.5 9 -155 L8 -151 Q0 -149 -8 -151 Z', '#FFFFFF');
    if (gap) t += R(-1.6, -154.6, 3.2, 4.6, '#7A2E3C');
    if (braces) t += L('M-8 -152.6 Q0 -150.6 8 -152.6', '#9AA7B4', 1.3) + [-6, -2.5, 1, 4.5].map((x) => R(x, -153.8, 2, 2.2, '#C3CCD6', 0.5)).join('');
    return t;
  };
  if (kind === 'open' || kind === 'chew') {
    const o = kind === 'chew' ? 'M-6 -154 Q0 -148 6 -154 Q0 -152 -6 -154 Z' : 'M-10 -156 Q0 -140 10 -156 Q0 -154 -10 -156 Z';
    return P(o, lip) + (kind === 'open' ? teeth(look.mouth === 'janelinha', look.mouth === 'aparelho') + E(0, -146.5, 4, 2, '#FF8FA0') : '');
  }
  if (look.mouth === 'sorriso') return L('M-8 -154 Q0 -147 8 -154', lip, lipC ? 3.6 : 2.4);
  return P('M-10 -156 Q0 -143 10 -156 Q0 -154 -10 -156 Z', lip) + teeth(look.mouth === 'janelinha', look.mouth === 'aparelho');
}

function faceSVG(look) {
  const skin = pick(SKINS, look.skin);
  const hc = pick(HAIR_COLORS, look.hairColor);
  const eye = pick(EYE_COLORS, look.eyes);
  const blush = pick(BLUSH, look.blush);
  const lips = pick(LIPS, look.lips);
  const shadow = pick(SHADOW, look.shadow);
  let s = '';
  // orelhas
  if (look.ears === 'elfa') {
    s += P('M-37 -180 L-61 -203 Q-58 -184 -48 -169 Q-42 -162 -37 -165 Z', skin.c) + P('M-41 -177 L-55 -194 Q-53 -182 -46 -172 Z', skin.sh, 'opacity=".7"');
    s += P('M37 -180 L61 -203 Q58 -184 48 -169 Q42 -162 37 -165 Z', skin.c) + P('M41 -177 L55 -194 Q53 -182 46 -172 Z', skin.sh, 'opacity=".7"');
  } else {
    s += E(-40, -170, 7, 9, skin.c) + E(-40, -170, 3.5, 5, skin.sh, 'opacity=".7"') + E(40, -170, 7, 9, skin.c) + E(40, -170, 3.5, 5, skin.sh, 'opacity=".7"');
  }
  s += E(0, HEAD_Y, 41, 43, skin.c);
  s += P('M22 -208 Q42 -196 41 -172 Q40 -150 28 -140 Q36 -170 22 -208 Z', skin.sh, 'opacity=".35"');
  if (shadow.c) s += E(-15, -179, 10, 6, shadow.c, 'opacity=".75"') + E(15, -179, 10, 6, shadow.c, 'opacity=".75"');
  s += `<g class="av-eo">${eyesOpen(eye)}</g><g class="av-ec" display="none">${eyesClosed()}</g><g class="av-eh" display="none">${eyesHappy()}</g><g class="av-ew" display="none">${eyesWide()}</g>`;
  s += L('M-22 -190 Q-15 -194 -8 -191 M8 -191 Q15 -194 22 -190', hc.sh, 2.6);
  s += L('M-2 -162 Q0 -159.5 2.5 -162', skin.sh, 2.2);
  s += E(-27, -156, 7.5, 4.5, blush.c || '#FF9AAE', `opacity="${blush.c ? '.55' : '.22'}"`) + E(27, -156, 7.5, 4.5, blush.c || '#FF9AAE', `opacity="${blush.c ? '.55' : '.22'}"`);
  // pinturas
  switch (look.paint) {
    case 'glitter': [[-28, -160], [-22, -152], [-32, -150], [28, -160], [22, -152], [32, -150]].forEach(([x, y], i) => { s += P(star(x, y, i % 2 ? 2.4 : 3.2, 1, 4), i % 2 ? '#FFFFFF' : '#FFE066'); }); break;
    case 'sardas': [[-8, -164], [-13, -160], [-4, -159], [8, -164], [13, -160], [4, -159]].forEach(([x, y]) => { s += C(x, y, 1.3, '#B5795A', 'opacity=".75"'); }); break;
    case 'floco': s += L('M-27 -165 L-27 -149 M-34 -161 L-20 -153 M-34 -153 L-20 -161', '#6FB7E8', 2.2); break;
    case 'estrela': s += P(star(-27, -157, 8, 3.4), '#FFD23F', 'stroke="#E0A800" stroke-width="1"'); break;
    case 'coracao': s += P(heart(-27, -155, 8), '#FF4F7B'); break;
    case 'gatinho': s += P(heart(0, -158.5, 3.4), '#3B2A2A') + L('M-14 -158 L-34 -162 M-14 -154 L-34 -152 M14 -158 L34 -162 M14 -154 L34 -152', '#3B2A2A', 1.6); break;
    case 'cobrinha': s += L('M-36 -150 Q-31 -158 -26 -152 Q-21 -146 -17 -154', '#4FA85A', 3.2) + C(-16, -155, 2.6, '#4FA85A') + C(-15.4, -156, 0.7, '#fff'); break;
    case 'narizRena': s += C(0, -161, 5.5, '#E0213B') + C(-1.6, -162.8, 1.6, '#fff', 'opacity=".7"'); break;
    case 'protetor': s += E(0, -162, 6, 4.5, '#FFFFFF', 'opacity=".95"') + L('M-33 -160 L-21 -158 M-32 -153 L-21 -152 M33 -160 L21 -158 M32 -153 L21 -152', '#FFFFFF', 3, 'opacity=".9"'); break;
    default: break;
  }
  s += `<g class="av-ms">${mouthSVG('smile', look, lips.c)}</g><g class="av-mo" display="none">${mouthSVG('open', look, lips.c)}</g><g class="av-mc" display="none">${mouthSVG('chew', look, lips.c)}</g>` +
    // boca bem aberta, redondinha (bocejo, susto, nota comprida cantando)
    `<g class="av-my" display="none">${E(0, -149, 7.5, 9.5, '#7A2E3C', `stroke="${lips.c || '#B5485A'}" stroke-width="1.6"`)}${E(0, -143.5, 4.5, 2.6, '#FF8FA0')}</g>`;
  return s;
}

// ---------- acessórios ----------
function headwear(id) {
  switch (id) {
    case 'tiara': return L('M-42 -186 C-38 -222 38 -222 42 -186', '#FF6FA3', 6) + L('M-36 -204 C-24 -220 24 -220 36 -204', '#FFB3CF', 2, 'opacity=".8"');
    case 'laco': return `<g transform="translate(30 -214) rotate(18)">${P('M0 0 C-18 -16 -26 4 -22 10 C-16 16 -6 8 0 0 Z', '#FF4F8B')}${P('M0 0 C18 -16 26 4 22 10 C16 16 6 8 0 0 Z', '#FF4F8B')}${C(0, 1, 5.5, '#E0306E')}</g>`;
    case 'orelhasGato': return L('M-42 -188 C-38 -222 38 -222 42 -188', '#2C2329', 5) + P('M-34 -212 L-40 -240 L-16 -222 Z', '#2C2329') + P('M-32 -216 L-36 -233 L-21 -222 Z', '#FF9EC0') +
      P('M34 -212 L40 -240 L16 -222 Z', '#2C2329') + P('M32 -216 L36 -233 L21 -222 Z', '#FF9EC0');
    case 'coroaFlores': {
      let s = L('M-44 -196 C-36 -228 36 -228 44 -196', '#4FA85A', 4);
      [[-40, -200, '#FF6FA3'], [-28, -217, '#FFD23F'], [-12, -225, '#B58CF2'], [6, -226, '#FF6FA3'], [22, -220, '#7CC4F2'], [36, -207, '#FFD23F']].forEach(([x, y, col]) => {
        for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; s += C((x + Math.cos(a) * 4.2).toFixed(1), (y + Math.sin(a) * 4.2).toFixed(1), 3.6, col); }
        s += C(x, y, 2.6, '#FFF4B0');
      });
      return s;
    }
    case 'coroa': return P('M-24 -222 L-28 -246 L-14 -232 L0 -252 L14 -232 L28 -246 L24 -222 Z', '#FFD23F', 'stroke="#E0A800" stroke-width="2" stroke-linejoin="round"') +
      C(0, -236, 3.5, '#E0213B') + C(-14, -228, 2.6, '#4A8FD8') + C(14, -228, 2.6, '#4FA85A');
    case 'gorro': return P('M-46 -196 C-40 -236 30 -250 52 -222 C62 -208 70 -196 74 -176 L60 -186 C50 -204 38 -214 22 -218 Z', '#D9263D') +
      P('M-48 -200 C-30 -214 30 -214 48 -200 L48 -188 C30 -200 -30 -200 -48 -188 Z', '#FFFFFF') + C(74, -174, 9, '#FFFFFF');
    case 'rena': return L('M-34 -210 Q-44 -236 -56 -246 M-44 -232 Q-56 -232 -62 -240 M34 -210 Q44 -236 56 -246 M44 -232 Q56 -232 62 -240', '#8C5A3C', 5) +
      L('M-42 -190 C-38 -222 38 -222 42 -190', '#8C5A3C', 4) + E(-40, -212, 6, 9, '#A0663A', 'transform="rotate(-30 -40 -212)"') + E(40, -212, 6, 9, '#A0663A', 'transform="rotate(30 40 -212)"');
    case 'fone': return L('M-46 -176 C-48 -232 48 -232 46 -176', '#1C1C22', 6) + R(-54, -188, 14, 26, '#1C1C22', 6) + R(40, -188, 14, 26, '#1C1C22', 6) +
      R(-52, -184, 6, 18, '#FF6FA3', 3) + R(46, -184, 6, 18, '#FF6FA3', 3);
    case 'palha': return E(0, -206, 70, 15, '#E8C77A') + E(0, -209, 62, 11, '#F2D58F') + P('M-34 -208 C-34 -246 34 -246 34 -208 Z', '#F2D58F') +
      R(-35, -218, 70, 9, '#2B2B33', 3) + L('M-60 -204 Q0 -196 60 -204', '#D9B460', 1.6, 'opacity=".8"') + L('M-22 -236 Q0 -242 22 -236', '#D9B460', 1.4, 'opacity=".7"');
    // v5.12: touca de dormir de estrelinhas, caída para o lado, com uma estrela na ponta
    case 'touca': return P('M46 -196 C40 -238 -30 -252 -54 -226 C-66 -212 -76 -194 -80 -168 L-67 -178 C-58 -200 -44 -214 -24 -218 Z', '#2D4290') +
      P('M30 -226 C10 -240 -24 -244 -44 -226 C-30 -234 0 -234 30 -226 Z', '#3D55A8', 'opacity=".7"') +
      P(star(-8, -228, 4.4, 1.9), '#FFD23F') + P(star(16, -216, 3.4, 1.5), '#FFD23F') + P(star(-38, -216, 3.2, 1.4), '#FFD23F') + P(star(-62, -196, 2.8, 1.2), '#FFD23F') +
      P('M-48 -200 C-30 -214 30 -214 48 -200 L48 -188 C30 -200 -30 -200 -48 -188 Z', '#EEF2FF') +
      P(star(-80, -164, 11, 5), '#FFD23F', 'stroke="#F2A900" stroke-width="1.8" stroke-linejoin="round"');
    case 'lacoPresente': return `<g transform="translate(0 -226)">${P('M0 0 C-30 -24 -40 4 -32 12 C-24 18 -8 8 0 0 Z', '#D9263D')}${P('M0 0 C30 -24 40 4 32 12 C24 18 8 8 0 0 Z', '#D9263D')}${P('M-4 2 L-14 22 L-6 20 Z M4 2 L14 22 L6 20 Z', '#B01E31')}${C(0, 1, 7, '#F2C14E')}</g>`;
    // v5.13: tiara dourada com 3 estrelas (10 medalhas) e coroa de louros dourada (30 medalhas)
    // v5.25: gorro de Elfa-Chefe: verde, caído para o lado, com faixa dourada, a estrela de Chefe e um sininho na ponta
    case 'gorroChefe': return P('M-46 -196 C-40 -232 -6 -252 30 -258 C52 -262 70 -254 82 -238 C70 -244 56 -244 46 -236 C40 -226 44 -210 46 -196 Z', '#2FA35F', 'stroke="#23804A" stroke-width="1.6" stroke-linejoin="round"') +
      L('M-26 -214 C-12 -238 14 -250 40 -252', '#5CCB86', 3, 'opacity=".7"') +
      P('M-50 -202 C-30 -216 30 -216 50 -202 L50 -188 C30 -202 -30 -202 -50 -188 Z', '#F2C14E', 'stroke="#C9962E" stroke-width="1.4"') +
      P(star(0, -203, 11, 4.6), '#D9263D', 'stroke="#FFFFFF" stroke-width="1.8" stroke-linejoin="round"') +
      C(84, -235, 8, '#F2C14E', 'stroke="#C9962E" stroke-width="1.4"') + C(84, -232, 2.2, '#8A5A00');
    case 'tiaraEstrelas': return L('M-42 -186 C-38 -222 38 -222 42 -186', '#F2C14E', 5.5) + L('M-36 -203 C-24 -218 24 -218 36 -203', '#FFF1B8', 1.6, 'opacity=".8"') +
      P(star(-25, -214, 8, 3.4), '#FFD23F', 'stroke="#E0A800" stroke-width="1.4" stroke-linejoin="round"') +
      P(star(0, -226, 11, 4.6), '#FFD23F', 'stroke="#E0A800" stroke-width="1.6" stroke-linejoin="round"') +
      P(star(25, -214, 8, 3.4), '#FFD23F', 'stroke="#E0A800" stroke-width="1.4" stroke-linejoin="round"') + C(-3, -230, 2.2, '#FFFFFF', 'opacity=".8"');
    // v5.18: lenço vermelho de florzinhas, igual ao da Vovó Yaga, amarrado embaixo do queixo
    case 'lencoFlorido': {
      let s = P('M-55 -170 C-64 -262 64 -262 55 -170 C46 -206 28 -216 0 -216 C-28 -216 -46 -206 -55 -170 Z', '#D9263D');
      s += P('M-54 -172 C-58 -150 -40 -136 -12 -129 L-9 -137 C-32 -143 -46 -156 -47 -174 Z', '#D9263D') + P('M54 -172 C58 -150 40 -136 12 -129 L9 -137 C32 -143 46 -156 47 -174 Z', '#D9263D');
      s += L('M-49 -178 C-42 -204 -24 -212 0 -212 C24 -212 42 -204 49 -178', '#FFF4E0', 1.8, 'stroke-dasharray="1 5"');
      [[-33, -222, 4.8], [0, -228, 5.4], [33, -222, 4.8], [-49, -192, 4], [49, -192, 4], [-17, -233, 3.4], [17, -233, 3.4]].forEach(([x, y, r]) => {
        for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2 - Math.PI / 2; s += C((x + Math.cos(a) * r * 0.62).toFixed(1), (y + Math.sin(a) * r * 0.62).toFixed(1), (r * 0.5).toFixed(1), '#FFFFFF'); }
        s += C(x, y, (r * 0.38).toFixed(1), '#FFD23F');
      });
      s += P('M-3 -129 L-15 -112 L-5 -115 Z', '#D9263D') + P('M3 -129 L14 -113 L5 -116 Z', '#D9263D') + C(0, -131, 6.5, '#A9182C');
      return s;
    }
    case 'louros': {
      // as folhas seguem a curva da tiara (dos dois lados, subindo até o meio), em 2 fileiras
      const P0 = [-44, -192]; const P1 = [-38, -226]; const P2 = [38, -226]; const P3 = [44, -192];
      const bz = (u, k) => (1 - u) ** 3 * P0[k] + 3 * (1 - u) ** 2 * u * P1[k] + 3 * (1 - u) * u * u * P2[k] + u ** 3 * P3[k];
      const dz = (u, k) => 3 * (1 - u) ** 2 * (P1[k] - P0[k]) + 6 * (1 - u) * u * (P2[k] - P1[k]) + 3 * u * u * (P3[k] - P2[k]);
      let s = L('M-44 -192 C-38 -226 38 -226 44 -192', '#C99400', 2.6);
      for (let i = 0; i < 5; i++) {
        const u = 0.06 + i * 0.085;
        [-1, 1].forEach((side) => {
          const uu = side < 0 ? u : 1 - u;
          const tx = dz(uu, 0) * -side; const ty = dz(uu, 1) * -side; // aponta para o meio, no alto
          const len = Math.hypot(tx, ty);
          const [ux, uy] = [tx / len, ty / len];
          const ang = (Math.atan2(uy, ux) * 180) / Math.PI + 90;
          [-1, 1].forEach((row) => {
            const off = row * 3.6;
            const x = bz(uu, 0) - uy * off * -side + ux * 3;
            const y = bz(uu, 1) + ux * off * -side + uy * 3;
            const a = ang + row * 22 * -side;
            s += E(x.toFixed(1), y.toFixed(1), 2.8, 6.4, row > 0 ? '#F2C14E' : '#FFD23F', `transform="rotate(${a.toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})" stroke="#C99400" stroke-width=".9"`);
          });
        });
      }
      return s + C(0, -220.5, 3.6, '#E0213B') + C(-1.1, -221.8, 1.2, '#FFFFFF', 'opacity=".7"');
    }
    default: return '';
  }
}

function glassesSVG(id) {
  switch (id) {
    case 'redondos': return C(-15, -173, 12, 'none', 'stroke="#3B2A2A" stroke-width="2.6"') + C(15, -173, 12, 'none', 'stroke="#3B2A2A" stroke-width="2.6"') + L('M-3 -174 Q0 -177 3 -174 M-27 -175 L-38 -178 M27 -175 L38 -178', '#3B2A2A', 2.4) +
      C(-15, -173, 11, '#BFE3FF', 'opacity=".25"') + C(15, -173, 11, '#BFE3FF', 'opacity=".25"');
    case 'coracao': return P(heart(-15, -168, 14), '#FF4F8B', 'opacity=".75" stroke="#D91E5B" stroke-width="2"') + P(heart(15, -168, 14), '#FF4F8B', 'opacity=".75" stroke="#D91E5B" stroke-width="2"') +
      L('M-3 -175 L3 -175 M-28 -176 L-38 -178 M28 -176 L38 -178', '#D91E5B', 2.4);
    case 'sol': return E(-15, -172, 13, 10, '#2A2A35') + E(15, -172, 13, 10, '#2A2A35') + L('M-3 -175 Q0 -178 3 -175 M-28 -176 L-38 -179 M28 -176 L38 -179', '#2A2A35', 2.6) +
      E(-19, -176, 4, 2.4, '#FFFFFF', 'opacity=".45"') + E(11, -176, 4, 2.4, '#FFFFFF', 'opacity=".45"');
    case 'estrela': return P(star(-15, -173, 15, 7), '#FFD23F', 'opacity=".85" stroke="#E0A800" stroke-width="2"') + P(star(15, -173, 15, 7), '#FFD23F', 'opacity=".85" stroke="#E0A800" stroke-width="2"') +
      L('M-3 -175 L3 -175 M-29 -176 L-38 -178 M29 -176 L38 -178', '#E0A800', 2.4) + C(-15, -173, 4, '#2A1A12') + C(15, -173, 4, '#2A1A12');
    // v5.13: óculos dourados com brilhinhos (20 medalhas)
    case 'dourados': return C(-15, -173, 12, '#FFE9A3', 'opacity=".28"') + C(15, -173, 12, '#FFE9A3', 'opacity=".28"') +
      C(-15, -173, 12, 'none', 'stroke="#E0A800" stroke-width="3"') + C(15, -173, 12, 'none', 'stroke="#E0A800" stroke-width="3"') +
      L('M-3 -174 Q0 -177 3 -174 M-27 -175 L-38 -178 M27 -175 L38 -178', '#E0A800', 2.6) +
      P(star(-27, -186, 4.4, 1.6, 4, 0), '#FFFFFF') + P(star(28, -163, 3.4, 1.3, 4, 0), '#FFFFFF');
    default: return '';
  }
}

function neckSVG(id) {
  switch (id) {
    case 'cobra': {
      // píton-bola: marrom com manchas douradas, enrolada no pescoço
      const body = 'M-12 -133 C-22 -122 -21 -104 -9 -98 C4 -92 19 -99 18 -114 C17 -122 15 -128 12 -133';
      const tail = 'M18 -112 C22 -104 20 -96 14 -92';
      return L(body, '#5B4330', 11) + L(body, '#D9BE84', 5, 'stroke-dasharray="6 8" opacity=".95"') + L(tail, '#5B4330', 6) +
        // cabeça e linguinha em grupos próprios: o player mexe nelas no "carinho na cobrinha"
        `<g transform="translate(-16 -104) rotate(-20)"><g class="av-snake">${E(0, 0, 9, 6.5, '#5B4330')}${E(-2, 0, 4.5, 3, '#D9BE84', 'opacity=".8"')}${C(4, -3, 1.5, '#1A1410')}${C(4, 3, 1.5, '#1A1410')}` +
        `<g transform="translate(8 0)"><g class="av-tongue">${L('M0 0 L5 0 M5 0 L8 -2 M5 0 L8 2', '#E0213B', 1.3)}</g></g></g></g>`;
    }
    case 'colar': {
      let s = '';
      for (let i = 0; i <= 10; i++) { const t = i / 10; const x = -16 + 32 * t; const y = -128 + Math.sin(Math.PI * t) * 10; s += C(x.toFixed(1), y.toFixed(1), 2.6, '#FFFFFF', 'stroke="#E5E0EE" stroke-width=".6"'); }
      return s;
    }
    case 'estrela': return L('M-14 -128 Q0 -114 14 -128', '#F2C14E', 1.6) + P(star(0, -115, 6.5, 2.8), '#FFD23F', 'stroke="#E0A800" stroke-width="1"');
    case 'medalha': return P('M-14 -132 L-4 -108 L4 -108 L14 -132 L7 -132 L0 -116 L-7 -132 Z', '#2E5BD6') + C(0, -100, 10, '#F2C14E', 'stroke="#C99400" stroke-width="2"') +
      P(star(0, -100, 6, 2.6), '#FFF4B0');
    case 'cachecol': return P('M-22 -132 Q0 -122 22 -132 L24 -122 Q0 -110 -24 -122 Z', '#3E7CE0') + P('M8 -122 L20 -122 L22 -94 L10 -94 Z', '#3E7CE0') +
      L('M-16 -126 L-12 -120 M-4 -124 L0 -118 M8 -124 L12 -118 M10 -110 L22 -110 M10 -102 L22 -102', '#FFFFFF', 3) + L('M12 -94 v5 M16 -94 v5 M20 -94 v5', '#3E7CE0', 2);
    // v5.20: avental de barista da barraca da vó (rosinha, com as bandeirinhas da barraca e uma xícara no bolso)
    case 'avental': {
      let s = L('M-12 -133 Q0 -124 12 -133', '#F49AC1', 3);
      s += P('M-13 -127 L13 -127 L15 -100 L-15 -100 Z', '#FFF3F7', 'stroke="#F49AC1" stroke-width="1.5"');
      s += P('M-22 -101 L22 -101 L27 -56 Q0 -50 -27 -56 Z', '#FFF3F7', 'stroke="#F49AC1" stroke-width="1.5"');
      s += L('M-25 -100 L25 -100', '#F49AC1', 3.2) + L('M24 -100 Q30 -96 28 -88 M24 -100 Q32 -102 33 -94', '#F49AC1', 2.2);
      ['#F49AC1', '#7FC8A9', '#FFD166', '#F49AC1', '#7FC8A9', '#FFD166'].forEach((col, i) => {
        const x = -22.5 + i * 9;
        s += P(`M${x - 4} -56.5 L${x + 4} -56.5 L${x} -49.5 Z`, col);
      });
      // o bolso com uma xicrinha
      s += P('M-9 -90 L9 -90 L8 -74 Q0 -71 -8 -74 Z', '#FFE0EC', 'stroke="#F49AC1" stroke-width="1.2"');
      s += P('M-5 -86 L5 -86 Q4.5 -79 0 -79 Q-4.5 -79 -5 -86 Z', '#FFFFFF', 'stroke="#E3D7CC" stroke-width="1"') + C(6.2, -83.5, 2.2, 'none', 'stroke="#E3D7CC" stroke-width="1.2"');
      s += L('M-2 -89 q-2 -3 0 -6 M2 -89 q-2 -3 0 -6', '#FFFFFF', 1.2, 'opacity=".9"');
      return s;
    }
    default: return '';
  }
}

// píton levantando a cabeça até a bochecha (só aparece no "carinho na cobrinha"; fica por cima dos braços)
function snakeUpSVG() {
  const neck = 'M-17 -110 C-44 -112 -58 -134 -52 -148';
  return `<g class="av-snakeUp" display="none">${L(neck, '#5B4330', 10)}${L(neck, '#D9BE84', 4.5, 'stroke-dasharray="6 8" opacity=".95"')}` +
    `<g transform="translate(-46 -151) rotate(-8)">${E(0, 0, 9.5, 7, '#5B4330')}${E(-2, 0, 4.8, 3.2, '#D9BE84', 'opacity=".8"')}${C(4, -3.2, 1.6, '#1A1410')}${C(4, 3.2, 1.6, '#1A1410')}` +
    `<g transform="translate(9 0)"><g class="av-tongueUp">${L('M0 0 L6 0 M6 0 L9.5 -2.4 M6 0 L9.5 2.4', '#E0213B', 1.4)}</g></g></g></g>`;
}

// ---------- roupas ----------
function topSVG(t, skin) {
  const torso = 'M-27 -121 C-27 -129 -21 -132 -14 -133 L14 -133 C21 -132 27 -129 27 -121 L22 -92 Q25 -84 25 -76 L-25 -76 Q-25 -84 -22 -92 Z';
  let s = P(torso, t.c) + P('M14 -133 C21 -132 27 -129 27 -121 L22 -92 Q25 -84 25 -76 L13 -76 Q18 -100 14 -133 Z', t.sh, 'opacity=".55"');
  s += E(0, -132, 9, 4.5, skin.c);
  switch (t.id) {
    case 'blusaVermelha':
      [[-14, -118], [-4, -112], [8, -118], [16, -106], [-16, -100], [-6, -94], [6, -100], [16, -90], [-12, -84], [2, -84], [-2, -122]].forEach(([x, y]) => { s += E(x, y, 2, 2.6, '#F2687A', 'opacity=".9"'); });
      s += P('M-25 -80 Q-20 -73 -15 -80 Q-10 -73 -5 -80 Q0 -73 5 -80 Q10 -73 15 -80 Q20 -73 25 -80 L25 -76 L-25 -76 Z', t.sh);
      break;
    case 'moletom':
      s += C(0, -108, 11, '#2E3A59') + P('M-5 -104 L-6 -112 L-3 -109 L0 -114 L3 -109 L6 -112 L5 -104 Z', '#FFFFFF') + E(0, -106, 4, 3, '#FFFFFF') + R(-25, -82, 50, 6, t.sh, 3);
      break;
    case 'jaqueta':
      s += P('M-11 -133 L11 -133 L12 -76 L-12 -76 Z', '#FFFFFF') + C(-3, -112, 4, '#FF8C5A') + C(4, -104, 3.5, '#4FA3E0') + P('M-6 -96 L0 -102 L6 -96 Z', '#E0213B') +
        L('M-11 -133 L-12 -76 M11 -133 L12 -76', '#22396A', 2.2) + R(-25, -82, 50, 6, '#22396A', 3) + L('M-20 -130 L-16 -110', '#5D7BB8', 2);
      break;
    case 'camiseta':
      s += P(star(0, -106, 10, 4.4), '#FFD23F', 'stroke="#E0A800" stroke-width="1.4"');
      break;
    case 'listrada':
      for (let y = -126; y < -78; y += 10) s += R(-27, y, 54, 4.5, '#FFFFFF', 0, 'opacity=".9"');
      break;
    case 'cobra':
      s += L('M-14 -92 Q-12 -104 -2 -102 Q8 -100 6 -110 Q4 -120 14 -118', '#3E8A4E', 5) + C(15, -119, 3.6, '#3E8A4E') + C(16, -120, 0.9, '#fff');
      break;
    case 'sueterNatal':
      s += R(-26, -104, 52, 9, '#FFFFFF', 0, 'opacity=".95"') + [-18, -6, 6, 18].map((x) => P(star(x, -99.5, 3.6, 1.6, 4), '#2FA35F')).join('') +
        [[-14, -118], [12, -116], [0, -88], [-18, -86], [16, -86]].map(([x, y]) => L(`M${x - 3} ${y} L${x + 3} ${y} M${x} ${y - 3} L${x} ${y + 3}`, '#FFFFFF', 1.6)).join('') + R(-25, -82, 50, 6, '#2FA35F', 3);
      break;
    case 'sueterRena':
      s += C(0, -106, 10, '#C98B55') + C(-4, -108, 1.6, '#2A1A12') + C(4, -108, 1.6, '#2A1A12') + C(0, -101, 3.4, '#E0213B') +
        L('M-7 -114 Q-12 -124 -16 -126 M7 -114 Q12 -124 16 -126', '#5B3A22', 2.2) + R(-25, -82, 50, 6, '#2FA35F', 3);
      break;
    default: break;
  }
  return s;
}

function sleeveSVG(item, skin, side) {
  // braço pendurado: ombro em (0,0), mão em (0,50)
  const long = item.sleeve === 'long';
  const len = long ? 44 : 18;
  let s = R(-7.5, -6, 15, 54, skin.c, 7.5);
  if (item.sleeve === 'none') return s + R(-1, -4, 7, 48, skin.sh, 3.5, 'opacity=".3"') + C(0, 50, 7.8, skin.c) + C(-2.4, 47, 2.6, skin.sh, 'opacity=".6"');
  s += R(-8, -7, 16, len + 7, item.c, 8);
  s += R(-1, -6, 8, len + 4, item.sh, 4, 'opacity=".5"');
  if (item.id === 'listrada') for (let y = 2; y < len; y += 10) s += R(-8, y, 16, 4, '#FFFFFF', 0, 'opacity=".9"');
  if (item.id === 'moletom' || item.id === 'sueterNatal' || item.id === 'sueterRena') s += R(-8, len - 4, 16, 6, item.id === 'moletom' ? item.sh : '#2FA35F', 3);
  if (item.id === 'jaqueta') s += R(-8, len - 4, 16, 6, '#22396A', 3);
  if (item.id === 'blusaVermelha') s += P(`M-8 ${len - 2} Q-4 ${len + 3} 0 ${len - 2} Q4 ${len + 3} 8 ${len - 2} L8 ${len - 4} L-8 ${len - 4} Z`, item.sh);
  if (item.id === 'esqueleto') s += L(`M0 2 L0 ${len - 6}`, '#F4F1EA', 4) + C(0, 2, 3, '#F4F1EA');
  if (item.id === 'pijamaNatal') for (let y = 4; y < len; y += 12) s += R(-8, y, 16, 2.5, '#2FA35F');
  if (item.id === 'pijamaEstrelas') s += P(star(-1, 10, 3.4, 1.5), '#FFD23F') + P(star(2, 28, 2.8, 1.2), '#FFD23F') + R(-8, len - 4, 16, 6, '#D9263D', 3) + L(`M-5 ${len - 1} L5 ${len - 1}`, '#FFFFFF', 1.6);
  if (item.id === 'elfa' || item.id === 'vestidoNatal') s += R(-8.5, len - 5, 17, 7, '#FFFFFF', 3.5);
  s += C(0, 50, 7.8, skin.c) + C(-2.4, 47, 2.6, skin.sh, 'opacity=".6"');
  return s;
}

function legSVG(look, b, shoes, skin, sit) {
  // perna em pé: quadril (0,0) → tornozelo (0,74); sentada: coxa curta e canela pendurada
  const covered = b.kind === 'pants' || b.kind === 'suit';
  const legCol = covered ? b.c : skin.c;
  const legSh = covered ? b.sh : skin.sh;
  let s = '';
  if (!sit) {
    s += R(-8, -2, 16, 74, legCol, 8) + R(1, -2, 7, 70, legSh, 3.5, 'opacity=".45"');
    if (b.kind === 'shorts') s += R(-9, -3, 18, 26, b.c, 6) + R(2, -2, 7, 24, b.sh, 3, 'opacity=".5"');
    if (b.id === 'esqueleto') s += L('M0 4 L0 30 M0 40 L0 64', '#F4F1EA', 4) + C(0, 35, 4, '#F4F1EA');
    if (b.id === 'pijamaNatal') for (let y = 6; y < 66; y += 14) s += R(-8, y, 16, 3, '#2FA35F');
    if (b.id === 'pijamaEstrelas') s += P(star(-2, 14, 3.4, 1.5), '#FFD23F') + P(star(2, 38, 2.8, 1.2), '#FFD23F') + C(-3, 52, 1.3, '#FFF4B0') + R(-8, 62, 16, 6, '#D9263D', 3) + L('M-5 65 L5 65', '#FFFFFF', 1.6);
    if (b.id === 'jeans') s += L('M-3 6 L-3 66', b.sh, 1.2, 'opacity=".7"');
  } else {
    s += R(-9, -4, 18, 24, legCol, 9) + R(-8, 12, 16, 46, legCol, 8) + R(1, 14, 7, 42, legSh, 3.5, 'opacity=".45"') + E(0, 16, 9, 6, legSh, 'opacity=".35"');
    if (b.kind === 'shorts') s += R(-10, -5, 20, 22, b.c, 9);
  }
  const fy = sit ? 58 : 72;
  if (shoes.flip) {
    s += P(`M-9 ${fy - 6} Q-9 ${fy - 9} -4 ${fy - 9} L5 ${fy - 9} Q11 ${fy - 8} 12 ${fy - 2} Q12 ${fy + 2} 6 ${fy + 2} L-6 ${fy + 2} Q-10 ${fy + 1} -9 ${fy - 6} Z`, skin.c);
    s += R(-11, fy + 1, 25, 4, shoes.sole, 2) + L(`M-6 ${fy - 7} L3 ${fy - 2} L10 ${fy - 7}`, shoes.sh, 2.6) + C(3, fy - 2, 1.8, '#FF5C7A');
    return s;
  }
  if (shoes.boot) s += R(-9.5, fy - 22, 19, 24, shoes.c, 6) + R(-10, fy - 24, 20, 6, shoes.sh, 3);
  s += P(`M-10 ${fy - 6} Q-10 ${fy - 10} -4 ${fy - 10} L5 ${fy - 10} Q12 ${fy - 9} 13 ${fy - 2} Q13 ${fy + 4} 6 ${fy + 4} L-6 ${fy + 4} Q-11 ${fy + 3} -10 ${fy - 6} Z`, shoes.c);
  s += R(-11, fy + 1, 25, 4, shoes.sole, 2);
  if (shoes.id === 'tenisBranco' || shoes.id === 'tenisRosa') s += L(`M-3 ${fy - 8} L4 ${fy - 6} M-3 ${fy - 4} L5 ${fy - 2}`, shoes.id === 'tenisBranco' ? '#9AA7B4' : '#FFFFFF', 1.4);
  if (shoes.bunny) s += E(-5, fy - 14, 3, 7, '#FFFFFF', 'transform="rotate(-15)"') + E(3, fy - 14, 3, 7, '#FFFFFF') + C(2, fy - 5, 1.3, '#3B2A2A') + C(8, fy - 1, 1.4, '#FF8FB0');
  return s;
}

function skirtSVG(it) {
  switch (it.id) {
    case 'saiaRosa': {
      let s = P('M-23 -84 L23 -84 L40 -48 Q0 -40 -40 -48 Z', it.c, 'opacity=".95"') + P('M-20 -84 L20 -84 L34 -54 Q0 -46 -34 -54 Z', '#FFD0E3', 'opacity=".75"');
      for (let x = -30; x <= 30; x += 10) s += C(x, -48 + Math.abs(x) * 0.05, 3.5, '#FFD0E3');
      return s + R(-23, -87, 46, 7, it.sh, 3.5);
    }
    case 'saiaArcoIris': {
      const cols = ['#FF6B6B', '#FFA94D', '#FFE36B', '#7BD389', '#5DADE2', '#B58CF2'];
      let s = P('M-23 -84 L23 -84 L36 -48 Q0 -42 -36 -48 Z', '#FFFFFF');
      cols.forEach((col, i) => { s += P(`M${-23 - i * 2.2} ${-84 + i * 6} L${23 + i * 2.2} ${-84 + i * 6} L${24 + (i + 1) * 2.2} ${-78 + i * 6} L${-24 - (i + 1) * 2.2} ${-78 + i * 6} Z`, col, 'opacity=".85"'); });
      return s + L('M-12 -84 L-16 -46 M0 -84 L0 -44 M12 -84 L16 -46', '#FFFFFF', 2, 'opacity=".6"') + R(-23, -87, 46, 7, '#FF6B6B', 3.5);
    }
    default: return '';
  }
}

function dressSVG(d, skin) {
  let s = '';
  const top = 'M-27 -121 C-27 -129 -21 -132 -14 -133 L14 -133 C21 -132 27 -129 27 -121 L22 -92 L-22 -92 Z';
  if (d.kind === 'suit') {
    s += P('M-27 -121 C-27 -129 -21 -132 -14 -133 L14 -133 C21 -132 27 -129 27 -121 L22 -92 Q25 -84 25 -74 L-25 -74 Q-25 -84 -22 -92 Z', d.c);
    s += E(0, -132, 9, 4.5, skin.c);
    if (d.id === 'pijamaNatal') {
      for (let y = -120; y < -76; y += 12) s += R(-26, y, 52, 3, '#2FA35F', 0, 'opacity=".9"');
      s += L('M0 -128 L0 -76', '#FFFFFF', 2) + C(4, -116, 2, '#FFFFFF') + C(4, -104, 2, '#FFFFFF') + C(4, -92, 2, '#FFFFFF') + P(star(-13, -106, 5, 2.2), '#FFD23F');
    } else if (d.id === 'pijamaEstrelas') {
      [[-14, -116, 4.2], [11, -112, 3.6], [-5, -96, 3.2], [15, -90, 4], [-17, -84, 3.2], [3, -124, 2.8]].forEach(([x, y, k]) => { s += P(star(x, y, k, k * 0.44), '#FFD23F'); });
      s += P('M11 -126 A5 5 0 1 0 17 -118 A4 4 0 1 1 11 -126 Z', '#FFF4B0') + L('M0 -128 L0 -76', '#213273', 1.6) +
        C(0, -116, 1.8, '#FFD23F') + C(0, -104, 1.8, '#FFD23F') + C(0, -92, 1.8, '#FFD23F') + R(-25, -80, 50, 6, '#D9263D', 3);
    } else {
      // costelinhas do esqueleto
      s += L('M0 -128 L0 -80', '#F4F1EA', 4) + [-122, -114, -106, -98].map((y) => L(`M-15 ${y + 3} Q0 ${y - 4} 15 ${y + 3}`, '#F4F1EA', 3.4)).join('') +
        E(0, -84, 12, 5, '#F4F1EA');
    }
    return s;
  }
  if (d.kind === 'swim') {
    // maiô: alcinhas finas, ombros de fora, pernas de fora
    s += P('M-20 -128 L-14 -128 L-12 -118 L12 -118 L14 -128 L20 -128 L23 -110 L21 -92 Q24 -84 24 -76 L12 -74 L0 -80 L-12 -74 L-24 -76 Q-24 -84 -21 -92 L-23 -110 Z', d.c);
    s += P('M12 -118 L14 -128 L20 -128 L23 -110 L21 -92 Q24 -84 24 -76 L12 -74 Q18 -100 12 -118 Z', d.sh, 'opacity=".5"');
    [[-12, -106], [0, -100], [10, -108], [-6, -90], [8, -88], [-15, -82], [16, -96]].forEach(([x, y]) => { s += C(x, y, 2.6, '#FFFFFF', 'opacity=".9"'); });
    return s + E(0, -132, 9, 4.5, skin.c);
  }
  if (d.kind === 'bikini') {
    // biquíni: top e calcinha com frutinhas, barriguinha de fora
    s += P('M-22 -118 Q-12 -124 -2 -116 L-2 -104 Q-12 -100 -22 -104 Z', d.c) + P('M22 -118 Q12 -124 2 -116 L2 -104 Q12 -100 22 -104 Z', d.c);
    s += L('M-20 -118 L-16 -132 M20 -118 L16 -132', d.sh, 2.2) + L('M-2 -110 L2 -110', d.sh, 2.4);
    s += P('M-24 -84 L24 -84 L24 -78 L12 -74 L0 -79 L-12 -74 L-24 -78 Z', d.c);
    s += C(-12, -111, 2.4, '#FF5C7A') + C(12, -111, 2.4, '#FFD23F') + C(-8, -80, 2.2, '#FF5C7A') + C(8, -80, 2.2, '#7BD389') + C(0, -81, 1.8, '#FFD23F');
    return s;
  }
  // vestidos: parte de cima + saia rodada
  const skirt = 'M-22 -94 L22 -94 L42 -44 Q0 -34 -42 -44 Z';
  s += P(skirt, d.c) + P('M8 -94 L22 -94 L42 -44 Q32 -40 20 -38 Z', d.sh, 'opacity=".45"') + P(top, d.c) + E(0, -132, 9, 4.5, skin.c);
  if (d.id === 'vestidoNatal') {
    for (let x = -42; x <= 42; x += 8) s += C(x, -42 - (Math.abs(x) < 30 ? 2 : 0), 5, '#FFFFFF');
    s += R(-22, -96, 44, 7, '#FFFFFF', 3.5) + C(0, -112, 3, '#FFD23F') + C(0, -104, 3, '#FFD23F');
  } else if (d.id === 'vestidoFada') {
    s += [[-24, -66], [14, -74], [-6, -56], [28, -56], [-30, -50], [6, -86]].map(([x, y]) => P(star(x, y, 4, 1.7), '#FFF4B0')).join('') +
      P('M-22 -94 L22 -94 L26 -88 L-26 -88 Z', '#8E6BD6') + E(-14, -124, 6, 3, '#D8C4FF', 'opacity=".7"');
  } else if (d.id === 'elfa') {
    s += P('M-10 -133 L10 -133 L11 -94 L-11 -94 Z', '#FFFFFF', 'opacity=".95"') + C(0, -122, 3, '#F2C14E') + C(0, -110, 3, '#F2C14E') + C(0, -100, 3, '#F2C14E');
    for (let x = -42; x <= 42; x += 7) s += C(x, -42 - (Math.abs(x) < 30 ? 2 : 0), 4.5, '#FFFFFF');
    s += R(-23, -97, 46, 6, '#2FA35F', 3);
  } else if (d.id === 'saidaPraia') {
    [[-24, -60], [10, -70], [-6, -50], [26, -54], [-14, -118], [12, -108]].forEach(([x, y], i) => {
      for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2; s += C((x + Math.cos(a) * 3.6).toFixed(1), (y + Math.sin(a) * 3.6).toFixed(1), 3, i % 2 ? '#FF7FA8' : '#FFFFFF'); }
      s += C(x, y, 2, '#FFD23F');
    });
  } else if (d.id === 'vestidoArcoIris') {
    const cols = ['#FF6B6B', '#FFA94D', '#FFE36B', '#7BD389', '#5DADE2', '#B58CF2'];
    cols.forEach((col, i) => { s += P(`M${-24 - i * 3.3} ${-90 + i * 8} L${24 + i * 3.3} ${-90 + i * 8} L${27 + (i + 1) * 3.3} ${-82 + i * 8} L${-27 - (i + 1) * 3.3} ${-82 + i * 8} Z`, col); });
    s += R(-22, -96, 44, 7, '#FFFFFF', 3.5);
  }
  return s;
}

// ---------- avatar inteiro ----------
// Estrutura com grupos nomeados para o player animar:
// .av-rig (corpo todo), .av-head, .av-armL/.av-armR, .av-legL/.av-legR, .av-sit (pernas sentada)
export function avatarSVG(lookIn, { cls = '', hit = true, held = '' } = {}) {
  const look = normalizeLook(lookIn);
  const skin = pick(SKINS, look.skin);
  const hc = pick(HAIR_COLORS, look.hairColor);
  const dress = look.dress !== 'nenhum' ? pick(DRESSES, look.dress) : null;
  const top = dress || pick(TOPS, look.top);
  const bottom = dress && dress.kind === 'suit' ? dress : pick(BOTTOMS, look.bottom);
  const legBottom = dress ? (dress.kind === 'suit' ? dress : { kind: 'skirt' }) : bottom;
  const shoes = pick(SHOES, look.shoes);

  const leg = (sign, sit) => `<g transform="translate(${sign * HIP_X} ${HIP_Y})"><g class="${sit ? '' : sign < 0 ? 'av-legL' : 'av-legR'}">${legSVG(look, legBottom, shoes, skin, sit)}</g></g>`;
  const legsStand = `<g class="av-stand">${leg(-1, false)}${leg(1, false)}</g>`;
  const legsSit = `<g class="av-sit" display="none">${leg(-1, true)}${leg(1, true)}</g>`;

  const watch = look.wrist === 'relogio' ? R(-8.5, 34, 17, 7, '#FF8FB8', 3) + R(-4, 33, 8, 9, '#FFFFFF', 2, 'stroke="#FF8FB8" stroke-width="1.4"')
    : look.wrist === 'pulseira' ? [-6, -2, 2, 6].map((x, i) => C(x, 38, 2.6, ['#FF6FA3', '#FFD23F', '#5DADE2', '#7BD389'][i])).join('')
    // v5.13: pulseira de medalhinhas (40 medalhas)
    : look.wrist === 'medalhinhas' ? R(-8.5, 35, 17, 4, '#2E5BD6', 2) + [-5, 0, 5].map((x, i) => C(x, 41.5, 2.8, ['#CD7F32', '#F2C14E', '#C0C6CF'][i], 'stroke="#9C7A1E" stroke-width=".6"')).join('') : '';
  const floatie = look.wrist === 'boiaBraco' ? R(-13, 10, 26, 20, '#FF8C1A', 9) + R(-13, 14, 26, 4, '#FFD23F', 2) + R(-13, 22, 26, 4, '#FFD23F', 2) + E(-6, 13, 3, 1.6, '#FFFFFF', 'opacity=".6"') : '';
  const armL = `<g transform="translate(${-SH_X} ${SH_Y})"><g class="av-armL">${sleeveSVG(top, skin, -1)}${watch}${floatie}</g></g>`;
  const armR = `<g transform="translate(${SH_X} ${SH_Y})"><g class="av-armR">${sleeveSVG(top, skin, 1)}${floatie}<g class="av-held" transform="translate(0 50)">${held}</g></g></g>`;

  const bare = dress && (dress.kind === 'swim' || dress.kind === 'bikini')
    ? P('M-25 -121 C-25 -129 -20 -132 -14 -133 L14 -133 C20 -132 25 -129 25 -121 L21 -92 Q24 -84 24 -78 L-24 -78 Q-24 -84 -21 -92 Z', skin.c) +
      P('M14 -133 C20 -132 25 -129 25 -121 L21 -92 Q24 -84 24 -78 L14 -78 Q18 -100 14 -133 Z', skin.sh, 'opacity=".35"') + C(0, -92, 1.6, skin.sh)
    : '';
  const bodyTop = dress ? bare + dressSVG(dress, skin) : topSVG(top, skin);
  const skirt = !dress && bottom.kind === 'skirt' ? skirtSVG(bottom) : '';
  const shorts = !dress && (bottom.kind === 'pants' || bottom.kind === 'shorts') ? P('M-25 -82 L25 -82 L24 -72 L-24 -72 Z', bottom.c) : '';

  const head = `<g class="av-head">${faceSVG(look)}${hairFront(look.hair, hc)}${glassesSVG(look.glasses)}${headwear(look.head)}</g>`;

  return `<g class="avatar ${cls}">
    <ellipse class="av-shadow" cx="0" cy="2" rx="34" ry="7" fill="#000" opacity=".13"/>
    <g class="av-rig">
      <g class="av-hairb">${hairBack(look.hair, hc)}</g>
      <g class="av-legs">${legsStand}${legsSit}</g>
      ${R(-7, -142, 14, 14, skin.c)}
      ${shorts}${bodyTop}${skirt}
      ${neckSVG(look.neck)}
      ${head}
      ${armL}${armR}
      ${look.neck === 'cobra' ? snakeUpSVG() : ''}
    </g>
    ${hit ? '<rect class="av-hit" x="-50" y="-245" width="100" height="250" fill="#fff" fill-opacity="0"/>' : ''}
  </g>`;
}

// retrato (tela inicial, provador)
export function avatarPortrait(look, { wave = true } = {}) {
  const svg = avatarSVG(look, { hit: false });
  const pose = wave ? svg.replace('<g class="av-armR">', '<g class="av-armR" transform="rotate(-150)">').replace('<g class="av-eo">', '<g class="av-eo" display="none">').replace('<g class="av-eh" display="none">', '<g class="av-eh">')
    .replace('<g class="av-ms">', '<g class="av-ms" display="none">').replace('<g class="av-mo" display="none">', '<g class="av-mo">') : svg;
  return pose;
}

// miniatura só da cabeça (botões de penteado)
export function headThumb(look, hairId) {
  const L2 = normalizeLook({ ...look, hair: hairId, head: 'nenhum', glasses: 'nenhum', paint: 'nenhum' });
  const hc = pick(HAIR_COLORS, L2.hairColor);
  return `<svg viewBox="-70 -258 140 140" aria-hidden="true">${hairBack(hairId, hc)}${faceSVG(L2)}${hairFront(hairId, hc)}</svg>`;
}
