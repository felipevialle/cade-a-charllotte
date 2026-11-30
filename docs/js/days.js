// Os 26 esconderijos: 30/11 (chegada) até 25/12 (despedida).
// room: 0 Sala, 1 Cozinha, 2 Banheiro, 3 Quarto
// slot: lugar na casa (ver art.js). x,y = quadril da Charllotte (coordenadas do cômodo). s = escala. r = rotação.
// pose: opções do desenho (ver charllotte.js). open: móveis que já começam abertos.
// back/front: enfeites extras desenhados atrás/na frente dela (no mesmo slot) ou em outro slot (props).

const bubbles = (pts) => pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF" stroke="#D6ECF7" stroke-width="1"/>`).join('');
const floatBubbles = (pts) => pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF" fill-opacity=".35" stroke="#A9D8F0" stroke-width="1.2"/>`).join('');
const zzz = (x, y) => `<g fill="#7B6FD6" font-family="Arial Rounded MT Bold, Arial, sans-serif" font-weight="900">
  <text x="${x}" y="${y}" font-size="11">z</text><text x="${x - 9}" y="${y - 12}" font-size="15">Z</text><text x="${x - 20}" y="${y - 28}" font-size="19">Z</text></g>`;
const duck = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="10" ry="7" fill="#FFD43B"/><circle cx="6" cy="-10" r="6" fill="#FFD43B"/><path d="M11 -10 L17 -8 L11 -6 Z" fill="#FF8C42"/><circle cx="7" cy="-12" r="1.3" fill="#333"/></g>`;
const flourPile = `<ellipse cx="230" cy="447" rx="52" ry="7" fill="#FFFFFF"/><circle cx="190" cy="444" r="6" fill="#fff"/><circle cx="268" cy="443" r="7" fill="#fff"/><circle cx="252" cy="446" r="5" fill="#fff"/>`;
const flourPuffs = `<g fill="#FFFFFF" opacity=".9"><circle cx="200" cy="430" r="5"/><circle cx="262" cy="426" r="4"/><circle cx="248" cy="418" r="3"/><circle cx="212" cy="418" r="2.5"/><circle cx="232" cy="412" r="2"/></g>`;
const iceCubes = `<g><rect x="34" y="296" width="14" height="14" rx="3" fill="#E8F8FF" stroke="#A9DDF5"/><rect x="104" y="318" width="13" height="13" rx="3" fill="#E8F8FF" stroke="#A9DDF5"/></g>`;

export const HIDEOUTS = [
  { // 0 — 30/11
    room: 0, slot: 'mailboxTop', x: 236, y: 456, s: 0.4, pose: { arms: 'wave', legs: 'dangle', mouth: 'open' },
    letter: 'Cheguei do Polo Norte! Estou sentadinha pertinho da árvore, em cima da caixinha onde ficam as cartas para o Papai Noel.',
    caption: 'Cheguei! Em cima da caixa de cartinhas', found: 'Oba, você me achou! Prazer, eu sou a Charllotte!',
  },
  { // 1
    room: 1, slot: 'freezer', x: 82, y: 330, s: 0.34, pose: { arms: 'hold', legs: 'front', item: 'popsicle', mouth: 'o' }, back: iceCubes,
    letter: 'Brrr! Acordei com calor e fui para o lugar mais gelado da casa, onde mora o gelo.',
    caption: 'Picolé no congelador', found: 'Brrr! Achou! Meu nariz virou picolé!',
  },
  { // 2
    room: 0, slot: 'lamp', x: 215, y: 72, s: 0.32, pose: { arms: 'up', legs: 'swing', mouth: 'open' },
    letter: 'Hoje eu fui brincar de balanço... num balanço que acende! Olhe para cima!',
    caption: 'Balançando no lustre', found: 'Wiii! Você me achou lá no alto!',
  },
  { // 3
    room: 2, slot: 'sink', x: 258, y: 422, s: 0.3, pose: { arms: 'wave', legs: 'none', mouth: 'open' },
    front: { slot: 'sinkFront', svg: bubbles([[234, 414, 6], [244, 411, 7], [272, 414, 6], [284, 411, 7], [296, 414, 6], [306, 411, 4]]) + floatBubbles([[238, 384, 5], [290, 366, 4], [304, 390, 3]]) },
    letter: 'Fiz um banho de espuma num lugar pequenininho, onde você lava as mãos.',
    caption: 'Banho de espuma na pia', found: 'Ops! Fui pega no banho! Hihihi!',
  },
  { // 4
    room: 3, slot: 'plush', x: 349, y: 410, s: 0.3, pose: { arms: 'down', legs: 'dangle', eyes: 'happy' },
    letter: 'Hoje eu me disfarcei de bichinho de pelúcia. Será que você vai me reconhecer no meio dos brinquedos?',
    caption: 'Disfarçada de pelúcia', found: 'Ah, não! Meu disfarce era perfeito!',
  },
  { // 5
    room: 1, slot: 'cookieJar', x: 318, y: 424, s: 0.28, pose: { arms: 'up', legs: 'none', item: 'cookie', mouth: 'open' },
    letter: 'Hmmm... que cheirinho de biscoito! Acho que eu me enfiei num potinho...',
    caption: 'Com a mão no pote de biscoitos', found: 'Nhac! Achou! Só comi três... ou dez!',
  },
  { // 6
    room: 0, slot: 'treeBranch', x: 140, y: 416, s: 0.28, pose: { arms: 'wave', legs: 'dangle' },
    letter: 'Hoje eu virei enfeite de Natal! Procure no meio das bolinhas e das luzinhas.',
    caption: 'Virei enfeite da árvore', found: 'Plim! Sou o enfeite mais bonito, né?',
  },
  { // 7
    room: 2, slot: 'tub', x: 128, y: 492, s: 0.4, pose: { arms: 'wave', legs: 'none', mouth: 'open' },
    front: { slot: 'tubFront', svg: bubbles([[34, 464, 9], [50, 458, 11], [70, 462, 8], [92, 456, 12], [112, 462, 9], [146, 460, 10], [166, 455, 12], [186, 462, 9], [206, 458, 10]]) + duck(66, 452, 0.9) + duck(180, 450, 0.8) + floatBubbles([[92, 420, 6], [168, 410, 5], [140, 396, 4]]) },
    letter: 'Patinhos, espuma e uma cortina fechada... quem será que está tomando banho aí atrás?',
    caption: 'Banho com os patinhos', found: 'Quack! Achou! Os patinhos me entregaram!',
  },
  { // 8
    room: 3, slot: 'lights', x: 160, y: 177, s: 0.34, r: 10, pose: { arms: 'zip', legs: 'swing', item: 'candycane', mouth: 'open' },
    letter: 'Uhuuul! Hoje eu fiz uma tirolesa num fio cheio de luzinhas coloridas!',
    caption: 'Tirolesa no pisca-pisca', found: 'Iuhuuu! Você me pegou no meio da descida!',
  },
  { // 9
    room: 1, slot: 'flour', x: 236, y: 434, s: 0.32, r: -90, pose: { arms: 'up', legs: 'spread', eyes: 'happy', mouth: 'open' },
    back: flourPile, after: flourPuffs,
    letter: 'Lá no Polo Norte tem neve... aqui eu fiz neve com uma coisa branquinha de fazer bolo!',
    caption: 'Anjo de neve na farinha', found: 'Atchim! Achou! Fiquei parecendo um boneco de neve!',
  },
  { // 10
    room: 0, slot: 'cushion', x: 370, y: 494, s: 0.38, pose: { arms: 'edge', legs: 'none' },
    letter: 'Estou escondida num lugar fofinho, onde a família senta para ver filme.',
    caption: 'Escondida nas almofadas', found: 'Psiu! Achou! Que almofada gostosa!',
  },
  { // 11
    room: 3, slot: 'chest', x: 269, y: 550, s: 0.32, pose: { arms: 'up', legs: 'none', mouth: 'open' },
    letter: 'Estou guardadinha junto com os brinquedos, dentro de uma caixa com tampa.',
    caption: 'Surpresa no baú!', found: 'Surpresaaa! Buuu! Te assustei?',
  },
  { // 12
    room: 2, slot: 'mirror', x: 258, y: 328, s: 0.27, pose: { arms: 'hold', legs: 'front', item: 'toothbrush' },
    letter: 'Escovei os dentes e me escondi atrás do espelho! Espelho, espelho meu...',
    caption: 'Atrás do espelho', found: 'Dentes limpinhos! E você me achou!',
  },
  { // 13
    room: 1, slot: 'fridgeTop', x: 80, y: 211, s: 0.34, r: -90, pose: { arms: 'down', legs: 'dangle', eyes: 'closed' },
    after: zzz(54, 186),
    letter: 'Subi no lugar mais alto da cozinha para tirar uma soneca. Lá em cima é geladinho!',
    caption: 'Cochilo em cima da geladeira', found: 'Uaaah! Você me acordou! Hihi!',
  },
  { // 14
    room: 0, slot: 'stocking', x: 358, y: 338, s: 0.27, pose: { arms: 'edge', legs: 'none', mouth: 'open' },
    letter: 'Me escondi dentro de uma meia gigante! Mas não é meia de pé... é meia de Natal!',
    caption: 'Dentro da meia de Natal', found: 'Achou! Será que cabe um presente aqui comigo?',
  },
  { // 15
    room: 3, slot: 'bed', x: 116, y: 461, s: 0.34, r: -90, pose: { arms: 'down', legs: 'dangle', eyes: 'closed' },
    after: zzz(82, 424),
    letter: 'Ufa, que noite cansativa! Fui dormir num lugar bem quentinho e fofinho...',
    caption: 'Dormindo na sua cama', found: 'Zzz... Hã? Ah, você me achou!',
  },
  { // 16
    room: 2, slot: 'toilet', x: 350, y: 404, s: 0.32, open: ['toilet'], pose: { arms: 'hold', legs: 'dangle', item: 'rod', line: 300, mouth: 'open' },
    letter: 'Fui pescar! Mas não foi num rio nem no mar... foi num lugar que tem descarga!',
    caption: 'Pescando no vaso', found: 'Achou! Pesquei um peixinho de borracha!',
  },
  { // 17
    room: 1, slot: 'upperCab', x: 244, y: 198, s: 0.31, pose: { arms: 'wave', legs: 'dangle' },
    letter: 'Estou num armário lá no alto, junto com as canecas de chocolate quente.',
    caption: 'Entre as canecas', found: 'Achou! Bora fazer chocolate quente?',
  },
  { // 18
    room: 0, slot: 'mailboxIn', x: 236, y: 570, s: 0.3, pose: { arms: 'none', legs: 'none', mouth: 'o' },
    letter: 'Vim conferir se você já escreveu sua cartinha para o Papai Noel! Procure onde as cartas ficam guardadas.',
    caption: 'Conferindo as cartinhas', found: 'Achou! E aí, cadê a sua cartinha?',
  },
  { // 19
    room: 3, slot: 'underBed', x: 150, y: 604, s: 0.36, pose: { arms: 'edge', body: false, mouth: 'o' },
    letter: 'Estou num lugar escurinho... bem embaixo de onde você dorme!',
    caption: 'Debaixo da cama', found: 'Bu! Achou! Aqui só tem poeira e meia perdida!',
  },
  { // 20
    room: 2, slot: 'towel', x: 120, y: 190, s: 0.34, pose: { arms: 'down', legs: 'dangle', eyes: 'happy' },
    letter: 'Tomei banho e me pendurei para secar junto com as toalhas!',
    caption: 'Secando no toalheiro', found: 'Achou! Já estou sequinha!',
  },
  { // 21
    room: 1, slot: 'fridge', x: 92, y: 420, s: 0.33, pose: { arms: 'hold', legs: 'dangle', item: 'cookie', mouth: 'o' },
    letter: 'Vim buscar leite para os biscoitos do Papai Noel e fiquei presa num lugar bem gelado!',
    caption: 'Dentro da geladeira', found: 'Brrr! Ainda bem que você abriu a porta!',
  },
  { // 22
    room: 0, slot: 'treeTop', x: 132, y: 274, s: 0.25, pose: { arms: 'wave', legs: 'dangle', eyes: 'happy' },
    letter: 'Hoje eu quis brilhar como uma estrela! Olhe bem lá no alto da árvore.',
    caption: 'No topo da árvore', found: 'Brilha, brilha, estrelinha! Achou!',
  },
  { // 23
    room: 3, slot: 'window', x: 130, y: 282, s: 0.36, pose: { arms: 'wave', legs: 'dangle', mouth: 'open' },
    letter: 'Estou olhando a neve cair e procurando o trenó do Papai Noel no céu.',
    caption: 'Esperando o trenó na janela', found: 'Achou! Será que o trenó já está chegando?',
  },
  { // 24
    room: 1, slot: 'lowerCab', x: 220, y: 568, s: 0.33, pose: { arms: 'hold', legs: 'front', item: 'spoon', mouth: 'open' },
    letter: 'Amanhã é Natal! Fui procurar panelas para ajudar na ceia.',
    caption: 'Ajudando na ceia', found: 'Achou! Hoje tem ceia de Natal!',
  },
  { // 25 — 25/12
    room: 0, slot: 'presents', x: 160, y: 556, s: 0.4, pose: { arms: 'hold', legs: 'dangle', item: 'gift', eyes: 'happy', mouth: 'open' },
    letter: 'FELIZ NATAL! Tenho uma última surpresa para você... procure perto dos presentes!',
    caption: 'Feliz Natal!', found: 'Feliz Natal! Esse presente é para você!',
  },
];

export const TOTAL_DAYS = HIDEOUTS.length; // 26

export function dayLabel(d) {
  return d === 0 ? '30 de novembro' : `${d} de dezembro`;
}
export function dayShort(d) {
  return d === 0 ? '30/11' : `${d}/12`;
}
export function dayTitle(d) {
  return d === 0 ? 'Chegada' : `Dia ${d}`;
}

// O dia "vira" às 6h da manhã.
const DAY_STARTS_AT = 6;

export function season(now = new Date()) {
  const eff = new Date(now.getTime() - DAY_STARTS_AT * 3600e3);
  const y = eff.getFullYear();
  const m = eff.getMonth();
  const d = eff.getDate();
  if (m === 10 && d === 30) return { state: 'active', year: y, today: 0 };
  if (m === 11 && d <= 25) return { state: 'active', year: y, today: d };
  if (m === 11) return { state: 'over', year: y, today: 25 };
  // janeiro a 29/nov: antes da próxima chegada (álbum do ano anterior continua disponível)
  const next = new Date(y, 10, 30, DAY_STARTS_AT);
  const daysLeft = Math.ceil((next.getTime() - now.getTime()) / 86400e3);
  return { state: 'before', year: m <= 10 && !(m === 10 && d === 30) ? y - 1 : y, nextYear: y, today: -1, daysLeft };
}

export const GREETINGS = ['Bom dia, {nome}!', 'Oi, {nome}!', 'Acordou, {nome}?', 'Psiu, {nome}!', 'Olá, {nome}!', 'Bom diaaa, {nome}!'];
