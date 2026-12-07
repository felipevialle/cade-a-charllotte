// Os 26 esconderijos: 30/11 (chegada) até 25/12 (despedida).
// room: 0 Sala, 1 Cozinha, 2 Banheiro, 3 Quarto, 4 Escritório, 5 Quintal, 6 Sótão, 7 Vila das Abóboras
// slot: lugar na casa (ver art.js). x,y = quadril da Charllotte (coordenadas do cômodo). s = escala. r = rotação.
// pose: opções do desenho (ver charllotte.js). open: móveis que já começam abertos.
// back/after: enfeites desenhados atrás/na frente dela no mesmo slot. front: enfeites em outro slot.
import { MESS, rng } from './art.js';

const bubbles = (pts) => pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF" stroke="#D6ECF7" stroke-width="1"/>`).join('');
const floatBubbles = (pts) => pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF" fill-opacity=".35" stroke="#A9D8F0" stroke-width="1.4"/>`).join('');
const zzz = (x, y) => `<g fill="#7B6FD6" font-family="Arial Rounded MT Bold, Arial, sans-serif" font-weight="900">
  <text x="${x}" y="${y}" font-size="13">z</text><text x="${x - 11}" y="${y - 14}" font-size="18">Z</text><text x="${x - 24}" y="${y - 33}" font-size="23">Z</text></g>`;
