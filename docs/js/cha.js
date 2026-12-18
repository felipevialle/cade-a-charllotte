// Barraca de chá na casa da vó Silvana (v5.10): a família faz o pedido e ela monta o chá.
// Sem relógio e sem errar: cada um espera com calma, e quanto mais parecido com o pedido, mais estrelinhas (como no piano).
// Depois da família, às vezes chega uma visita: uma das gatinhas ou o Ossinho (pelo portal de abóbora).
// O pedido aparece em desenhos (copo, chá e extras), para quem ainda está aprendendo a ler.
// Depois de montar, ela enche o copo segurando o bule e solta na faixa dourada (sem derramar, ganha mais uma estrelinha).
// Às vezes o cliente pede para levar até ele: ela leva a bandeja girando o celular como um volante para não pingar.
// A rodada começa fácil e aperta um pouquinho a cada cliente.
// v5.20: ao abrir, ela escolhe os chás da vó ou o cardápio de festa (festa.js), com bebidas de várias etapas e pedido de cabeça.
// v5.21: chá arco-íris (arrastar o bule para inclinar devagarinho, senão as cores misturam) e vitamina (segurar para bater até a cor do pedido).
// v5.24: os clientes pagam em moedinhas de chocolate e ela compra na lojinha (loja.js) enfeites para a barraca e chás, extras e copos novos.
// A família da Lúcia passa de vez em quando, o Papai Noel vem de 20 a 24/12 (chocolate quente para a viagem) e ela inventa a receita dela.
// v5.30: mais quatro bebidas de festa, compradas na lojinha (bebidas.js): cappuccino com desenho (desenhar na espuma), limonada (espremer
// tocando rápido), milkshake da Rochinha (fazer a bola arrastando a colher no pote) e raspadinha (girar a manivela do gelo).
import { MILK, PEARLS, STRAWS, DRINK_STEPS, FESTA_INNER, FESTA_CLIPS, BANDS, festaOrder, festaText, festaHits, emptyMake,
  canecaSVG, bolhaSVG, drinkSVG, JUG_SPOUT, jugSVG, festaBubble, cardBackSVG, mixCol,
  FRUITS, FRUIT_IDS, vitaCol, arcoSVG, liquiSVG, vitaCopoSVG, garnishSVG } from './festa.js';
import { SHOP, SHOP_BY, PAY, awningSVG, buntingSVG, counterSVG, placaSVG, vasosSVG, sinoSVG, decoIcon, MAGIC, TOPS, TOP_IDS, NAME1, NAME2, NAME3, recipeName, recipeArt } from './loja.js';
import { starD, noelPortraitSVG, noelMugOrnSVG } from './natal-art.js';
import { NOVAS, NOVA_BANDS, CAFE, FOAM, WATER, SHAPES, SHAPE_IDS, shapeDots, shapeIcon, DUSTS, LIMO_GARN, FLAVORS, FLAVOR_IDS, CALDAS, SYRUPS, SYRUP_IDS,
  capuSVG, capuTopSVG, limoSVG, limoCol, juiceLv, limoGarnSVG, shakeSVG, shakeCol, ballArt, caldaArt, cherryArt, syrupArt, condArt, confArt,
  cubeArt, lemonArt, sugarSpoonArt, novaLiq, novaIcon, novaSample, novaSVG, NOVA_YUM } from './bebidas.js';
const r = (x, y, w, h, f, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''} fill="${f}" ${extra}/>`;
const c = (cx, cy, rad, f, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${f}" ${extra}/>`;
const e = (cx, cy, rx, ry, f, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const p = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const line = (d, col, w = 2, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const pickOne = (a) => a[Math.floor(Math.random() * a.length)];
const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

// ---------- cardápio ----------
export const CUPS = {
  taca: { name: 'Taça', na: 'na taça' },
  xicara: { name: 'Xícara', na: 'na xícara' },
  copo: { name: 'Copo', na: 'no copo' },
  // v5.24: copos da lojinha (shop: só aparecem depois de comprados)
  rena: { name: 'Caneca de rena', na: 'na caneca de rena', shop: true },
  estrela: { name: 'Copo de estrela', na: 'no copo de estrela', shop: true },
};
export const TEAS = {
  amora: { name: 'Amora', icon: '🫐', col: '#9B2F74', de: 'um chá de amora', hot: true },
  camomila: { name: 'Camomila', icon: '🌼', col: '#E9B93A', de: 'um chá de camomila', hot: true },
  hortela: { name: 'Hortelã', icon: '🌿', col: '#5DB37E', de: 'um chá de hortelã', hot: true },
  mate: { name: 'Mate', icon: '🧉', col: '#C2813E', de: 'um mate', hot: false },
  // v5.24: chás da lojinha
  morango: { name: 'Morango', icon: '🍓', col: '#F58AAE', de: 'um chá de morango', hot: true, shop: true },
  maca: { name: 'Maçã com canela', icon: '🍎', col: '#E0683A', de: 'um chá de maçã com canela', hot: true, shop: true },
  hibisco: { name: 'Hibisco', icon: '🌺', col: '#C0144C', de: 'um chá de hibisco gelado', hot: false, shop: true },
};
// a bengalinha e o marshmallow desenhados (não tem emoji bom para eles); origem no meio
const caneArt = (x, y, k = 1) => {
  const d = `M${x + 4 * k} ${y + 11 * k} L${x + 4 * k} ${y - 4 * k} Q${x + 4 * k} ${y - 11 * k} ${x - 2 * k} ${y - 11 * k} Q${x - 8 * k} ${y - 11 * k} ${x - 8 * k} ${y - 5 * k}`;
  return `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="${4.6 * k}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#E0213B" stroke-width="${4.6 * k}" stroke-dasharray="${3 * k} ${3 * k}"/>`;
};
const marshArt = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k}) rotate(-10)">${r(-8, -6.5, 16, 13, '#FFFFFF', 4.5, 'stroke="#E9A8C0" stroke-width="1.6"')}${r(-8, 1, 16, 5.5, '#FFD3E2', 2.5)}</g>`;
export const EXTRAS = {
  mel: { name: 'Mel', icon: '🍯', com: 'mel' },
  gelo: { name: 'Gelo', icon: '🧊', com: 'gelo' },
  limao: { name: 'Limão', icon: '🍋', com: 'limão' },
  bolacha: { name: 'Bolachinha', icon: '🍪', com: 'bolachinha' },
  // v5.24: extras da lojinha (art: o desenho no balão e no botão)
  marsh: { name: 'Marsh\u00ADmallow', icon: '☁️', com: 'marshmallow', shop: true, art: marshArt },
  bengala: { name: 'Bengalinha', icon: '🍬', com: 'bengalinha doce', shop: true, art: caneArt },
};
const EX_ORDER = ['mel', 'gelo', 'limao', 'bolacha', 'marsh', 'bengala'];
const CATS_IDS = ['jack', 'cereja', 'amora']; // gato não ganha doce (nem chocolate)

// quem vem na barraca e o que costuma pedir
const GUESTS = {
  silvana: { leva: 'Leva lá na sala pra mim, meu amor?', family: true, name: 'Vó Silvana', thanks: 'Obrigada', orders: [{ cup: 'xicara', tea: 'camomila', extras: ['mel'] }, { cup: 'xicara', tea: 'camomila', extras: ['mel', 'bolacha'] }],
    hi: ['Oi, meu amor! ', 'Que barraca mais linda! '], yumF: ['Hmmm! Chocolate quentinho de Natal, do jeitinho que eu gosto! 🎄💚', 'Que caneca mais linda, meu amor! 🎄💚'], yum: ['Hmmm! Igualzinho ao que eu gosto! 💚', 'Que delícia, meu amor! 💚'] },
  camargo: { leva: 'Leva lá na churrasqueira? Estou de olho na carne! 🔥', family: true, name: 'Vô Camargo', thanks: 'Obrigado', orders: [{ cup: 'copo', tea: 'mate', extras: ['gelo', 'limao'] }, { cup: 'copo', tea: 'mate', extras: ['gelo'] }],
    hi: ['Pro rei do churrasco: ', 'Ufa, que calor na churrasqueira! '], yumF: ['Ahhh! Vitamina de banana! Agora o churrasco sai! 🔥', 'Que vitamina caprichada! Deu até força pro churrasco! 💪'], yum: ['Ahhh! Geladinho! Agora o churrasco sai! 🔥', 'Que mate caprichado! 😄'] },
  lucas: { leva: 'Leva lá no microfone? 🎤', family: true, name: 'Tio Lucas', thanks: 'Obrigado', orders: [{ cup: 'taca', tea: 'amora', extras: ['bolacha'] }, { cup: 'taca', tea: 'amora', extras: [] }],
    hi: ['Calma aí que vou pegar um biricutico... Não! Hoje eu quero chá! ', 'Atenção, atenção! Pedido do tio Lucas: '], yumF: ['Atenção, atenção: as bolinhas mais famosas de Piratininga! 🎤', 'Nota 10, com bolinhas! 🎤'], yum: ['Atenção, atenção: o melhor chá de Piratininga! 🎤', 'Hmmm! Nota 10! 🎤'] },
  mari: { leva: 'Can you bring it? Leva lá na piscina? 🏊', family: true, name: 'Tia Mari', thanks: 'Obrigada', orders: [{ cup: 'xicara', tea: 'hortela', extras: ['limao'] }, { cup: 'taca', tea: 'hortela', extras: ['mel'] }],
    hi: ['One mint tea, please! ', 'Hello, hello! '], hiF: ['Hello, hello! ', 'Rainbow time! ', 'Something special, please! '], yumF: ['Delicious! Parece poção mágica! 💙', 'Wow! A rainbow! Um arco-íris de verdade! 🌈💙', 'Yummy! Que bebida linda! 💙'], yum: ['Delicious! Uma delícia! 💙', 'Yummy! Que chá mágico! 💙'] },
  // visitas (o desenho vem do main.js: as gatinhas, o Ossinho e a Vovó Yaga do jogo)
  jack: { leva: 'Leva no meu cantinho? ⭐', name: 'Jack', thanks: 'Obrigado', orders: [{ cup: 'xicara', tea: 'camomila', extras: [] }, { cup: 'xicara', tea: 'camomila', extras: ['bolacha'] }],
    hi: ['Prrr... desci do céu estrelado só pra isso! ⭐ ', 'Miau! '], yum: ['Prrr... que chazinho quentinho! ⭐', 'Miau! Delícia! ⭐'] },
  cereja: { leva: 'Leva no tapete? 🍒', name: 'Cereja', thanks: 'Obrigada', orders: [{ cup: 'xicara', tea: 'hortela', extras: [] }, { cup: 'taca', tea: 'amora', extras: [] }],
    hi: ['Miau! Eu sou a mais rápida da fila! 🍒 ', 'Miau! '], yum: ['Miau! Que delícia! 🍒', 'Prrrr... gostei! 🍒'] },
  amora: { leva: 'Leva no cesto? 💜', name: 'Amora', thanks: 'Obrigada', orders: [{ cup: 'xicara', tea: 'amora', extras: [] }, { cup: 'xicara', tea: 'amora', extras: ['mel'] }],
    hi: ['Miaau! Chá de amora pra Amora! 💜 ', 'Miau! '], yum: ['Miaau! Combina comigo! 💜', 'Prrrr... perfeito! 💜'] },
  ossinho: { leva: 'Leva lá no portal de abóbora? 🎃', name: 'Ossinho', thanks: 'Obrigado', orders: [{ cup: 'taca', tea: 'amora', extras: ['bolacha'] }, { cup: 'taca', tea: 'mate', extras: ['gelo'] }],
    hi: ['Vim pelo portal de abóbora! 🎃 ', 'Ho ho ho... buu! 🎃 '], yumF: ['Que delícia de arrepiar! 💀', 'Assustadoramente gostoso! 🎃'], yum: ['Que chá assustadoramente gostoso! 🎃', 'Delícia de arrepiar! 💀'],
    yumK: { rasp: ['Gelada de arrepiar os ossinhos! Brrr! 💀🍧', 'Laranja e roxo, as cores da Vila! 🎃🍧'] } },
  // v5.20: a Vovó Yaga só vem no cardápio de festa (e só depois que as duas já se conheceram na Vila)
  yaga: { leva: 'Leva pra mim, ajudante? Minhas pernas de vovó estão cansadas! 🧹', name: 'Vovó Yaga', thanks: 'Obrigada', orders: [],
    hi: ['Toc, toc! Posso entrar na fila? Trouxe um potinho de mel! 🍯 ', 'Que barraca mais cheirosa! '], yum: ['Hmmm! Combina com os meus biscoitos de mel! 🍪', 'Que delícia, ajudante! 🍯'] },
  // v5.24: a família da Lúcia passa de vez em quando (depois que ela já foi de bike até lá; o desenho vem do lucia.js)
  lucia: { leva: 'Leva lá pra mim? O Tomás dormiu no meu colo! 🤫', name: 'Lúcia', thanks: 'Obrigada', orders: [{ cup: 'xicara', tea: 'hortela', extras: ['mel'] }, { cup: 'xicara', tea: 'camomila', extras: ['bolacha'] }],
    hi: ['Oi, querida! Vim de bike só pra provar! 🚲 ', 'Que barraca mais linda! '], yumF: ['Bolinhas! Igualzinho às do Japão! 🧋💛', 'Hmm! Que delícia, querida! 💛'], yum: ['Hmm! Que chazinho gostoso! 💛', 'Você é uma barista de verdade! 💛'],
    yumK: { capu: ['Um desenho na espuma! Igualzinho às cafeterias do Rio! ☕💛', 'Que cappuccino mais lindo, querida! Vou tirar foto! 📸💛'] } },
  marcio: { leva: 'Leva lá pra mim? Estou vigiando a bike! 😎', name: 'Márcio', thanks: 'Valeu', orders: [{ cup: 'copo', tea: 'mate', extras: ['limao'] }, { cup: 'copo', tea: 'mate', extras: ['gelo', 'bolacha'] }],
    hi: ['E aí, campeã? Pode anotar na minha conta! 😜 ', 'Hoje quem paga é a Lúcia, tá? Hehe! 😜 '], yumF: ['Quanto marshmallow! Tá aprovado! 😎', 'Hmm! Nota 10! 😜'], yum: ['Tá aprovado! 😎', 'Hmm! Nota 10! 😜'],
    yumK: { limo: ['Azedinha que nem eu! Tá aprovada! 😎🍋', 'Hmm! Bem azedinha! Nota 10! 😜🍋'] },
    pays: 'Brincadeira, toma as suas moedinhas! 😜' },
  jessica: { leva: 'Leva pra mim, linda? Estou com o Tomás no colo! 👶', name: 'Jéssica', thanks: 'Obrigada', orders: [{ cup: 'taca', tea: 'amora', extras: ['gelo'] }, { cup: 'copo', tea: 'hortela', extras: ['gelo', 'limao'] }],
    hi: ['Oi, linda! ', 'Que barraca mais fofa! 💛 '], yumF: ['Vitamina de morango! A minha favorita! 🍓💛', 'Que delícia! Você é demais! 💛'], yum: ['Que delícia! Você é demais! 💛', 'Hmm! Perfeito! ✨'],
    yumK: { shake: ['Milkshake de morango! Igualzinho ao da Rochinha! 🍓💛', 'Que milkshake mais lindo! Você é demais! 🍦💛'] } },
  // v5.24: de 20 a 24 de dezembro o Papai Noel passa na barraca: chocolate quente para a viagem (sempre pede para levar) e deixa gorjeta
  noel: { leva: 'É para a viagem: leva até o trenó? As renas estão esperando! 🦌', always: true, tip: 3, name: 'Papai Noel', thanks: 'Obrigado', orders: [],
    hi: ['Ho, ho, ho! Feliz Natal! 🎅 ', 'Ho, ho, ho! Até no Polo Norte falam desta barraca! '], yum: ['Ho, ho, ho! Agora tenho energia pra noite toda! 🎅✨', 'Ho, ho, ho! O melhor chocolate do mundo! 🎅'] },
  // v5.25: o Resmungo (depois que ela já conhece ele). Pede tudo complicado e sempre reclama... mas bebe tudo escondido.
  // As estrelinhas contam igual. No dia 24 (e depois que viram amigos) ele finalmente diz que ficou bom (bah: reclamando, good: elogiando)
  resmungo: { leva: 'Leva lá fora pra mim? Aqui dentro tem barulho demais! 🧣', name: 'Resmungo', thanks: 'Hunf... obrigado',
    orders: [{ cup: 'copo', tea: 'mate', extras: ['mel', 'gelo', 'limao', 'bolacha'] }, { cup: 'taca', tea: 'camomila', extras: ['gelo', 'limao', 'bolacha'] }, { cup: 'xicara', tea: 'hortela', extras: ['mel', 'limao', 'bolacha'] }, { cup: 'taca', tea: 'amora', extras: ['mel', 'gelo', 'bolacha'] }],
    hi: ['Bah! Natal é barulhento demais! ', 'Hunf. Nem quero nada... tá, eu quero. ', 'Bah! Tô só de passagem, tá? '], hiF: ['Bah! Natal é barulhento demais! ', 'Hunf. Duvido que você consiga fazer este. ', 'Bah! Quero o mais difícil do cardápio. '],
    bah: ['Bah! Doce demais. Gelado demais. Bonito demais. *glub, glub, glub* ...Só bebi tudo pra não desperdiçar! 😾', 'Hunf! Já tomei melhores. *glub, glub* ...Onde? Ah, deixa pra lá! 😾', 'Bah! Isso não tem graça nenhuma! *glub, glub, glub* ...Amanhã eu volto, só pra reclamar de novo! 😾'],
    good: ['Hmm... tá bom. Tá MUITO bom! Mas fala baixinho, tá? 💚', 'Bah... tá. Admito. É a melhor bebida do mundo inteiro. Não conta pra ninguém! 💚'],
    yum: ['Bah!'] },
};

const joinE = (a) => (a.length <= 1 ? a.join('') : `${a.slice(0, -1).join(', ')} e ${a[a.length - 1]}`);
export function orderText(o) {
  const ex = EX_ORDER.filter((k) => o.extras.includes(k)).map((k) => EXTRAS[k].com);
  return `${TEAS[o.tea].de} ${CUPS[o.cup].na}${ex.length ? `, com ${joinE(ex)}` : ', sem nada'}`;
}

// ---------- desenhos ----------
// por dentro dos copos (para o chá subir enquanto ela enche): 0 = vazio, 1 = na borda
const INNER = {
  taca: { clip: 'M-23 -80 Q-25 -31 0 -30 Q25 -31 23 -80 Z', bot: -30, top: -80, w: 22 },
  copo: { clip: 'M-19.5 -91 L19.5 -91 L15.8 -3 L-15.8 -3 Z', bot: -3, top: -91, w: 19 },
  xicara: { bot: -8, top: -52, w: 28, opaque: true },
  rena: { bot: -8, top: -54, w: 27, opaque: true },
  estrela: { clip: 'M-20.5 -87 L20.5 -87 L16.6 -4 L-16.6 -4 Z', bot: -4, top: -87, w: 20 },
};
const INN = { ...INNER, ...FESTA_INNER }; // com os copos do cardápio de festa
const scaleOf = (cup) => (['bolha', 'arco', 'liqui', 'limo', 'shake', 'rasp'].includes(cup) ? 1 : 1.35); // os copos altos e o liquidificador ficam menores na bancada (não tampam o pedido)
export const BAND = 0.72; // a medida certinha (meio da faixa dourada)
const levelY = (cup, lv) => INN[cup].bot + (INN[cup].top - INN[cup].bot) * Math.max(0, Math.min(1, lv));
const liquid = (cup, lv, col) => {
  if (lv <= 0.005) return '';
  const y = levelY(cup, lv);
  return `<rect x="-30" y="${y.toFixed(1)}" width="60" height="${(INNER[cup].bot - y + 3).toFixed(1)}" fill="${col}" opacity=".92" clip-path="url(#tsClip-${cup})"/>`;
};
// a faixa dourada pontilhada no vidro
const bandLine = (cup) => { const y = levelY(cup, BAND).toFixed(1); const w = INNER[cup].w; return line(`M${-w} ${y} L${w} ${y}`, '#E5B400', 2, 'stroke-dasharray="4 3" opacity=".9"'); };
export const CLIP_DEFS = `<defs>${['taca', 'copo', 'estrela'].map((k) => `<clipPath id="tsClip-${k}" clipPathUnits="userSpaceOnUse"><path d="${INNER[k].clip}"/></clipPath>`).join('')}${FESTA_CLIPS}</defs>`;

