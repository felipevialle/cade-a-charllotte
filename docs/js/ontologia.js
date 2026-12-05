// Ontologia do jogo (v5.11): o catálogo de quem e do que existe no mundo de "Cadê a Charllotte?".
// Serve de base de conhecimento: hoje o pinball lê daqui nomes e bordões; amanhã, uma IA pode ler o arquivo inteiro.
//
// Regras do catálogo:
// - o `id` é sempre o mesmo do código (CATS, LOCATIONS, svPortrait, adultSVG...);
// - o nome da criança NUNCA entra: ela é `{nome}`, trocado só dentro do celular (nome() em main.js);
// - não escreva a idade da criança;
// - `regras` são cercas de tom: valem para qualquer texto novo (inclusive o de uma IA).
// Com ?debug, conferirOntologia() avisa no console se algum id do código ficou sem verbete.

export const ONTOLOGIA = {
  versao: '5.11',

  personagens: [
    { id: 'crianca', tipo: 'pessoa', nome: '{nome}', papel: 'a jogadora',
      descricao: 'Monta o próprio avatar no provador. Ama cobras (tem uma píton no pescoço) e orelhas de elfa.',
      mora_em: 'casa', gosta_de: ['cobras', 'gatas', 'barraca de chá', 'Natal'] },
    { id: 'charllotte', tipo: 'elfa', nome: 'Charllotte', papel: 'a elfa do Papai Noel que se esconde todo dia',
      descricao: 'Cabelo loiro chanel, gorro vermelho com pompom, jaqueta branca de cetim, saia vermelha e meia listrada.',
      desenho: 'charllotte(pose) em charllotte.js', mora_em: 'polo-norte', visita: 'casa',
      regras: ['ninguém pode tocar nela, senão ela perde a magia', 'ela escreve bilhetes com pistas e charadas', 'a caça a ela é o centro do jogo'],
      bordoes: ['Psiu! Não pode me tocar, senão eu perco a minha magia! ✨'] },
    { id: 'jack', tipo: 'gato', nome: 'Jack', papel: 'o gato que mora no céu estrelado',
      descricao: 'Gato de smoking preto e branco, com coleira de estrela. Brincalhão e apaixonado pela cama dela.',
      desenho: "catPortrait(CATS jack) em cats.js", mora_em: 'ceu-estrelado', usa: 'coleira de estrela',
      regras: ['sempre com muito carinho', 'ele mora no céu estrelado e vem visitar', 'presentes para ele sobem para o céu'],
      bordoes: ['Prrr... estou sempre pertinho de você ⭐'] },
    { id: 'cereja', tipo: 'gato', nome: 'Cereja', descricao: 'Gatinha preta e magrinha, coleira vermelha com cereja. A mais rápida da casa.',
      desenho: "catPortrait(CATS cereja) em cats.js", mora_em: 'casa', vai_junto: ['praia', 'silvana'], nao_vai: ['lucia'],
      bordoes: ['Miau! Eu sou a Cereja! 🍒'] },
    { id: 'amora', tipo: 'gato', nome: 'Amora', descricao: 'Gatinha preta de patinhas brancas, coleira roxa com sininho.',
      desenho: "catPortrait(CATS amora) em cats.js", mora_em: 'casa', vai_junto: ['praia', 'silvana'], nao_vai: ['lucia'],
      bordoes: ['Miaau! Eu sou a Amora! 💜'] },
    { id: 'ossinho', tipo: 'personagem', nome: 'Ossinho', papel: 'esqueletinho fofo vestido de Papai Noel',
      descricao: 'Crânio redondo, olhos brilhantes, nariz de coração, barba fofa e cachecol laranja e preto.',
      desenho: 'ossinhoSVG() em ossinho.js', mora_em: 'vila', chega_por: 'portal de abóbora',
      regras: ['personagem original do jogo (não é o Jack Skellington)'], bordoes: ['Ho ho ho! Feliz Natal!'] },
    { id: 'papai', tipo: 'pessoa', nome: 'Papai', mora_em: 'casa', descricao: 'Tem medalhas de futebol na estante do escritório.' },
    { id: 'mamae', tipo: 'pessoa', nome: 'Mamãe', mora_em: 'casa', descricao: 'Os lugares das viagens dela estão no quadro do escritório.' },
    { id: 'lucia', tipo: 'pessoa', nome: 'Lúcia', mora_em: 'lucia', desenho: "adultSVG('lucia') em lucia.js" },
    { id: 'marcio', tipo: 'pessoa', nome: 'Márcio', mora_em: 'lucia', desenho: "adultSVG('marcio') em lucia.js",
      descricao: 'Implicante, mas divertido.', bordoes: ['Duvido! 😏', 'O jantar eu não pago! 😜'] },
    { id: 'jessica', tipo: 'pessoa', nome: 'Jéssica', mora_em: 'lucia', desenho: "adultSVG('jessica') em lucia.js",
      descricao: 'Loira de olhos verdes. Sabe ninar o Tomás.' },
    { id: 'tomas', tipo: 'pessoa', nome: 'Tomás', papel: 'o bebê', mora_em: 'lucia',
      descricao: 'Fica no balanço elétrico e chora de vez em quando. Ainda não pode ficar perto de bichos.',
      regras: ['as gatas não vão à casa da Lúcia por causa dele'] },
    { id: 'silvana', tipo: 'pessoa', nome: 'Vó Silvana', mora_em: 'silvana', desenho: "svPortrait('silvana') em silvana.js",
      descricao: 'Cabelo loiro curtinho. Famosa pela Torta Que Não Deu Certo (torta de limão com o merengue meio derretido).',
      bordoes: ['Que saudade, meu amor! 💚'] },
    { id: 'camargo', tipo: 'pessoa', nome: 'Vô Camargo', mora_em: 'silvana', desenho: "svPortrait('camargo') em silvana.js",
      descricao: 'O rei do churrasco. Adora pregar sustinhos de fantasma (sempre de brincadeira).', bordoes: ['O churrasco já vai sair! 🔥'] },
    { id: 'lucas', tipo: 'pessoa', nome: 'Tio Lucas', papel: 'o locutor da família', mora_em: 'silvana', desenho: "svPortrait('lucas') em silvana.js",
      descricao: 'Sempre com o microfone.', bordoes: ['Calma aí que vou pegar um biricutico! 😄', 'Só mais 5 minutos de Marinha! ⏳'] },
    { id: 'mari', tipo: 'pessoa', nome: 'Tia Mari', mora_em: 'silvana', desenho: "svPortrait('mari') em silvana.js",
      descricao: 'Pontas do cabelo azuis e colar de estrela. Fala muito inglês (e traduz) e faz poções de bruxinha.',
      bordoes: ['Abracadabra! ✨'] },
    { id: 'rosanne', tipo: 'pessoa', nome: 'Vó Rosanne', mora_em: 'rosanne', descricao: 'Mora em Brasília, a 2 h de avião.' },
  ],

  lugares: [
    { id: 'casa', nome: 'Nossa casa', descricao: 'Sala, cozinha, banheiro, quarto, escritório, quintal e sótão (com o pinball).' },
    { id: 'vila', nome: 'Vila das Abóboras', descricao: 'Ilha mágica que flutua nas nuvens.', chega_por: 'portal de abóbora' },
    { id: 'praia', nome: 'Casa de Praia', descricao: 'No Frade, em Angra dos Reis. Tem capivaras e a Sorveteria Rochinha.', chega_por: 'carro com túnel na serra' },
    { id: 'lucia', nome: 'Casa da Lúcia', descricao: 'Apartamento em Botafogo, Rio, com lago de carpas na portaria.', chega_por: 'bike' },
    { id: 'silvana', nome: 'Casa da vó Silvana', descricao: 'Em Piratininga, Niterói, com piscina e churrasqueira.', chega_por: 'carro pela Ponte Rio-Niterói' },
    { id: 'rosanne', nome: 'Casa da vó Rosanne', descricao: 'Em Brasília. Ainda trancada no mapa.' },
    { id: 'ceu-estrelado', nome: 'Céu estrelado', descricao: 'Onde o Jack mora.', regras: ['lugar de carinho, nunca triste'] },
    { id: 'polo-norte', nome: 'Polo Norte', descricao: 'De onde a Charllotte veio.' },
  ],

  brincadeiras: [
    { id: 'pinball', nome: 'Pinball de Natal', onde: 'casa', comodo: 'sotao',
      descricao: 'Liga depois de achar a Charllotte do dia (3 fichas). Ela se esconde na mesa: acertar acha, a câmera fotografa.',
      aparecem: ['charllotte', 'cereja', 'amora', 'jack', 'ossinho', 'lucas', 'mari', 'silvana', 'camargo', 'marcio', 'jessica', 'tomas', 'crianca'] },
  ],

  regras: [
    'O nome da criança só existe como {nome}; nunca escreva a idade dela.',
    'A caça à Charllotte é o centro: nada pode tampá-la nem atrapalhar achar e fotografar.',
    'Ninguém toca na Charllotte (regra dos elfos).',
    'O Jack mora no céu estrelado e é sempre tratado com carinho.',
    'Gatas e Ossinho aparecem sempre com o desenho do jogo, nunca emoji.',
    'Nada de personagens com direitos autorais nem fotos reais.',
    'Nada assustador de verdade: sustos são brincadeira e acabam em risada.',
  ],
};

const ALL = () => [...ONTOLOGIA.personagens, ...ONTOLOGIA.lugares, ...ONTOLOGIA.brincadeiras];
export const ent = (id) => ALL().find((x) => x.id === id) || null;
export const nomeDe = (id) => (ent(id) || {}).nome || id;
export const bordoes = (id) => (ent(id) || {}).bordoes || [];

// confere se os ids que o código usa têm verbete (só avisa no console)
export function conferirOntologia({ lugares = [], personagens = [] } = {}) {
  const falta = [...lugares, ...personagens].filter((id) => !ent(id));
  if (falta.length) console.warn('[ontologia] ids sem verbete:', falta.join(', '));
  return falta;
}
