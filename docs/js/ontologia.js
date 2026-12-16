// Ontologia do jogo (v5.11, atualizada na 5.24): o catálogo de quem e do que existe no mundo de "Cadê a Charllotte?".
// Serve de base de conhecimento: hoje os dois pinballs leem daqui nomes e bordões; amanhã, uma IA pode ler o arquivo inteiro.
//
// Regras do catálogo:
// - o `id` é sempre o mesmo do código (CATS, LOCATIONS, svPortrait, adultSVG...);
// - o nome da criança NUNCA entra: ela é `{nome}`, trocado só dentro do celular (nome() em main.js);
// - não escreva a idade da criança;
// - `regras` são cercas de tom: valem para qualquer texto novo (inclusive o de uma IA).
// Com ?debug, conferirOntologia() avisa no console se algum id do código ficou sem verbete.

export const ONTOLOGIA = {
  versao: '5.28',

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
      desenho: 'ossinhoSVG(look) em ossinho.js', mora_em: 'vila', chega_por: 'portal de abóbora',
      veste: 'a roupa que ela escolhe no cabideiro da Oficina (state.vila.look); sem escolha, vestido de Papai Noel',
      gosta_de: ['aprender o Natal com ela', 'dançar', 'fazer brinquedos na Oficina'],
      regras: ['personagem original do jogo (não é o Jack Skellington)', 'aparece sempre com o desenho do jogo e a roupa escolhida'],
      bordoes: ['Ho ho ho! Feliz Natal!', 'Quando eu danço, meus ossos fazem plim-plom! 🎶'] },
    { id: 'yaga', tipo: 'personagem', nome: 'Vovó Yaga', papel: 'a vizinha do Ossinho (a Baba Yaga dos contos, bem fofinha)',
      descricao: 'Vovó de lenço florido vermelho, nariz comprido com verruga, xale verde e avental. Mora na casinha de pernas de galinha, no fundo da Praça, e faz biscoitos de mel.',
      desenho: "yagaSVG(mood) em yaga-art.js", mora_em: 'vila', anda_de: 'pilão voador',
      regras: ['só aparece depois que ela conhece a vovó na Praça', 'nada de susto, escuro ou barulho alto', 'os pais podem fazer ela descansar na Área dos pais (state.yagaOff)'],
      bordoes: ['Antes ninguém me visitava. Agora eu tenho você! 🍪'] },
    { id: 'lanterninha', tipo: 'bicho', nome: 'Lanterninha', papel: 'a cobrinha da Vila',
      descricao: 'Cobrinha laranja e preta com a pontinha do rabo acesa como uma abóbora. Passeia junto com ela pela Vila.', mora_em: 'vila',
      bordoes: ['Sss! Eu devolvo a bolinha! 🎃', 'Sss... o meu rabinho ilumina o caminho! ✨'] },
    { id: 'morcegos', tipo: 'bicho', nome: 'Morceguinhos travessos', descricao: 'Morceguinhos de cachecol colorido. Escondem os enfeites do Ossinho e adoram guerra de bolinha de neve.',
      mora_em: 'vila', regras: ['são travessos, nunca malvados'],
      bordoes: ['Hihihi! Peguei a bolinha! Vou levar para passear! 🦇', 'Hihihi! Olha só onde eu deixei a bolinha! 🦇'] },
    { id: 'noel', tipo: 'personagem', nome: 'Papai Noel', descricao: 'Passa de trenó com as renas na noite de Natal e deixa os presentes. A Charllotte é uma elfa dele. De 20 a 24/12 para na barraca de chá da vó para um chocolate quente para a viagem.',
      desenho: 'sleighSVG() e noelPortraitSVG() em natal-art.js', mora_em: 'polo-norte', regras: ['o trenó é puxado por renas', 'na Fábrica ele nunca aparece de frente: só a porta entreaberta, as botas, a caneca e o "Ho ho ho!"'], bordoes: ['Ho ho ho! Feliz Natal!'] },
    // v5.25: a Fábrica de Brinquedos do Polo Norte
    { id: 'lila', tipo: 'personagem', nome: 'Lila', papel: 'a assistente da Elfa-Chefe na Fábrica',
      descricao: 'Elfa calma de túnica verde-água, óculos, trancinhas e prancheta. Anota tudo e conta a tarefa do dia.',
      desenho: 'elfSVG(KIT, LILA) em fabrica-rooms.js', mora_em: 'fabrica',
      regras: ['chama a criança de "Chefe"', 'ninguém na Fábrica tem título maior que o da Elfa-Chefe'], bordoes: ['Tudo anotado na prancheta, Chefe! ✔️'] },
    { id: 'biju', tipo: 'personagem', nome: 'Biju', papel: 'o aprendiz atrapalhado da Fábrica',
      descricao: 'Elfo de túnica laranja e gorro verde grande demais, que cai por cima dos olhos. Tropeça e ri de si mesmo.',
      desenho: 'elfSVG(KIT, BIJU) em fabrica-rooms.js', mora_em: 'fabrica', bordoes: ['Tropecei no meu gorro... de novo! Tá tudo bem, Chefe! 😅'] },
    { id: 'renas', tipo: 'bicho', nome: 'Renas da Fábrica', descricao: 'Pipoca, Biscoito, Nevasca e Faísca, no estábulo da Expedição.', mora_em: 'fabrica',
      regras: ['nenhuma tem nariz vermelho'] },
    { id: 'passarinho', tipo: 'bicho', nome: 'Passarinho', descricao: 'Mora na casinha do quintal. Vem beliscar quando tem comedouro ou pinha no pinheiro.', mora_em: 'casa' },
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
    { id: 'vila', nome: 'Vila das Abóboras', descricao: 'Ilha mágica que flutua nas nuvens, vista num mapa de cima.', chega_por: 'portal de abóbora',
      regras: ['nada de fantasma, vilão, caixão, lápide ou cientista maluco', 'nada de trenó puxado por morcegos'] },
    { id: 'praca', nome: 'Praça das Abóboras', parte_de: 'vila', descricao: 'A casa do Ossinho, a abóbora gigante, a árvore torta e a casinha de pernas de galinha da Vovó Yaga.' },
    { id: 'oficina', nome: 'Oficina do Ossinho', parte_de: 'vila', descricao: 'Onde ele faz brinquedos na máquina e guarda o cabideiro de roupas.' },
    { id: 'coreto', nome: 'Coreto da Banda', parte_de: 'vila', descricao: 'O xilofone de ossinhos.' },
    { id: 'morro', nome: 'Morro Caracol', parte_de: 'vila', descricao: 'O escorregador de gelo em caracol e a guerra de bolinhas de neve.' },
    { id: 'praia', nome: 'Casa de Praia', descricao: 'No Frade, em Angra dos Reis. Tem capivaras e a Sorveteria Rochinha.', chega_por: 'carro com túnel na serra' },
    { id: 'lucia', nome: 'Casa da Lúcia', descricao: 'Apartamento em Botafogo, Rio, com lago de carpas na portaria.', chega_por: 'bike' },
    { id: 'silvana', nome: 'Casa da vó Silvana', descricao: 'Em Piratininga, Niterói, com piscina e churrasqueira.', chega_por: 'carro pela Ponte Rio-Niterói' },
    { id: 'rosanne', nome: 'Casa da vó Rosanne', descricao: 'Em Brasília. Ainda trancada no mapa.' },
    { id: 'ceu-estrelado', nome: 'Céu estrelado', descricao: 'Onde o Jack mora.', regras: ['lugar de carinho, nunca triste'] },
    { id: 'polo-norte', nome: 'Polo Norte', descricao: 'De onde a Charllotte veio.' },
    { id: 'fabrica', nome: 'Fábrica de Brinquedos do Polo Norte', parte_de: 'polo-norte', chega_por: 'globo de neve (sacudir)',
      descricao: 'Correio das Cartinhas, Linha de Montagem e Expedição. A criança é a Elfa-Chefe (certificado emoldurado). A mesa da Charllotte fica vazia: ela está em missão na casa da criança.',
      regras: ['a Charllotte nunca se esconde aqui', 'o trenó fica coberto até a noite do dia 24', 'nada de lista de comportado/levado', 'nunca mostra a cartinha nem o presente da criança'] },
  ],

  brincadeiras: [
    { id: 'pinball', nome: 'Pinball de Natal', onde: 'casa', comodo: 'sotao',
      descricao: 'Liga depois de achar a Charllotte do dia (3 fichas). Ela se esconde na mesa: acertar acha, a câmera fotografa.',
      aparecem: ['charllotte', 'cereja', 'amora', 'jack', 'ossinho', 'lucas', 'mari', 'silvana', 'camargo', 'marcio', 'jessica', 'tomas', 'crianca'] },
    { id: 'pinball-vila', nome: 'Pinball da Vila', onde: 'casa', comodo: 'sotao',
      descricao: 'A segunda mesa da máquina do sótão: o mapa da Vila visto de cima, de noite. Pedidos do Ossinho, casinha da Vovó Yaga, xilofone do Coreto, pista de gelo do Morro, morceguinhos, Lanterninha e a Noite de Natal. Usa as mesmas 3 fichas do dia.',
      aparecem: ['charllotte', 'ossinho', 'jack', 'yaga', 'lanterninha', 'morcegos', 'noel', 'crianca'] },
    { id: 'barraca', nome: 'Barraca de chá', onde: 'silvana', comodo: 'churrasqueira',
      descricao: 'A família pede em desenhos (chás da vó ou cardápio de festa) e ela monta, enche e leva a bandeja. Os clientes pagam em moedinhas de chocolate, que compram enfeites e ingredientes na lojinha. Ela também inventa a receita dela, com nome e tudo.',
      regras: ['gatas e Jack só pedem chá, nunca doce', 'sem relógio e sem errar: quanto mais parecido, mais estrelinhas'],
      aparecem: ['silvana', 'camargo', 'lucas', 'mari', 'cereja', 'amora', 'jack', 'ossinho', 'yaga', 'lucia', 'marcio', 'jessica', 'noel'] },
    { id: 'boneco', nome: 'Boneco de neve', onde: 'casa', comodo: 'quintal', descricao: 'Ela monta o boneco de neve dela no quintal.' },
    { id: 'montagem', nome: 'Montagem livre', onde: 'fabrica', descricao: 'Corpo, jeito de andar, braços, olhos e cor; depois o teste. Combinação maluca vai para o Museu dos Brinquedos Malucos.' },
    { id: 'siga-brinquedo', nome: 'Siga um brinquedo', onde: 'fabrica', descricao: 'Da cartinha de uma criança do mundo até o saco do Papai Noel, pela esteira dos 3 cômodos.' },
    { id: 'tres-erros', nome: 'Jogo dos 3 erros', onde: 'fabrica', descricao: 'Todo dia os elfos aprontam 3 coisas erradas pela Fábrica.' },
    { id: 'quadro-semana', nome: 'Quadro da semana', onde: 'fabrica', descricao: 'De 17 a 24/12, uma estação agitada e uma tarefa de Chefe por dia. Depois do Natal, férias dos elfos.' },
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