// o copo com o chá (origem embaixo, no meio). o = { cup, tea, extras: [] }
// lv: enquanto ela enche (0 a 1); sem lv, o chá aparece na medida
export function cupSVG(o, big = true, lv = null) {
  // v5.24: a receita dela já vem com a cor pronta (o.col) em vez de um chá
  const tea = o.col ? { col: o.col, hot: o.hot !== false } : o.tea ? TEAS[o.tea] : null;
  const ex = new Set(o.extras || []);
  let s = '';
  let rim = [0, -60];
  let surf = -50;
  if (o.cup === 'taca') {
    s += e(0, 0, 22, 5, '#1E1E22') + r(-2.6, -30, 5.2, 30, '#1E1E22', 2) + e(0, -29, 7, 2.6, '#1E1E22');
    if (tea) s += lv == null ? p('M-21 -64 Q-22 -32 0 -31 Q22 -32 21 -64 Z', tea.col, 'opacity=".92"') : liquid('taca', lv, tea.col);
    s += p('M-25 -80 Q-27 -30 0 -28 Q27 -30 25 -80 Z', '#EAF4F7', 'opacity=".35" stroke="#9FB8C4" stroke-width="1.6"');
    s += line('M-18 -72 Q-19 -48 -12 -38', '#FFFFFF', 2.4, 'opacity=".7"');
    if (lv != null && big) s += bandLine('taca');
    rim = [25, -80];
    surf = lv == null ? -64 : levelY('taca', lv);
  } else if (o.cup === 'copo') {
    if (tea) s += lv == null ? p('M-18 -66 L18 -66 L15.4 -3 L-15.4 -3 Z', tea.col, 'opacity=".9"') : liquid('copo', lv, tea.col);
    s += p('M-21 -92 L21 -92 L17 0 L-17 0 Z', '#EAF4F7', 'opacity=".32" stroke="#9FB8C4" stroke-width="1.6"');
    s += line('M-14 -84 L-11 -10', '#FFFFFF', 2.6, 'opacity=".7"') + e(0, 0, 17, 2.4, '#9FB8C4', 'opacity=".4"');
    if (lv != null && big) s += bandLine('copo');
    rim = [21, -92];
    surf = lv == null ? -66 : levelY('copo', lv);
  } else if (o.cup === 'estrela') {
    // v5.24: copo de estrela (vidro com estrelinhas douradas pintadas)
    if (tea) s += lv == null ? p('M-19.5 -64 L19.5 -64 L16.5 -4 L-16.5 -4 Z', tea.col, 'opacity=".9"') : liquid('estrela', lv, tea.col);
    s += p('M-22 -88 L22 -88 L18.4 -6 Q18 0 12 0 L-12 0 Q-18 0 -18.4 -6 Z', '#EAF4F7', 'opacity=".32" stroke="#9FB8C4" stroke-width="1.6"');
    s += line('M-15 -80 L-12.4 -12', '#FFFFFF', 2.6, 'opacity=".7"');
    [[-8, -30, 5.6], [9, -54, 4.8], [10, -17, 3.6], [-6, -72, 3.6]].forEach(([x, y, R]) => { s += p(starD(x, y, R, R * 0.45), '#FFD23F', 'stroke="#E5A800" stroke-width=".8"'); });
    if (lv != null && big) s += bandLine('estrela');
    rim = [22, -88];
    surf = lv == null ? -64 : levelY('estrela', lv);
  } else if (o.cup === 'rena') {
    // v5.24: caneca de rena (o nariz é marrom: a rena é do jogo)
    s += line('M-19 -52 L-24 -67 M-22.6 -61 L-30 -64 M-24 -67 L-21 -73', '#7A4A28', 3) + line('M19 -52 L24 -67 M22.6 -61 L30 -64 M24 -67 L21 -73', '#7A4A28', 3);
    s += c(31, -30, 10, 'none', 'stroke="#A86B3C" stroke-width="6"') + c(31, -30, 10, 'none', 'stroke="#7A4A28" stroke-width="1.2"');
    s += e(-28, -45, 6.5, 3.4, '#A86B3C', 'transform="rotate(-25 -28 -45)" stroke="#7A4A28" stroke-width="1"') + e(28, -45, 6.5, 3.4, '#A86B3C', 'transform="rotate(25 28 -45)" stroke="#7A4A28" stroke-width="1"');
    s += p('M-27 -54 L27 -54 L25 -6 Q25 0 19 0 L-19 0 Q-25 0 -25 -6 Z', '#A86B3C', 'stroke="#7A4A28" stroke-width="1.5"');
    s += e(0, -18, 15, 11, '#E3C39A') + c(-10, -34, 3.4, '#2B1A10') + c(10, -34, 3.4, '#2B1A10') + c(-9, -35.2, 1.1, '#FFFFFF') + c(11, -35.2, 1.1, '#FFFFFF');
    s += e(0, -24, 6, 4.4, '#4A2A18') + c(-1.6, -25.4, 1.3, '#FFFFFF', 'opacity=".6"') + line('M-5 -14 Q0 -10 5 -14', '#5A3220', 1.8);
    s += c(-17, -24, 3.4, '#FF9DB8', 'opacity=".5"') + c(17, -24, 3.4, '#FF9DB8', 'opacity=".5"');
    if (lv == null) s += e(0, -54, 27, 6, tea ? tea.col : '#F4EEE8', 'stroke="#7A4A28" stroke-width="1.5"');
    else {
      const k = Math.max(0, Math.min(1, lv / BAND));
      s += e(0, -54, 27, 6, '#F4EEE8', 'stroke="#7A4A28" stroke-width="1.5"');
      if (tea && k > 0.02) s += e(0, (-54 + 1.6 * (1 - k)).toFixed(1), (25 * k).toFixed(1), (5.2 * k).toFixed(1), tea.col);
    }
    rim = [27, -54];
    surf = -54;
  } else if (o.cup === 'xicara') {
    s += e(0, -1, 40, 7, '#FFFFFF', 'stroke="#E3D7CC" stroke-width="1.5"') + e(0, -3, 24, 3.4, '#F2E8DE');
    s += c(31, -34, 10, 'none', 'stroke="#FFFFFF" stroke-width="6"') + c(31, -34, 10, 'none', 'stroke="#E3D7CC" stroke-width="1.2"');
    s += p('M-31 -52 L31 -52 Q29 -8 0 -7 Q-29 -8 -31 -52 Z', '#FFFFFF', 'stroke="#E3D7CC" stroke-width="1.5"');
    [[-16, -32, '#F49AC1'], [6, -24, '#7FC8A9'], [18, -40, '#F49AC1'], [-4, -42, '#FFD166']].forEach(([x, y, col]) => {
      s += [0, 72, 144, 216, 288].map((a) => c((x + Math.cos((a * Math.PI) / 180) * 3.4).toFixed(1), (y + Math.sin((a * Math.PI) / 180) * 3.4).toFixed(1), 2.4, col)).join('') + c(x, y, 1.5, '#E0A030');
    });
    if (lv == null) s += e(0, -52, 31, 6.5, tea ? tea.col : '#F4EEE8', 'stroke="#E3D7CC" stroke-width="1.5"');
    else {
      // a xícara não é de vidro: o chá aparece lá em cima, crescendo até a borda
      const k = Math.max(0, Math.min(1, lv / BAND));
      s += e(0, -52, 31, 6.5, '#F4EEE8', 'stroke="#E3D7CC" stroke-width="1.5"');
      if (tea && k > 0.02) s += e(0, (-52 + 1.6 * (1 - k)).toFixed(1), (29 * k).toFixed(1), (5.6 * k).toFixed(1), tea.col);
    }
    rim = [31, -52];
    surf = -52;
  } else {
    // ainda sem copo: um paninho na bancada
    s += e(0, -2, 34, 6, '#FFFFFF', 'opacity=".7"') + line('M-24 -2 L24 -2', '#F49AC1', 2, 'stroke-dasharray="4 4"');
    return s;
  }
  const opaque = o.cup === 'xicara' || o.cup === 'rena';
  if (tea && ex.has('gelo')) {
    const cubes = opaque ? [[-12, surf - 2], [8, surf - 3]] : [[-10, surf + 4], [6, surf + 12], [-2, surf + 22]];
    cubes.forEach(([x, y], i) => { s += `<g transform="rotate(${i % 2 ? 12 : -10} ${x} ${y})">${r(x - 7, y - 7, 14, 14, '#DFF6FF', 3, 'opacity=".9" stroke="#FFFFFF" stroke-width="1.5"')}</g>`; });
  }
  if (tea && ex.has('mel')) {
    s += line(`M-12 ${surf + 1} Q-4 ${surf - 3} 4 ${surf + 1} Q10 ${surf + 4} 14 ${surf}`, '#F5A623', 3, 'opacity=".95"');
    s += p(`M${rim[0] - 3} ${rim[1] + 2} Q${rim[0]} ${rim[1] + 14} ${rim[0] - 2} ${rim[1] + 18} Q${rim[0] - 5} ${rim[1] + 14} ${rim[0] - 3} ${rim[1] + 2} Z`, '#F5A623');
  }
  if (ex.has('limao')) {
    const [lx, ly] = [rim[0] - 6, rim[1] + 2];
    s += c(lx, ly, 11, '#F7E25C', 'stroke="#E5C21A" stroke-width="2.4"') + [0, 60, 120, 180, 240, 300].map((a) => line(`M${lx} ${ly} L${(lx + Math.cos((a * Math.PI) / 180) * 8).toFixed(1)} ${(ly + Math.sin((a * Math.PI) / 180) * 8).toFixed(1)}`, '#FFFBD0', 1.4)).join('');
  }
  if (ex.has('bolacha')) {
    const bx = opaque ? -30 : -38;
    s += e(bx, -1, 15, 3.4, '#FFFFFF', 'stroke="#E3D7CC" stroke-width="1"') + c(bx, -8, 11, '#D9A15A', 'stroke="#B57A36" stroke-width="1.4"') + [[-4, -3], [3, 2], [4, -4], [-3, 4]].map(([dx, dy]) => c(bx + dx, -8 + dy, 1.6, '#5A3A1E')).join('');
  }
  // v5.24: coberturas (a receita dela e os extras da lojinha)
  const tw = Math.min(25, (INN[o.cup] ? INN[o.cup].w : 24) - 1);
  let topY = surf;
  if (tea && ex.has('chant')) {
    s += e(0, surf - 2, tw, 5.5, '#FFFFFF', 'stroke="#EADFD2" stroke-width="1.2"') + e(0, surf - 8.5, tw * 0.7, 5, '#FFFFFF', 'stroke="#EADFD2" stroke-width="1.2"') +
      e(0, surf - 14, tw * 0.42, 4, '#FFFFFF', 'stroke="#EADFD2" stroke-width="1.2"') + p(`M-4 ${surf - 16} Q0 ${surf - 25} 4 ${surf - 16} Z`, '#FFFFFF', 'stroke="#EADFD2" stroke-width="1.2"');
    topY = surf - 15;
  }
  if (tea && ex.has('marsh')) [[-8, 1], [8, 0], [0, -4]].forEach(([x, dy], i) => { s += marshArt(x * (tw / 22), topY + dy - (ex.has('chant') ? 2 : 1), 0.62 + (i === 2 ? 0.08 : 0)); });
  if (tea && ex.has('granul')) {
    const GC = ['#FF5C7A', '#FFD23F', '#5DD39E', '#5DADE2', '#B38CFF'];
    [[-12, 0, 20], [-6, -3, -40], [0, 1, 70], [6, -2, 10], [12, 0, -60], [-9, -6, 45], [3, -6, -15], [9, -5, 80], [-2, -9, 30]].forEach(([x, dy, a], i) => {
      const X = (x * tw) / 22;
      const Y = topY + dy - 2;
      s += `<rect x="${(X - 2.2).toFixed(1)}" y="${(Y - 0.9).toFixed(1)}" width="4.4" height="1.8" rx=".9" fill="${GC[i % GC.length]}" transform="rotate(${a} ${X.toFixed(1)} ${Y.toFixed(1)})"/>`;
    });
  }
  if (tea && ex.has('estrel')) [[-9, -3, 4.2], [8, -4, 3.6], [0, -10, 4.8]].forEach(([x, dy, R]) => { s += p(starD((x * tw) / 22, topY + dy - 2, R, R * 0.45), '#FFD23F', 'stroke="#E5A800" stroke-width=".7"'); });
  if (ex.has('bengala')) {
    const bx = -rim[0] + 8;
    const y0 = opaque ? rim[1] + 4 : (INN[o.cup] ? INN[o.cup].bot - 8 : -10);
    const d = `M${bx} ${y0} L${bx} ${rim[1] - 10} Q${bx} ${rim[1] - 21} ${bx - 8} ${rim[1] - 21} Q${bx - 16} ${rim[1] - 21} ${bx - 16} ${rim[1] - 13}`;
    s += `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#E0213B" stroke-width="5" stroke-dasharray="4 4"/>`;
  }
  // a pitadinha de pó mágico brilha
  if (tea && o.magic && (lv == null || lv > 0.3)) {
    const pts = opaque ? [[-12, surf], [10, surf + 1], [0, surf - 2]] : [[-9, surf + 9], [8, surf + 18], [-2, surf + 28]];
    s += `<g class="ts-tw">${pts.map(([x, y], i) => p(starD(x, y, i === 2 ? 3.6 : 2.8, 1.1), '#FFFFFF', 'opacity=".95"')).join('')}</g>`;
  }
  // fumacinha do chá quente
  if (tea && tea.hot && !ex.has('gelo') && !ex.has('chant') && big && (lv == null || lv > 0.4)) {
    s += `<g class="ts-steam">${line(`M-8 ${rim[1] - 6} q-6 -8 0 -16 q6 -8 0 -16`, '#FFFFFF', 3, 'opacity=".8"')}${line(`M8 ${rim[1] - 4} q-6 -8 0 -16 q6 -8 0 -16`, '#FFFFFF', 3, 'opacity=".6"')}</g>`;
  }
  return s;
}

// o bule da vó (origem no meio; o bico aponta para a esquerda, para o copo)
const SPOUT = [-49, -25];
function teapotSVG() {
  const fl = (x, y, col) => [0, 72, 144, 216, 288].map((a) => c((x + Math.cos((a * Math.PI) / 180) * 3.4).toFixed(1), (y + Math.sin((a * Math.PI) / 180) * 3.4).toFixed(1), 2.4, col)).join('') + c(x, y, 1.5, '#E0A030');
  return line('M22 -12 Q46 -14 42 6 Q38 22 22 14', '#FFFFFF', 8) + line('M22 -12 Q46 -14 42 6 Q38 22 22 14', '#E3D7CC', 1.4)
    + p('M-20 4 Q-34 0 -51 -23 L-45 -27 Q-30 -10 -16 -8 Z', '#FFFFFF', 'stroke="#E3D7CC" stroke-width="1.5"')
    + e(0, 4, 30, 24, '#FFFFFF', 'stroke="#E3D7CC" stroke-width="1.5"')
    + fl(-10, 6, '#F49AC1') + fl(11, 13, '#7FC8A9') + fl(12, -5, '#FFD166')
    + e(0, -19, 16, 5, '#FFFFFF', 'stroke="#E3D7CC" stroke-width="1.5"') + c(0, -26, 4.5, '#F49AC1') + e(0, 27, 20, 3.5, '#F2E8DE');
}
// a bandeja (origem no meio, em cima)
const traySVG = () => r(-64, 0, 128, 9, '#C9A06A', 4, 'stroke="#A87C46" stroke-width="1.5"') + r(-74, -1, 14, 7, '#B5844E', 3) + r(60, -1, 14, 7, '#B5844E', 3) + line('M-56 3 L56 3', '#E2C28E', 1.5, 'opacity=".8"');

// os três copos pequenininhos nos botões e no balão do pedido
const cupIcon = (cup, tea = null) => `<svg viewBox="-34 -100 68 106" aria-hidden="true">${cupSVG({ cup, tea, extras: [] }, false)}</svg>`;

// ---------- a receita dela (v5.24) ----------
// o = { cup, base: 'leite' | 'choco' | id de chá, magic: id da cor mágica (ou null), tops: [coberturas], name: [3 palavras] }
const STEPS = { ...DRINK_STEPS, minha: [{ id: 'copo', icon: '🥤', name: 'Copo' }, { id: 'base', icon: '🫖', name: 'Base' }, { id: 'cor', icon: '✨', name: 'Cor mágica' }, { id: 'tops', icon: '🍦', name: 'Coberturas' }] };
const BASE_COL = (b) => (b === 'leite' ? MILK : b === 'choco' ? '#8A5232' : TEAS[b] ? TEAS[b].col : MILK);
const baseIcon = (b) => (b === 'leite' ? '🥛' : b === 'choco' ? '🍫' : TEAS[b] ? TEAS[b].icon : '🥛');
const baseName = (b) => (b === 'leite' ? 'Leite' : b === 'choco' ? 'Chocolate' : TEAS[b] ? TEAS[b].name : 'Leite');
const minhaCol = (o) => (o.magic && MAGIC[o.magic] ? mixCol(BASE_COL(o.base), MAGIC[o.magic].col, 0.55) : BASE_COL(o.base));
// a receita desenhada no copo (o cupSVG desenha as coberturas como extras)
const minhaCup = (o) => ({ cup: o.cup, col: o.base ? minhaCol(o) : null, hot: o.base === 'leite' || o.base === 'choco' || !!(TEAS[o.base] && TEAS[o.base].hot), extras: o.tops || [], magic: o.magic || null });
const sameSet = (a = [], b = []) => a.length === b.length && a.every((x) => b.includes(x));
const minhaHits = (o, m) => [m.cup === o.cup, m.base === o.base && (m.magic || null) === (o.magic || null), sameSet(m.tops, o.tops)].filter(Boolean).length;
export const validRecipe = (rc) => !!(rc && typeof rc === 'object' && CUPS[rc.cup] && (rc.base === 'leite' || rc.base === 'choco' || TEAS[rc.base]) && Array.isArray(rc.tops) && Array.isArray(rc.name));
const sv = (inner, vb = '-16 -16 32 32') => `<svg viewBox="${vb}" aria-hidden="true">${inner}</svg>`;
// o desenho de cada cobertura (centrado em 0,0); null = emoji
function topArt(id) {
  if (id === 'chant') return e(0, 8, 13, 5, '#FFFFFF', 'stroke="#D9CCBE" stroke-width="1.2"') + e(0, 2, 10, 4.6, '#FFFFFF', 'stroke="#D9CCBE" stroke-width="1.2"') + e(0, -4, 7, 4, '#FFFFFF', 'stroke="#D9CCBE" stroke-width="1.2"') + p('M-3 -6 Q0 -14 3 -6 Z', '#FFFFFF', 'stroke="#D9CCBE" stroke-width="1.2"');
  if (id === 'granul') return [[-8, -4, 20, '#FF5C7A'], [2, -7, -40, '#FFD23F'], [8, 2, 70, '#5DD39E'], [-3, 5, 10, '#5DADE2'], [-10, 6, -60, '#B38CFF'], [4, 9, 45, '#FF5C7A'], [10, -6, 15, '#5DADE2']].map(([x, y, a, col]) => `<rect x="${x - 4}" y="${y - 1.5}" width="8" height="3" rx="1.5" fill="${col}" transform="rotate(${a} ${x} ${y})"/>`).join('');
  if (id === 'marsh') return marshArt(0, 0, 1);
  if (id === 'bengala') return caneArt(1, 0, 1.15);
  return null;
}
const topIcon = (id) => { const a = topArt(id); return a ? sv(a) : `<span class="gw-emo">${TOPS[id].icon}</span>`; };
const topCell = (id, x, y) => { const a = topArt(id); return a ? `<g transform="translate(${x} ${y}) scale(.85)">${a}</g>` : `<text x="${x}" y="${y + 8}" font-size="20" text-anchor="middle">${TOPS[id].icon}</text>`; };
const magicSwatch = (id) => (MAGIC[id] ? c(0, 0, 11, MAGIC[id].col, 'stroke="#FFFFFF" stroke-width="2"') + p(starD(5, -5, 5, 2), '#FFFFFF') : '');
const esc = (t) => String(t).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
const FONT = 'font-family="Fredoka, Arial Rounded MT Bold, sans-serif"';