const duck = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="12" ry="8" fill="#FFD43B"/><circle cx="7" cy="-11" r="7" fill="#FFD43B"/><path d="M13 -11 L20 -9 L13 -7 Z" fill="#FF8C42"/><circle cx="9" cy="-13" r="1.5" fill="#333"/></g>`;
const flourPile = `<ellipse cx="322" cy="249" rx="66" ry="7" fill="#FFFFFF"/><circle cx="268" cy="246" r="7" fill="#fff"/><circle cx="378" cy="245" r="8" fill="#fff"/><circle cx="356" cy="248" r="6" fill="#fff"/>`;
const flourPuffs = `<g fill="#FFFFFF" opacity=".9"><circle cx="286" cy="226" r="6"/><circle cx="372" cy="220" r="5"/><circle cx="352" cy="208" r="3.5"/><circle cx="300" cy="206" r="3"/><circle cx="326" cy="200" r="2.5"/></g>`;
const iceCubes = `<g><rect x="58" y="126" width="16" height="16" rx="3" fill="#E8F8FF" stroke="#A9DDF5"/><rect x="80" y="132" width="14" height="14" rx="3" fill="#E8F8FF" stroke="#A9DDF5"/></g>`;
const tinsel = `<path d="M730 300 Q750 270 772 292 Q794 270 816 300" fill="none" stroke="#FFD23F" stroke-width="5" stroke-linecap="round"/>`;

import { BEACH_IN_HIDEOUTS } from './beach-in.js';
import { BEACH_OUT_HIDEOUTS } from './beach-out.js';
import { VILA_MORE_HIDEOUTS } from './vila-rooms.js';

// esconderijos da Casa de Praia (quando os pais marcam que a família está lá)
export const BEACH_HIDEOUTS = [...BEACH_IN_HIDEOUTS, ...BEACH_OUT_HIDEOUTS];

export const HIDEOUTS = [
  { // 0 — 30/11
    room: 0, slot: 'mailboxTop', x: 568, y: 262, s: 0.45, pose: { arms: 'wave', legs: 'dangle', mouth: 'open' },
    letter: 'Cheguei do Polo Norte! Estou sentadinha pertinho da árvore, em cima da caixinha onde ficam as cartas para o Papai Noel.',
    riddle: 'Cheguei do Polo Norte! Estou sentadinha no telhado redondo de uma casinha vermelha que guarda pedidos para o bom velhinho, do ladinho do pinheiro de bolinhas. ✉️',
    caption: 'Cheguei! Em cima da caixa de cartinhas', found: 'Oba, você me achou! Prazer, eu sou a Charllotte!',
  },
  { // 1
    room: 1, slot: 'freezer', x: 112, y: 166, s: 0.36, pose: { arms: 'hold', legs: 'front', item: 'popsicle', mouth: 'o' }, back: iceCubes,
    letter: 'Brrr! Acordei com calor e fui para o lugar mais gelado da casa, onde mora o gelo.',
    riddle: 'Brrr! Entrei numa portinha lá no alto onde até a água vira pedra. Meu picolé nem derrete! 🧊',
    caption: 'Picolé no congelador', found: 'Brrr! Achou! Meu nariz virou picolé!',
  },
  { // 2
    room: 0, slot: 'lamp', x: 600, y: 94, s: 0.34, pose: { arms: 'up', legs: 'swing', mouth: 'open' },
    letter: 'Hoje eu fui brincar de balanço... num balanço que acende! Olhe para cima!',
    riddle: 'Hoje o meu balanço não tem corda: ele desce do teto num fio comprido, usa um chapéu amarelo e acende! Wiii! 💡',
    caption: 'Balançando no lustre', found: 'Wiii! Você me achou lá no alto!',
  },
  { // 3
    room: 2, slot: 'sink', x: 478, y: 240, s: 0.34, pose: { arms: 'wave', legs: 'none', mouth: 'open' },
    front: { slot: 'sinkFront', svg: bubbles([[436, 228, 7], [448, 224, 9], [462, 230, 6], [498, 229, 7], [512, 224, 9], [527, 229, 7], [539, 225, 5], [482, 180, 7]]) + floatBubbles([[440, 190, 6], [524, 172, 5], [542, 198, 4]]) },
    letter: 'Fiz um banho de espuma num lugar pequenininho, onde você lava as mãos.',
    riddle: 'Fiz uma banheira de espuma do meu tamanho: ela é branquinha, tem uma torneira prateada e mora embaixo de uma portinha que vira espelho. 🫧',
    caption: 'Banho de espuma na pia', found: 'Ops! Fui pega no banho! Hihihi!',
  },
  { // 4
    room: 3, slot: 'plush', x: 500, y: 219, s: 0.3, pose: { arms: 'down', legs: 'dangle', eyes: 'happy' },
    letter: 'Hoje eu me disfarcei de bichinho de pelúcia. Será que você vai me reconhecer no meio dos brinquedos?',
    riddle: 'Fiquei paradinha igual estátua no meio de três amigos fofinhos que nunca piscam. Um deles usa gorro e mora no gelo! 🐧',
    caption: 'Disfarçada de pelúcia', found: 'Ah, não! Meu disfarce era perfeito!',
  },
  { // 5
    room: 1, slot: 'cookieJar', x: 615, y: 222, s: 0.32, pose: { arms: 'up', legs: 'none', item: 'cookie', mouth: 'open' },
    letter: 'Hmmm... que cheirinho de biscoito! Acho que eu me enfiei num potinho...',
    riddle: 'Nhac! Estou numa barriga azul com um coração vermelho, cheia de coisas crocantes. Levante o chapeuzinho dela! 🍪',
    caption: 'Com a mão no pote de biscoitos', found: 'Nhac! Achou! Só comi três... ou dez!',
  },
  { // 6
    room: 0, slot: 'treeBranch', x: 432, y: 244, s: 0.32, pose: { arms: 'wave', legs: 'dangle' },
    letter: 'Hoje eu virei enfeite de Natal! Procure no meio das bolinhas e das luzinhas.',
    riddle: 'Virei enfeite! Estou pendurada no meio de bolinhas brilhantes, num gigante verdinho que usa uma estrela de chapéu. ✨',
    caption: 'Virei enfeite da árvore', found: 'Plim! Sou o enfeite mais bonito, né?',
  },
  { // 7
    room: 2, slot: 'tub', x: 210, y: 312, s: 0.48, pose: { arms: 'wave', legs: 'none', mouth: 'open' },
    front: { slot: 'tubFront', svg: bubbles([[56, 280, 10], [76, 272, 12], [100, 279, 10], [126, 271, 13], [152, 279, 10], [252, 277, 11], [278, 269, 13], [304, 277, 10], [330, 271, 12], [354, 279, 10], [370, 273, 9]]) + duck(116, 266, 1.1) + duck(318, 262, 1) + floatBubbles([[140, 230, 7], [282, 214, 6], [252, 190, 5]]) },
    letter: 'Patinhos, espuma e uma cortina fechada... quem será que está tomando banho aí atrás?',
    riddle: 'Quack! Uns amiguinhos amarelos que boiam estão me fazendo companhia atrás de um pano cor-de-rosa de bolinhas brancas. Splash! 🦆',
    caption: 'Banho com os patinhos', found: 'Quack! Achou! Os patinhos me entregaram!',
  },
  { // 8 — o QUINTAL abre hoje
    room: 5, slot: 'snowman', x: 394, y: 360, s: 0.44, pose: { arms: 'wave', legs: 'dangle', mouth: 'open' },
    letter: 'Fui brincar na neve lá no QUINTAL e fiz um amigo bem geladinho... procure pertinho dele!',
    riddle: 'Fui brincar lá fora e fiz um amigo de nariz de cenoura, cartola preta e cachecol vermelho. Ele é tão gelado que eu me escondi atrás dele! ⛄',
    caption: 'Escondida atrás do boneco de neve', found: 'Achou! Gostou do meu amigo de neve?',
  },
  { // 9
    room: 1, slot: 'flour', x: 322, y: 232, s: 0.36, r: -90, pose: { arms: 'up', legs: 'spread', eyes: 'happy', mouth: 'open' },
    back: flourPile, after: flourPuffs,
    letter: 'Lá no Polo Norte tem neve... aqui eu fiz neve com uma coisa branquinha de fazer bolo!',
    riddle: 'Fiz um anjinho de neve... mas a minha neve não é gelada: é fininha, branquinha e vira bolo! Procure do lado de um saco que espirra. 🎂',
    caption: 'Anjo de neve na farinha', found: 'Atchim! Achou! Fiquei parecendo um boneco de neve!',
  },
  { // 10
    room: 3, slot: 'lights', x: 420, y: 143, s: 0.42, r: 10, pose: { arms: 'zip', legs: 'swing', item: 'candycane', mouth: 'open' },
    letter: 'Uhuuul! Hoje eu fiz uma tirolesa num fio cheio de luzinhas coloridas!',
    riddle: 'Uhuuul! Desci de tirolesa num varal de gotinhas coloridas que acendem, lá no alto, pertinho das estrelas coladas na parede! 🌟',
    caption: 'Tirolesa no pisca-pisca', found: 'Iuhuuu! Você me pegou no meio da descida!',
  },
  { // 11
    room: 3, slot: 'chest', x: 1054, y: 364, s: 0.34, pose: { arms: 'up', legs: 'none', mouth: 'open' },
    letter: 'Estou guardadinha junto com os brinquedos, dentro de um baú cor-de-rosa com tampa.',
    riddle: 'No cantinho, do lado dos livros, tem um coração branco num móvel cor-de-rosa que guarda brinquedos. Levante a tampa dele... BU! 💗',
    caption: 'Surpresa no baú!', found: 'Surpresaaa! Buuu! Te assustei?',
  },
  { // 12
    room: 2, slot: 'mirror', x: 476, y: 176, s: 0.32, pose: { arms: 'hold', legs: 'front', item: 'toothbrush' },
    letter: 'Escovei os dentes e me escondi atrás do espelho! Espelho, espelho meu...',
    riddle: 'Escovei os dentes e entrei atrás de uma portinha que, fechada, mostra a sua cara! 🪥',
    caption: 'Atrás do espelho', found: 'Dentes limpinhos! E você me achou!',
  },
  { // 13
    room: 5, slot: 'birdhouse', x: 511, y: 118, s: 0.36, pose: { arms: 'wave', legs: 'dangle', eyes: 'happy' },
    letter: 'Piu, piu! Hoje eu fui visitar os passarinhos lá fora e subi no telhadinho da casa deles!',
    riddle: 'Piu! Subi num telhadinho vermelho em cima de um poste. Quem mora lá embaixo dele entra por uma porta redonda e sabe voar! 🐦',
    caption: 'No telhado da casa dos passarinhos', found: 'Piu! Achou! Os passarinhos são meus amigos!',
  },
  { // 14
    room: 0, slot: 'stocking', x: 790, y: 228, s: 0.3, pose: { arms: 'edge', legs: 'none', mouth: 'open' },
    letter: 'Me escondi dentro de uma meia gigante! Mas não é meia de pé... é meia de Natal!',
    riddle: 'Entrei numa coisa que tem calcanhar mas não tem pé! Ela fica pendurada perto do fogo esperando presentes... procure a verde. 🧦',
    caption: 'Dentro da meia de Natal', found: 'Achou! Será que cabe um presente aqui comigo?',
  },
  { // 15 — o SÓTÃO abre hoje
    room: 6, slot: 'rockingHorse', x: 385, y: 280, s: 0.4, pose: { arms: 'up', legs: 'dangle', mouth: 'open' },
    letter: 'Hoje eu subi até o SÓTÃO! Lá em cima tem um cavalinho que balança... upa, upa!',
    riddle: 'Upa, upa! Lá no lugar mais alto da casa, montei num amigo de crina vermelha que não come capim e anda sem sair do lugar. 🐴',
    caption: 'Upa, upa no cavalinho', found: 'Iiiirrá! Achou! Quer dar uma volta?',
  },
  { // 16
    room: 2, slot: 'toilet', x: 655, y: 214, s: 0.38, open: ['toilet'], pose: { arms: 'hold', legs: 'dangle', item: 'rod', line: 312, mouth: 'open' },
    letter: 'Fui pescar! Mas não foi num rio nem no mar... foi num lugar que tem descarga!',
    riddle: 'Fui pescar num lago bem esquisito: ele é branquinho, tem uma tampa que levanta e faz um barulhão de cachoeira! 🎣',
    caption: 'Pescando no vaso', found: 'Achou! Pesquei um peixinho de borracha!',
  },
  { // 17
    room: 1, slot: 'fridgeTop', x: 104, y: 49, s: 0.38, r: -90, pose: { arms: 'down', legs: 'dangle', eyes: 'closed' },
    after: zzz(66, 30),
    letter: 'Subi no lugar mais alto da cozinha para tirar uma soneca. Lá em cima é geladinho!',
    riddle: 'Tirei uma soneca no telhado de um armário gelado, do ladinho de uma caixa de cereal. Lá em cima ninguém me acha! 😴',
    caption: 'Cochilo em cima da geladeira', found: 'Uaaah! Você me acordou! Hihi!',
  },
  { // 18
    room: 0, slot: 'mailboxIn', x: 568, y: 392, s: 0.34, pose: { arms: 'none', legs: 'none', mouth: 'o' },
    letter: 'Vim conferir se você já escreveu sua cartinha para o Papai Noel! Procure onde as cartas ficam guardadas.',
    riddle: 'Vim espiar os pedidos de Natal! Estou bem quietinha na barriga de uma coisa vermelha que tem uma bolinha dourada no lugar da boca. ✉️',
    caption: 'Conferindo as cartinhas', found: 'Achou! E aí, já mandou a sua cartinha?',
  },
  { // 19
    room: 5, slot: 'sled', x: 748, y: 304, s: 0.42, pose: { arms: 'up', legs: 'front', mouth: 'open' },
    letter: 'Uhuuu! Hoje eu fui andar de trenó lá fora, em cima do morrinho de neve!',
    riddle: 'Uhuuu! Desci o morrinho branco numa coisa vermelha que não tem rodas, mas escorrega que é uma beleza! 🛷',
    caption: 'Andando de trenó', found: 'Wiii! Achou! Segura que lá vou eu!',
  },
  { // 20
    room: 6, slot: 'trunk', x: 160, y: 346, s: 0.42, pose: { arms: 'up', legs: 'none', mouth: 'open' },
    letter: 'Achei um baú antigo cheio de tesouros lá no sótão... e entrei nele!',
    riddle: 'Achei um tesouro! Ele tem cintos dourados, um buraquinho de chave e mora onde o telhado é inclinado. Entrei nele! 🗝️',
    caption: 'Tesouro no baú antigo', found: 'Achou! Eu sou o tesouro mais valioso!',
  },
  { // 21
    room: 3, slot: 'underBed', x: 712, y: 410, s: 0.42, pose: { arms: 'edge', body: false, mouth: 'o' },
    letter: 'Estou num lugar escurinho... bem embaixo de onde você dorme!',
    riddle: 'Estou num lugar escurinho, onde moram a poeira e as meias perdidas... bem embaixo dos seus sonhos! 🌙',
    caption: 'Debaixo da cama', found: 'Bu! Achou! Aqui só tem poeira e meia perdida!',
  },
  { // 22
    room: 1, slot: 'fridge', x: 120, y: 258, s: 0.34, pose: { arms: 'hold', legs: 'dangle', item: 'cookie', mouth: 'o' },
    letter: 'Vim buscar leite para os biscoitos do Papai Noel e fiquei presa num lugar bem gelado!',
    riddle: 'Brrr! Fiquei presa atrás de uma porta grandona cheia de ímãs e desenhos. Lá dentro tem leite, ovos e cenouras! 🥛',
    caption: 'Dentro da geladeira', found: 'Brrr! Ainda bem que você abriu a porta!',
  },
  { // 23
    room: 6, slot: 'ornamentBox', x: 775, y: 318, s: 0.36, pose: { arms: 'up', legs: 'none', eyes: 'happy' }, back: tinsel,
    letter: 'Fui buscar os enfeites de Natal guardados no sótão e acabei caindo dentro da caixa!',
    riddle: 'Fui buscar os brilhos guardados lá no alto e caí dentro! Estou numa coisa de papelão cheia de bolinhas e fio dourado, que só abre em dezembro. 🎄',
    caption: 'Na caixa de enfeites', found: 'Achou! Eu sou o enfeite que faltava!',
  },
  { // 24
    room: 6, slot: 'telescope', x: 584, y: 170, s: 0.36, pose: { arms: 'wave', legs: 'dangle', mouth: 'open' },
    letter: 'Amanhã é Natal! Subi no lugar mais alto da casa para procurar o trenó do Papai Noel pela janelinha redonda.',
    riddle: 'Amanhã é Natal! Subi bem no alto, pertinho de uma janela redonda, e fiquei espiando o céu com um olho comprido e azul que aproxima as estrelas. 🔭',
    caption: 'Procurando o trenó do Papai Noel', found: 'Achou! Acho que vi uma rena voando!',
  },
  { // 25 — 25/12
    room: 0, slot: 'presents', x: 456, y: 366, s: 0.45, pose: { arms: 'hold', legs: 'dangle', item: 'gift', eyes: 'happy', mouth: 'open' },
    letter: 'FELIZ NATAL! Tenho uma última surpresa para você... procure perto dos presentes!',
    riddle: 'FELIZ NATAL! A minha última surpresa está no meio de caixas com laço, bem embaixo de quem usa uma estrela na cabeça. 🎁',
    caption: 'Feliz Natal!', found: 'Feliz Natal! Esse presente é para você!',
  },
];

export const TOTAL_DAYS = HIDEOUTS.length; // 26

// Esconderijos reserva: usados quando o cômodo do esconderijo do dia ainda está trancado.
export const BACKUPS = {
  8: {
    room: 0, slot: 'cushion', x: 1000, y: 302, s: 0.42, pose: { arms: 'edge', legs: 'none' },
    letter: 'Estou escondida num lugar fofinho, onde a família senta para ver filme.',
    riddle: 'Estou escondidinha atrás de dois quadrados fofinhos: um vermelho com floco de neve e outro verde de bolinhas. Lugar bom para ver filme! 🛋️',
    caption: 'Escondida nas almofadas', found: 'Psiu! Achou! Que almofada gostosa!',
  },
  13: {
    room: 1, slot: 'upperCab', x: 600, y: 88, s: 0.3, pose: { arms: 'wave', legs: 'dangle' },
    letter: 'Estou num armário lá no alto, junto com as canecas de chocolate quente.',
    riddle: 'Subi atrás de uma portinha cor de pêssego lá no alto, onde moram duas amigas que só têm uma orelha. Uma é vermelha e a outra é verde! ☕',
    caption: 'Entre as canecas', found: 'Achou! Bora fazer chocolate quente?',
  },
  15: {
    room: 2, slot: 'towel', x: 883, y: 98, s: 0.34, pose: { arms: 'down', legs: 'dangle', eyes: 'happy' },
    letter: 'Tomei banho e me pendurei para secar junto com as toalhas!',
    riddle: 'Tomei banho e me pendurei para secar junto com duas amigas felpudas, uma amarela e uma verdinha, numa barra dourada lá no alto. 💦',
    caption: 'Secando no toalheiro', found: 'Achou! Já estou sequinha!',
  },
  19: {
    room: 3, slot: 'bed', x: 668, y: 270, s: 0.4, r: -90, pose: { arms: 'down', legs: 'dangle', eyes: 'closed' },
    after: zzz(620, 238),
    letter: 'Ufa, que noite cansativa! Fui dormir num lugar bem quentinho e fofinho...',
    riddle: 'Zzz... Fui dormir num lugar de colcha de quadradinhos coloridos, com uma boneca de pano no travesseiro. E ele é seu! 😴',
    caption: 'Dormindo na sua cama', found: 'Zzz... Hã? Ah, você me achou!',
  },
  20: {
    room: 1, slot: 'lowerCab', x: 300, y: 392, s: 0.36, pose: { arms: 'hold', legs: 'front', item: 'spoon', mouth: 'open' },
    letter: 'Fui procurar panelas no armário para ajudar na ceia de Natal!',
    riddle: 'Fui ajudar na ceia e me escondi atrás de uma portinha baixinha, junto de quem vai ao fogo: uma prateada de tampa e uma vermelha de cabo comprido! 🍲',
    caption: 'Ajudando na ceia', found: 'Achou! Hoje tem bolo?',
  },
  23: {
    room: 0, slot: 'treeTop', x: 410, y: 86, s: 0.26, pose: { arms: 'wave', legs: 'dangle', eyes: 'happy' },
    letter: 'Hoje eu quis brilhar como uma estrela! Olhe bem lá no alto da árvore.',
    riddle: 'Hoje eu quis brilhar! Subi até o pico de uma montanha verde cheia de bolinhas, onde mora a estrela amarela. ⭐',
    caption: 'No topo da árvore', found: 'Brilha, brilha, estrelinha! Achou!',
  },
  24: {
    room: 3, slot: 'window', x: 936, y: 198, s: 0.36, pose: { arms: 'wave', legs: 'dangle', mouth: 'open' },
    letter: 'Amanhã é Natal! Estou na janela olhando a neve e procurando o trenó do Papai Noel no céu.',
    riddle: 'Amanhã é Natal! Estou olhando o céu através de uma grade branca, do ladinho de um bonequinho de neve lá fora. Será que o trenó já vem? 🌨️',
    caption: 'Esperando o trenó na janela', found: 'Achou! Será que o trenó já está chegando?',
  },
};

// ---------- chaves douradas ----------
export const KEY_RULES = { found: 2, perfect: 1, tidy: 1, hidden: 1 };
export const HIDDEN_KEY_FROM = 2; // a chave escondida começa no dia 2
export const ROOM_OPEN_TEXT = {
  quintal: '<p>Você abriu o <b>QUINTAL</b>! 🎉</p><p>Lá fora tem neve, um boneco de neve, um trenó e a casinha do Tobi. Às vezes eu vou me esconder por lá!</p>',
  sotao: '<p>Você abriu o <b>SÓTÃO</b>! 🎉</p><p>Lá em cima tem um baú antigo, um cavalinho de balanço e as caixas de enfeites de Natal. Fique de olho nos meus esconderijos!</p>',
  vila: '<p>Você abriu a <b>VILA DAS ABÓBORAS</b>! 🎃</p><p>Lá mora o <b>Ossinho</b>, um esqueletinho que nunca viu um Natal e quer muito aprender. Vamos ensinar tudo para ele?</p>',
};

// esconderijos da Vila das Abóboras (na Praça; os da Oficina e do Morro estão em vila-rooms.js)
export const VILA_HIDEOUTS = [
  {
    room: 7, slot: 'crookedTree', x: 452, y: 196, s: 0.34, pose: { arms: 'wave', legs: 'dangle', mouth: 'open' },
    letter: 'Fui visitar a Vila das Abóboras e subi numa árvore toda torta e enfeitada!',
    riddle: 'Fui visitar o Ossinho e subi numa coisa marrom toda tortinha, de braços compridos e cheia de luzinhas coloridas! 🦇',
    caption: 'Na árvore torta da Vila', found: 'Achou! Que árvore mais doida, né?',
  },
  {
    room: 7, slot: 'pumpkinIn', x: 535, y: 346, s: 0.34, pose: { arms: 'up', legs: 'none', mouth: 'open' },
    letter: 'Me escondi dentro de uma abóbora gigante... de gorro de Papai Noel!',
    riddle: 'Me escondi na barriga de uma coisa laranja gigante que usa gorro vermelho e tem um sorriso de dentes tortos! Bu! 🎃',
    caption: 'Dentro da abóbora gigante', found: 'Buuu! Achou! Abóbora com recheio de elfa!',
  },
];

// ---------- dias de aventura (sem calendário) ----------
// O "Dia 1" é o primeiro dia em que a criança jogou. Um esconderijo novo a cada manhã (6h).
const DAY_STARTS_AT = 6;
const MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

export function effDay(now = new Date()) {
  const e = new Date(now.getTime() - DAY_STARTS_AT * 3600e3);
  return new Date(e.getFullYear(), e.getMonth(), e.getDate());
}
export function isoOf(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}
function parseISO(s) {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
}
export function adventureIndex(startISO, now = new Date()) {
  return Math.max(0, Math.round((effDay(now) - parseISO(startISO)) / 86400e3));
}
export function dateOfDay(startISO, d) {
  const s = parseISO(startISO);
  return new Date(s.getFullYear(), s.getMonth(), s.getDate() + d);
}
export function dateLabel(date) {
  return `${date.getDate()} de ${MONTHS[date.getMonth()]}`;
}
export const dayTitle = (d) => `Dia ${d + 1}`;

// Depois dos 26 esconderijos, a aventura continua misturando os esconderijos.
// +15 esconderijos novos (entram na aventura sem fim, misturados com os outros)
export const EXTRA_HIDEOUTS = [
  { room: 0, slot: 'sofaTop', x: 940, y: 234, s: 0.36, pose: { arms: 'wave', legs: 'dangle', mouth: 'open' },
    letter: 'Hoje eu fui ver o movimento lá de cima... do encosto do sofá!', riddle: 'Hoje eu fiquei de olho em tudo, sentadinha no ombro de um móvel azul e fofinho, onde a família se encosta. 👀', caption: 'Em cima do sofá', found: 'Achou! Daqui de cima dá para ver tudo!' },
  { room: 0, slot: 'train', x: 342, y: 400, s: 0.28, pose: { arms: 'up', legs: 'dangle', mouth: 'open' },
    letter: 'Piuí, piuí! Hoje eu fui passear de trenzinho perto da árvore!', riddle: 'Piuí! Fui passear numa fila de caixinhas azul, verde e vermelha que corre num trilho, pertinho dos embrulhos! 🚂', caption: 'Passeando de trenzinho', found: 'Piuí! Achou! Próxima estação: abraço!' },
  { room: 0, slot: 'picture', x: 978, y: 113, s: 0.3, pose: { arms: 'edge', legs: 'none', mouth: 'o' },
    letter: 'Estou espiando atrás de um quadro com a foto da família!', riddle: 'Estou espiando atrás de uma lembrança pendurada na parede, bem em cima de onde a família se senta. Ela guarda um retrato de duas pessoas! 📸', caption: 'Atrás do quadro', found: 'Achou! Eu queria sair na foto também!' },
  { room: 1, slot: 'fruitBowl', x: 715, y: 240, s: 0.26, pose: { arms: 'wave', legs: 'none', eyes: 'happy' },
    letter: 'Me escondi no meio das frutas! Será que eu pareço uma maçã?', riddle: 'Me escondi no meio de uma vermelha, uma laranja, uma amarela comprida e uma verdinha. Será que eu também pareço gostosa? 🍎', caption: 'Na fruteira', found: 'Achou! Eu sou a fruta mais doce!' },
  { room: 1, slot: 'kitchenTable', x: 990, y: 358, s: 0.34, pose: { arms: 'hold', legs: 'dangle', item: 'cookie', mouth: 'open' },
    letter: 'Fui ajudar a montar a casinha de biscoito em cima da mesa!', riddle: 'Fui ajudar a montar uma casinha que dá para comer, com telhado de glacê! Procure onde a família lancha. 🍪', caption: 'Na mesa da casinha de biscoito', found: 'Achou! Só dei uma mordidinha na casinha!' },
  { room: 1, slot: 'hangingPlant', x: 790, y: 54, s: 0.26, pose: { arms: 'up', legs: 'none', mouth: 'open' },
    letter: 'Hoje eu fui me balançar num vasinho pendurado no teto!', riddle: 'Wiii! Fui me balançar numa cabeleira verde que desce do teto, pertinho de um relógio vermelho. 🌿', caption: 'No vaso pendurado', found: 'Wiii! Achou! Que balanço gostoso!' },
  { room: 2, slot: 'shelfBath', x: 920, y: 238, s: 0.3, pose: { arms: 'down', legs: 'dangle', eyes: 'happy' },
    letter: 'Estou sentadinha numa prateleira, no meio dos cremes e das velinhas!', riddle: 'Estou sentadinha numa tábua presa na parede, no meio de potinhos coloridos e velinhas, embaixo de quem seca o corpo depois do banho. 🕯️', caption: 'Na prateleira do banheiro', found: 'Achou! Estou cheirosinha!' },
  { room: 2, slot: 'basket', x: 1042, y: 340, s: 0.32, pose: { arms: 'up', legs: 'none', mouth: 'open' },
    letter: 'Pulei dentro do cesto de roupas! Será que vou parar na máquina de lavar?', riddle: 'Pulei dentro de uma coisa trançada onde as roupas sujas esperam a vez de tomar banho! 🧺', caption: 'No cesto de roupas', found: 'Achou! Ufa, antes de ir para a lavanderia!' },
  { room: 2, slot: 'windowBath', x: 655, y: 122, s: 0.26, pose: { arms: 'wave', legs: 'dangle' },
    letter: 'Estou na janelinha redonda do banheiro olhando a neve lá fora!', riddle: 'Estou espiando a neve por um buraquinho de vidro de cabeça redonda, lá no alto, perto de onde se toma banho. ❄️', caption: 'Na janelinha do banheiro', found: 'Achou! Olha quanta neve!' },
  { room: 3, slot: 'wardrobe', x: 92, y: 364, s: 0.36, pose: { arms: 'wave', legs: 'dangle', mouth: 'open' },
    letter: 'Me escondi dentro do guarda-roupa, no meio das roupas penduradas!', riddle: 'Me escondi atrás de portas brancas cheias de ímãs coloridos, lá embaixo, no meio das roupas penduradas! 🧲', caption: 'No guarda-roupa', found: 'Achou! Eu estava escolhendo uma roupa nova!' },
  { room: 3, slot: 'poster', x: 673, y: 184, s: 0.28, pose: { arms: 'edge', legs: 'none', mouth: 'o' },
    letter: 'Estou espiando atrás do quadro dos gatinhos, lá na parede do quarto!', riddle: 'Estou espiando atrás de seis bichanos que moram dentro de xícaras coloridas. Miau! 🐱', caption: 'Atrás do quadro dos gatinhos', found: 'Achou! Eu queria ser o sétimo gatinho!' },
  { room: 3, slot: 'rocket', x: 230, y: 34, s: 0.24, pose: { arms: 'up', legs: 'dangle', mouth: 'open' },
    letter: '3, 2, 1... decolar! Hoje eu montei num foguete lá no alto do guarda-roupa!', riddle: '3, 2, 1... Montei numa coisa branca de bico pontudo e asinhas vermelhas, que mora no teto do móvel das roupas! 🚀', caption: 'Montada no foguete', found: 'Achou! Missão espacial cumprida!' },
  { room: 5, slot: 'doghouse', x: 985, y: 240, s: 0.32, pose: { arms: 'wave', legs: 'dangle' },
    letter: 'Fui visitar o Tobi e sentei no telhado da casinha dele!', riddle: 'Au, au! Estou sentada num telhado vermelho, em cima de uma parede azul com um nome escrito acima da porta. Quem mora lá tem quatro patas! 🐶', caption: 'No telhado do Tobi', found: 'Au au! Quer dizer... achou!' },
  { room: 5, slot: 'pineTop', x: 168, y: 74, s: 0.24, pose: { arms: 'wave', legs: 'dangle', eyes: 'happy' },
    letter: 'Subi no pinheiro enfeitado lá do quintal, bem pertinho da estrela!', riddle: 'Subi num gigante verde e espetado lá fora, cheio de luzinhas, bem pertinho da estrela da ponta! 🌲', caption: 'No topo do pinheiro', found: 'Achou! Que vista linda daqui!' },
  { room: 6, slot: 'mirrorAttic', x: 996, y: 330, s: 0.34, pose: { arms: 'edge', legs: 'none', mouth: 'o' },
    letter: 'Estou escondida atrás de um espelho antigo lá no sótão!', riddle: 'Estou escondida atrás de um oval dourado que mostra quem olha para ele, lá onde as coisas antigas descansam. 🪞', caption: 'Atrás do espelho antigo', found: 'Achou! Espelho meu, existe elfa mais esperta do que eu?' },
];

// ---------- esconderijos difíceis (pedido da família: mais desafio) ----------
// Charllotte menor, camuflada ou atrás de coisas; o bilhete vira uma charada. doodle = pista do quadro branco.
const spines = (pts) => pts.map(([x, h, col]) => `<rect x="${x}" y="${112 - h}" width="9" height="${h}" rx="1" fill="${col}"/>`).join('');
export const HARD_HIDEOUTS = [
  { room: 4, slot: 'monitorBack', x: 856, y: 252, s: 0.24, pose: { arms: 'edge', legs: 'none', mouth: 'o' }, doodle: '🖥️',
    letter: 'Charada: onde se trabalha, tem uma "janela" que acende mas não abre. Estou espiando atrás dela! 🤫', riddle: 'Charada: existe uma janela que não tem vento, mostra gente que está longe e dorme quando a desligam. Estou espiando nas costas dela! 🤫', caption: 'Atrás do computador', found: 'Achou! Eu estava numa reunião secreta!' },
  { room: 4, slot: 'yellowLamp', x: 912, y: 218, s: 0.22, pose: { arms: 'up', legs: 'swing', mouth: 'open' }, doodle: '💡',
    letter: 'Charada: tenho um pescoço bem comprido e uma cabeça amarela que ilumina. Estou pendurada nela!', riddle: 'Charada: parece uma girafinha amarela debruçada na mesa, e a cabeça dela vira um sol. Estou pendurada nessa cabeça! 💡', caption: 'Pendurada na luminária amarela', found: 'Achou! Que calorzinho bom aqui em cima!' },
  { room: 4, slot: 'medals', x: 120, y: 252, s: 0.24, pose: { arms: 'down', legs: 'dangle', eyes: 'happy' }, doodle: '🏅',
    letter: 'Charada: fiquei no meio das coisas que o papai ganhou jogando bola... atrás de um vidro!', riddle: 'Charada: são redondas, têm fita colorida e não compram nada, mas valem muito para quem ganhou. Estou no meio delas, atrás do vidro! 🏅', caption: 'No meio das medalhas', found: 'Achou! Eu também quero uma medalha!' },
  { room: 4, slot: 'backpack', x: 400, y: 330, s: 0.26, pose: { arms: 'up', legs: 'none', mouth: 'open' }, doodle: '🎒',
    letter: 'Charada: tem alças, tem zíper e vai para a escola e para o trabalho... estou dentro de uma!', riddle: 'Charada: tenho duas alças, mas não sou xícara; tenho boca, mas só falo "zíp". Hoje descanso num carrinho de metal... com uma elfa na barriga! 🎒', caption: 'Dentro da mochila', found: 'Achou! Eu ia junto para o trabalho!' },
  { room: 4, slot: 'box', x: 220, y: 372, s: 0.3, pose: { arms: 'up', legs: 'none', mouth: 'open' }, doodle: '📦',
    letter: 'Charada: as gatas adoram esse lugar de papelão... e eu também!', riddle: 'Charada: é marrom, tem quatro abas e as gatas acham que é um castelo. Eu também acho! 📦', caption: 'Na caixa de papelão', found: 'Miau! Quer dizer... achou!' },
  { room: 4, slot: 'futon', x: 590, y: 322, s: 0.24, pose: { arms: 'edge', legs: 'none', mouth: 'o' }, doodle: '🛋️',
    letter: 'Charada: é vermelho, é fofinho e fica no chão para a gente ler. Estou escondidinha atrás dele!', riddle: 'Charada: parece um morango gigante e fofinho que mora no chão, bom para ler deitado. Estou espiando atrás dele! 📖', caption: 'Atrás do futon', found: 'Achou! Eu estava lendo escondida!' },
  { room: 4, slot: 'ossShelf', x: 702, y: 96, s: 0.2, pose: { arms: 'down', legs: 'dangle', eyes: 'happy' }, doodle: '📚',
    after: spines([[690, 40, '#2E5BD6'], [708, 38, '#C0392B']]),
    letter: 'Charada: me escondi bem no alto, no meio dos livros de viagem, pertinho de uma caveirinha sorridente!', riddle: 'Charada: lá no alto, do ladinho de uma palavra cor-de-rosa que quer dizer felicidade, tem uma fileira de países em pé. Estou sentadinha entre eles! 🗺️', caption: 'Entre os livros de viagem', found: 'Achou! Eu estava planejando a próxima viagem!' },
  { room: 4, slot: 'paintingTop', x: 470, y: 50, s: 0.22, pose: { arms: 'wave', legs: 'dangle' }, doodle: '🖼️',
    letter: 'Charada: subi num quadro cheio de cores e cidades do mundo. Será que você me acha no meio de tanta cor?', riddle: 'Charada: existe um sol de raios coloridos onde a torre de Paris e o relógio de Londres são vizinhos. Subi na beiradinha de cima dele! 🌍', caption: 'Em cima do quadro de viagens', found: 'Achou! Eu fui de Paris até o Japão!' },
  { room: 4, slot: 'wbTray', x: 694, y: 240, s: 0.16, r: -90, pose: { arms: 'down', legs: 'dangle', eyes: 'closed' }, doodle: '🖍️',
    letter: 'Charada: estou deitadinha onde as canetinhas descansam. Bem pequenininha!', riddle: 'Charada: embaixo de um quadro onde se escreve e se apaga, tem uma caminha comprida para a azul, a vermelha e a verde. Deitei lá com elas! 🖍️', caption: 'Junto das canetinhas', found: 'Achou! Eu ia desenhar com você!' },
  { room: 3, slot: 'bookcase', x: 930, y: 314, s: 0.2, pose: { arms: 'down', legs: 'none', eyes: 'happy' }, doodle: '📚',
    letter: 'Charada: no seu quarto, me escondi numa fileira colorida de livros. Olhe beeem!', riddle: 'Charada: perto de um ventiladorzinho e de uma luminária azul, tem uma fileira de histórias em pé, de todas as cores. Virei uma delas! 📚', caption: 'Entre os livros do quarto', found: 'Achou! Eu estava lendo um livro de elfos!' },
];

// v5.14: os esconderijos novos da Vila entram no FIM (os índices salvos r0, r1... não mudam)
export const REMIX_POOL = [...HIDEOUTS.slice(0, TOTAL_DAYS - 1), ...Object.values(BACKUPS), ...VILA_HIDEOUTS, ...EXTRA_HIDEOUTS, ...HARD_HIDEOUTS, ...VILA_MORE_HIDEOUTS];
// dias da aventura que usam um esconderijo difícil (Dia 4, 6, 8... até o Dia 22)
export const isHardDay = (d) => d >= 3 && d <= 21 && d % 2 === 1;

// ---------- guarda-roupa da Charllotte ----------
// slot: um item por parte do corpo. free = já vem liberado; os outros chegam na novidade do dia.
export const WARDROBE = [
  { id: 'crown', slot: 'head', icon: '👑', name: 'Coroa', free: true },
  { id: 'flower', slot: 'hair', icon: '🌸', name: 'Florzinha', free: true },
  { id: 'antlers', slot: 'head', icon: '🦌', name: 'Tiara de rena' },
  { id: 'bow', slot: 'head', icon: '🎀', name: 'Laço' },
  { id: 'glasses', slot: 'face', icon: '🤩', name: 'Óculos de estrela' },
  { id: 'scarf', slot: 'neck', icon: '🧣', name: 'Cachecol' },
];

export const GREETINGS = ['Bom dia, {nome}!', 'Oi, {nome}!', 'Acordou, {nome}?', 'Psiu, {nome}!', 'Olá, {nome}!', 'Bom diaaa, {nome}!'];

// ---------- adesivos ----------
export const BASE_STICKERS = ['⭐', '❄️', '❤️', '🎄'];
export const DAY_STICKERS = ['🧝‍♀️', '🧊', '💡', '🛁', '🧸', '🍪', '🔔', '🦆', '☃️', '🧁', '✨', '🎁', '🦷', '🐦', '🧦', '🐴', '🐟', '😴', '✉️', '🛷', '🗝️', '👀', '🥛', '🎀', '🔭', '🎅'];
export const BONUS_STICKERS = ['🦌', '🍬', '🐧', '🌟', '🕯️', '🍭', '🎶', '🧤', '🌈', '🐶', '🎉', '🍫', '🍩', '🎈', '🌙', '🦄', '🐱', '🐰', '🦊', '🐻', '🍓', '🌸', '🧣', '🏆', '🚀', '🎠'];

// ---------- Charllottes falsas ----------
export const DECOY_INFO = {
  bento: 'Hihi! Esse é o meu primo Bento, de gorro VERDE!',
  lia: 'Essa é a minha amiga Lia, de roupa AZUL!',
  rosa: 'Quase! Essa é a minha irmã Rosa, toda COR-DE-ROSA!',
};
export function decoyCount(d) {
  if (d >= TOTAL_DAYS) return 2;
  if (d >= 16 && d <= 24) return 2;
  if (d >= 9 && d <= 15) return 1;
  return 0;
}

// ---------- bagunça do dia ----------
// centro do rosto em coordenadas do cômodo
export function localFace(h) {
  const a = ((h.r || 0) * Math.PI) / 180;
  return { x: h.x + 102 * h.s * Math.sin(a), y: h.y - 102 * h.s * Math.cos(a) };
}

export function messFor(d, h, isOpen) {
  const n = d === 0 ? 2 : d < 8 ? 3 : d === 25 ? 3 : 4;
  const { x: fx, y: fy } = localFace(h);
  const pool = MESS.filter((m) => isOpen(m.room) && !(m.room === h.room && Math.hypot(m.x - fx, m.y - fy) < 190));
  const rnd = rng(d * 131 + 7);
  const shuffled = pool.map((m) => [rnd(), m]).sort((x, y) => x[0] - y[0]).map(([, m]) => m);
  const out = [];
  const perRoom = {};
  for (const m of shuffled) {
    if (out.length >= n) break;
    if ((perRoom[m.room] || 0) >= 1) continue;
    perRoom[m.room] = (perRoom[m.room] || 0) + 1;
    out.push(m);
  }
  return out;
}

// ---------- Papai Noel ----------
export const SANTA_REPLY_DAY = 24;
export function defaultSantaReply(nome) {
  return `Olá, ${nome}!