// ---------- a barraca ----------
// api: { play, nome, portrait(id), speak(text), stopSpeaking(), served(stars), round(),
//        first: id de quem a rádio chamou (vem primeiro), extra: [{ id, art }] visitas possíveis (desenho pronto em SVG),
//        v5.20: festa (o cardápio de festa já abriu?), festaServed() (mais uma bebida de festa), barista() (o desenho do avental, se ganhou agora),
//        v5.24: bank (state.barraca: { coins, own, deco, recipe }), saveBank(), allShop (modo dev: tudo comprado),
//               noel (o Papai Noel vem nesta rodada?), noelServed() (true se o presente dele é novo) }
export function runTeaStand(api) {
  const extra = (api.extra || []).filter((x) => GUESTS[x.id]);
  // v5.24: moedinhas e lojinha (o progresso antigo começa com a carteira vazia e sem nada comprado)
  const B = api.bank || {};
  if (!Number.isFinite(B.coins)) B.coins = 0;
  if (!Array.isArray(B.own)) B.own = [];
  if (!B.deco || typeof B.deco !== 'object') B.deco = {};
  const has = (id) => !!api.allShop || B.own.includes(id);
  const avail = (X, id) => !!X[id] && (!X[id].shop || has(id)); // o que é da lojinha só aparece depois de comprado
  const teaIds = () => Object.keys(TEAS).filter((id) => avail(TEAS, id));
  const saveB = () => { if (api.saveBank) api.saveBank(); };
  let earned = 0; // moedinhas desta rodada
  let noelGift = false;
  let recipeAt = -1; // quem da família pede a receita dela nesta rodada (posição na fila)
  let back = 'menu'; // para onde a lojinha e a receita voltam ('menu' ou 'end')
  let mode = 'cha'; // 'cha' (chás da vó) ou 'festa' (cardápio de festa, v5.20)
  let queue = [];
  let visit = null;
  let qi = 0;
  let stars = 0;
  let order = null;
  let make = { kind: 'cha', cup: null, tea: null, extras: [] };
  let tab = 'cup';
  let served = 0;
  let busy = false;
  let resolveFn;
  let phase = 'menu'; // menu → make (montar) ou step (passo a passo da festa) → pour (encher) → carry (levar, se pediu) → serve
  let P = null; // encher: { level, spill, flow, ang, holding, rate, lag, band, center, raf }
  let C = null; // levar: { x, t, dur, amp, ang, tilt, ptr, keys, spill, drops, raf }
  let S = null; // chacoalhar: { off, drag, raf, last }
  let levas = 0;
  let fi = 0; // o passo da bebida de festa
  let F = {}; // como foram as faixas douradas da bebida de festa
  let onNext = null; // o que o botão vermelho faz agora
  let gen = 0; // muda a cada cliente (para os relógios não mexerem no cliente seguinte)
  let stirAt = null; // mexer: o último ângulo do dedo
  let stirAcc = 0;
  let chantT = 0; // apertando o chantilly
  const memo = { on: false, flipped: false, peeked: false, t: 0, back: 0 }; // pedido de cabeça (v5.20)
  const taught = { pour: false, carry: false, mexer: false, chacoalhar: false, arco: false, bater: false, desenho: false, espremer: false, sorvete: false, manivela: false };
  // v5.30: desenhar na espuma (D), espremer o limão (sqT) e a colher de sorvete (K)
  let D = { on: false, drawing: false, choose: false, hit: new Set(), out: false };
  let sqT = 0;
  let sqLast = 0;
  let sqWarn = false;
  let K = null;
  const drinkIds = () => NOVAS.filter((k) => has(k));
  const touch = (window.matchMedia && matchMedia('(pointer: coarse)').matches) || 'ontouchstart' in window;
  let motionOK = false;

  const el = document.createElement('div');
  el.className = 'trip teastand';
  el.innerHTML = `<div class="te-stage ts-stage"><svg class="ts-svg" viewBox="0 0 300 300" preserveAspectRatio="xMidYMid meet">${CLIP_DEFS}
      <g class="ts-toldo"></g><g class="ts-bunting"></g><g class="ts-guest"></g><g class="ts-order"></g>
      <g class="ts-back"></g><g class="ts-counter"></g><g class="ts-deco"></g>
      <g class="ts-puddle"></g><g class="ts-cup" transform="translate(160 262)"></g><g class="ts-pour"></g><g class="ts-carry"></g><g class="ts-fx"></g></svg></div>
    <div class="te-side">
      <h2><span class="ts-name">☕ Barraca de chá</span> <span class="ts-stars">⭐ 0</span> <span class="ts-coins">🪙 0</span></h2>
      <div class="gw-steps ts-queue"></div>
      <p class="te-tip ts-tip"></p>
      <div class="ts-fsteps"></div>
      <div class="te-tabs ts-tabs"><button data-tab="cup">1. Copo</button><button data-tab="tea">2. Chá</button><button data-tab="extras">3. Extras</button></div>
      <div class="te-items ts-items"></div>
      <button class="ts-hold" aria-label="Segure para encher"></button>
      <div class="ts-lift"><button data-lift="1" aria-label="Segurar o lado esquerdo">✋</button>
        <div class="ts-level"><i></i><b></b></div><button data-lift="-1" aria-label="Segurar o lado direito">✋</button></div>
      <div class="te-btns"><button class="big-btn grey" data-x="out">🚪 Fechar</button><button class="big-btn grey ts-peek hidden" data-x="peek">👀 Espiar</button><button class="big-btn red ts-serve" data-x="serve">🫖 Encher!</button></div>
      <div class="ts-shop">
        <h2>🛍️ Lojinha <span class="ts-coins">🪙 0</span></h2>
        <div class="te-tabs"><button data-stab="deco">🎪 Barraca</button><button data-stab="ing">🍵 Ingredientes</button><button data-stab="drink">🍹 Receitas</button></div>
        <p class="te-tip ts-stip"></p>
        <div class="te-items ts-sitems"></div>
        <div class="te-btns"><button class="big-btn grey" data-x="sback">⬅️ Voltar</button></div>
      </div>
      <div class="ts-rec">
        <h2>✨ Minha receita</h2>
        <div class="te-tabs"><button data-rtab="cup">Copo</button><button data-rtab="base">Base</button><button data-rtab="cor">Cor</button><button data-rtab="tops">Coberturas</button><button data-rtab="nome">Nome</button></div>
        <p class="te-tip ts-rtip"></p>
        <div class="te-items ts-ritems"></div>
        <div class="te-btns"><button class="big-btn grey" data-x="rback">⬅️ Voltar</button><button class="big-btn red" data-x="rsave">💾 Guardar</button></div>
      </div>
    </div>
    <div class="trip-arrive ts-menu hidden"><div class="trip-arrive-card"><div class="ta-icon">☕</div><h2>Qual cardápio hoje?</h2>
      <div class="ts-menu-btns">
        <button class="ts-mbtn" data-menu="cha"><svg viewBox="-110 -104 220 112" aria-hidden="true"><g transform="translate(-62 0)">${cupSVG({ cup: 'xicara', tea: 'camomila', extras: [] }, false)}</g><g transform="translate(2 0)">${cupSVG({ cup: 'taca', tea: 'amora', extras: [] }, false)}</g><g transform="translate(68 0)">${cupSVG({ cup: 'copo', tea: 'mate', extras: ['gelo'] }, false)}</g></svg><b>☕ Chás da vó</b></button>
        <button class="ts-mbtn festa" data-menu="festa"><svg viewBox="-124 -146 248 152" aria-hidden="true"><g transform="translate(-92 0) scale(.85)">${canecaSVG({ kind: 'choco', spoons: 2, milk: 0.72, mix: 1, chant: 2, marsh: 2, canela: true }, { big: false })}</g><g transform="translate(-32 0) scale(.85)">${arcoSVG({ layers: [['camomila', 0.28], ['hortela', 0.56], ['amora', 0.84]].map(([t, lv]) => ({ tea: t, col: TEAS[t].col, lv, mix: 0 })) }, { big: false })}</g><g transform="translate(28 0) scale(.85)">${bolhaSVG({ kind: 'bolha', pearl: 'tapioca', scoops: 2, ice: 1, teaCol: TEAS.amora.col, teaLv: 0.45, milkLv: 0.85, shake: 1, lid: true, straw: 'rosa' }, { big: false })}</g><g transform="translate(90 0) scale(1.05)">${vitaCopoSVG({ fruits: { banana: 2, morango: 1, manga: 0 }, garnish: 'morango' })}</g></svg><b>🎉 Cardápio de festa</b></button>
      </div>
      <p class="ts-mmsg"></p>
      <div class="ts-menu-row"><button class="ts-mini" data-x="shop">🛍️ Lojinha <b class="ts-coins">🪙 0</b></button><button class="ts-mini" data-x="recipe">✨ <span class="ts-rlabel">Inventar receita</span></button><button class="ts-mini" data-x="mclose">🚪 Fechar</button></div></div></div>
    <div class="trip-arrive ts-end hidden"><div class="trip-arrive-card"><div class="ta-icon">☕</div><h2 class="ts-title"></h2><p class="ts-res"></p><div class="ts-gift"></div>
      <div class="ts-end-btns"><button class="big-btn grey" data-x="eshop">🛍️ Lojinha</button><button class="big-btn red" data-x="bye">Fechar a barraca</button></div></div></div>`;
  document.getElementById('app').appendChild(el);
  const $ = (s) => el.querySelector(s);
  // só no ?debug: para os testes lerem o pedido e o que ela montou
  if (window.__dbg) el.__peek = () => ({ order, make, phase, fi, queue, recipeAt, earned, coins: B.coins, memo: { ...memo }, P: P && { level: P.level, center: P.center, band: P.band, tilt: P.tilt, mix: P.mix, flow: P.flow, fast: P.fast, spill: P.spill } });

  // ---------- os enfeites da barraca (v5.24: bandeirinhas "CHÁ" e balcão de madeira, ou o que ela escolheu na lojinha) ----------
  const decoOn = (slot) => { const id = B.deco[slot]; return id && SHOP_BY[id] && SHOP_BY[id].slot === slot && has(id) ? id : null; };
  function renderDeco() {
    const toldo = decoOn('toldo');
    $('.ts-toldo').innerHTML = awningSVG(toldo);
    $('.ts-bunting').innerHTML = buntingSVG(decoOn('band'), !!decoOn('pisca'), toldo ? 12 : 0);
    $('.ts-counter').innerHTML = counterSVG(decoOn('balcao'));
    // a xícara gigante fica atrás do balcão, como uma placa (não confunde com o copo que ela está montando)
    $('.ts-back').innerHTML = decoOn('xicara') ? `<g transform="translate(50 274) scale(1.7)">${cupSVG({ cup: 'xicara', tea: 'amora', extras: [] }, false)}</g>` : '';
    $('.ts-deco').innerHTML = (decoOn('vasos') ? vasosSVG() : '') + (decoOn('placa') ? placaSVG(api.nome()) : '') + (decoOn('sino') ? sinoSVG() : '');
  }
  renderDeco();
  const showCoins = () => el.querySelectorAll('.ts-coins').forEach((x) => { x.textContent = `🪙 ${B.coins}`; });
  showCoins();

  const guest = () => GUESTS[queue[qi]];
  // o desenho das visitas (o Papai Noel vem do natal-art.js; as outras, do main.js)
  const visitArt = (id) => (id === 'noel' ? `<g transform="translate(70 70)">${noelPortraitSVG()}</g>` : (extra.find((x) => x.id === id) || {}).art || '');
  const say = (t, speakIt = false) => { $('.ts-tip').textContent = t; if (speakIt && api.speak) api.speak(t.replace(/^[^:]+: /, '')); };
  const isFesta = () => order && order.kind !== 'cha';
  function setNext(label, enabled, fn) {
    const b = $('.ts-serve');
    b.textContent = label;
    b.disabled = !enabled;
    onNext = fn;
  }

  function face(mood) {
    const g = $('.ts-guest');
    const set = (sel, on) => g.querySelectorAll(sel).forEach((n) => n.setAttribute('display', on ? 'inline' : 'none'));
    set('.sv-eo, .lc-eo', mood === 'o');
    set('.sv-eh, .lc-eh', mood === 'h');
    set('.sv-ec, .lc-ec', false);
    set('.sv-ms, .lc-ms', mood !== 'h');
    set('.sv-mo, .lc-mo', mood === 'h');
  }

  // ---------- o pedido (em desenhos) ----------
  const TAIL = (col) => p('M136 104 L112 116 L144 92 Z', col);
  function drawBubble() {
    let s = `${r(128, 44, 164, 88, '#FFFFFF', 20, 'stroke="#E8DCCF" stroke-width="2"')}${TAIL('#FFFFFF')}`;
    if (order.kind === 'cha') {
      s += `<g transform="translate(160 118) scale(.62)">${cupSVG({ cup: order.cup, tea: null, extras: [] }, false)}</g>`;
      const icons = [{ t: TEAS[order.tea].icon }, ...EX_ORDER.filter((k) => order.extras.includes(k)).map((k) => (EXTRAS[k].art ? { a: EXTRAS[k].art } : { t: EXTRAS[k].icon }))];
      const gap = icons.length > 3 ? 27 : 30;
      icons.forEach((ic, i) => { const x = 198 + i * gap; s += ic.a ? ic.a(x, 92, 1.05) : `<text x="${x}" y="${100}" font-size="24" text-anchor="middle">${ic.t}</text>`; });
      if (!order.extras.length) s += `<text x="222" y="96" font-size="13" fill="#9A8A80" font-weight="700">sem nada</text>`;
      if (order.leva) s += `<text x="270" y="126" font-size="18" text-anchor="middle">🛎️</text>`;
    } else if (order.kind === 'minha') {
      // v5.24: a receita dela (o copo pronto e, do lado, a base, a cor mágica e as coberturas)
      s += `<g transform="translate(160 122) scale(.56)">${cupSVG(minhaCup(order), false)}</g>`;
      const cells = [(x, y) => `<text x="${x}" y="${y + 8}" font-size="21" text-anchor="middle">${baseIcon(order.base)}</text>`,
        (x, y) => (order.magic ? `<g transform="translate(${x} ${y})">${magicSwatch(order.magic)}</g>` : `<text x="${x}" y="${y + 4}" font-size="10" text-anchor="middle" fill="#9A8A80" font-weight="700">sem cor</text>`),
        ...order.tops.map((t) => (x, y) => topCell(t, x, y))];
      if (!order.tops.length) cells.push((x, y) => `<text x="${x}" y="${y + 4}" font-size="10" text-anchor="middle" fill="#9A8A80" font-weight="700">sem nada</text>`);
      cells.forEach((fn, i) => { s += fn([204, 240, 274][i % 3], i < 3 ? 76 : 110); });
      if (order.leva) s += `<text x="286" y="52" font-size="17" text-anchor="middle">🛎️</text>`;
    } else {
      s += festaBubble(order, TEAS);
      if (order.leva) s += `<text x="286" y="52" font-size="17" text-anchor="middle">🛎️</text>`;
    }
    $('.ts-order').innerHTML = s;
  }
  function renderGuest() {
    const id = queue[qi];
    const art = GUESTS[id].family ? `<g transform="translate(70 262) scale(.62)">${api.portrait(id)}</g>` : visitArt(id);
    $('.ts-guest').innerHTML = `<g class="ts-in">${art}</g>`;
    face('o');
    drawBubble();
    el.querySelectorAll('.ts-queue i').forEach((i, k) => { i.classList.toggle('ok', k < qi); i.classList.toggle('now', k === qi); });
  }
  // pedido de cabeça: a partir do 3º cliente do cardápio de festa, o cartão vira (ela pode espiar quando quiser)
  function flipCard() {
    if (!memo.on || busy || phase === 'carry') return;
    memo.flipped = true;
    $('.ts-order').innerHTML = cardBackSVG() + TAIL('#FFE3EC');
    $('.ts-peek').classList.remove('hidden');
    api.play('page');
    say('Lembra do pedido? 🤔 Se esquecer, toque em 👀 Espiar.');
  }
  function peek() {
    if (!memo.flipped || busy) return;
    memo.peeked = true;
    api.play('tap');
    drawBubble();
    clearTimeout(memo.back);
    const g0 = gen;
    memo.back = setTimeout(() => { if (g0 === gen && memo.flipped && !busy) $('.ts-order').innerHTML = cardBackSVG() + TAIL('#FFE3EC'); }, 3000);
  }
  function memoOff() {
    clearTimeout(memo.t);
    clearTimeout(memo.back);
    memo.flipped = false;
    $('.ts-peek').classList.add('hidden');
  }

  // ---------- montar (chás da vó) ----------
  function renderCup() {
    $('.ts-cup').innerHTML = `<g transform="scale(1.35)">${cupSVG(make)}</g>`;
    if (phase === 'make') $('.ts-serve').disabled = !(make.cup && make.tea);
  }

  function renderItems() {
    el.querySelectorAll('.ts-tabs button').forEach((b) => b.classList.toggle('on', b.dataset.tab === tab));
    let h = '';
    if (tab === 'cup') h = Object.entries(CUPS).filter(([id]) => avail(CUPS, id)).map(([id, cu]) => `<button class="te-it ${make.cup === id ? 'on' : ''}" data-cup="${id}">${cupIcon(id, make.tea)}<small>${cu.name}</small></button>`).join('');
    else if (tab === 'tea') h = Object.entries(TEAS).filter(([id]) => avail(TEAS, id)).map(([id, t]) => `<button class="te-it ${make.tea === id ? 'on' : ''}" data-tea="${id}"><span class="gw-emo">${t.icon}</span><small>${t.name}</small></button>`).join('');
    else h = Object.entries(EXTRAS).filter(([id]) => avail(EXTRAS, id)).map(([id, x]) => `<button class="te-it ${make.extras.includes(id) ? 'on' : ''}" data-ex="${id}">${x.art ? sv(x.art(0, 0, 1.1)) : `<span class="gw-emo">${x.icon}</span>`}<small>${x.name}</small></button>`).join('');
    $('.ts-items').innerHTML = h;
    el.querySelectorAll('[data-cup]').forEach((b) => b.addEventListener('click', () => { if (busy) return; api.play('pop'); make.cup = b.dataset.cup; renderCup(); tab = 'tea'; renderItems(); }));
    el.querySelectorAll('[data-tea]').forEach((b) => b.addEventListener('click', () => {
      if (busy) return;
      api.play('bubble');
      make.tea = b.dataset.tea;
      if (!make.cup) make.cup = 'xicara';
      renderCup();
      tab = 'extras';
      renderItems();
    }));
    el.querySelectorAll('[data-ex]').forEach((b) => b.addEventListener('click', () => {
      if (busy) return;
      api.play('pop');
      const k = b.dataset.ex;
      make.extras = make.extras.includes(k) ? make.extras.filter((x) => x !== k) : [...make.extras, k];
      renderCup();
      renderItems();
    }));
  }

  // ---------- a fila ----------
  function start(m) {
    mode = m;
    // a família (quem a rádio chamou vem primeiro) e, no fim, às vezes uma visita
    queue = shuffle(Object.keys(GUESTS).filter((id) => GUESTS[id].family));
    if (api.first && queue.includes(api.first)) queue.unshift(...queue.splice(queue.indexOf(api.first), 1));
    const pool = extra.filter((x) => mode === 'festa' || GUESTS[x.id].orders.length);
    // v5.24: de 20 a 24/12 o Papai Noel vem no lugar da visita (até ser servido naquele dia)
    visit = api.noel ? { id: 'noel' } : pool.length ? pickOne(pool) : null;
    if (visit) queue.push(visit.id);
    if (window.__dbg && window.__dbg.teaQueue) queue = window.__dbg.teaQueue.filter((id) => GUESTS[id]); // só no ?debug: a fila do teste
    // v5.24: às vezes alguém da família pede a receita dela (nunca o primeiro da fila)
    recipeAt = validRecipe(B.recipe) && Math.random() < 0.6 ? 1 + Math.floor(Math.random() * 3) : -1;
    if (window.__dbg && window.__dbg.teaRecipeAt != null) recipeAt = window.__dbg.teaRecipeAt;
    $('.ts-queue').innerHTML = queue.map((id, i) => `<i data-q="${i}"></i>`).join('');
    $('.ts-name').textContent = mode === 'festa' ? '🎉 Cardápio de festa' : '☕ Barraca de chá';
    el.classList.toggle('ts-mode-festa', mode === 'festa');
    $('.ts-menu').classList.add('hidden');
    nextGuest();
  }

  function nextGuest() {
    if (qi >= queue.length) { finish(); return; }
    gen += 1;
    const G = guest();
    const gid = queue[qi];
    let fo = null;
    if (qi === recipeAt && validRecipe(B.recipe)) fo = recipeOrder();
    else if (mode === 'festa' || !G.orders.length) fo = festaOrder(gid, teaIds(), mode === 'festa' ? drinkIds() : []); // o Papai Noel pede chocolate quente nos dois cardápios
    order = fo || { kind: 'cha', ...pickOne(G.orders) };
    if (order.kind === 'cha') spice(order, gid);
    if (order.kind === 'bolha') order.teaCol = TEAS[order.tea].col;
    // às vezes o cliente pede para levar até ele (nunca o primeiro da rodada, no máximo 2 por rodada); o Papai Noel sempre leva
    order.leva = !!G.always || (!!G.leva && qi > 0 && levas < 2 && Math.random() < 0.4);
    if (order.leva && !G.always) levas += 1;
    make = order.kind === 'cha' ? { kind: 'cha', cup: null, tea: null, extras: [] } : order.kind === 'minha' ? { kind: 'minha', cup: null, base: null, magic: undefined, tops: [], level: 0 } : emptyMake(order);
    tab = 'cup';
    fi = 0;
    F = {};
    stirAcc = 0;
    D = { on: false, drawing: false, choose: false, hit: new Set(), out: false };
    clearInterval(sqT);
    sqWarn = false;
    K = null;
    el.classList.toggle('ts-festa', order.kind !== 'cha');
    $('.ts-guest').removeAttribute('transform');
    $('.ts-order').removeAttribute('display');
    $('.ts-cup').removeAttribute('display');
    $('.ts-cup').setAttribute('transform', 'translate(160 262)');
    ['.ts-pour', '.ts-carry', '.ts-puddle', '.ts-fsteps'].forEach((k) => { $(k).innerHTML = ''; });
    memoOff();
    memo.on = mode === 'festa' && qi >= 2;
    memo.peeked = false;
    renderGuest();
    if (order.kind === 'cha') {
      phase = 'make';
      setNext('🫖 Encher!', false, startPour);
      renderCup();
      renderItems();
    } else {
      phase = 'step';
      fRender();
    }
    const said = order.kind === 'cha' ? orderText(order) : order.kind === 'minha' ? `Eu quero a receita da ${api.nome()}: ${recipeArt(order.name)} ${recipeName(order.name, api.nome())}` : festaText(order, TEAS);
    // chá novo da lojinha no pedido: sem as falas que dizem o chá de sempre ("One mint tea", "Chá de amora pra Amora")
    const his = (order.kind !== 'cha' && G.hiF) || G.hi;
    let hiOk = order.newTea ? his.filter((h) => !/mint tea|chá de/i.test(h)) : his;
    if (NOVAS.includes(order.kind)) hiOk = hiOk.filter((h) => !/chá|tea|rainbow/i.test(h)); // v5.30: pedindo uma bebida nova, sem as falas do chá
    say(`${G.name}: ${pickOne(hiOk.length ? hiOk : his)}${said.replace(/^u/, 'U')}, por favor!${order.leva ? ` ${G.leva}` : ''}`, true);
    api.play('ring');
    if (memo.on) { const g0 = gen; memo.t = setTimeout(() => { if (g0 === gen) flipCard(); }, 6500); }
  }

  // v5.24: o que ela comprou na lojinha aparece nos pedidos de chá (gato não ganha doce)
  function spice(o, gid) {
    const newTeas = Object.keys(TEAS).filter((id) => TEAS[id].shop && has(id));
    if (newTeas.length && Math.random() < 0.35) { o.tea = pickOne(newTeas); o.newTea = true; }
    const newCups = Object.keys(CUPS).filter((id) => CUPS[id].shop && has(id));
    if (newCups.length && Math.random() < 0.3) o.cup = pickOne(newCups);
    const sweets = Object.keys(EXTRAS).filter((id) => EXTRAS[id].shop && has(id));
    if (sweets.length && !CATS_IDS.includes(gid) && Math.random() < 0.3) o.extras = [...o.extras, pickOne(sweets)];
  }
  // a receita dela como pedido (se algo da lojinha não está mais liberado, troca pelo básico)
  function recipeOrder() {
    const rc = B.recipe;
    return { kind: 'minha', cup: avail(CUPS, rc.cup) ? rc.cup : 'xicara', base: rc.base === 'leite' || rc.base === 'choco' || avail(TEAS, rc.base) ? rc.base : 'leite',
      magic: rc.magic && MAGIC[rc.magic] ? rc.magic : null, tops: rc.tops.filter((t) => TOPS[t] && (!TOPS[t].shop || has(t))).slice(0, 3), name: rc.name };
  }

  // ---------- encher sem derramar (o bule ou a jarra de leite) ----------
  const POUR = { taca: 0.42, xicara: 0.34, copo: 0.26, rena: 0.34, estrela: 0.3 }; // quanto sobe por segundo (a taça enche rápido, o copo alto devagar)
  const gy = (v) => 250 - 110 * v; // o medidor do lado do copo
  // o: { col, from, center, rate, pot: 'bule' | 'jarra' | 'liqui' (bater: sem bule, o liquidificador treme), draw(lv, P), done({ level, inBand, spill, mix }), tip,
  //      ctl: 'tilt' (v5.21: arrastar para inclinar o bule; rápido demais mistura com a camada de baixo), under: [{ from, to, col }] (camadas no medidor),
  //      holdLabel, overMsg }
  const LV = (t) => 10 + 66 * t; // a alavanca de inclinar o bule
  function pourStart(o) {
    phase = 'pour';
    const k = qi;
    const tilt = o.ctl === 'tilt';
    P = { ...o, level: o.from || 0, spill: 0, flow: 0, ang: 0, holding: false, spilled: false, started: false, last: 0,
      tilt: 0, y0: null, mix: 0, warnMix: false, fast: Math.max(0.4, 0.62 - 0.04 * k),
      rate: o.rate * (1 + 0.08 * k), lag: 0.18 + 0.025 * k, band: Math.max(0.1, 0.24 - 0.035 * k), spout: o.pot === 'jarra' ? JUG_SPOUT : SPOUT };
    el.classList.add('ts-pouring');
    el.classList.toggle('ts-tilt', tilt);
    $('.ts-order').setAttribute('display', 'none');
    const lo = P.center - P.band / 2;
    const hi = Math.min(1, P.center + P.band / 2);
    const potArt = o.pot === 'jarra' ? jugSVG() : o.pot === 'liqui' ? '' : teapotSVG();
    $('.ts-pour').innerHTML = r(264, 138, 20, 114, '#FFFFFF', 10, 'stroke="#E3D7CC" stroke-width="2"')
      + `<rect class="ts-gfill" x="267" y="250" width="14" height="0" rx="6" fill="${o.col}" opacity=".9" stroke="${{ [MILK]: '#E3D7CC', [WATER]: '#A9CDE0', [FOAM]: '#D9C2A6' }[o.col] || 'none'}"/>`
      + (o.under || []).map((u) => r(267, gy(u.to).toFixed(1), 14, (gy(u.from) - gy(u.to)).toFixed(1), u.col, 3, 'opacity=".9"')).join('')
      + r(262, gy(hi), 24, gy(lo) - gy(hi), '#FFD23F', 4, 'opacity=".45" stroke="#E5B400" stroke-width="2"')
      + `<text x="252" y="${(gy(P.center) + 5).toFixed(1)}" font-size="13" text-anchor="middle">⭐</text>`
      + `<path class="ts-stream" d="" fill="none" stroke="${o.col}" stroke-linecap="round" opacity=".9"/>`
      + `<g class="ts-pot" transform="translate(246 92)">${potArt}</g>`;
    if (tilt) {
      // a alavanca: arrastar para baixo inclina o bule (verde = devagarinho, vermelho = rápido demais)
      $('.ts-hold').innerHTML = `<svg class="tf-lever" viewBox="0 0 210 86" aria-hidden="true"><g class="tf-lpot" transform="translate(62 48) scale(.9)">${teapotSVG()}</g>`
        + r(150, 8, 24, 70, '#FFFFFF', 12, 'stroke="#E3D7CC" stroke-width="2"')
        + r(152, LV(0.08).toFixed(1), 20, (LV(P.fast) - LV(0.08)).toFixed(1), '#7FC8A9', 4, 'opacity=".8"')
        + r(152, LV(P.fast).toFixed(1), 20, (LV(1) - LV(P.fast)).toFixed(1), '#FF8A80', 4, 'opacity=".8"')
        + `<text x="192" y="${(LV((0.08 + P.fast) / 2) + 6).toFixed(1)}" font-size="16" text-anchor="middle">🐢</text>`
        + `<text x="192" y="${(LV((P.fast + 1) / 2) + 6).toFixed(1)}" font-size="16" text-anchor="middle">🌀</text>`
        + `<circle class="tf-knob" cx="162" cy="${LV(0)}" r="11" fill="#E5414F" stroke="#FFFFFF" stroke-width="3"/></svg><small>Arraste para baixo, devagarinho</small>`;
    } else {
      const icon = o.holdIcon ? o.holdIcon : o.pot === 'liqui' ? `<svg viewBox="-36 -134 76 138" aria-hidden="true">${liquiSVG(make)}</svg>`
        : `<svg viewBox="${o.pot === 'jarra' ? '-40 -36 80 70' : '-58 -36 108 70'}" aria-hidden="true">${potArt}</svg>`;
      $('.ts-hold').innerHTML = `${icon}<small>${o.holdLabel || 'Segure para encher'}</small>`;
    }
    setNext('✅ Pronto!', false, donePour);
    say(o.tip || (taught.pour ? 'Agora encha até a faixa dourada! 🫖' : 'Segure o bule para encher e solte quando o chá chegar na faixa dourada! ✨ Cuidado: depois de soltar, ainda cai um pouquinho.'));
    taught.pour = true;
    api.play('pop');
    drawPour();
    P.raf = requestAnimationFrame(pourTick);
  }
  function drawPour() {
    const lv = P.level;
    const K = scaleOf(make.cup);
    $('.ts-cup').innerHTML = `<g transform="scale(${K})">${P.draw(lv, P)}</g>`;
    $('.ts-gfill').setAttribute('y', gy(lv).toFixed(1));
    $('.ts-gfill').setAttribute('height', (110 * lv).toFixed(1));
    if (P.ctl === 'tilt') {
      const kn = $('.tf-knob');
      if (kn) kn.setAttribute('cy', LV(P.tilt).toFixed(1));
      const lp = $('.tf-lpot');
      if (lp) lp.setAttribute('transform', `translate(62 48) rotate(${P.ang.toFixed(1)}) scale(.9)`);
    }
    // batendo: o liquidificador treme (não tem bule nem fio)
    if (P.pot === 'liqui') {
      const j = P.flow > 0.05 ? (Math.random() - 0.5) * 3.2 * P.flow : 0;
      $('.ts-cup').setAttribute('transform', `translate(${(160 + j).toFixed(1)} 262)`);
      return;
    }
    $('.ts-pot').setAttribute('transform', `translate(246 92) rotate(${P.ang.toFixed(1)})`);
    const IN = INN[make.cup];
    // o fio que sai do bico
    const st = $('.ts-stream');
    if (P.flow > 0.03) {
      const a = (P.ang * Math.PI) / 180;
      const tx = 246 + P.spout[0] * Math.cos(a) - P.spout[1] * Math.sin(a);
      const ty = 92 + P.spout[0] * Math.sin(a) + P.spout[1] * Math.cos(a);
      const ey = IN.opaque ? 262 + K * (IN.top + 2) : 262 + K * levelY(make.cup, lv);
      st.setAttribute('d', `M${tx.toFixed(1)} ${ty.toFixed(1)} Q${(tx - 10).toFixed(1)} ${(ty + 4).toFixed(1)} 163 ${ey.toFixed(1)}`);
      st.setAttribute('stroke-width', (1.5 + 4 * P.flow).toFixed(1));
    } else st.setAttribute('d', '');
    // derramou: a poça no pires e na bancada
    if (P.spill > 0) {
      const k = Math.min(1, P.spill / 0.4);
      $('.ts-puddle').innerHTML = e(166, 264, (24 + 60 * k).toFixed(1), (4 + 5 * k).toFixed(1), P.col, `opacity=".75" ${P.col === MILK ? 'stroke="#E3D7CC" stroke-width="1"' : ''}`)
        + (P.flow > 0.1 ? line(`M${160 + K * (IN.w + 3)} ${262 + K * IN.top} q4 30 2 ${-K * IN.top - 4}`, P.col, 3, 'opacity=".85"') : '');
    }
  }
  function pourTick(now) {
    if (phase !== 'pour' || !P) return;
    const dt = Math.min(0.05, (now - (P.last || now)) / 1000);
    P.last = now;
    if (P.ctl === 'tilt') {
      // arrastando: quanto mais inclina, mais rápido sai
      const want = P.tilt > 0.08 ? P.tilt : 0;
      P.ang += (-62 * want - P.ang) * Math.min(1, dt * 10);
      P.flow += (want - P.flow) * Math.min(1, dt * (want > P.flow ? 10 : 1 / P.lag));
      if (!want && P.flow < 0.02) P.flow = 0;
      // rápido demais: a cor nova se mistura com a de baixo
      if (P.flow > P.fast && (P.from || 0) > 0.02) {
        P.mix = Math.min(1, P.mix + (P.flow - P.fast) * dt * 3.2);
        if (!P.warnMix && P.mix > 0.06) { P.warnMix = true; api.play('bubble'); say('Devagarinho! 🐢 Rápido demais, as cores se misturam! 🌀'); }
      }
    } else {
      P.ang += ((P.holding ? -42 : 0) - P.ang) * Math.min(1, dt * 9);
      const want = P.holding && P.ang < -28 ? 1 : 0;
      // segurando, vem logo; soltando, ainda escorre um pouquinho (como bule de verdade)
      P.flow += (want - P.flow) * Math.min(1, dt * (want ? 14 : 1 / P.lag));
      if (!want && P.flow < 0.02) P.flow = 0;
    }
    if (P.flow > 0) {
      P.level += P.flow * P.rate * dt;
      if (P.level > 1) {
        P.spill += P.level - 1;
        P.level = 1;
        if (!P.spilled) { P.spilled = true; api.play('splash'); say(P.overMsg || 'Ops! Derramou! 😅 Tudo bem: toque em ✅ Pronto.'); }
      }
    }
    drawPour();
    $('.ts-serve').disabled = P.level < Math.min(0.99, (P.from || 0) + 0.12);
    P.raf = requestAnimationFrame(pourTick);
  }
  function holdOn(ev) {
    if (phase !== 'pour' || !P) return;
    if (ev && ev.cancelable) ev.preventDefault();
    P.holding = true;
    // inclinar: o dedo que desce a partir de onde tocou (no teclado, a barra de espaço inclina devagarinho)
    if (P.ctl === 'tilt') { if (ev && ev.clientY != null) { P.y0 = ev.clientY; P.tilt = 0; } else P.tilt = 0.35; }
    if (!P.started) { P.started = true; api.play('bubble'); }
  }
  function holdOff() { if (P) { P.holding = false; P.y0 = null; if (P.ctl === 'tilt') P.tilt = 0; } }
  const tiltMove = (ev) => { if (P && P.ctl === 'tilt' && P.y0 != null) P.tilt = clamp((ev.clientY - P.y0) / 80, 0, 1); };
  function donePour() {
    if (phase !== 'pour' || !P || P.level < Math.min(0.99, (P.from || 0) + 0.12)) return;
    cancelAnimationFrame(P.raf);
    P.holding = false;
    phase = 'done';
    const res = { level: P.level, inBand: Math.abs(P.level - P.center) <= P.band / 2, spill: P.spill, mix: P.mix || 0 };
    el.classList.remove('ts-pouring', 'ts-tilt');
    $('.ts-cup').setAttribute('transform', 'translate(160 262)');
    $('.ts-pour').innerHTML = '';
    $('.ts-order').removeAttribute('display');
    api.play(res.inBand && res.spill < 0.02 ? 'coin' : 'tap');
    P.done(res);
  }
  // chás da vó: montou, agora enche
  function startPour() {
    if (busy || !make.cup || !make.tea) return;
    pourStart({ col: TEAS[make.tea].col, from: 0, center: BAND, rate: POUR[make.cup], pot: 'bule', draw: (lv) => cupSVG(make, true, lv),
      done: (res) => {
        make.level = res.level;
        const bonus = { pour: res.inBand && res.spill < 0.02, spilled: res.spill >= 0.02 };
        if (order.leva) startCarry(bonus);
        else serve(bonus);
      } });
  }

  // ---------- cardápio de festa: o passo a passo (v5.20) ----------
  const drawArt = (m, opts = {}) => (m.kind === 'minha' ? cupSVG(minhaCup(m), opts.big !== false) : drinkSVG(m, opts));
  const drawMake = (opts = {}) => { $('.ts-cup').innerHTML = `<g transform="scale(${scaleOf(make.cup)})">${drawArt(make, opts)}</g>`; };
  const items = (h) => { $('.ts-items').innerHTML = h; };
  const on = (sel, ev, fn) => el.querySelectorAll(sel).forEach((b) => b.addEventListener(ev, (x) => { if (!busy && phase === 'step') fn(b, x); }));
  const btn = (f, icon, label, extra2 = '', cls = '') => `<button class="te-it ${cls}" data-f="${f}">${icon.startsWith('<') ? icon : `<span class="gw-emo">${icon}</span>`}<small>${label}</small>${extra2}</button>`;
  const ico = (svg, vb) => `<svg viewBox="${vb}" aria-hidden="true">${svg}</svg>`;
  const marshIco = ico(r(-9, -7, 18, 14, '#FFFFFF', 5, 'stroke="#EFC3D3" stroke-width="1.6"') + r(-9, 1, 18, 6, '#FFD3E2', 3), '-16 -16 32 32');
  const chantIco = ico(e(0, 8, 13, 5, '#FFFFFF', 'stroke="#D9CCBE" stroke-width="1.2"') + e(0, 2, 10, 4.6, '#FFFFFF', 'stroke="#D9CCBE" stroke-width="1.2"') + e(0, -4, 7, 4, '#FFFFFF', 'stroke="#D9CCBE" stroke-width="1.2"') + p('M-3 -6 Q0 -14 3 -6 Z', '#FFFFFF', 'stroke="#D9CCBE" stroke-width="1.2"'), '-16 -16 32 32');
  const canelaIco = ico(`<g transform="rotate(-30)">${r(-12, -4, 24, 8, '#A0522D', 4, 'stroke="#6E3415" stroke-width="1.2"')}${line('M-9 0 L9 0', '#6E3415', 1.2)}</g>`, '-16 -16 32 32');
  const pearlIco = (id) => { const Q = PEARLS[id]; return ico([[-6, 4], [6, 4], [0, -5]].map(([x, y]) => c(x, y, 6, Q.col) + c(x - 2, y - 2, 1.8, Q.hi)).join(''), '-16 -16 32 32'); };
  const strawIco = (id) => ico(`<g transform="rotate(14)">${r(-4, -15, 8, 30, STRAWS[id].col, 3)}${line('M-1.5 -12 L-1.5 12', '#FFFFFF', 1.6, 'opacity=".5"')}</g>`, '-16 -16 32 32');

  function chips() {
    $('.ts-fsteps').innerHTML = STEPS[order.kind].map((x, i) => `<i class="${i < fi ? 'ok' : i === fi ? 'now' : ''}"><span>${x.icon}</span>${x.name}</i>`).join('');
  }
  function fRender() {
    const steps = STEPS[order.kind];
    chips();
    const id = steps[fi].id;
    if (id !== 'leite' && !(id === 'cha' && phase === 'pour')) drawMake({ spoon: id === 'mexer', juicer: order.kind === 'limo' && id === 'limoes' });
    STEP[order.kind][id]();
  }
  function goStep(n, tip = '') {
    fi = n;
    phase = 'step';
    if (tip) say(tip);
    fRender();
  }
  const STEP = {
    choco: {
      choc() {
        items(`${btn('spoon', '🥄', '+1 colher', `<em>${make.spoons}</em>`)}${btn('undo', '↩️', 'Tirar')}`);
        on('[data-f="spoon"]', 'click', () => { if (make.spoons >= 5) return; make.spoons += 1; api.play('pop'); fRender(); });
        on('[data-f="undo"]', 'click', () => { if (!make.spoons) return; make.spoons -= 1; api.play('tap'); fRender(); });
        setNext('Próximo ➡️', make.spoons > 0, () => goStep(1));
      },
      leite() {
        if (phase === 'pour') return;
        pourStart({ col: MILK, from: 0, center: BANDS.leite, rate: 0.34, pot: 'jarra', draw: (lv) => canecaSVG(make, { lv }),
          tip: 'Segure a jarra para pôr o leite até a faixa dourada! 🥛',
          done: (res) => { make.milk = res.level; F.milk = res; goStep(2, taught.mexer ? 'Agora mexa! 🥄' : 'Agora mexa: faça rodinhas com o dedo na roda até o chocolate ficar todo igual! 🥄'); taught.mexer = true; } });
      },
      mexer() {
        const pct = Math.round(make.mix * 100);
        items(`<div class="tf-pad"><svg viewBox="-60 -60 120 120"><circle r="52" fill="#FFF6EC" stroke="#F3C9A8" stroke-width="3"/>
          <circle r="31" fill="none" stroke="#E8D2BC" stroke-width="2" stroke-dasharray="3 6"/>
          <circle class="tf-ring" r="52" fill="none" stroke="#7FC8A9" stroke-width="7" stroke-linecap="round" pathLength="100" stroke-dasharray="${pct} 100" transform="rotate(-90)"/>
          <text class="tf-spoon" y="9" font-size="26" text-anchor="middle">🥄</text></svg><small>Faça rodinhas com o dedo! 🔄</small></div>`);
        stirAt = null;
        const pad = $('.tf-pad svg');
        const need = Math.PI * 2 * Math.min(4, 2 + 0.4 * qi);
        const ang = (ev) => { const b = pad.getBoundingClientRect(); const x = ev.clientX - (b.left + b.width / 2); const y = ev.clientY - (b.top + b.height / 2); return Math.hypot(x, y) < b.width * 0.1 ? null : Math.atan2(y, x); };
        pad.addEventListener('pointerdown', (ev) => { if (phase !== 'step') return; if (ev.cancelable) ev.preventDefault(); stirAt = ang(ev); });
        pad.addEventListener('pointermove', (ev) => {
          if (stirAt === null || phase !== 'step') return;
          const a = ang(ev);
          if (a === null) return;
          let d = a - stirAt;
          if (d > Math.PI) d -= Math.PI * 2;
          if (d < -Math.PI) d += Math.PI * 2;
          stirAt = a;
          const was = make.mix;
          stirAcc += Math.abs(d);
          make.stir = (make.stir + (d * 180) / Math.PI) % 360;
          make.mix = Math.min(1, stirAcc / need);
          const ring = $('.tf-ring');
          if (ring) ring.setAttribute('stroke-dasharray', `${Math.round(make.mix * 100)} 100`);
          const sp = $('.tf-spoon');
          if (sp) sp.setAttribute('transform', `rotate(${make.stir.toFixed(0)})`);
          drawMake({ spoon: true });
          $('.ts-serve').disabled = make.mix < 0.25;
          if (Math.floor(was * 4) !== Math.floor(make.mix * 4) && make.mix < 1) api.play('bubble');
          if (was < 1 && make.mix >= 1) { api.play('sparkle'); say('Mexido no capricho! ✨ Agora a cobertura.'); }
        });
        setNext('Próximo ➡️', make.mix >= 0.25, () => { stirAt = null; goStep(3, 'Agora a cobertura! 🍦 Segure o chantilly e solte quando tiver os andares do pedido.'); });
      },
      cobertura() {
        items(`${btn('chant', chantIco, 'Segure: chantilly', `<em>${make.chant}</em>`, 'tf-holdbtn')}${btn('marsh', marshIco, 'Marshmallow', `<em>${make.marsh}</em>`)}`
          + `${btn('canela', canelaIco, 'Canela', '', make.canela ? 'on' : '')}${btn('mel', '🍯', 'Mel', '', make.mel ? 'on' : '')}${btn('reset', '↩️', 'Recomeçar')}`);
        const T = Math.max(0.36, 0.62 - 0.04 * qi) * 1000;
        on('[data-f="chant"]', 'pointerdown', (b, ev) => {
          if (ev.cancelable) ev.preventDefault();
          clearInterval(chantT);
          const add = () => {
            if (make.chant >= 4 || phase !== 'step') { clearInterval(chantT); return; }
            make.chant += 1;
            api.play('puff');
            b.querySelector('em').textContent = make.chant;
            drawMake();
          };
          add();
          chantT = setInterval(add, T);
        });
        on('[data-f="chant"]', 'contextmenu', (b, ev) => ev.preventDefault());
        on('[data-f="marsh"]', 'click', () => { if (make.marsh >= 5) return; make.marsh += 1; api.play('pop'); fRender(); });
        on('[data-f="canela"]', 'click', () => { make.canela = !make.canela; api.play('sparkle'); fRender(); });
        on('[data-f="mel"]', 'click', () => { make.mel = !make.mel; api.play('bubble'); fRender(); });
        on('[data-f="reset"]', 'click', () => { make.chant = 0; make.marsh = 0; make.canela = false; make.mel = false; api.play('tap'); fRender(); });
        setNext('✅ Pronto!', true, festaDone);
      },
    },
    bolha: {
      bolinhas() {
        items(Object.keys(PEARLS).map((id) => `<button class="te-it ${make.pearl === id ? 'on' : ''}" data-pearl="${id}">${pearlIco(id)}<small>${PEARLS[id].name}</small></button>`).join('')
          + `${btn('scoop', '🥄', '+1 colher', `<em>${make.scoops}</em>`, make.pearl ? '' : 'off')}${btn('ice', '🧊', '+1 gelo', `<em>${make.ice}</em>`)}${btn('reset', '↩️', 'Recomeçar')}`);
        on('[data-pearl]', 'click', (b) => { make.pearl = b.dataset.pearl; api.play('pop'); fRender(); });
        on('[data-f="scoop"]', 'click', () => {
          if (!make.pearl) { say('Primeiro escolha a cor das bolinhas! ⚫🍓🥭'); api.play('nope'); return; }
          if (make.scoops >= 4) return;
          make.scoops += 1;
          api.play('bubble');
          fRender();
        });
        on('[data-f="ice"]', 'click', () => { if (make.ice >= 4) return; make.ice += 1; api.play('click'); fRender(); });
        on('[data-f="reset"]', 'click', () => { make.pearl = null; make.scoops = 0; make.ice = 0; api.play('tap'); fRender(); });
        setNext('Próximo ➡️', !!make.pearl && make.scoops > 0, () => goStep(1, 'Qual é o chá? 🍵'));
      },
      cha() {
        if (phase === 'pour') return;
        items(Object.entries(TEAS).filter(([id]) => avail(TEAS, id)).map(([id, t]) => `<button class="te-it" data-tea2="${id}"><span class="gw-emo">${t.icon}</span><small>${t.name}</small></button>`).join(''));
        on('[data-tea2]', 'click', (b) => {
          make.tea = b.dataset.tea2;
          make.teaCol = TEAS[make.tea].col;
          api.play('bubble');
          pourStart({ col: make.teaCol, from: 0, center: BANDS.chaBolha, rate: 0.3, pot: 'bule', draw: (lv) => bolhaSVG(make, { tLv: lv }),
            tip: 'Encha de chá só até a faixa dourada do meio! 🍵 (o resto é leite)',
            done: (res) => { make.teaLv = res.level; F.tea = res; goStep(2); } });
        });
        setNext('Próximo ➡️', false, null);
      },
      leite() {
        if (phase === 'pour') return;
        const toShake = (tip) => {
          make.lid = true;
          api.play('click');
          goStep(3, tip || (taught.chacoalhar ? 'Tampa! Agora chacoalhe! 🌀' : '📱 Tampa no copo! Agora chacoalhe o celular (ou arraste o copo pra lá e pra cá) até misturar tudo! 🌀'));
          taught.chacoalhar = true;
        };
        // encheu o copo todo de chá: não cabe leite, vai direto chacoalhar
        if (make.teaLv >= 0.95) { F.milk = { level: make.teaLv, inBand: false, spill: 0 }; make.milkLv = make.teaLv; toShake('O copo já está cheinho de chá! Sem leite hoje. 😄 Tampa e chacoalhe! 🌀'); return; }
        pourStart({ col: MILK, from: make.teaLv, center: BANDS.leiteBolha, rate: 0.26, pot: 'jarra', draw: (lv) => bolhaSVG(make, { mLv: lv }),
          tip: 'Agora o leite, até a faixa dourada lá de cima! 🥛',
          done: (res) => { make.milkLv = res.level; F.milk = res; toShake(); } });
      },
      chacoalhar() {
        const pct = Math.round(make.shake * 100);
        items(`<div class="tf-shake"><div class="tf-bar"><i style="width:${pct}%"></i></div><small>🌀 Chacoalhe o celular ou arraste o copo pra lá e pra cá!</small></div>`
          + `<div class="tf-straws ${make.shake >= 0.5 ? '' : 'hidden'}"><small>Canudo:</small>${Object.keys(STRAWS).map((id) => `<button class="te-it ${make.straw === id ? 'on' : ''}" data-straw="${id}">${strawIco(id)}<small>${STRAWS[id].name}</small></button>`).join('')}</div>`);
        on('[data-straw]', 'click', (b) => { make.straw = b.dataset.straw; api.play('pop'); stopShake(); fRender(); });
        on('.tf-shake', 'pointerdown', (b, ev) => shakeDown(ev));
        if (!make.straw) startShake();
        setNext('✅ Pronto!', !!make.straw, festaDone);
      },
    },
    // v5.21: chá arco-íris. Cada camada: escolher o chá e encher arrastando o bule devagarinho até a faixa dourada
    arco: (() => {
      const TIPS = ['Primeiro a cor de baixo! 🐢', 'Agora a do meio, devagarinho... 🐢', 'E a de cima! Devagarinho... 🐢'];
      const layer = (i) => () => {
        if (phase === 'pour') return;
        items(Object.entries(TEAS).filter(([id]) => avail(TEAS, id)).map(([id, t]) => `<button class="te-it" data-tea3="${id}"><span class="gw-emo">${t.icon}</span><small>${t.name}</small></button>`).join(''));
        on('[data-tea3]', 'click', (b) => {
          const id = b.dataset.tea3;
          const col = TEAS[id].col;
          const from = make.layers.length ? make.layers[make.layers.length - 1].lv : 0;
          make.cur = { tea: id, col };
          api.play('bubble');
          const tip = taught.arco ? TIPS[i] : 'Arraste o bule para baixo, devagarinho! 🐢 Se for rápido demais, as cores se misturam. Solte na faixa dourada! ✨';
          taught.arco = true;
          pourStart({ col, from, center: BANDS.arco[i], rate: 0.5, pot: 'bule', ctl: 'tilt', tip,
            under: make.layers.map((x, j) => ({ from: j ? make.layers[j - 1].lv : 0, to: x.lv, col: x.col })),
            draw: (lv, Q) => arcoSVG(make, { lv, mix: Q.mix, cur: make.cur }),
            done: (res) => {
              make.layers.push({ tea: id, col, lv: res.level, mix: res.mix });
              make.cur = null;
              F.layers = [...(F.layers || []), res];
              if (i < 2 && res.level < 0.95) { goStep(i + 1, i === 0 ? 'Qual é a cor do meio? 🌈' : 'E a cor de cima? 🌈'); return; }
              // pronto (ou o copo encheu antes da hora): vai servir
              fi = STEPS.arco.length;
              chips();
              items('');
              phase = 'step';
              if (i < 2) say('O copo já está cheinho! 😄');
              festaDone();
            } });
        });
        setNext('Próximo ➡️', false, null);
      };
      return { c1: layer(0), c2: layer(1), c3: layer(2) };
    })(),
    // v5.21: vitamina. Frutas e gelo, leite até a faixa dourada, segurar para bater até a cor do pedido e o enfeite na borda
    vita: {
      frutas() {
        const tot = FRUIT_IDS.reduce((s0, id) => s0 + make.fruits[id], 0);
        items(FRUIT_IDS.map((id) => btn(`fr-${id}`, FRUITS[id].icon, FRUITS[id].name, `<em>${make.fruits[id]}</em>`)).join('')
          + `${btn('ice', '🧊', '+1 gelo', `<em>${make.ice}</em>`)}${btn('reset', '↩️', 'Recomeçar')}`);
        FRUIT_IDS.forEach((id) => on(`[data-f="fr-${id}"]`, 'click', () => { if (make.fruits[id] >= 4 || tot >= 7) return; make.fruits[id] += 1; api.play('pop'); fRender(); }));
        on('[data-f="ice"]', 'click', () => { if (make.ice >= 3) return; make.ice += 1; api.play('click'); fRender(); });
        on('[data-f="reset"]', 'click', () => { FRUIT_IDS.forEach((id) => { make.fruits[id] = 0; }); make.ice = 0; api.play('tap'); fRender(); });
        setNext('Próximo ➡️', tot > 0, () => goStep(1));
      },
      leite() {
        if (phase === 'pour') return;
        pourStart({ col: MILK, from: 0, center: BANDS.leiteVita, rate: 0.3, pot: 'jarra', draw: (lv) => liquiSVG(make, { lv }),
          tip: 'Agora o leite no liquidificador, até a faixa dourada! 🥛',
          done: (res) => { make.milk = res.level; F.milk = res; goStep(2); } });
      },
      bater() {
        if (phase === 'pour') return;
        const tip = taught.bater ? 'Segure para bater! 🌪️ Solte na faixa dourada.' : 'Segure para bater! 🌪️ As frutas vão sumindo e a cor vai ficando igual à do pedido. Solte na faixa dourada! (Depois de soltar, o motor ainda gira um pouquinho.)';
        taught.bater = true;
        pourStart({ col: vitaCol(make.fruits), from: 0, center: BANDS.bater, rate: 0.3, pot: 'liqui', tip, holdLabel: 'Segure para bater',
          overMsg: 'Ops! Bateu demais e espumou! 😅 Tudo bem: toque em ✅ Pronto.',
          draw: (lv, Q) => liquiSVG(make, { blend: lv, flow: Q.flow, foam: Q.spill }),
          done: (res) => {
            make.blend = res.level;
            make.foam = res.spill;
            F.blend = res;
            make.cup = 'vitaCopo';
            api.play('bubble');
            goStep(3, 'Pronto, já está no copo! 🥤 Agora o enfeite da borda.');
          } });
      },
      enfeite() {
        items(FRUIT_IDS.map((id) => `<button class="te-it ${make.garnish === id ? 'on' : ''}" data-garn="${id}">${ico(garnishSVG(id, 0, 0), '-14 -14 28 28')}<small>${FRUITS[id].name}</small></button>`).join(''));
        on('[data-garn]', 'click', (b) => { make.garnish = b.dataset.garn; api.play('pop'); fRender(); });
        setNext('✅ Pronto!', !!make.garnish, festaDone);
      },
    },
    // v5.30: ☕ cappuccino com desenho. Café e espuma até as faixas douradas, desenhar na espuma passando o dedo nos pontinhos, açúcar e o pó por cima
    capu: {
      cafe() {
        if (phase === 'pour') return;
        pourStart({ col: CAFE, from: 0, center: NOVA_BANDS.cafe, rate: 0.32, pot: 'bule', draw: (lv) => capuSVG(make, { cafeLv: lv }),
          tip: 'Segure o bule de café e solte na faixa dourada do meio! ☕ (o resto é espuma)',
          done: (res) => { make.cafe = res.level; F.cafe = res; goStep(1); } });
      },
      espuma() {
        if (phase === 'pour') return;
        const toDraw = (tip) => {
          goStep(2, tip || (taught.desenho ? 'Qual é o desenho do pedido? ✏️' : 'Agora o desenho na espuma! ✏️ Escolha o desenho do pedido e depois passe o dedo nos pontinhos.'));
          taught.desenho = true;
        };
        // encheu de café até a borda: não cabe espuma (mas ainda dá para desenhar)
        if (make.cafe >= 0.95) { F.milk = { level: make.cafe, inBand: false, spill: 0 }; make.foam = make.cafe; toDraw('A xícara já está cheinha de café! 😄 Sem espuma hoje... mas dá pra desenhar! ✏️'); return; }
        pourStart({ col: FOAM, from: make.cafe, center: NOVA_BANDS.espuma, rate: 0.28, pot: 'jarra', under: [{ from: 0, to: make.cafe, col: CAFE }],
          draw: (lv) => capuSVG(make, { foamLv: lv }), tip: 'Agora a espuma de leite, até a faixa dourada lá de cima! 🥛',
          done: (res) => { make.foam = res.level; F.milk = res; toDraw(); } });
      },
      desenho() {
        // primeiro escolhe o desenho; depois a xícara aparece vista de cima, com os pontinhos para cobrir com o dedo
        if (!make.shape) {
          drawEnd();
          items(SHAPE_IDS.map((id) => `<button class="te-it" data-shape="${id}">${ico(shapeIcon(id), '-44 -44 88 88')}<small>${SHAPES[id].name}</small></button>`).join(''));
          on('[data-shape]', 'click', (b) => {
            make.shape = b.dataset.shape;
            make.trace = [];
            make.cover = 0;
            D.hit = new Set();
            api.play('pop');
            say('Passe o dedo nos pontinhos da xícara! ✏️ Se errar, toque em 🧽 Apagar.');
            fRender();
          });
          setNext('Próximo ➡️', false, null);
          return;
        }
        D.on = true;
        $('.ts-order').setAttribute('display', 'none');
        drawTop();
        items(`<div class="tf-draw">${ico(shapeIcon(make.shape), '-44 -44 88 88')}<div><div class="tf-bar"><i style="width:${Math.round(make.cover * 100)}%"></i></div>`
          + `<small>Passe o dedo nos pontinhos! ✏️</small></div></div>${btn('erase', '🧽', 'Apagar')}${btn('swap', '↩️', 'Trocar desenho')}`);
        on('[data-f="erase"]', 'click', () => { make.trace = []; make.cover = 0; D.hit = new Set(); api.play('tap'); fRender(); });
        on('[data-f="swap"]', 'click', () => { make.shape = null; make.trace = []; make.cover = 0; D.hit = new Set(); api.play('tap'); fRender(); });
        setNext('Próximo ➡️', make.cover >= DRAW_OK, () => { drawEnd(); goStep(3, 'Que lindo! ✨ Agora o açúcar e o pó por cima, se o pedido tiver. 🍬'); });
      },
      final() {
        items(`${btn('sugar', ico(cubeArt(0, 0, 2.2), '-12 -12 24 24'), '+1 cubinho', `<em>${make.sugar}</em>`)}${btn('unsugar', '↩️', 'Tirar')}`
          + Object.keys(DUSTS).map((id) => `<button class="te-it ${make.dust === id ? 'on' : ''}" data-dust="${id}">${dustIco(id)}<small>${DUSTS[id].name}</small></button>`).join(''));
        on('[data-f="sugar"]', 'click', () => { if (make.sugar >= 4) return; make.sugar += 1; api.play('click'); fRender(); });
        on('[data-f="unsugar"]', 'click', () => { if (!make.sugar) return; make.sugar -= 1; api.play('tap'); fRender(); });
        on('[data-dust]', 'click', (b) => { make.dust = make.dust === b.dataset.dust ? null : b.dataset.dust; api.play('sparkle'); fRender(); });
        setNext('✅ Pronto!', true, festaDone);
      },
    },
    // v5.30: 🍋 limonada. Espremer tocando rápido (cada limão espremido cai no copo), açúcar (rosa = com morango), água até a faixa dourada, gelo e o enfeite
    limo: {
      limoes() {
        items(`<button class="te-it tf-squeeze" data-f="sq">${ico(lemonArt(0, 4, 2.2), '-22 -20 44 28')}<small>Toque rápido!</small><em>${make.lemons}</em>`
          + `<span class="tf-sqbar"><i style="width:${Math.round(make.sq * 100)}%"></i></span></button>${btn('reset', '↩️', 'Recomeçar')}`);
        on('[data-f="sq"]', 'pointerdown', (b, ev) => { if (ev.cancelable) ev.preventDefault(); squeeze(); });
        on('[data-f="sq"]', 'contextmenu', (b, ev) => ev.preventDefault());
        on('[data-f="reset"]', 'click', () => { make.lemons = 0; make.sq = 0; sqWarn = false; api.play('tap'); fRender(); });
        clearInterval(sqT);
        sqT = setInterval(sqDecay, 60);
        setNext('Próximo ➡️', make.lemons > 0, () => { clearInterval(sqT); make.sq = 0; goStep(1, 'Agora o açúcar! 🥄 Limonada rosa leva morango. 🍓'); });
      },
      acucar() {
        items(`${btn('sugar', ico(sugarSpoonArt(0, 0, 1.5), '-16 -16 32 32'), '+1 colher', `<em>${make.sugar}</em>`)}${btn('unsugar', '↩️', 'Tirar')}`
          + `<button class="te-it ${make.rosa ? 'on' : ''}" data-f="rosa">${ico(limoGarnSVG('morango', 0, 0), '-12 -13 24 24')}<small>Rosa (morango)</small></button>`);
        on('[data-f="sugar"]', 'click', () => { if (make.sugar >= 4) return; make.sugar += 1; api.play('pop'); fRender(); });
        on('[data-f="unsugar"]', 'click', () => { if (!make.sugar) return; make.sugar -= 1; api.play('tap'); fRender(); });
        on('[data-f="rosa"]', 'click', () => { make.rosa = !make.rosa; api.play('sparkle'); fRender(); });
        setNext('Próximo ➡️', make.sugar > 0, () => goStep(2));
      },
      agua() {
        if (phase === 'pour') return;
        const j = juiceLv(make);
        pourStart({ col: WATER, from: j, center: NOVA_BANDS.agua, rate: 0.3, pot: 'jarra', under: [{ from: 0, to: j, col: limoCol(make, 0) }],
          draw: (lv) => limoSVG(make, { lv }), tip: 'Agora a água gelada, até a faixa dourada! 💧',
          done: (res) => { make.water = res.level; F.agua = res; goStep(3, 'Gelo e o enfeite da borda! 🧊'); } });
      },
      final() {
        items(`${btn('ice', '🧊', '+1 gelo', `<em>${make.ice}</em>`)}${btn('unice', '↩️', 'Tirar')}`
          + Object.keys(LIMO_GARN).map((id) => `<button class="te-it ${make.garnish === id ? 'on' : ''}" data-lgarn="${id}">${ico(limoGarnSVG(id, 0, 0), '-13 -13 26 26')}<small>${LIMO_GARN[id].name}</small></button>`).join(''));
        on('[data-f="ice"]', 'click', () => { if (make.ice >= 4) return; make.ice += 1; api.play('click'); fRender(); });
        on('[data-f="unice"]', 'click', () => { if (!make.ice) return; make.ice -= 1; api.play('tap'); fRender(); });
        on('[data-lgarn]', 'click', (b) => { make.garnish = b.dataset.lgarn; api.play('pop'); fRender(); });
        setNext('✅ Pronto!', !!make.garnish, festaDone);
      },
    },
    // v5.30: 🍦 milkshake da Rochinha. Fazer as bolas arrastando o dedo no pote (do tamanho do círculo dourado), leite, bater e a cobertura
    shake: {
      sorvete() {
        items(`<div class="tf-scoop"><svg viewBox="0 0 270 124" aria-hidden="true"></svg><small>Arraste o dedo dentro do pote! 🍨 Solte quando a bola encher o círculo dourado.</small></div>${btn('undo', '↩️', 'Tirar a última')}`);
        scoopDraw();
        const pad = el.querySelector('.tf-scoop svg');
        const at = (ev) => { const m0 = pad.getScreenCTM(); const pt = pad.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY; const q = pt.matrixTransform(m0.inverse()); return [q.x, q.y]; };
        pad.addEventListener('pointerdown', (ev) => {
          if (busy || phase !== 'step') return;
          if (ev.cancelable) ev.preventDefault();
          if (make.balls.length >= 5) { api.play('nope'); say('Já tem 5 bolas! Não cabe mais nenhuma! 😄'); return; }
          const [x, y] = at(ev);
          const t = clamp(Math.floor(x / 90), 0, 2);
          K = { drag: true, f: FLAVOR_IDS[t], t, size: 0, last: [x, y] };
          api.play('tap');
          scoopDraw();
        });
        pad.addEventListener('pointermove', (ev) => {
          if (!K || !K.drag || phase !== 'step') return;
          const [x, y] = at(ev);
          const was = K.size;
          K.size = Math.min(1.5, K.size + Math.hypot(x - K.last[0], y - K.last[1]) / Math.max(150, 220 - 12 * qi));
          K.last = [x, y];
          if (was < SC_LO && K.size >= SC_LO) api.play('pop');
          scoopDraw();
        });
        on('[data-f="undo"]', 'click', () => { if (!make.balls.length) return; make.balls.pop(); api.play('tap'); fRender(); });
        setNext('Próximo ➡️', make.balls.length > 0, () => { K = null; goStep(1, 'Agora o leite! 🥛'); });
      },
      leite() {
        if (phase === 'pour') return;
        pourStart({ col: MILK, from: 0, center: NOVA_BANDS.leiteShake, rate: 0.3, pot: 'jarra', draw: (lv) => shakeSVG(make, { lv }),
          tip: 'Agora o leite no copo, até a faixa dourada! 🥛', done: (res) => { make.milk = res.level; F.milk = res; goStep(2); } });
      },
      bater() {
        if (phase === 'pour') return;
        pourStart({ col: shakeCol(make), from: 0, center: NOVA_BANDS.bater, rate: 0.3, pot: 'liqui', holdLabel: 'Segure para bater',
          holdIcon: `<svg viewBox="-30 -162 60 166" aria-hidden="true">${shakeSVG(make, { spindle: true })}</svg>`,
          tip: 'Segure para bater! 🌪️ As bolas vão sumindo. Solte na faixa dourada!',
          overMsg: 'Ops! Bateu demais e espumou! 😅 Tudo bem: toque em ✅ Pronto.',
          draw: (lv, Q) => shakeSVG(make, { blend: lv, flow: Q.flow, foam: Q.spill, spindle: true }),
          done: (res) => { make.blend = res.level; make.foam = res.spill; F.blend = res; goStep(3, 'Batido! 🌪️ Agora a cobertura: a calda e a cereja!'); } });
      },
      topo() {
        if (!make.chant) { make.chant = true; drawMake(); } // o chantilly vem sempre
        items(Object.keys(CALDAS).map((id) => `<button class="te-it ${make.calda === id ? 'on' : ''}" data-calda="${id}">${ico(caldaArt(id, 0, 0, 1.3), '-14 -14 28 30')}<small>Calda de ${CALDAS[id].name.toLowerCase()}</small></button>`).join('')
          + `<button class="te-it ${make.cereja ? 'on' : ''}" data-f="cereja">${ico(cherryArt(-2, 6, 1.6), '-14 -22 30 34')}<small>Cereja</small></button>`);
        on('[data-calda]', 'click', (b) => { make.calda = make.calda === b.dataset.calda ? null : b.dataset.calda; api.play('bubble'); fRender(); });
        on('[data-f="cereja"]', 'click', () => { make.cereja = !make.cereja; api.play('pop'); fRender(); });
        setNext('✅ Pronto!', true, festaDone);
      },
    },
    // v5.30: 🍧 raspadinha. Girar a manivela para ralar o gelo (parar na faixa dourada; demais cai pra fora), as caldas em listras na ordem do pedido e o enfeite
    rasp: {
      gelo() {
        items(`<div class="tf-pad tf-crank"><svg viewBox="-60 -60 120 120" aria-hidden="true"></svg><small>Gire a manivela! ❄️ Pare na faixa dourada.</small></div>${btn('reset', '↩️', 'Recomeçar')}`);
        crankDraw();
        stirAt = null;
        const pad = el.querySelector('.tf-crank svg');
        const need = Math.PI * 2 * 2.5; // duas voltas e meia enchem o copinho
        const ang = (ev) => { const b = pad.getBoundingClientRect(); const x = ev.clientX - (b.left + b.width / 2); const y = ev.clientY - (b.top + b.height / 2); return Math.hypot(x, y) < b.width * 0.08 ? null : Math.atan2(y, x); };
        pad.addEventListener('pointerdown', (ev) => { if (busy || phase !== 'step') return; if (ev.cancelable) ev.preventDefault(); stirAt = ang(ev); });
        pad.addEventListener('pointermove', (ev) => {
          if (stirAt === null || phase !== 'step') return;
          const a = ang(ev);
          if (a === null) return;
          let d = a - stirAt;
          if (d > Math.PI) d -= Math.PI * 2;
          if (d < -Math.PI) d += Math.PI * 2;
          stirAt = a;
          const was = make.ice;
          make.crank = (make.crank || 0) + d;
          make.ice = Math.min(1.2, make.ice + Math.abs(d) / need);
          crankDraw();
          drawMake();
          $('.ts-serve').disabled = make.ice < 0.3;
          if (Math.floor(was * 10) !== Math.floor(make.ice * 10)) api.play('click');
          if (was <= 1 && make.ice > 1) { api.play('puff'); say('Opa! Gelo demais, caiu pra fora! 😅'); }
        });
        on('[data-f="reset"]', 'click', () => { make.ice = 0; make.crank = 0; api.play('tap'); fRender(); });
        setNext('Próximo ➡️', make.ice >= 0.3, () => {
          stirAt = null;
          F.gelo = { level: make.ice, inBand: Math.abs(make.ice - NOVA_BANDS.gelo) <= geloBand() / 2, spill: Math.max(0, make.ice - 1) };
          make.spill = F.gelo.spill;
          api.play(F.gelo.inBand ? 'coin' : 'tap');
          goStep(1, 'Agora as caldas, na ordem do desenho! 🎨');
        });
      },
      caldas() {
        items(SYRUP_IDS.map((id) => { const k = make.syrups.indexOf(id); return `<button class="te-it ${k >= 0 ? 'on' : ''}" data-syr="${id}">${ico(syrupArt(id, 0, 0, 1.3), '-14 -14 28 30')}<small>${SYRUPS[id].name}</small>${k >= 0 ? `<em>${k + 1}</em>` : ''}</button>`; }).join('')
          + btn('undo', '↩️', 'Tirar a última'));
        on('[data-syr]', 'click', (b) => {
          const id = b.dataset.syr;
          if (make.syrups.includes(id)) { make.syrups = make.syrups.filter((x) => x !== id); api.play('tap'); fRender(); return; }
          if (make.syrups.length >= 3) { api.play('nope'); say('No máximo 3 caldas! 😊'); return; }
          make.syrups.push(id);
          api.play('bubble');
          fRender();
        });
        on('[data-f="undo"]', 'click', () => { if (!make.syrups.length) return; make.syrups.pop(); api.play('tap'); fRender(); });
        setNext('Próximo ➡️', make.syrups.length > 0, () => goStep(2, 'E o enfeite! ✨'));
      },
      final() {
        items(`<button class="te-it ${make.cond ? 'on' : ''}" data-f="cond">${ico(condArt(0, 0, 1.4), '-14 -18 28 34')}<small>Leite condensado</small></button>`
          + `<button class="te-it ${make.confeito ? 'on' : ''}" data-f="conf">${ico(confArt(0, 0, 1.6), '-15 -15 30 30')}<small>Confeitos</small></button>`);
        on('[data-f="cond"]', 'click', () => { make.cond = !make.cond; api.play('bubble'); fRender(); });
        on('[data-f="conf"]', 'click', () => { make.confeito = !make.confeito; api.play('sparkle'); fRender(); });
        setNext('✅ Pronto!', true, festaDone);
      },
    },
    // v5.24: a receita dela. Copo, a base (enchendo até a faixa dourada), a cor mágica e as coberturas
    minha: {
      copo() {
        items(Object.keys(CUPS).filter((id) => avail(CUPS, id)).map((id) => `<button class="te-it ${make.cup === id ? 'on' : ''}" data-mcup="${id}">${cupIcon(id)}<small>${CUPS[id].name}</small></button>`).join(''));
        on('[data-mcup]', 'click', (b) => { make.cup = b.dataset.mcup; api.play('pop'); fRender(); });
        setNext('Próximo ➡️', !!make.cup, () => goStep(1, 'Qual é a base? 🫖'));
      },
      base() {
        if (phase === 'pour') return;
        items(baseButtons(make.base));
        on('[data-mbase]', 'click', (b) => {
          make.base = b.dataset.mbase;
          const tea = !!TEAS[make.base];
          api.play('bubble');
          pourStart({ col: BASE_COL(make.base), from: 0, center: BAND, rate: POUR[make.cup] || 0.3, pot: tea ? 'bule' : 'jarra',
            tip: tea ? 'Encha até a faixa dourada! 🫖' : `Segure a jarra de ${make.base === 'choco' ? 'chocolate' : 'leite'} e solte na faixa dourada! ✨`,
            draw: (lv) => cupSVG({ ...minhaCup(make), extras: [], magic: null }, true, lv),
            done: (res) => { make.level = res.level; F.base = res; goStep(2, 'Agora a cor mágica! ✨ Uma pitadinha de pó mágico.'); } });
        });
        setNext('Próximo ➡️', false, null);
      },
      cor() {
        items(magicButtons(make.magic));
        on('[data-mag]', 'click', (b) => { make.magic = b.dataset.mag || null; api.play('sparkle'); fRender(); });
        setNext('Próximo ➡️', make.magic !== undefined, () => goStep(3, 'E as coberturas! 🍦'));
      },
      tops() {
        items(topButtons(make.tops) + btn('reset', '↩️', 'Recomeçar'));
        on('[data-top]', 'click', (b) => { if (toggleTop(make.tops, b.dataset.top)) fRender(); });
        on('[data-f="reset"]', 'click', () => { make.tops = []; api.play('tap'); fRender(); });
        setNext('✅ Pronto!', true, festaDone);
      },
    },
  };
  // ---------- v5.30: os jeitos novos de fazer ----------
  // ☕ desenhar na espuma: a xícara vista de cima, no meio da cena (o pedido some enquanto ela desenha)
  const TOPV = { x: 186, y: 150, k: 1.05 };
  const DRAW_OK = 0.5; // cobrindo metade dos pontinhos já pode seguir (o capricho é cobrir quase tudo)
  const dustIco = (id) => ico(c(0, 0, 12, FOAM, 'stroke="#D9C6AE" stroke-width="1.2"') + [[-5, -4], [3, -6], [6, 1], [-1, 1], [-6, 4], [2, 6], [-2, -8], [8, -4], [-8, -1]].map(([x, y]) => c(x, y, 1.4, DUSTS[id].col)).join(''), '-16 -16 32 32');
  function drawTop() {
    const g = $('.ts-cup');
    g.setAttribute('transform', `translate(${TOPV.x} ${TOPV.y}) scale(${TOPV.k})`);
    g.innerHTML = capuTopSVG(make, { guide: true, hit: D.hit });
  }
  function drawEnd() {
    D.on = false;
    D.drawing = false;
    $('.ts-cup').setAttribute('transform', 'translate(160 262)');
    $('.ts-order').removeAttribute('display');
    drawMake();
  }
  const segDist = (px, py, a, b) => {
    const vx = b[0] - a[0];
    const vy = b[1] - a[1];
    const L = vx * vx + vy * vy;
    const t = L ? clamp(((px - a[0]) * vx + (py - a[1]) * vy) / L, 0, 1) : 0;
    return Math.hypot(px - (a[0] + t * vx), py - (a[1] + t * vy));
  };
  function drawDown(ev) {
    if (!D.on || busy || phase !== 'step' || !make.shape) return;
    if (ev.cancelable) ev.preventDefault();
    D.drawing = true;
    make.trace.push([]);
    drawAt(ev);
  }
  const drawMove = (ev) => { if (D.on && D.drawing && phase === 'step') drawAt(ev); };
  function drawAt(ev) {
    const svg = $('.ts-svg');
    const m0 = svg && svg.getScreenCTM();
    if (!m0) return;
    const pt = svg.createSVGPoint();
    pt.x = ev.clientX;
    pt.y = ev.clientY;
    const q = pt.matrixTransform(m0.inverse());
    const x = (q.x - TOPV.x) / TOPV.k;
    const y = (q.y - TOPV.y) / TOPV.k;
    const tr = make.trace;
    let st = tr[tr.length - 1];
    // fora da espuma: o lápis levanta
    if (Math.hypot(x, y) > 50) { if (st && st.length) tr.push([]); return; }
    if (!st) { st = []; tr.push(st); }
    const last = st[st.length - 1];
    if (last && Math.hypot(x - last[0], y - last[1]) < 2.2) return;
    if (tr.reduce((n, s0) => n + s0.length, 0) > 900) return;
    st.push([Math.round(x * 10) / 10, Math.round(y * 10) / 10]);
    const dots = shapeDots(make.shape);
    const was = make.cover;
    const from = last || [x, y];
    dots.forEach(([dx, dy], i) => { if (!D.hit.has(i) && segDist(dx, dy, from, [x, y]) < 8.5) D.hit.add(i); });
    make.cover = D.hit.size / dots.length;
    drawTop();
    const bar = el.querySelector('.tf-draw .tf-bar i');
    if (bar) bar.style.width = `${Math.round(make.cover * 100)}%`;
    $('.ts-serve').disabled = make.cover < DRAW_OK;
    if (Math.floor(was * 4) !== Math.floor(make.cover * 4) && make.cover < 0.85) api.play('bubble');
    if (was < 0.85 && make.cover >= 0.85) { api.play('sparkle'); say('Que desenho lindo! ✨ Toque em Próximo.'); }
  }
  // 🍋 espremer: cada toque aperta um pouco; parando, o limão volta (tem que tocar rápido)
  function squeeze() {
    if (busy || phase !== 'step' || !order || order.kind !== 'limo' || fi !== 0) return;
    if (make.lemons >= 4) { if (!sqWarn) { sqWarn = true; say('Já tem limão demais! 🍋😄'); } api.play('nope'); return; }
    sqLast = performance.now();
    make.sq += 0.16 / (1 + 0.06 * qi);
    if (make.sq >= 1) {
      make.sq = 0;
      make.lemons += 1;
      api.play('bubble');
      say(`${make.lemons} ${make.lemons === 1 ? 'limão espremido' : 'limões espremidos'}! 🍋`);
      fRender();
      return;
    }
    api.play('tap');
    sqDraw();
  }
  function sqDraw() {
    drawMake({ juicer: true, drip: performance.now() - sqLast < 220 });
    const bar = el.querySelector('.tf-sqbar i');
    if (bar) bar.style.width = `${Math.round(make.sq * 100)}%`;
  }
  function sqDecay() {
    if (phase !== 'step' || !order || order.kind !== 'limo' || fi !== 0) { clearInterval(sqT); return; }
    const now = performance.now();
    if (make.sq > 0 && now - sqLast > 260) { make.sq = Math.max(0, make.sq - 0.012); sqDraw(); } else if (now - sqLast < 400) sqDraw();
  }
  // 🍦 a colher de sorvete: arrastando dentro do pote a bola cresce; o círculo dourado é o tamanho certo
  const SC_LO = 0.72;
  const SC_HI = 1.12;
  const scoopK = (sz) => 0.6 + 1.9 * sz; // o tamanho da bola na colher (a bola tem raio 8)
  function scoopDraw() {
    const pad = el.querySelector('.tf-scoop svg');
    if (!pad) return;
    const rLo = 8 * scoopK(SC_LO);
    const rHi = 8 * scoopK(SC_HI);
    pad.innerHTML = FLAVOR_IDS.map((f, i) => {
      const x = 45 + i * 90;
      const Q = FLAVORS[f];
      const n = make.balls.filter((b) => b.f === f).length;
      const cur = K && K.t === i;
      const inB = cur && K.size >= SC_LO && K.size <= SC_HI;
      let s0 = e(x, 92, 40, 26, '#FFFFFF', 'stroke="#D9CCBE" stroke-width="2"') + e(x, 93, 34, 20, Q.col, `stroke="${Q.dark}" stroke-width="1.2"`)
        + e(x - 11, 88, 9, 4, '#FFFFFF', 'opacity=".35"') + line(`M${x - 18} 99 q9 -6 18 0 q9 6 18 0`, Q.dark, 1.4, 'opacity=".5"')
        + `<text x="${x}" y="122" font-size="10.5" font-weight="800" text-anchor="middle" fill="#7A5A50">${Q.name}</text>`
        + c(x, 36, ((rLo + rHi) / 2).toFixed(1), 'none', `stroke="${inB ? '#7FC8A9' : '#FFD23F'}" stroke-width="${(rHi - rLo).toFixed(1)}" opacity="${cur ? 0.6 : 0.35}"`);
      if (cur && K.size > 0.02) s0 += ballArt(f, x, 34, scoopK(K.size));
      if (n) s0 += c(x + 33, 70, 10, '#E5414F', 'stroke="#FFFFFF" stroke-width="2"') + `<text x="${x + 33}" y="74.5" font-size="12" font-weight="900" text-anchor="middle" fill="#FFFFFF">${n}</text>`;
      return s0;
    }).join('');
  }
  function scoopUp() {
    const k = K;
    K = null;
    if (!k || phase !== 'step' || !order || order.kind !== 'shake') return;
    if (k.size < 0.35) { api.play('nope'); say('Bem pequenininha... 🤏 Arraste mais o dedo dentro do pote!'); scoopDraw(); return; }
    const ok = k.size >= SC_LO && k.size <= SC_HI;
    make.balls.push({ f: k.f, size: Math.round(Math.min(1.4, k.size) * 100) / 100, ok });
    api.play(ok ? 'sparkle' : 'bubble');
    const n = make.balls.filter((b) => b.f === k.f).length;
    say(`${ok ? 'Bola perfeita! 🍦' : k.size > SC_HI ? 'Que bolona! 😄' : 'Bolinha pequena! 😊'} ${n} ${n === 1 ? 'bola' : 'bolas'} de ${FLAVORS[k.f].name.toLowerCase()}.`);
    fRender();
  }
  // 🍧 a manivela do gelo: o anel azul enche; a faixa dourada é o ponto certo e a vermelha é gelo demais
  const geloBand = () => Math.max(0.12, 0.22 - 0.03 * qi);
  function crankDraw() {
    const pad = el.querySelector('.tf-crank svg');
    if (!pad) return;
    const b = geloBand();
    const lo = NOVA_BANDS.gelo - b / 2;
    const iv = Math.min(1.2, make.ice);
    const inB = Math.abs(iv - NOVA_BANDS.gelo) <= b / 2;
    const a = ((make.crank || 0) * 180) / Math.PI;
    const sa = ((-90 + (NOVA_BANDS.gelo / 1.2) * 360) * Math.PI) / 180;
    pad.innerHTML = c(0, 0, 52, '#EEF8FF', 'stroke="#BFDDEE" stroke-width="3"')
      + `<g transform="rotate(-90)">${c(0, 0, 52, 'none', 'stroke="#FF8A80" stroke-width="7" pathLength="120" stroke-dasharray="20 120" stroke-dashoffset="-100" opacity=".8"')}`
      + c(0, 0, 52, 'none', `stroke="#FFD23F" stroke-width="9" pathLength="120" stroke-dasharray="${(b * 100).toFixed(1)} 120" stroke-dashoffset="${(-lo * 100).toFixed(1)}" opacity=".9"`)
      + c(0, 0, 43, 'none', `stroke="${inB ? '#7FC8A9' : '#8CC7E6'}" stroke-width="7" stroke-linecap="round" pathLength="120" stroke-dasharray="${(iv * 100).toFixed(1)} 120"`) + '</g>'
      + `<text x="${(Math.cos(sa) * 52).toFixed(1)}" y="${(Math.sin(sa) * 52 + 4).toFixed(1)}" font-size="11" text-anchor="middle">⭐</text>`
      + `<g transform="rotate(${a.toFixed(0)})">${line('M0 0 L0 -28', '#9AA3AE', 6)}${c(0, -28, 8, '#E5414F', 'stroke="#FFFFFF" stroke-width="2.5"')}</g>`
      + c(0, 0, 9, '#C9CED6', 'stroke="#9AA3AE" stroke-width="2"');
  }
  // os botões da receita (usados no passo a passo e na hora de inventar)
  const baseButtons = (sel, key = 'mbase') => ['leite', 'choco', ...teaIds()].map((b) => `<button class="te-it ${sel === b ? 'on' : ''}" data-${key}="${b}"><span class="gw-emo">${baseIcon(b)}</span><small>${baseName(b)}</small></button>`).join('');
  const magicButtons = (sel) => `<button class="te-it ${sel === null ? 'on' : ''}" data-mag=""><span class="gw-emo">🚫</span><small>Sem cor</small></button>`
    + Object.entries(MAGIC).map(([id, m]) => `<button class="te-it ${sel === id ? 'on' : ''}" data-mag="${id}">${sv(magicSwatch(id))}<small>${m.name}</small></button>`).join('');
  const topButtons = (sel) => TOP_IDS.filter((id) => !TOPS[id].shop || has(id)).map((id) => `<button class="te-it ${sel.includes(id) ? 'on' : ''}" data-top="${id}">${topIcon(id)}<small>${TOPS[id].name}</small></button>`).join('');
  // liga e desliga uma cobertura (no máximo 3)
  function toggleTop(list, id) {
    const i = list.indexOf(id);
    if (i >= 0) { list.splice(i, 1); api.play('tap'); return true; }
    if (list.length >= 3) { api.play('nope'); say('No máximo 3 coberturas! 😊'); return false; }
    list.push(id);
    api.play('pop');
    return true;
  }

  // ---------- chacoalhar: o celular de verdade ou o dedo arrastando o copo ----------
  function addShake(v) {
    if (make.straw) return;
    const was = make.shake;
    make.shake = Math.min(1, make.shake + v);
    make.jig += v * 60;
    const bar = $('.tf-bar i');
    if (bar) bar.style.width = `${Math.round(make.shake * 100)}%`;
    if (was < 0.5 && make.shake >= 0.5) { const st = $('.tf-straws'); if (st) st.classList.remove('hidden'); }
    if (was < 1 && make.shake >= 1) { api.play('sparkle'); say('Chacoalhado no capricho! ✨ Agora escolha o canudo.'); }
  }
  function shakeMotion(ev) {
    if (!S) return;
    const a = ev.acceleration;
    let mag = 0;
    if (a && a.x != null) mag = Math.hypot(a.x, a.y || 0, a.z || 0);
    else {
      const g = ev.accelerationIncludingGravity;
      if (!g || g.x == null) return;
      if (S.g) mag = Math.hypot(g.x - S.g.x, (g.y || 0) - S.g.y, (g.z || 0) - S.g.z) * 1.6;
      S.g = { x: g.x, y: g.y || 0, z: g.z || 0 };
    }
    if (mag > 3) { addShake((mag - 3) * 0.0016 / (1 + 0.1 * qi)); S.off = clamp(S.off + (Math.random() - 0.5) * mag * 1.4, -14, 14); }
  }
  function shakeDown(ev) {
    if (!S) return;
    if (ev.cancelable) ev.preventDefault();
    S.drag = ev.clientX;
  }
  function shakeMove(ev) {
    if (!S || S.drag == null) return;
    const dx = ev.clientX - S.drag;
    S.drag = ev.clientX;
    addShake(Math.abs(dx) / (1100 * (1 + 0.1 * qi)));
    S.off = clamp(S.off + dx * 0.3, -14, 14);
  }
  function startShake() {
    if (S) return;
    S = { off: 0, drag: null, g: null, raf: 0, last: 0 };
    window.addEventListener('devicemotion', shakeMotion);
    const tick = () => {
      if (!S) return;
      S.off *= 0.86;
      $('.ts-cup').setAttribute('transform', `translate(${(160 + S.off).toFixed(1)} 262) rotate(${(S.off * 0.7).toFixed(1)})`);
      drawMake();
      S.raf = requestAnimationFrame(tick);
    };
    S.raf = requestAnimationFrame(tick);
  }
  function stopShake() {
    if (!S) return;
    cancelAnimationFrame(S.raf);
    window.removeEventListener('devicemotion', shakeMotion);
    S = null;
    $('.ts-cup').setAttribute('transform', 'translate(160 262)');
  }
  // o sensor de movimento do iPhone pede licença num toque
  function askMotion() {
    try { if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') DeviceMotionEvent.requestPermission().catch(() => {}); } catch { /* */ }
  }

  // terminou a bebida de festa: conta as estrelinhas (e leva, se o cliente pediu)
  function festaDone() {
    if (phase !== 'step') return;
    phase = 'done';
    stopShake();
    clearInterval(chantT);
    const hits = order.kind === 'minha' ? minhaHits(order, make) : festaHits(order, make);
    const spill = [F.milk, F.tea, F.base, F.cafe, F.agua, F.gelo, ...(F.layers || [])].reduce((s0, x) => s0 + ((x && x.spill) || 0), 0);
    const foam = (F.blend && F.blend.spill) || 0; // vitamina: bateu demais
    let capricho;
    if (order.kind === 'choco') capricho = !!(F.milk && F.milk.inBand && spill < 0.02 && make.mix >= 1);
    else if (order.kind === 'bolha') capricho = !!(F.tea && F.milk && F.tea.inBand && F.milk.inBand && spill < 0.02 && make.shake >= 1);
    else if (order.kind === 'arco') capricho = !!(F.layers && F.layers.length === 3 && F.layers.every((x) => x.inBand && (x.mix || 0) < 0.25) && spill < 0.02);
    else if (order.kind === 'minha') capricho = !!(F.base && F.base.inBand && spill < 0.02);
    // v5.30: as bebidas novas
    else if (order.kind === 'capu') capricho = !!(F.cafe && F.milk && F.cafe.inBand && F.milk.inBand && spill < 0.02 && make.cover >= 0.85);
    else if (order.kind === 'limo') capricho = !!(F.agua && F.agua.inBand && spill < 0.02);
    else if (order.kind === 'shake') capricho = !!(F.milk && F.blend && F.milk.inBand && F.blend.inBand && spill + foam < 0.02 && make.balls.length && make.balls.every((b) => b.ok));
    else if (order.kind === 'rasp') capricho = !!(F.gelo && F.gelo.inBand && spill < 0.02);
    else capricho = !!(F.milk && F.blend && F.milk.inBand && F.blend.inBand && spill + foam < 0.02);
    const bonus = { hits, pour: capricho, spilled: spill >= 0.02, foamy: foam >= 0.02 };
    drawMake();
    if (order.leva) startCarry(bonus);
    else serve(bonus);
  }

  // ---------- levar a bandeja (quando o cliente pede) ----------
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  // a cor que pinga da bandeja
  const liqCol = () => {
    if (make.kind === 'choco') return mixCol(MILK, '#8A5232', make.mix);
    if (make.kind === 'bolha') return mixCol(make.teaCol || '#C2813E', MILK, 0.45);
    if (make.kind === 'arco') return make.layers.length ? make.layers[make.layers.length - 1].col : MILK;
    if (make.kind === 'vita') return vitaCol(make.fruits);
    if (make.kind === 'minha') return make.base ? minhaCol(make) : MILK;
    if (NOVAS.includes(make.kind)) return novaLiq(make);
    return TEAS[make.tea].col;
  };
  const screenAngle = () => {
    try { if (screen.orientation && typeof screen.orientation.angle === 'number') return screen.orientation.angle; } catch { /* */ }
    return typeof window.orientation === 'number' ? window.orientation : 0;
  };
  // girar o celular como um volante (igual à bike): o lado que desce na tela é o lado que desce da bandeja
  function onMotion(ev) {
    const g = ev.accelerationIncludingGravity;
    if (!g || g.x == null || g.y == null || !C) return;
    motionOK = true;
    const a = (screenAngle() * Math.PI) / 180;
    const raw = -(g.x * Math.cos(a) - g.y * Math.sin(a)) / 9.8;
    if (C.neutral === null) {
      C.calib.push(raw);
      if (C.calib.length >= 8) C.neutral = C.calib.reduce((s0, v) => s0 + v, 0) / C.calib.length;
      return;
    }
    C.tilt = clamp((raw - C.neutral) / Math.sin((25 * Math.PI) / 180), -1, 1);
  }
  // sem sensor: tocar do lado que está caindo segura a bandeja (setas no computador)
  function ptrAt(ev) {
    if (!C) return;
    const b = $('.ts-svg').getBoundingClientRect();
    C.ptr = -clamp((ev.clientX - (b.left + b.width / 2)) / (b.width * 0.35), -1, 1);
  }
  function onKey(ev, down) {
    if (phase === 'pour' && ev.key === ' ') { ev.preventDefault(); if (down) holdOn(); else holdOff(); }
    if (phase === 'carry' && C && (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight')) { ev.preventDefault(); C.keys = down ? (ev.key === 'ArrowRight' ? -1 : 1) : 0; }
  }
  const keyDown = (ev) => onKey(ev, true);
  const keyUp = (ev) => onKey(ev, false);
  function startCarry(bonus) {
    phase = 'carry';
    memoOff();
    const k = qi;
    C = { bonus, x: 46, x1: 172, t: 0, dur: 6 + 0.4 * k, amp: Math.min(24, 12 + 3 * k), p1: Math.random() * 6, p2: Math.random() * 6,
      ang: 0, tilt: 0, ptr: null, keys: 0, neutral: null, calib: [], spill: 0, drops: [], lastSplash: 0, warned: false, last: 0 };
    el.classList.add('ts-carrying');
    // o cliente vai para o outro lado, e a bandeja sai da bancada
    $('.ts-guest').setAttribute('transform', 'translate(165 0)');
    $('.ts-order').setAttribute('display', 'none');
    $('.ts-cup').setAttribute('display', 'none');
    $('.ts-puddle').innerHTML = '';
    const cup = make.kind === 'cha' ? cupSVG(make, false, make.level) : drawArt(make, { big: false });
    $('.ts-carry').innerHTML = `<g class="ts-tray"><g transform="translate(0 0)">${traySVG()}</g><g transform="scale(.95)">${cup}</g></g><g class="ts-drops"></g>`;
    window.addEventListener('devicemotion', onMotion);
    askMotion();
    const tip = () => (motionOK ? '📱 Gire o celular como um volante para a bandeja ficar retinha! (ou segure a mãozinha do lado que cai)'
      : touch ? '✋ Segure a mãozinha do lado que está caindo!' : '✋ Segure a mãozinha do lado que está caindo (ou use as setas ⬅️➡️)!');
    say(`${guest().name} pediu para levar! 🛎️`);
    setTimeout(() => { if (phase === 'carry' && !taught.carry) say(`Leve até ${guest().name}! ${tip()}`); taught.carry = true; }, 700);
    api.play('whoosh');
    C.raf = requestAnimationFrame(carryTick);
  }
  function stopMotion() { window.removeEventListener('devicemotion', onMotion); }
  function carryTick(now) {
    if (phase !== 'carry' || !C) return;
    const dt = Math.min(0.05, (now - (C.last || now)) / 1000);
    C.last = now;
    C.t += dt;
    const k = Math.min(1, C.t / C.dur);
    C.x = 46 + (C.x1 - 46) * k;
    // a bandeja balança sozinha (cada vez mais a cada cliente) e ela segura girando o celular
    const drift = C.amp * Math.min(1, C.t / 0.8) * (0.6 * Math.sin(C.t * 0.9 + C.p1) + 0.4 * Math.sin(C.t * 1.9 + C.p2));
    const roll = (motionOK ? C.tilt : 0) + (C.ptr !== null ? C.ptr : 0) + C.keys;
    C.ang += (drift + clamp(roll, -1, 1) * 30 - C.ang) * Math.min(1, dt * 7);
    const over = Math.abs(C.ang) - 11;
    if (over > 0) {
      C.spill += over * 0.012 * dt;
      const side = C.ang > 0 ? 1 : -1;
      if (C.drops.length < 14 && Math.random() < dt * (4 + over)) {
        const a = (C.ang * Math.PI) / 180;
        const lx = side * 0.95 * (INN[make.cup].w + 3);
        const ly = 0.95 * INN[make.cup].top;
        C.drops.push({ x: C.x + lx * Math.cos(a) - ly * Math.sin(a), y: 196 + lx * Math.sin(a) + ly * Math.cos(a), vx: side * (30 + Math.random() * 40), vy: -20 - Math.random() * 30, life: 1 });
      }
      if (now - C.lastSplash > 900) { C.lastSplash = now; api.play('splash'); }
      if (!C.warned) { C.warned = true; say(`${guest().name}: Devagarinho! 😅`); }
    }
    C.drops.forEach((d) => { d.vy += 320 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.life -= dt * 0.8; });
    C.drops = C.drops.filter((d) => d.life > 0 && d.y < 262);
    const bob = Math.sin(C.t * 9) * 2.2;
    $('.ts-tray').setAttribute('transform', `translate(${C.x.toFixed(1)} ${(196 + bob).toFixed(1)}) rotate(${C.ang.toFixed(1)})`);
    const lev = $('.ts-level');
    lev.style.setProperty('--t', clamp(C.ang / 30, -1, 1).toFixed(3));
    lev.classList.toggle('bad', Math.abs(C.ang) > 11);
    const dc = liqCol();
    $('.ts-drops').innerHTML = C.drops.map((d) => e(d.x.toFixed(1), d.y.toFixed(1), 3, 4, dc, `opacity="${Math.max(0, d.life).toFixed(2)}"`)).join('');
    if (k >= 1) { arrive(); return; }
    C.raf = requestAnimationFrame(carryTick);
  }
  function arrive() {
    cancelAnimationFrame(C.raf);
    stopMotion();
    phase = 'done';
    el.classList.remove('ts-carrying');
    $('.ts-tray').setAttribute('transform', `translate(${C.x1} 196)`);
    $('.ts-drops').innerHTML = '';
    serve({ ...C.bonus, carried: true, carry: C.spill < 0.05 });
  }
  function stopAll() {
    if (P) cancelAnimationFrame(P.raf);
    if (C) cancelAnimationFrame(C.raf);
    stopMotion();
    stopShake();
    clearInterval(chantT);
    clearInterval(sqT);
    D.on = false;
    D.drawing = false;
    K = null;
    memoOff();
    stirAt = null;
    phase = 'make';
  }

  // ---------- servir ----------
  function serve(bonus = {}) {
    if (busy) return;
    if (order.kind === 'cha' && (!make.cup || !make.tea)) return;
    const G = guest();
    // não existe errar: quanto mais parecido com o pedido, mais estrelinhas (até 3),
    // mais uma se chegou no capricho e sem derramar (enchendo, mexendo ou chacoalhando e, se o cliente pediu, levando a bandeja)
    // e, no pedido de cabeça, mais uma se ela acertou tudo sem espiar
    let hits = bonus.hits;
    if (hits == null) {
      const sameEx = order.extras.length === make.extras.length && order.extras.every((k) => make.extras.includes(k));
      hits = (make.cup === order.cup ? 1 : 0) + (make.tea === order.tea ? 1 : 0) + (sameEx ? 1 : 0);
    }
    const memoStar = memo.on && !memo.peeked && hits === 3;
    const caprOK = !!bonus.pour && (!bonus.carried || bonus.carry);
    const got = Math.max(1, hits) + (caprOK ? 1 : 0) + (memoStar ? 1 : 0);
    // v5.24: paga em moedinhas de chocolate (a base, mais uma pelo capricho e mais uma pelo pedido de cabeça; o Papai Noel deixa gorjeta)
    const coins = (order.kind === 'cha' ? PAY.cha : PAY.festa) + (caprOK ? 1 : 0) + (memoStar ? 1 : 0) + (G.tip || 0);
    B.coins += coins;
    earned += coins;
    saveB();
    showCoins();
    if (queue[qi] === 'noel' && api.noelServed && api.noelServed()) noelGift = true;
    memoOff();
    busy = true;
    $('.ts-serve').disabled = true; // o cliente está agradecendo (o próximo cliente liga de novo)
    served += 1;
    stars += got;
    if (order.kind !== 'cha' && api.festaServed) api.festaServed();
    api.play(got >= 3 ? 'sparkle' : 'pop');
    api.served(got);
    face('h');
    // mostra o pedido de novo, para ela comparar
    if (!bonus.carried) drawBubble();
    const rname = order.kind === 'minha' ? recipeName(order.name, api.nome()) : '';
    const yum = order.kind === 'minha' ? [`Hmm! ${recipeArt(order.name).toUpperCase()} ${rname} é a minha bebida favorita agora! 💖`, 'Que receita mais criativa! Quero de novo amanhã! ✨']
      : NOVAS.includes(order.kind) ? (G.yumK && G.yumK[order.kind]) || NOVA_YUM[order.kind] : (isFesta() && G.yumF) || G.yum;
    let line1 = hits === 3 ? pickOne(yum) : hits === 2 ? 'Hmm, ficou bem parecido com o que eu pedi! 😄' : 'Hmm, não era bem esse... mas ficou gostoso! 😄';
    if (G.bah && order.kind !== 'minha') line1 = visit && visit.good ? pickOne(G.good) : pickOne(G.bah); // v5.25: o Resmungo nunca fica satisfeito (até o dia 24)
    const capr = { choco: 'Mexido no capricho! ✨', bolha: 'Chacoalhado no capricho! ✨', arco: 'Camadas certinhas, sem misturar! 🌈', vita: 'Batida no ponto! ✨',
      capu: 'Que desenho caprichado! ✏️✨', limo: 'Na medida certinha! 🍋', shake: 'Bolas perfeitas e batido no ponto! 🍦', rasp: 'Montanha de gelo perfeita! 🍧' }[order.kind] || 'Na medida certinha! ✨';
    const notes = [bonus.pour ? capr : bonus.spilled ? 'Derramou um pouquinho, mas tudo bem!' : bonus.foamy ? 'Espumou um pouquinho, mas tudo bem! 🫧' : '',
      bonus.carried ? (bonus.carry ? 'Que entrega caprichada! 🛎️' : 'Pingou um pouquinho no caminho, mas chegou! 😄') : '',
      memoStar ? 'E você lembrou de tudo de cabeça! 🧠' : '',
      queue[qi] === 'noel' && noelGift ? 'Deixei um presente para a sua árvore de Natal! 🎁' : ''].filter(Boolean).join(' ');
    say(`${G.name}: ${line1}${notes ? ` ${notes}` : ''} ${G.thanks}, ${api.nome()}!${G.pays ? ` ${G.pays}` : ''}`, true);
    const st = '⭐'.repeat(got);
    const fx = bonus.carried ? 235 : 70;
    $('.ts-fx').innerHTML = `<text class="ts-pop" x="${fx}" y="40" font-size="${got >= 5 ? 18 : got > 3 ? 22 : 26}" text-anchor="middle">${st}</text>` +
      ['💖', '✨', '💖'].map((ch, i) => `<text class="ts-pop" x="${fx + (i - 1) * 34}" y="${150 - (i % 2) * 16}" font-size="22" text-anchor="middle" style="animation-delay:${0.15 + i * 0.08}s">${ch}</text>`).join('') +
      `<text class="ts-pop ts-coinpop" x="${fx}" y="190" font-size="20" font-weight="900" text-anchor="middle" style="animation-delay:.5s">+${coins} 🪙</text>`;
    setTimeout(() => api.play('coin'), 1000);
    if (!bonus.carried) $('.ts-cup').classList.add('ts-go');
    $('.ts-stars').textContent = `⭐ ${stars}`;
    setTimeout(() => api.play('nham'), 600);
    el.querySelectorAll('.ts-queue i')[qi].classList.add('ok');
    setTimeout(() => {
      if (!el.isConnected) return;
      $('.ts-fx').innerHTML = '';
      $('.ts-cup').classList.remove('ts-go');
      qi += 1;
      busy = false;
      nextGuest();
    }, 2800);
  }

  function finish() {
    const all = served >= queue.length;
    phase = 'end';
    el.querySelectorAll('.ts-queue i').forEach((i, k) => { i.classList.remove('now'); i.classList.toggle('ok', k < served); });
    if (all) api.round();
    api.play(all ? 'reward' : 'pop');
    $('.ts-title').textContent = all ? (mode === 'festa' ? 'Festa para a família toda! 🎉✨' : 'Chá para a família toda! ☕✨') : 'Barraca fechada!';
    const coinTxt = earned ? ` E ${earned} ${earned === 1 ? 'moedinha' : 'moedinhas'} de chocolate! 🪙` : '';
    $('.ts-res').textContent = served ? `Você serviu ${served} ${served === 1 ? 'bebida' : 'bebidas'} e ganhou ${stars} ${stars === 1 ? 'estrelinha' : 'estrelinhas'}! ⭐${coinTxt} ${all ? 'Todo mundo amou! 💖' : 'Volte quando quiser abrir de novo! 😊'}` : 'Volte quando quiser abrir de novo! 😊';
    // o avental de barista (10 bebidas de festa) e, v5.24, a caneca que o Papai Noel deixou para a árvore
    const gift = mode === 'festa' && api.barista ? api.barista() : null;
    const gifts = [];
    if (gift) gifts.push(`<div class="ts-gi">${gift}<b>🎁 Avental de barista!</b><small>Ele está no guarda-roupa.</small></div>`);
    if (noelGift) gifts.push(`<div class="ts-gi"><svg class="ts-giftorn" viewBox="-20 -21 40 40" aria-hidden="true">${noelMugOrnSVG(0, 0)}</svg><b>🎅 Presente do Papai Noel!</b><small>Uma caneca para enfeitar a árvore.</small></div>`);
    noelGift = false;
    $('.ts-gift').innerHTML = gifts.join('');
    if (gifts.length) setTimeout(() => api.play('gift'), 500);
    $('.ts-end').classList.remove('hidden');
  }

  function close() {
    stopAll();
    window.removeEventListener('pointerup', holdUp);
    window.removeEventListener('pointercancel', holdUp);
    window.removeEventListener('pointermove', shakeMove);
    window.removeEventListener('pointermove', tiltMove);
    window.removeEventListener('pointermove', drawMove);
    window.removeEventListener('keydown', keyDown);
    window.removeEventListener('keyup', keyUp);
    api.play('tap');
    if (api.stopSpeaking) api.stopSpeaking();
    el.classList.add('bye');
    setTimeout(() => el.remove(), 380);
    if (resolveFn) resolveFn({ served, stars, all: served >= queue.length, coins: earned });
  }

  // ---------- menu do começo (v5.24: com a lojinha e a receita) ----------
  function showMenu(msg = '') {
    phase = 'menu';
    $('[data-menu="festa"]').classList.toggle('hidden', !api.festa);
    $('.ts-rlabel').textContent = validRecipe(B.recipe) ? 'Minha receita' : 'Inventar receita';
    $('.ts-mmsg').textContent = msg;
    showCoins();
    $('.ts-menu').classList.remove('hidden');
  }
  // a lojinha e a receita usam o painel do lado; a barraca mostra os enfeites e a bebida
  function sidePanel(cls, from) {
    back = from;
    el.classList.add(cls);
    $('.ts-menu').classList.add('hidden');
    $('.ts-end').classList.add('hidden');
    $('.ts-guest').setAttribute('display', 'none');
    $('.ts-order').innerHTML = '';
    $('.ts-cup').innerHTML = '';
    $('.ts-cup').setAttribute('transform', 'translate(160 262)');
    api.play('page');
  }
  function leaveSide(msg = '') {
    el.classList.remove('ts-shopping', 'ts-recipe');
    $('.ts-guest').removeAttribute('display');
    $('.ts-order').innerHTML = '';
    $('.ts-cup').innerHTML = '';
    api.play('tap');
    if (back === 'end') { phase = 'end'; $('.ts-end').classList.remove('hidden'); } else showMenu(msg);
  }

  // ---------- lojinha (v5.24) ----------
  let stab = 'deco';
  const shopSay = (t) => { $('.ts-stip').textContent = t; };
  const shopIcon = (it) => {
    if (it.slot === 'xicara') return cupIcon('xicara', 'amora');
    if (it.tab === 'deco') return decoIcon(it.id, api.nome());
    if (it.kind === 'tea') return `<span class="gw-emo">${TEAS[it.id].icon}</span>`;
    if (it.kind === 'extra') return sv(EXTRAS[it.id].art(0, 0, 1.1));
    if (it.kind === 'drink') return novaIcon(it.id);
    return cupIcon(it.id);
  };
  // um ingrediente na bancada, para ela ver como fica
  const preview = (it) => (it.kind === 'cup' ? { cup: it.id, tea: 'camomila', extras: [] } : it.kind === 'tea' ? { cup: TEAS[it.id].hot ? 'xicara' : 'copo', tea: it.id, extras: TEAS[it.id].hot ? [] : ['gelo'] } : { cup: 'xicara', tea: 'camomila', extras: [it.id] });
  function openShop(from) {
    phase = 'shop';
    sidePanel('ts-shopping', from);
    shopSay(B.coins ? 'Toque para comprar! Os enfeites aparecem na barraca. 🎪' : 'Sirva a família para ganhar moedinhas de chocolate! 🪙');
    renderShop();
  }
  function renderShop() {
    el.querySelectorAll('[data-stab]').forEach((b) => b.classList.toggle('on', b.dataset.stab === stab));
    $('.ts-sitems').innerHTML = SHOP.filter((it) => it.tab === stab).map((it) => {
      const own = has(it.id);
      const using = !!it.slot && decoOn(it.slot) === it.id;
      const tag = own ? (it.slot ? (using ? '✅ Usando' : 'Usar') : '✅ Já tem') : `🪙 ${it.price}`;
      return `<button class="te-it ts-sit ${using ? 'on' : ''} ${own ? 'own' : B.coins < it.price ? 'poor' : ''}" data-buy="${it.id}">${shopIcon(it)}<small>${it.name}</small><em>${tag}</em></button>`;
    }).join('');
    el.querySelectorAll('[data-buy]').forEach((b) => b.addEventListener('click', () => buy(b.dataset.buy)));
    showCoins();
  }
  function buy(id) {
    const it = SHOP_BY[id];
    if (!it || phase !== 'shop') return;
    if (!has(id)) {
      if (B.coins < it.price) { api.play('nope'); shopSay(`Faltam ${it.price - B.coins} moedinhas! Sirva mais clientes para ganhar. ☕🪙`); return; }
      B.coins -= it.price;
      B.own.push(id);
      if (it.slot) B.deco[it.slot] = id;
      saveB();
      api.play('coin');
      setTimeout(() => api.play('sparkle'), 250);
      shopSay(it.slot ? `Comprou: ${it.name}! 🎉 Olha como ficou a barraca!` : it.kind === 'drink' ? `Comprou a receita: ${it.name}! 🎉 Agora ela aparece no 🎉 Cardápio de festa!` : `Comprou: ${it.name}! 🎉 Agora a família pode pedir!`);
      $('.ts-fx').innerHTML = `<text class="ts-pop" x="150" y="150" font-size="30" text-anchor="middle">🎉</text>`;
    } else if (it.slot) {
      if (B.deco[it.slot] === id) delete B.deco[it.slot];
      else B.deco[it.slot] = id;
      saveB();
      api.play('pop');
      shopSay(B.deco[it.slot] ? `${it.name} na barraca! ✨` : `Guardou: ${it.name}.`);
    } else {
      api.play('tap');
      shopSay(`Você já tem: ${it.name}! 😊`);
    }
    $('.ts-cup').innerHTML = it.tab === 'ing' ? `<g transform="scale(1.35)">${cupSVG(preview(it))}</g>` : it.kind === 'drink' ? `<g transform="scale(${scaleOf(it.id)})">${novaSVG(novaSample(it.id), { big: false })}</g>` : '';
    renderDeco();
    renderShop();
  }

  // ---------- inventar a receita (v5.24) ----------
  let R = null;
  let rtab = 'cup';
  const RTIPS = { cup: 'Escolha o copo da sua receita! 🥤', base: 'Qual é a base? 🫖', cor: 'Uma pitadinha de pó mágico muda a cor! ✨', tops: 'Escolha até 3 coberturas! 🍦', nome: 'Toque nas palavras para trocar o nome! 🎲' };
  function openRecipe() {
    phase = 'recipe';
    sidePanel('ts-recipe', 'menu');
    const old = validRecipe(B.recipe) ? B.recipe : null;
    R = old ? { cup: avail(CUPS, old.cup) ? old.cup : 'xicara', base: old.base === 'leite' || old.base === 'choco' || avail(TEAS, old.base) ? old.base : 'leite', magic: old.magic || null,
      tops: old.tops.filter((t) => TOPS[t] && (!TOPS[t].shop || has(t))).slice(0, 3), name: old.name.slice(0, 3) }
      : { cup: 'xicara', base: 'leite', magic: 'rosa', tops: ['chant'], name: ['cha', 'magico', 'eu'] };
    rtab = 'cup';
    renderRecipe();
  }
  function renderRecipe() {
    el.querySelectorAll('[data-rtab]').forEach((b) => b.classList.toggle('on', b.dataset.rtab === rtab));
    $('.ts-rtip').textContent = RTIPS[rtab];
    $('.ts-cup').innerHTML = `<g transform="scale(${scaleOf(R.cup)})">${cupSVG(minhaCup(R), true)}</g>`;
    const nm = recipeName(R.name, api.nome());
    const fs = Math.min(17, 236 / (nm.length * 0.56));
    $('.ts-order').innerHTML = r(24, 36, 252, 52, '#FFFFFF', 22, 'stroke="#F49AC1" stroke-width="2.4"')
      + `<text x="150" y="55" font-size="11" font-weight="700" fill="#B07A9A" text-anchor="middle" ${FONT}>✨ a receita da ${esc(api.nome())} ✨</text>`
      + `<text x="150" y="77" font-size="${fs.toFixed(1)}" font-weight="900" fill="#D9263D" text-anchor="middle" ${FONT}>${esc(nm)}</text>`;
    let h = '';
    if (rtab === 'cup') h = Object.keys(CUPS).filter((id) => avail(CUPS, id)).map((id) => `<button class="te-it ${R.cup === id ? 'on' : ''}" data-rcup="${id}">${cupIcon(id)}<small>${CUPS[id].name}</small></button>`).join('');
    else if (rtab === 'base') h = baseButtons(R.base, 'rbase');
    else if (rtab === 'cor') h = magicButtons(R.magic);
    else if (rtab === 'tops') h = topButtons(R.tops);
    else {
      const g = NAME1.find((x) => x.id === R.name[0]) || NAME1[0];
      const w2 = NAME2.find((x) => x.id === R.name[1]) || NAME2[0];
      const w3 = NAME3.find((x) => x.id === R.name[2]) || NAME3[0];
      h = `<div class="ts-names"><button class="ts-nm" data-nm="0">${g.w}</button><button class="ts-nm" data-nm="1">${w2[g.g]}</button>`
        + `<button class="ts-nm" data-nm="2">${esc(typeof w3.w === 'function' ? w3.w(api.nome()) : w3.w)}</button><button class="ts-nm dice" data-nm="r" aria-label="Sortear">🎲</button></div>`;
    }
    $('.ts-ritems').innerHTML = h;
    const onR = (sel, fn) => el.querySelectorAll(sel).forEach((b) => b.addEventListener('click', () => { if (phase === 'recipe') fn(b); }));
    onR('[data-rcup]', (b) => { R.cup = b.dataset.rcup; api.play('pop'); renderRecipe(); });
    onR('[data-rbase]', (b) => { R.base = b.dataset.rbase; api.play('bubble'); renderRecipe(); });
    onR('[data-mag]', (b) => { R.magic = b.dataset.mag || null; api.play('sparkle'); renderRecipe(); });
    onR('[data-top]', (b) => { if (toggleTopR(b.dataset.top)) renderRecipe(); });
    onR('[data-nm]', (b) => {
      const LISTS = [NAME1, NAME2, NAME3];
      if (b.dataset.nm === 'r') R.name = LISTS.map((L) => pickOne(L).id);
      else {
        const k = +b.dataset.nm;
        const L = LISTS[k];
        const i = L.findIndex((x) => x.id === R.name[k]);
        R.name[k] = L[(i + 1) % L.length].id;
      }
      api.play('click');
      renderRecipe();
    });
  }
  function toggleTopR(id) {
    const i = R.tops.indexOf(id);
    if (i >= 0) { R.tops.splice(i, 1); api.play('tap'); return true; }
    if (R.tops.length >= 3) { api.play('nope'); $('.ts-rtip').textContent = 'No máximo 3 coberturas! Tire uma para trocar. 😊'; return false; }
    R.tops.push(id);
    api.play('pop');
    return true;
  }
  function saveRecipe() {
    if (phase !== 'recipe' || !R) return;
    B.recipe = { cup: R.cup, base: R.base, magic: R.magic || null, tops: R.tops.slice(0, 3), name: R.name.slice(0, 3) };
    saveB();
    api.play('magic');
    const nm = recipeName(B.recipe.name, api.nome());
    leaveSide(`💖 Receita guardada! Agora a família vai pedir ${recipeArt(B.recipe.name)} ${nm}!`);
  }

  el.querySelectorAll('.ts-tabs button').forEach((b) => b.addEventListener('click', () => { api.play('tap'); tab = b.dataset.tab; renderItems(); }));
  el.querySelectorAll('[data-stab]').forEach((b) => b.addEventListener('click', () => { api.play('tap'); stab = b.dataset.stab; $('.ts-cup').innerHTML = ''; renderShop(); }));
  el.querySelectorAll('[data-rtab]').forEach((b) => b.addEventListener('click', () => { api.play('tap'); rtab = b.dataset.rtab; renderRecipe(); }));
  $('[data-x="shop"]').addEventListener('click', () => openShop('menu'));
  $('[data-x="eshop"]').addEventListener('click', () => openShop('end'));
  $('[data-x="recipe"]').addEventListener('click', openRecipe);
  $('[data-x="mclose"]').addEventListener('click', close); // o menu cobre o 🚪 Fechar de baixo
  $('[data-x="sback"]').addEventListener('click', () => leaveSide());
  $('[data-x="rback"]').addEventListener('click', () => leaveSide());
  $('[data-x="rsave"]').addEventListener('click', saveRecipe);
  // o sininho do balcão toca (menos enquanto ela enche ou leva a bandeja)
  $('.ts-deco').addEventListener('pointerdown', (ev) => {
    const bell = ev.target.closest && ev.target.closest('.ts-bell');
    if (!bell || phase === 'pour' || phase === 'carry') return;
    ev.stopPropagation();
    api.play('ring');
    bell.classList.remove('ring');
    void bell.getBoundingClientRect();
    bell.classList.add('ring');
  });
  $('[data-x="serve"]').addEventListener('click', () => {
    if (busy || !onNext) return;
    // entrando no chacoalhar: o iPhone pede licença para o sensor num toque
    if (isFesta() && phase === 'pour' && order.kind === 'bolha') askMotion();
    onNext();
  });
  $('[data-x="peek"]').addEventListener('click', peek);
  $('.ts-order').addEventListener('pointerdown', () => { if (memo.flipped) peek(); });
  $('[data-x="out"]').addEventListener('click', () => {
    if (busy) return;
    stopAll();
    el.classList.remove('ts-pouring', 'ts-carrying', 'ts-tilt');
    if (served && qi < queue.length) { finish(); return; }
    close();
  });
  el.querySelectorAll('[data-menu]').forEach((b) => b.addEventListener('click', () => { api.play('tap'); start(b.dataset.menu); }));
  // segurar para encher: no botão grande ou na cena; levar: tocar do lado que está caindo; chacoalhar: arrastar o copo
  const hold = $('.ts-hold');
  hold.addEventListener('pointerdown', holdOn);
  hold.addEventListener('contextmenu', (ev) => ev.preventDefault());
  $('.ts-svg').addEventListener('pointerdown', (ev) => {
    if (phase === 'pour') holdOn(ev);
    else if (phase === 'carry') ptrAt(ev);
    else if (S) shakeDown(ev);
    else if (D.on) drawDown(ev);
    else if (phase === 'step' && order && order.kind === 'limo' && fi === 0) { if (ev.cancelable) ev.preventDefault(); squeeze(); }
  });
  $('.ts-svg').addEventListener('pointermove', (ev) => { if (phase === 'carry' && C && C.ptr !== null) ptrAt(ev); });
  // as mãozinhas: segurar o lado que está caindo
  el.querySelectorAll('[data-lift]').forEach((b) => {
    b.addEventListener('pointerdown', (ev) => { if (ev.cancelable) ev.preventDefault(); if (phase === 'carry' && C) { C.keys = +b.dataset.lift; b.classList.add('on'); } });
    b.addEventListener('contextmenu', (ev) => ev.preventDefault());
  });
  const holdUp = () => {
    holdOff();
    if (C) { C.ptr = null; C.keys = 0; }
    if (S) S.drag = null;
    stirAt = null;
    clearInterval(chantT);
    D.drawing = false;
    if (K && K.drag) scoopUp();
    el.querySelectorAll('[data-lift].on').forEach((b) => b.classList.remove('on'));
  };
  window.addEventListener('pointerup', holdUp);
  window.addEventListener('pointercancel', holdUp);
  window.addEventListener('pointermove', shakeMove);
  window.addEventListener('pointermove', tiltMove);
  window.addEventListener('pointermove', drawMove);
  window.addEventListener('keydown', keyDown);
  window.addEventListener('keyup', keyUp);
  $('[data-x="bye"]').addEventListener('click', close);
  // o cardápio de festa abre depois da primeira rodada completa; v5.24: o menu também aparece quando ela já tem moedinhas, compras ou receita
  if (api.festa || B.coins > 0 || B.own.length || validRecipe(B.recipe) || api.allShop) { setNext('🫖 Encher!', false, null); showMenu(); } else start('cha');
  return new Promise((res) => { resolveFn = res; });
}