Recebi a sua cartinha lá no Polo Norte e li tudinho com os meus óculos de leitura!

A Charllotte me contou que você foi muito especial este ano e que encontrou ela todos os dias. As renas ficaram impressionadas!

Vou fazer o possível para realizar os seus desejos. E lembre: a parte mais gostosa do Natal é estar com quem a gente ama.

Um abraço bem apertado e ho-ho-ho!`;
}

// ---------- novidade do dia 🎁 ----------
// Abre depois de achar a Charllotte daquele dia. Índice = dia da aventura (0 = Dia 1).
export const STICKER_PACKS = {
  natal: ['🤶', '🦌', '⛄', '🍭', '🧣', '🌟'],
  bichos: ['🐶', '🐱', '🐰', '🦊', '🐻', '🐼', '🐸', '🐨'],
  doces: ['🍰', '🧁', '🍩', '🍫', '🍬', '🍓'],
  halloween: ['🎃', '🦇', '👻', '🕸️', '💀', '🌙'],
  inverno: ['☃️', '🧤', '🛷', '🏔️', '🌨️', '🔥'],
  fofos: ['💖', '🌈', '🦄', '🎀', '🌸', '🦋'],
};
const SURPRISE_POOL = ['🐳', '🐙', '🦕', '🦖', '🐞', '🌻', '🍉', '🍦', '🎨', '🎸', '⚽', '🎯', '🚂', '✈️', '🚁', '🏰', '🎡', '🎪', '🪁', '🧩',
  '🐬', '🦩', '🦚', '🦜', '🐢', '🐝', '🌵', '🍄', '🍕', '🍔', '🥨', '🧸', '🎹', '🥁', '🎺', '🏆', '🥇', '💎', '🔮', '🪄', '🌍', '🪐', '☄️', '🌟'];

export const NOVELTIES = {
  1: { id: 'natal', kind: 'stickers', icon: '🎄', title: 'Pacote de adesivos de Natal!', text: 'Seis adesivos novos para decorar as suas fotos.' },
  2: { id: 'antlers', kind: 'acc', icon: '🦌', title: 'Tiara de rena para a Charllotte!', text: 'Agora às vezes ela vai se esconder fantasiada de rena.' },
  3: { id: 'globe', kind: 'house', icon: '🔮', title: 'Globo de neve gigante!', text: 'Ele está na janela da sala. Toque nele para nevar dentro de casa!' },
  4: { id: 'jack', kind: 'jack', icon: '⭐', title: 'Um amigo muito especial chegou!', text: '' },
  5: { id: 'musicbox', kind: 'house', icon: '🎶', title: 'Caixinha de música!', text: 'Ela está na lareira da sala. Toque para ouvir uma música de Natal!' },
  6: { id: 'scarf', kind: 'acc', icon: '🧣', title: 'Cachecol listrado para a Charllotte!', text: 'Bem quentinho para os dias de neve.' },
  7: { id: 'reindeer', kind: 'house', icon: '🦌', title: 'Uma rena veio visitar o quintal!', text: 'Ela adora cenoura e carinho. Vá até o quintal para conhecer!' },
  8: { id: 'aurora', kind: 'house', icon: '🌌', title: 'Aurora boreal!', text: 'O céu do quintal ficou todo colorido. Que lindo!' },
  // v5.7: o piano passou a ficar no quarto desde o começo; no lugar dele, adesivos de música
  9: { id: 'musica', kind: 'stickers', icon: '🎵', title: 'Pacote de adesivos de música!', text: 'Notinhas, piano, violão e tambor para enfeitar as suas fotos. E não esqueça: o piano do quarto ensina músicas! 🎹', stickers: ['🎵', '🎶', '🎹', '🎸', '🥁', '🎺', '🎻', '🪇'] },
  10: { id: 'bichos', kind: 'stickers', icon: '🐶', title: 'Pacote de adesivos de bichinhos!', text: 'Oito bichinhos fofos para as suas fotos.' },
  11: { id: 'pumpkin', kind: 'house', icon: '🎃', title: 'Uma abóbora misteriosa...', text: 'Apareceu uma abóbora diferente lá no sótão. Dizem que ela guarda uma chave mágica para quem juntar 25 chaves douradas!' },
  12: { id: 'glasses', kind: 'acc', icon: '🤩', title: 'Óculos de estrela para a Charllotte!', text: 'Ela ficou toda estilosa!' },
  13: { id: 'doces', kind: 'stickers', icon: '🧁', title: 'Pacote de adesivos de doces!', text: 'Hmm, que delícia!' },
  14: { id: 'halloween', kind: 'stickers', icon: '🦇', title: 'Adesivos da Vila das Abóboras!', text: 'Abóboras, morceguinhos e fantasminhas camaradas.' },
  15: { id: 'bow', kind: 'acc', icon: '🎀', title: 'Laço de presente para a Charllotte!', text: 'Ela parece um presentinho!' },
  16: { id: 'inverno', kind: 'stickers', icon: '☃️', title: 'Pacote de adesivos de inverno!', text: 'Para as fotos ficarem bem geladinhas.' },
  17: { id: 'fofos', kind: 'stickers', icon: '🌈', title: 'Pacote de adesivos fofos!', text: 'Arco-íris, unicórnio e muito amor.' },
};

export function noveltyFor(d) {
  if (d <= 0) return null;
  if (NOVELTIES[d]) return NOVELTIES[d];
  // depois do calendário: um pacote surpresa com 3 adesivos por dia
  const start = (d - 18) * 3;
  if (start + 3 <= SURPRISE_POOL.length) {
    return { id: `surpresa${d}`, kind: 'stickers', icon: '🎁', title: 'Pacote surpresa!', text: 'Três adesivos novos para a sua coleção.', stickers: SURPRISE_POOL.slice(start, start + 3) };
  }
  return { id: `abraco${d}`, kind: 'hug', icon: '🤗', title: 'Um abraço da Charllotte!', text: 'Obrigada por brincar comigo todos os dias. Você é demais!' };
}

export const JACK_LETTER = `<p>Hoje eu trouxe um amigo muito especial para passar o Natal com você.</p>
<p>Ele mora lá no céu estrelado e veio seguindo as pegadinhas brilhantes até aqui.</p>
<p>É o <b>Jack</b>! Ele é brincalhão, adora uma bolinha e o lugar preferido dele é a sua <b>cama</b>.</p>
<p>Faça carinho nele: às vezes ele te ajuda a achar a chave dourada. ⭐</p>`;
