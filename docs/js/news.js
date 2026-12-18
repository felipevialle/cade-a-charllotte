// "✨ Chegou coisa nova!": as grandes novidades de cada versão, contadas pela Charllotte numa cartinha.
// Aparece uma vez depois de cada atualização (antes do bilhete do dia) e fica no botão "Novidades" da tela inicial.
// go = para onde o botão "Experimentar" leva (o main.js sabe fazer cada um).
// v5.24.1: a cartinha é curta. Ela mostra no máximo 3 destaques e o resto vira uma linha "E mais".
//   short = a frase curta do destaque (até ~80 letras, na voz da Charllotte). Sem ela, o destaque mostra só o título.
//   top   = nível de destaque (o maior vem primeiro; sem top = 0):
//           3 = lugar novo ou coisa que depende da data (Fábrica, Corrente);
//           2 = destaque da versão;
//           1 = não é destaque, mas vem primeiro na linha "E mais".
//   No empate, vem a versão mais nova e, dentro dela, a ordem dos itens.
//   text  = o texto longo, que fica no "Ver tudo" do botão Novidades da tela inicial.
//   O botão go só aparece nos destaques (e no "Ver tudo").

export const CHANGES = [
  {
    v: '5.30',
    items: [
      { id: 'bebidas', icon: '🍹', title: 'Quatro bebidas novas', top: 2, short: 'Cappuccino, limonada, milkshake e raspadinha na lojinha da barraca! 🍹',
        text: 'Tem receita nova na lojinha da barraca, na aba 🍹 Receitas! ☕ No cappuccino você desenha na espuma com o dedo (coração, estrela, patinha, abóbora ou árvore). 🍋 Na limonada, toque bem rápido para espremer os limões. 🍦 No milkshake, arraste o dedo no pote para fazer cada bola de sorvete do tamanho certinho. 🍧 E na raspadinha, gire a manivela para ralar o gelo e faça as listras de calda na ordem do pedido! Depois de comprar, a família começa a pedir no 🎉 Cardápio de festa.',
        go: 'barraca', goLabel: '🍹 Abrir a barraca' },
      { id: 'favoritas', icon: '💛', title: 'Cada um com a sua favorita', short: 'A Lúcia, o Márcio, a Jéssica e o Ossinho têm bebida favorita nova! 💛',
        text: 'A Lúcia adora cappuccino com desenho, o Márcio quer a limonada bem azedinha, a Jéssica pede milkshake de morango e o Ossinho só quer raspadinha laranja e roxa, as cores da Vila! 🎃 A vovó, o vovô, o tio Lucas e a tia Mari também pedem uma das novas de vez em quando.' },
    ],
    parents: [
      '🍹 <b>4 bebidas novas no Cardápio de festa</b>, compradas na lojinha da barraca (aba 🍹 Receitas): limonada por 30 moedinhas, cappuccino e raspadinha por 35 e milkshake por 40. Elas só aparecem nos pedidos depois de compradas. Cada uma tem um gesto novo: no cappuccino, café e espuma até as faixas douradas e um desenho na espuma, passando o dedo nos pontinhos; na limonada, espremer tocando rápido (se parar, o limão volta), açúcar, água e gelo; no milkshake, fazer as bolas de sorvete arrastando o dedo no pote até o tamanho do círculo dourado, leite e bater; na raspadinha, girar a manivela do gelo e parar na faixa dourada (gelo demais cai pra fora) e as caldas em listras, na ordem do pedido.',
      '💛 A Lúcia costuma pedir o cappuccino, o Márcio a limonada, a Jéssica o milkshake e o Ossinho a raspadinha. A vó, o vô, o tio Lucas e a tia Mari pedem uma das novas mais ou menos 1 vez em cada 4. Os gatos continuam pedindo só chá e o Papai Noel, chocolate quente. Não tem medalha nova (89 no total).',
    ],
  },
  {
    // v5.29: sem cartinha para a criança (as travessuras novas são surpresa e as estrelinhas chegam numa cartinha da Charllotte
    // depois da foto do dia). Versão sem itens não abre a cartinha de novidades: só aparece no "Para os pais" do botão Novidades.
    v: '5.29',
    items: [],
    parents: [
      '😾 <b>12 travessuras novas do Resmungo</b>, em mais lugares: papel higiênico no banheiro; farinha derrubada com pegadas, torneira congelada e meias na guirlanda na cozinha; o computador do escritório só mostrando “Bah!”; as pelúcias do quarto emburradas; uma nuvem de neve em cima do sofá; um recado no espelho embaçado do sótão; um boneco de neve derretendo na praia; as abóboras da Vila com cara de brava; a esteira da Fábrica travada pelo cachecol dele; e a piscina da vó Silvana cheia de patinhos emburrados. Todas somem com um toque, a frequência é a mesma de antes e nenhuma fica perto da Charllotte do dia. Ela não recebeu aviso: são surpresas.',
      '✨ <b>Estrelinhas mágicas</b>: depois da foto do dia, a Charllotte dá 3 estrelinhas (na primeira vez, numa cartinha). Tocar no Resmungo correndo ou espiando gasta uma: ele vira estátua de gelo, a travessura que acabou de fazer some e ele fica 3 minutos sem aprontar. Sem estrelinha ele só ri (“Sem pó de estrela não vale!”) e um aviso explica como ganhar. Quando ele vira amigo, no dia 24, as estrelinhas param. Não tem medalha nova, e o contador do Resmungo na Área dos pais agora mostra também quantas vezes ela congelou.',
    ],
  },
  {
    v: '5.28',
    items: [
      { id: 'ski', icon: '🎿', title: 'Descida de esquis', top: 2, short: 'Indo para a Fábrica, você desce a montanha de esquis! Pegue as estrelinhas!',
        text: 'Agora o globo de neve te deixa lá no alto da montanha, e você desce de esquis até a porta da Fábrica! 🎿 Gire o celular como um volante para desviar dos pinheiros, dos bonecos de neve e dos elfos distraídos, pegue as estrelinhas e pule nas rampinhas de neve. A Lila e o Biju ficam te esperando lá embaixo! E fique de olho em quem passa de snowboard... 👀',
        go: 'fabrica', goLabel: '🎿 Descer a montanha' },
    ],
    parents: [
      '🎿 <b>Descida de esquis</b> na ida para a Fábrica: depois do globo de neve, uns 30 segundos descendo a montanha até a porta. Ela desvia inclinando o celular como um volante, igual à bike (ou arrastando o dedo), pega estrelinhas e pula nas rampinhas. Bater num pinheiro, num boneco de neve ou num elfo só faz rodopiar e ir mais devagar, sem perder nada. O botão ⏩ Chegar logo pula a descida, e a volta é só pelo globo.',
      '😾 Às vezes o <b>Resmungo desce de snowboard</b>: passa por ela e deixa bolas de neve na pista. Desviar de cada uma vale estrelinha (somam na mesma conta das bolinhas da bike) e encostar só faz rodopiar. Perto do fim ele cai de bumbum num monte de neve. A regra é a mesma das bolinhas da bike: só depois que ela conhece o Resmungo, em mais ou menos metade das descidas, e nunca nas noites de Natal, depois que ele vira amigo ou com ele desligado na Área dos pais.',
      '🏅 1 medalha nova na página de Natal: Descida do Polo Norte (descer a montanha uma vez, sem pular). O jogo também guarda o recorde de estrelinhas da descida.',
    ],
  },
  {
    v: '5.27',
    items: [
      { id: 'fabrica', icon: '🏭', title: 'Fábrica de Brinquedos', top: 3, short: 'Você é a Elfa-Chefe da Fábrica de Brinquedos! Sacuda o globo de neve no mapa.',
        text: 'Lembra do seu certificado de Elfa-Chefe? A Fábrica de Brinquedos do Polo Norte abriu para você! Toque em ✈️ Viajar, escolha o Polo Norte lá no alto do mapa e sacuda o globo de neve. A Lila, a sua assistente, vai te receber, e os elfos não param de chamar você de Chefe! ⭐ Eu fico aqui, escondida na sua casa: a minha mesa lá na Fábrica está vazia.',
        go: 'fabrica', goLabel: '🏭 Ir para a Fábrica' },
      { id: 'montagem', icon: '🔧', title: 'Montagem e Museu Maluco', short: 'Monte brinquedos do seu jeito: os mais malucos vão para o Museu!',
        text: 'Na Linha de Montagem você escolhe o corpo, o jeito de andar, os braços, os olhos e a cor, e faz o teste! Um ursinho-helicóptero? Um foguete de mola? Os elfos rolam de rir e ele vai para o Museu dos Brinquedos Malucos. E dá para escolher uma cartinha de uma criança do mundo e seguir o brinquedo dela até o saco do Papai Noel! 🎁',
        go: 'montagem', goLabel: '🔧 Montar um brinquedo' },
      { id: 'quadroFab', icon: '📋', title: 'Semana da Chefe', short: 'De 17 a 24 de dezembro, uma tarefa de Chefe por dia no quadro.',
        text: 'Na semana mais agitada do ano, cada dia uma parte da Fábrica fica agitada e tem uma tarefa só para a Chefe: separar cartinhas, embrulhar, dar cenoura às renas, decorar os biscoitos da Mamãe Noel, polir o trenó (sem espiar embaixo da lona! 🤫), traçar a rota e carregar o saco.',
        go: 'quadroFab', goLabel: '📋 Ver o quadro' },
      { id: 'tresErros', icon: '🔍', title: 'Os 3 erros', short: 'Todo dia os elfos aprontam 3 coisas erradas pela Fábrica. Ache todas!',
        text: 'Os elfos são muito brincalhões: todo dia eles escondem 3 coisas erradas pela Fábrica (um pato de cabeça para baixo, uma rena de óculos escuros...). Olho de Chefe acha todas! E quando você toca neles, eles aprontam. 😂' },
      // 5A (dono, 16/12): o Resmungo não é anunciado para a criança, só uma pista (sem nome, sem explicação e sem botão)
      { id: 'resmungo', icon: '👀', title: 'Psiu...', top: 2, short: 'Alguém de pelo verde anda aprontando por aí... 👀', text: 'Alguém de pelo verde anda aprontando por aí... Fique de olho! 👀' },
    ],
    parents: [
      '🏭 <b>Fábrica de Brinquedos do Polo Norte</b>, lugar novo no alto do mapa de viagens (3 cômodos: Correio das Cartinhas, Linha de Montagem e Expedição). A viagem é sacudindo o celular, com um globo de neve na tela (no iPhone ele pede permissão para o sensor de movimento; também dá para só tocar no botão ❄️). Na primeira ida vem um convite da Charllotte e, na chegada, a elfa Lila entrega o <b>Gorro de Elfa-Chefe</b> (no provador, em Acessórios).',
      '🔍 A <b>Charllotte não se esconde na Fábrica</b>: a mesa dela fica vazia, com a plaquinha "Em missão especial na casa da" + o nome dela e as últimas fotos do álbum. Na chegada um aviso diz em que lugar ela está esperando hoje (só o lugar, nunca o cômodo). As gatas ficam em casa.',
      '📋 <b>Quadro da semana</b> de 17 a 24/12 pela data do celular (o dia vira às 6h): uma tarefa de Chefe por dia, de 1 a 2 minutos. Se ela chegar atrasada, as tarefas dos dias anteriores aparecem como feitas pelos elfos. Depois do Natal os elfos entram de férias (rede e pijama) e a Montagem continua aberta. O trenó fica coberto com uma lona até a noite do dia 24; depois, o hangar fica vazio. O Papai Noel não aparece na Fábrica: só a porta do escritório entreaberta, as botas, a caneca e o "Ho ho ho!".',
      '✉️ As cartinhas são de crianças inventadas de lugares das viagens da mamãe (Nova York, Londres, Paris, Praga, Chile, Argentina e Japão). A cartinha dela aparece só como um envelope fechado no mural, e nenhum presente dela é mostrado. Não existe lista de comportado/levado.',
      '🏅 5 medalhas novas na página de Natal: visitar a Fábrica, 3 brinquedos malucos no Museu, seguir um brinquedo até o saco, achar os 3 erros em 3 dias e fazer 4 tarefas de Chefe.',
      '😾 <b>O Resmungo</b> é um personagem nosso: uma criatura de neve verde, rabugenta, com sobrancelhas de gelo, cachecol listrado e chinelos de pelúcia. Ele apronta <b>travessuras só por cima da cena</b> no cômodo em que ela está (meias e espinhas no lugar dos enfeites, nariz e chapéu do boneco escondidos no quintal, pinball desligado, etiquetas trocadas, carvão em cima dos presentes, pisca-pisca no modo discoteca, sal no lugar do açúcar da barraca, uma tecla do piano desafinada e bobagens ensinadas ao Ossinho). Um toque desfaz e nada do que ela fez muda no progresso: as travessuras somem ao fechar o jogo.',
      '🛡️ Ele nunca apronta perto do esconderijo do dia, com a câmera aberta, com minijogo ou janela aberta, nem antes de ela achar a Charllotte no primeiro dia. No máximo 3 travessuras de uma vez, com pelo menos 90 segundos entre uma e outra. Ele não mexe na Charllotte, no Jack, nas gatinhas, no álbum, na carta do Papai Noel nem no trenó e nos presentes da Noite de Natal (nas noites de 24 e 25 ele fica quietinho).',
      '💌 <b>A história</b>: de 22/12 em diante aparece uma cartinha velhinha presa no tubo do Correio da Fábrica (os elfos avisam). Era o pedido dele, de quando era pequenininho, que nunca foi respondido. Ele mora na caverna de gelo que aparece na janela da Expedição, e um dos 3 erros de cada dia é dele (tem um tufinho verde). No dia 24 ela monta o brinquedo dele (também pelo botão do quadro da semana) (uma caixinha de música que toca bem baixinho), ele devolve tudo e vira amigo: depois do Natal só deixa um mimo por dia (chocolate quente, floquinho de papel, coração de gelo). Se ela chegar depois, a história continua de onde parou.',
      '🤫 Na cartinha de novidades ele aparece só como uma pista ("Alguém de pelo verde anda aprontando por aí..."), sem nome, para ser surpresa: ela descobre quem é na primeira travessura.',
      '☕🚲 Na barraca de chá ele pede tudo complicado e sempre reclama (as estrelinhas e moedinhas contam igual); só no dia 24 diz que ficou bom. Na bike para a casa da Lúcia, às vezes tem bolinhas de papel de presente na ciclovia: desviar vale estrelinha, encostar não tira nada. 2 medalhas novas (<b>Peguei o Resmungo!</b> e <b>Amiga do Resmungo</b>). Na Área dos pais: <b>😾 O Resmungo apronta</b> (ligado) e os contadores.',
    ],
  },
  {
    v: '5.24',
    items: [
      { id: 'lojinha', icon: '🪙', title: 'Moedinhas e lojinha', top: 2, short: 'Na barraca, o chá agora vale moedinhas de chocolate para a lojinha! 🪙', text: 'Agora quem toma chá na barraca paga em moedinhas de chocolate! 🪙 Capriche e lembre o pedido de cabeça que ganha mais. Com as moedinhas, compre na lojinha enfeites para a barraca (toldo, pisca-pisca, placa com o seu nome...) e chás, coberturas e copos novos!', go: 'barraca', goLabel: '🛍️ Abrir a barraca' },
      { id: 'receitaDela', icon: '✨', title: 'A sua receita', short: 'Invente a sua receita na barraca e dê um nome a ela! ✨', text: 'Toque em ✨ Inventar receita: escolha o copo, a base, uma cor mágica e até 3 coberturas, e dê um nome bem bonito. Às vezes alguém da família vai pedir a SUA receita! 🧪' },
      { id: 'noelBarraca', icon: '🎅', title: 'Visita do Papai Noel', short: 'De 20 a 24/12, o Papai Noel passa na barraca! 🎅', text: 'De 20 a 24 de dezembro o Papai Noel passa na barraca para tomar um chocolate quente para a viagem. Leve até o trenó, que ele deixa um presentinho para a árvore! 🎄' },
      { id: 'luciaBarraca', icon: '🚲', title: 'A turma da Lúcia', short: 'A turma da Lúcia também vem tomar chá! 🚲', text: 'A Lúcia, o Márcio e a Jéssica também vêm tomar alguma coisa na barraca da vovó! Cuidado que o Márcio vive querendo pendurar a conta... 😜' },
    ],
    parents: [
      '🪙 <b>Moedinhas de chocolate</b> na barraca de chá: cada chá vale 2 e cada bebida de festa 3, mais 1 pelo capricho e mais 1 pelo pedido de cabeça. O Papai Noel deixa 3 de gorjeta. A conta é automática, e o progresso que já existia começa com a carteira vazia.',
      '🛍️ <b>Lojinha</b> (no menu do começo da barraca e no cartão do fim): enfeites de 8 a 25 moedinhas que aparecem só na tela da barraca (toldo, bandeirinhas, pisca-pisca, placa com o nome dela, balcão, xícara gigante, vasinhos e um sininho que toca) e ingredientes de 12 a 20: chás de morango, maçã com canela e hibisco, marshmallow, bengalinha, caneca de rena e copo de estrela. O que ela compra passa a aparecer nos pedidos (as gatinhas e o Jack continuam sem doce).',
      '✨ <b>Receita dela</b>: copo, base, cor mágica e até 3 coberturas, com um nome montado com palavras prontas (o 🎲 sorteia). Depois de salva, em mais da metade das rodadas alguém da família pede a receita dela, nunca o primeiro da fila.',
      '🎅 De 20 a 24/12 o <b>Papai Noel</b> vem uma vez por dia no lugar da visita, até ser servido. Na primeira vez ele deixa a <b>Caneca do Papai Noel</b> no editor da árvore. A Lúcia, o Márcio e a Jéssica entram na fila depois que ela vai de bike até a casa da Lúcia. Não tem medalha nova.',
    ],
  },
  {
    v: '5.23',
    items: [
      { id: 'corrente', icon: '🔗', title: 'Corrente do Natal', top: 3, short: 'Puxe um elo por dia e eu conto o que vi no Polo Norte! ❄️', text: 'Até o Natal, tem uma corrente de papel na tela inicial, com um elo para cada dia! Toda noite eu voo até o Polo Norte. Puxe o elo do dia e eu conto tudo o que vi por lá! ❄️' },
      { id: 'casinha', icon: '🏠', title: 'Casinha das portinhas', top: 1, short: 'Tem uma casinha de portinhas na sala: abra uma por dia! 🏠', text: 'Apareceu uma casinha com 8 portinhas na sala! Abra uma por dia e ganhe um adesivo de Natal para as fotos. Mas psiu: a de amanhã não abre! 🤫', go: 'casinha', goLabel: '🏠 Ver a casinha' },
      { id: 'missaoNatal', icon: '🎄', title: 'Missões de Natal', short: 'Até a véspera, as missões viram preparativos de Natal! 🎄', text: 'Até a véspera de Natal, as missões secretas viram preparativos para fazer com a família: cartão para as vovós, biscoitos, pratinho para o Papai Noel... 🍪' },
    ],
    parents: [
      '🔗 <b>Contagem para o Natal</b>, de 17 a 24/12 pela data do celular (o dia vira às 6h): na tela inicial, em cima do botão Procurar, uma corrente de papel com 8 elos e quantas noites faltam. Ela puxa o elo do dia, ele estoura em confete e abre a notícia do Polo Norte daquela noite (os preparativos do Papai Noel, sem contar do trenó no céu nem dos presentes). Se um dia ela não jogar, nada se perde: no dia seguinte tem dois elos. Quando sai o último elo, a corrente vira um enfeite do 🎨 modo decorar (aba ⭐).',
      '🏠 <b>Casinha das portinhas</b> na sala de casa, no chão embaixo da janela (longe de todos os esconderijos): 8 portinhas, uma por dia, cada uma com o adesivo do objeto da notícia daquele dia (📮 🔨 🎁 🦌 🍪 ✨ 🗺️ 🌙). As dos próximos dias não abrem. A casinha fica até o fim de janeiro.',
      '🎄 De 17 a 24/12 de verdade, a missão secreta depois da foto vira um preparativo de Natal com a família: cartão para as vovós, flocos de neve de papel, ajudar a embrulhar um presente, cantar para as renas, biscoitos, arrumar a casa, o pratinho de verdade (dia 23) e procurar o trenó no céu (dia 24). Cada uma tem um adesivo novo. A opção da Área dos pais continua desligando as missões.',
      '🛠️ No modo dev, a seção 🎅 Noite de Natal ganhou os dias 17 a 22/12, e o botão ♻️ Repor também zera a corrente e as portinhas.',
    ],
  },
  {
    v: '5.22',
    items: [
      { id: 'pinVila', icon: '🎃', title: 'Pinball da Vila', top: 2, short: 'O pinball do sótão ganhou a mesa da Vila! 🎃', text: 'A máquina do sótão ganhou uma mesa NOVA: a Vila das Abóboras inteirinha, de noite, em cima das nuvens! Na hora de jogar, escolha a mesa da Vila ou a de Natal. E eu me escondo lá dentro também: me ache com a bolinha e tire a foto pela câmera! 📸', go: 'pinVila', goLabel: '🎃 Jogar na mesa nova' },
      { id: 'pedidosPin', icon: '📜', title: 'Pedidos do Ossinho', short: 'Na mesa da Vila, o Ossinho faz pedidos rapidinhos! 📜', text: 'Jogue a bolinha na casa do Ossinho e ele faz um pedido bem rapidinho: tocar os ossinhos do Coreto, escorregar no Morro, levar a bolinha até a Oficina... Faça TODOS e chega a Noite de Natal, com o trenó do Papai Noel e a estrela do Jack! 🌟' },
      { id: 'surpresasPin', icon: '🦴', title: 'Mesa cheia de surpresas', short: 'A mesa nova está cheia de surpresas! 🦴', text: 'Os ossinhos do Coreto tocam Jingle Bells, o Morro tem pista de gelo, a Lanterninha devolve a bolinha e os morceguinhos brincalhões adoram levar ela para passear! E tem um esconderijo que abre com 3 batidas e faz chover biscoito de mel... 🍪' },
      { id: 'medalhasPinVila', icon: '🏅', title: 'Medalhas e enfeite', short: '4 medalhas novas na página da Vila! 🏅', text: 'São 4 medalhas novas na página da Vila! E quem fizer 10.000 pontos numa partida ganha a mesinha da Vila para o modo decorar. 🎨', go: 'medalhasVila', goLabel: '📖 Ver as medalhas da Vila' },
    ],
    parents: [
      '🎃 <b>Pinball da Vila</b>: depois que a Vila abre, a máquina do sótão pergunta, a cada partida, qual mesa ela quer: Vila ou Natal. As <b>3 fichas do dia</b> são as mesmas para as duas mesas. A mesa de Natal continua igual, com o seu recorde, e antes de a Vila abrir a máquina vai direto para ela.',
      '📜 A casa do Ossinho na mesa dá um <b>pedido</b> de uns 30 segundos (são 7 tipos). Os pedidos cumpridos ficam guardados de uma partida para a outra. Quando ela cumpre todos, vem a <b>Noite de Natal</b>: o trenó do Papai Noel passa e o Jack acende a estrela dele, que depois fica acesa na mesa. Aí os pedidos recomeçam.',
      '🧹 A Vovó Yaga só aparece na mesa, voando de pilão, se ela já conheceu a vovó na Vila. Com a Vovó Yaga desligada na Área dos pais, a casinha de pernas de galinha vira uma abóbora gigante. O Ossinho narra a partida com a roupa escolhida no cabideiro da Oficina.',
      '🏅 4 medalhas novas na página Vila (agora são 81) e o enfeite <b>Mesa da Vila</b> para o modo decorar (10.000 pontos numa partida na mesa da Vila). A ajuda invisível, o modo de um dedo e o giro da tela funcionam como na mesa de Natal.',
    ],
  },
  {
    v: '5.21',
    items: [
      { id: 'arcoiris', icon: '🌈', title: 'Chá arco-íris', text: 'A tia Mari quer um chá de três cores, uma em cima da outra! Escolha o chá de cada camada e arraste o bule para baixo bem devagarinho 🐢. Se for rápido demais, as cores se misturam!', go: 'barraca', goLabel: '🌈 Abrir a barraca' },
      { id: 'vitamina', icon: '🍌', title: 'Vitamina do vô', text: 'O vô Camargo quer vitamina de banana! Conte as frutas, ponha o leite e segure para bater até a cor ficar igualzinha à do pedido. Depois é só enfeitar a borda do copo! 🍓' },
    ],
    parents: [
      '🌈 <b>Chá arco-íris</b> (da tia Mari e, às vezes, do Ossinho): 3 chás diferentes em camadas, na ordem do desenho, de baixo para cima. Para encher, ela arrasta o bule para baixo: pouquinho é devagar (verde), muito é rápido demais (vermelho), e aí a cor nova se mistura com a de baixo. A estrelinha extra vem com as três camadas na faixa dourada e sem misturar.',
      '🍌 <b>Vitamina</b> (do vô Camargo): contar as frutas (sempre banana, às vezes morango ou manga) e o gelo, pôr o leite até a faixa dourada, segurar para bater até a cor do pedido e escolher o enfeite da borda. Depois de soltar, o motor ainda gira um pouquinho; batendo demais, espuma, mas não perde nada.',
      '☕ Agora cada um tem a sua bebida de festa: vó Silvana, chocolate quente; vô Camargo, vitamina; tio Lucas, chá de bolinhas; tia Mari, chá arco-íris. As bebidas novas também contam para o avental e a medalha Barista da vovó.',
    ],
  },
  {
    v: '5.20',
    items: [
      { id: 'festa', icon: '🎉', title: 'Cardápio de festa', text: 'A barraca da vovó ganhou um cardápio novo! Quando abrir, escolha ☕ Chás da vó ou 🎉 Cardápio de festa. Cada um da família tem a sua bebida preferida, mas o pedido muda toda vez... Preste atenção nos desenhos! 🎉', go: 'barraca', goLabel: '🎉 Abrir a barraca' },
      { id: 'chocoQuente', icon: '🍫', title: 'Chocolate quente de Natal', text: 'Colheres de chocolate, leite até a faixa dourada e mexer, mexer, mexer em rodinha! Depois segure para o chantilly crescer e jogue marshmallows por cima. É o preferido da vovó! ☕' },
      { id: 'chaBolinhas', icon: '🧋', title: 'Chá de bolinhas', text: 'Escolha a cor das bolinhas, coloque chá até o meio e leite até em cima. Depois é tampar e chacoalhar! Dá até para chacoalhar o celular de verdade. 🌀' },
      { id: 'pedidoCabeca', icon: '🧠', title: 'Pedido de cabeça', text: 'Do 3º cliente em diante, o pedido vira de costas depois de um tempinho. Pode espiar quando quiser, mas quem lembra de cabeça ganha uma estrelinha a mais! E quem servir 10 bebidas de festa ganha um avental de barista. 🧋' },
    ],
    parents: [
      '🎉 <b>Cardápio de festa</b> na barraca de chá: abre depois da primeira rodada completa. Ao abrir a barraca ela escolhe ☕ Chás da vó (o de sempre) ou 🎉 Festa. Cada bebida tem um gesto novo: no <b>chocolate quente</b>, mexer em círculos e segurar para o chantilly crescer; no <b>chá de bolinhas</b>, encher em duas camadas (chá até o meio, leite até em cima) e chacoalhar, arrastando o dedo ou balançando o celular (no iPhone ele pede licença para usar o movimento).',
      '👵 Preferidos: vó Silvana pede chocolate quente, tio Lucas chá de bolinhas, e por enquanto o vô Camargo pede bolinhas de mate e a tia Mari bolinhas ou chocolate. A quantidade de colheres, chantilly, marshmallows, bolinhas e gelo muda toda vez. Visitas: o Ossinho e a Vovó Yaga (só depois de conhecê-la e se ela estiver ligada na Área dos pais). As gatinhas e o Jack continuam pedindo chá, nunca chocolate.',
      '🧠 Do 3º cliente em diante, o cartão do pedido vira de costas depois de uns 6 segundos. O botão 👀 Espiar mostra de novo, sem perder nada; acertar tudo sem espiar dá uma estrelinha a mais. Com 10 bebidas de festa chegam o <b>Avental de barista</b> no guarda-roupa (aba Acessórios) e a medalha <b>Barista da vovó</b> na página Vó. Agora são 77 medalhas.',
      '🌈 Na próxima versão chegam o chá arco-íris (para a tia Mari) e a vitamina no liquidificador (para o vô).',
    ],
  },
  {
    v: '5.19',
    items: [
      { id: 'medalhasVila2', icon: '🏅', title: 'Mais medalhas na Vila', text: 'As brincadeiras novas da Vila ganharam medalha: vestir o Ossinho, jogar guerra de neve, enfeitar a árvore torta e fazer os pedidos dele! A da guerra de neve vira de prata e de ouro. 🎃', go: 'medalhasVila', goLabel: '📖 Ver as medalhas da Vila' },
      { id: 'miraNeve', icon: '🎯', title: 'Mira certeira', text: 'Será que você consegue acertar 15 bolinhas numa guerra de neve só? Tem medalha para quem conseguir! ❄️', go: 'neveVila', goLabel: '❄️ Jogar' },
      { id: 'surpresaNeve', icon: '❓', title: 'Mais uma surpresa', text: 'Tem uma medalha surpresa nova escondida na guerra de neve... Olhe a dica no livro! 🤫', go: 'surpresas', goLabel: '❓ Ver as surpresas' },
    ],
    parents: [
      '🏅 A página <b>Vila</b> do livro de medalhas ganhou 5 medalhas das brincadeiras da 5.17: Estilista do Ossinho (3 roupas no cabideiro), Guerra de neve (bronze 3, prata 10, ouro 20 guerras), Mira certeira (15 bolinhas numa guerra só), Árvore torta enfeitada e Pedidos do Ossinho (5 pedidos). O que ela já fez desde a 5.17 conta na hora, num cartão só.',
      '⛄ Medalha surpresa nova: <b>Bolinha no Ossinho</b>, quando ela acerta o Ossinho na guerra de neve. Essa começa a contar agora.',
    ],
  },
  {
    v: '5.18',
    items: [
      { id: 'vovoYaga', icon: '🧹', title: 'Uma vizinha nova na Vila', text: 'Apareceu uma casinha com pernas de galinha na Praça da Vila das Abóboras! Quem mora lá é a Vovó Yaga, uma bruxinha boazinha que é um pouquinho tímida. Fale as palavras mágicas, bata na porta e vá conhecer ela! 🏚️', go: 'yaga', goLabel: '🧹 Visitar a Vovó Yaga' },
      { id: 'vooPilao', icon: '🍪', title: 'O voo do pilão', text: 'A Vovó Yaga fez biscoitos de mel para a Vila inteira, mas não consegue entregar sozinha... Voe com ela no pilão mágico e solte um biscoito em cada chaminé! Dá para inclinar o celular, usar as setinhas ou arrastar o dedo. ✨' },
      { id: 'presentesYaga', icon: '🎁', title: 'Presentes da vovó', text: 'Quem ajudar a Vovó Yaga ganha um lenço florido para vestir, a casinha dela para enfeitar a árvore de Natal e uma medalha nova no livro! E ela ainda conta uma história bem antiga... 🌼' },
    ],
    parents: [
      '🧹 <b>Vovó Yaga</b> na Praça da Vila: a Baba Yaga dos contos russos, numa versão fofa (nariz comprido e verruga, mas sem dentes de ferro nem perna de osso). O Ossinho apresenta, e a criança decide quando bater. Ela fala as palavras mágicas para a casinha virar e bate 3 vezes na porta. A vovó começa com medo e pergunta se a criança tem medo dela (as duas respostas são bem recebidas). Depois conta a lenda: “baba” quer dizer vovó, e ela ajudou a Vasilisa.',
      '🍪 <b>Voo do pilão</b>: levar biscoitos de mel às 8 casinhas da Vila, inclinando o celular, com as setas ou arrastando o dedo. Não dá para perder: depois de 2 tentativas (ou de pouco mais de 1 minuto) a vovó solta o biscoito sozinha.',
      '🎁 Prêmios do 1º voo: o <b>Lenço florido</b> no guarda-roupa (aba Acessórios), o enfeite <b>Casinha da Vovó Yaga</b> nas árvores da sala, do quintal e da Vila, e a medalha <b>Amiga da Vovó Yaga</b> na página Vila. Agora são 70 medalhas.',
      '⚙️ A Área dos pais tem a opção “A Baba Yaga aparece na Vila” (ligada). Quando a Charllotte do dia está escondida na Praça, a casinha dá um passo para o lado, para nunca tampar o esconderijo.',
    ],
  },
  {
    v: '5.17',
    items: [
      { id: 'ossRoupas', icon: '👕', title: 'Roupas novas para o Ossinho', text: 'Na Oficina do Ossinho tem um cabideiro cheio de roupas! Escolha gorro de elfo, chifrinhos de rena, suéter de Natal, gravata-borboleta e até óculos de estrela. Ele vai usar a roupa que você escolher, até na noite de Natal! 🎄', go: 'ossRoupas', goLabel: '👕 Vestir o Ossinho' },
      { id: 'neveVila', icon: '❄️', title: 'Guerra de bolinhas de neve', text: 'Lá no Morro Caracol os morceguinhos querem brincar! Toque neles quando aparecerem atrás dos montinhos de neve. Se o Ossinho aparecer, vale 3! Será que você bate o seu recorde? 🦇', go: 'neveVila', goLabel: '❄️ Jogar' },
      { id: 'arvoreVila', icon: '🎄', title: 'A árvore torta da Praça', text: 'Agora dá para enfeitar a árvore torta da Vila com morceguinhos, abobrinhas, aranhinhas de gorro, ossinhos e sininhos! 🎃', go: 'arvoreVila', goLabel: '🎄 Enfeitar' },
      { id: 'pedidoOss', icon: '📜', title: 'Um pedido por dia', text: 'Quando o Ossinho terminar as 8 aulas, todo dia ele vai ter um pedido para você. Quando aparecer o “!” em cima dele, vai lá falar com ele! 🦴' },
    ],
    parents: [
      '👕 <b>Guarda-roupa do Ossinho</b> no cabideiro da Oficina (ou no balão 👕 Roupas): chapéu, roupa, pescoço, barba e óculos. A roupa fica salva e aparece em todo lugar, inclusive na visita da noite de 24/12. “O de sempre” volta para a roupa de Papai Noel.',
      '❄️ <b>Guerra de bolinhas de neve</b> no Morro Caracol (balão ❄️): rodadas de 30 segundos, morceguinho vale 1 e Ossinho vale 3, com recorde salvo. De vez em quando um morceguinho joga uma bolinha de volta na tela, só de brincadeira (não perde ponto).',
      '🎄 A <b>árvore torta da Praça</b> usa o mesmo editor da árvore da sala, com a aba “Da Vila”. Abre depois da 1ª aula (a da estrela). Os enfeites ficam atrás do esconderijo da árvore, para nunca tampar a Charllotte.',
      '📜 Depois das 8 aulas, o Ossinho faz <b>um pedido por dia</b>: tocar uma música, fazer um brinquedo, escorregar, guerra de neve, uma abóbora, uma roupa nova ou a árvore. O “!” em cima dele mostra que tem pedido esperando.',
    ],
  },
  {
    v: '5.16',
    items: [
      { id: 'medalhasVila', icon: '🎃', title: 'Medalhas da Vila das Abóboras', text: 'A página da Vila no livro de medalhas ganhou 7 medalhas novas: dar as aulas para o Ossinho, encher a prateleira de brinquedos, tocar na banda dos ossinhos, escorregar no Morro Caracol, achar os enfeites dos morceguinhos, fazer carinho na Lanterninha... e me achar escondida lá na Vila! 🏅', go: 'medalhasVila', goLabel: '📖 Ver as medalhas da Vila' },
      { id: 'aulaExtra', icon: '🎓', title: 'Mais uma aula, se precisar', text: 'O Ossinho quer aprender tudo antes da noite de Natal! Se faltar pouco tempo, ele pede uma segunda aula no mesmo dia. É só tocar nele de novo. 🦴' },
      { id: 'surpresaVila', icon: '❓', title: 'Mais uma surpresa', text: 'Tem uma medalha surpresa nova no livro... Será que alguém vem de bem longe? 🤫', go: 'surpresas', goLabel: '❓ Ver as surpresas' },
    ],
    parents: [
      '🏅 A página <b>Vila</b> do livro de medalhas passou de 2 para 9 medalhas: achar a Charllotte escondida na Vila, dar as 8 aulas do Ossinho, fazer os 6 brinquedos da Oficina, tocar as 3 músicas no xilofone do Coreto, escorregar no Morro Caracol (bronze 5, prata 15, ouro 30), devolver 3 vezes os enfeites dos morceguinhos e fazer carinho na Lanterninha (bronze 10, prata 25, ouro 50). O que ela já tinha feito conta na hora, num cartão só.',
      '🌀 Medalha surpresa nova: <b>Visita de Natal</b>, quando o Ossinho visita a casa na noite do dia 24. Agora são 69 medalhas.',
      '🎓 Se faltarem mais aulas do que dias até 24/12, o Ossinho oferece uma <b>2ª aula no mesmo dia</b> (nunca mais de duas), para ele se formar antes da noite de Natal.',
    ],
  },
  {
    v: '5.15',
    items: [
      { id: 'vilaMapa', icon: '🗺️', title: 'O mapa da Vila das Abóboras', text: 'A Vila das Abóboras cresceu! Agora o portal chega num mapa visto lá do alto: toque num lugar, ande pela trilha de estrelas e toque em “Entrar”. Tem a Oficina do Ossinho, o Coreto e o Morro Caracol para descobrir! 🎃', go: 'vila', goLabel: '🗺️ Ir para a Vila' },
      { id: 'vilaAulas', icon: '🎓', title: 'Aulas de Natal com o Ossinho', text: 'O Ossinho quer aprender o Natal, mas faz tudo meio errado... Uma vez por dia, ajude ele a escolher o jeito certo! Cada aula deixa um enfeite na Vila e abre um caminho novo no mapa. Quando aparecer um “!”, tem aula esperando você. 🎄' },
      { id: 'vilaBrincar', icon: '🛝', title: 'Brinquedos, escorregador e xilofone', text: 'Na Oficina tem uma máquina de fazer brinquedos, no Morro Caracol tem um escorregador em espiral e no Coreto dá para tocar o xilofone de ossinhos com a banda dos morceguinhos. E, nos dias 21, 23 e 24, eu posso me esconder lá na Vila! 🦇' },
      { id: 'ossVisita', icon: '🌀', title: 'Um segredo para a noite de Natal', text: 'Psiu... Na noite do dia 24, depois da nossa foto, alguém pode atravessar um portal para conhecer a nossa casa! E na manhã de Natal tem mais um presentinho embaixo da árvore. 🎁' },
    ],
    parents: [
      '🗺️ A <b>Vila das Abóboras</b> (abre com a chave de abóbora, depois de 25 chaves douradas) agora chega num <b>mapa visto de cima</b>. São 4 lugares: a Praça de sempre, a Oficina do Ossinho, o Coreto (xilofone de ossinhos) e o Morro Caracol (escorregador em espiral). O botão 🗺️ Mapa volta para o mapa, e o Portal volta para casa.',
      '🎓 São <b>8 aulas de Natal</b> com o Ossinho, no máximo uma por dia: ele faz algo de Natal errado e ela escolhe a figura certa entre três. Errar não tem problema, ele ri e ela tenta de novo. A aula 1 abre a Oficina, a 3 o Coreto e a 5 o Morro. Cada aula deixa um enfeite na Vila, e a 8ª traz um diploma em cartinha.',
      '🔎 Nos <b>dias 21, 23 e 24 da caça</b>, se a Vila já estiver aberta, a Charllotte se esconde lá (8 esconderijos novos na Oficina e no Morro, e mais chaves douradas). Se a Vila ainda estiver fechada, ela se esconde nos lugares de sempre. A dica 💡 faz brilhar no mapa o lugar certo. Às vezes os morceguinhos escondem 3 enfeites do Ossinho pela Vila, mas nunca enquanto ela procura a Charllotte lá.',
      '🎄 Na <b>noite de 24/12</b>, em casa e depois da foto do dia, abre um portal na sala e o Ossinho passeia pela casa: árvore, presentes, pratinho do Papai Noel, as gatas, o boneco de neve e uma lembrança carinhosa do Jack no céu estrelado. Ele nunca fica na frente da Charllotte. Na <b>manhã de 25</b> aparece um 4º presente, roxo, do Ossinho: um enfeite com a carinha dele no modo decorar (aba ⭐). Tudo isso só se a Vila já estiver aberta.',
    ],
  },
  {
    v: '5.14',
    items: [
      { id: 'livroMedalhas', icon: '📖', title: 'Livro de medalhas', text: 'Agora são 61 medalhas! Toque nos quadros do escritório e abra o livro: cada lugar tem a sua página, e uma barrinha mostra quanto falta para cada uma. Tem até um quadro novo na parede, o “Aventuras”! 🏅', go: 'medalhas', goLabel: '📖 Ver minhas medalhas' },
      { id: 'niveis', icon: '🥇', title: 'Bronze, prata e ouro', text: 'Algumas medalhas crescem junto com você: começam de bronze, viram de prata e, se você continuar, ficam de ouro! E, quando faltar pouquinho para uma medalha, eu te conto depois da foto. 🤫' },
      { id: 'surpresas', icon: '❓', title: 'Medalhas surpresa', text: 'Escondi 5 medalhas que só aparecem quando você faz uma coisa especial. Deixei uma dica em cada uma... Será que você descobre todas? 🕵️', go: 'surpresas', goLabel: '❓ Ver as dicas' },
      { id: 'premios', icon: '🎁', title: 'Presente a cada 5 medalhas', text: 'A cada 5 medalhas eu te dou um presente: medalhão, tiara de estrelas, troféu, óculos dourados e muito mais! Uns vão para o provador e outros para o modo decorar. 👗🎨' },
    ],
    parents: [
      '🏅 São <b>61 medalhas</b> em 8 páginas (Caça, Casa, Natal, Praia, Lúcia, Vó, Vila e Surpresas). O livro abre tocando nos quadros do escritório: o de sempre (“Minhas medalhas”) e o novo (“Aventuras”), na parede da esquerda. As medalhas que ela já tinha merecido chegam todas juntas, num cartão só, no começo do dia.',
      '🥉 Seis medalhas têm <b>bronze, prata e ouro</b>: fotos de 3 estrelas, chaves, coleção de medalhas, carinhos nas gatas, brincadeiras com o Jack e enfeites. O nível só sobe e nenhuma medalha se perde. Depois da foto do dia, às vezes a Charllotte avisa que falta pouco para uma medalha (no máximo uma vez por dia).',
      '❓ As 5 surpresas mostram só uma dica até ela conseguir. Para os pais: acertar a torta da vó, espirrar perto de uma gata, dançar com o Ossinho na Vila, achar o Jack no céu estrelado e dar um abraço na casa da Lúcia e na casa da vó.',
      '🎁 Os presentes vão até 40 medalhas: Medalhão (5), Tiara de estrelas (10), Troféu (15), Óculos dourados (20), Fita de campeã (25), Coroa de louros (30), Pódio (35) e Pulseira de medalhinhas (40). Os de 5, 15, 25 e 35 ficam no modo decorar (aba ⭐); os outros, no provador. As chaves douradas continuam só para abrir os cômodos.',
    ],
  },
  {
    v: '5.13',
    items: [
      { id: 'boneco', icon: '☃️', title: 'O seu boneco de neve', text: 'O boneco do quintal agora é seu! Role as bolas de neve com o dedo até ficarem grandonas, empilhe e escolha chapéu, cachecol, nariz, carinha, braços e mais. Quando fica pronto, ele pisca, dá tchauzinho e até pula! E ainda dá para dar um abraço nele. 🤗', go: 'boneco', goLabel: '☃️ Montar agora' },
      { id: 'pinheiro', icon: '🌲', title: 'Pinheiro do quintal', text: 'O pinheiro lá fora também pode ser enfeitado! Tem bolinhas, pisca-pisca e a aba “🌲 Lá fora”, com comedouro, pinha, laço grandão, pingentes de gelo e um bonequinho de neve. ❄️', go: 'pinheiro', goLabel: '🌲 Enfeitar agora' },
      { id: 'passarinho', icon: '🐦', title: 'Visita do passarinho', text: 'Pendure um comedouro ou uma pinha no pinheiro e fique olhando: o passarinho vermelho vem voando para bicar! Shhh, devagarinho... 🤫' },
      { id: 'elfa', icon: '🪄', title: 'Gorro de elfa e varinha', text: 'Com as missões secretas, o seu boneco ganha um gorro de elfa igualzinho ao meu e uma varinha mágica! E tem 2 medalhas novas. 🏅' },
    ],
    parents: [
      '☃️ O boneco grande do quintal agora é dela: ela pode <b>montar do começo</b> (rolar 3 bolas, empilhar e vestir) ou <b>só trocar a roupa</b>. Fica guardado até ela montar de novo. O corpo do boneco não muda de tamanho, porque <b>atrás do boneco de neve</b> continua sendo esconderijo; nos dias em que a Charllotte está lá, o boneco não pula. O boneco antigo, que se montava com 5 toques, virou este minijogo.',
      '🌲 O pinheiro usa o mesmo editor da árvore da sala, mas é guardado separado. A Estrela do Jack (presente do dia 25) também pode ir no alto do pinheiro.',
      '🐦 Com um comedouro ou uma pinha no pinheiro, o passarinho vem mais ou menos a cada meio minuto, só quando ela está no quintal, e nunca pousa perto da Charllotte.',
      '⭐ O gorro de elfa chega com 3 enfeites especiais e a varinha com 6 (as missões secretas, ou as Charllottes achadas quando as missões estão desligadas). As medalhas novas são <b>Boneco de neve</b> e <b>Pinheiro enfeitado</b>.',
    ],
  },
  {
    v: '5.12',
    items: [
      { id: 'noiteNatal', icon: '🛷', title: 'Noite de Natal', text: 'Na noite do dia 24, depois das 6 da tarde, olhe lá no alto: o trenó do Papai Noel vai cruzar o céu de todos os lugares! Toque nele para ouvir um “Ho ho ho!” e ganhar uma medalha. 🎅' },
      { id: 'jackCeu', icon: '⭐', title: 'O Jack no céu', text: 'Nessa noite, o Jack vai estar sentadinho numa estrela grande, dando tchauzinho. Foi ele que mostrou o caminho da nossa casa para o Papai Noel! 💛' },
      { id: 'pratinho', icon: '🍪', title: 'Pratinho para o Papai Noel', text: 'Nos dias 23 e 24, toque em você pertinho da árvore e deixe biscoitos, leite e uma cenoura para as renas. Será que ele vai comer tudo? 🥕' },
      { id: 'presentesNatal', icon: '🎁', title: 'Presentes no dia 25', text: 'Na manhã de Natal, aparecem presentes embaixo da árvore e uma cartinha minha! Tem um que veio lá do céu... Shhh, é surpresa! 🤫' },
    ],
    parents: [
      '📅 Tudo segue o <b>relógio do celular</b>. O pratinho aparece nos dias 23 e 24; a noite de Natal vai das <b>18h do dia 24 às 6h do dia 25</b>; os presentes aparecem a partir das 6h do dia 25 e esperam até ela abrir (até o fim de janeiro).',
      '🛷 O trenó passa quando ela entra no jogo e depois mais ou menos a cada 1 minuto e meio, sempre no alto da tela. Ele nunca passa na frente do esconderijo nem com a câmera aberta. Antes de ela achar a Charllotte do dia só aparecem estrelinhas no alto; depois da foto, a noite fica azulada.',
      '🎄 Nos dias 24 e 25 de verdade, com a família em casa, a Charllotte se esconde na luneta (véspera) e nos presentes (Natal). Os presentes do Papai Noel aparecem onde a família está (“Onde a família está?”): embaixo da árvore em casa, ou na sala dos outros lugares.',
      '🎁 São 3 presentes: um <b>pijama de estrelinhas com touca de dormir</b> (provador), a <b>Estrela do Jack</b> para o alto da árvore e um <b>enfeite de trenó</b> para o modo decorar. No 🛠️ Modo dev tem a seção “🎅 Noite de Natal” para testar antes da data.',
    ],
  },
  {
    v: '5.11',
    items: [
      { id: 'pinball', icon: '🎰', title: 'Pinball de Natal', text: 'Apareceu uma máquina de pinball no sótão! Quando você me acha, ganha 3 fichas. E lá dentro da mesa eu me escondo de novo: acerte o meu esconderijo com a bolinha e tire a foto pela câmera! 📸', go: 'pinball', goLabel: '🎰 Jogar agora' },
      { id: 'treno', icon: '🛷', title: 'Trenó e nevasca', text: 'Mande a bolinha para a rampa e ela dá uma volta de trenó por cima da mesa! Acenda as letras N-A-T-A-L e cai uma nevasca de bolinhas. ❄️' },
      { id: 'turma', icon: '👻', title: 'A família toda na mesa', text: 'A vovó, a tia Mari, o tio Lucas, a Jéssica, o Márcio com a plaquinha “DUVIDO!”, o Ossinho... E, quando a luz apaga, aparece um fantasma de chinelo e um caranguejo com vela. Quem será? 🦀🕯️' },
      { id: 'enfeitePin', icon: '🏆', title: 'Recorde e enfeite', text: 'Faça 10.000 pontos numa partida e ganhe o enfeite de pinball para o modo decorar. Ainda tem 3 medalhas novas! 🏅' },
    ],
    parents: [
      '🪙 O pinball liga depois que ela acha a Charllotte do dia: são <b>3 fichas por dia</b>, que não acumulam. Achar e fotografar continua sendo a primeira coisa do dia.',
      '📱 A mesa de pinball fica <b>em pé</b>: a tela gira sozinha quando dá, ou ela toca no botão 🔄. Ao sair, o jogo volta a ficar deitado.',
      '🤝 A mesa tem uma ajuda invisível: quando ela perde muitas bolinhas, a bolinha cai mais devagar, ela tem mais tempo para recuperar a bolinha que escapou e o esconderijo brilha mais cedo. Quando ela fica craque, a ajuda diminui sozinha.',
      '🐢 Em celular mais lento, a mesa desliga sozinha alguns brilhos e o tremor, para não travar.',
    ],
  },
  {
    v: '5.10',
    items: [
      { id: 'jack', icon: '⭐', title: 'Brincar com o Jack', text: 'Toque no Jack e escolha: varinha de pena, bolinha de lã ou petisco com truque (ele senta, dá a patinha e até rola!). E, se você deitar para uma soneca, ele dá voltinhas, deita juntinho e sonha com estrelas. ⭐', go: 'jack', goLabel: '⭐ Brincar agora' },
      { id: 'barraca', icon: '☕', title: 'Barraca de chá', text: 'A barraca da vovó abriu de verdade! A família faz o pedido em desenhos e você monta: copo, chá e extras. Depois é só segurar o bule e soltar na faixa dourada, sem derramar! Se tocar o 🛎️, leve a bandeja até o cliente. ⭐', go: 'barraca', goLabel: '☕ Abrir a barraca' },
      { id: 'radio', icon: '📻', title: 'Rádio Biricutico FM', text: 'O tio Lucas agora tem uma rádio! De vez em quando ele anuncia as notícias da família, chama clientes para a sua barraca... e, quando a família grava uma vinheta, ela toca no ar! 🎶' },
      { id: 'fantasma', icon: '👻', title: 'Um fantasma na casa da vó?', text: 'Dizem que, depois que você me acha, a luz da casa da vovó pisca e aparece um fantasma de óculos e chinelo... Será que você tem coragem de tocar nele? 🦀🕯️' },
    ],
    parents: [
      '👻 O <b>susto do vô Camargo</b> só acontece na casa da vó, <b>depois</b> que ela achou a Charllotte do dia e tirou a foto, e só uma vez por dia. A luz cai para uma penumbra (nunca fica escuro) e, se ela não tocar no fantasma, o vô tira o lençol sozinho depois de uns 30 segundos.',
      '📻 A rádio do tio Lucas aparece no alto da tela mais ou menos a cada 2 minutos, só na casa da vó, e nunca na hora de achar a Charllotte ou de tirar a foto. Com “Ler em voz alta” ligado, os anúncios são lidos.',
      '☕ Na barraca de chá não tem relógio nem erro: quanto mais parecido com o pedido, mais estrelinhas. Depois de montar, ela enche segurando o bule e ganha mais uma estrelinha se parar na faixa dourada sem derramar (derramar não tira nada). Às vezes o cliente pede para levar: ela leva a bandeja girando o celular como um volante ou segurando as mãozinhas da tela. A cada cliente fica um pouquinho mais difícil.',
      '🎙️ Na Área dos pais tem <b>Vinhetas da rádio</b>: escreva a frase, grave a voz (até 12 segundos) e guarde. A voz fica só neste celular e vai junto na cópia do progresso. A rádio do tio Lucas toca uma vinheta a cada 3 anúncios e sempre no programa do microfone.',
      '⭐ O Jack só brinca no cômodo em que ela está, por poucos segundos, e nunca para na frente do esconderijo do dia. São 4 medalhas novas: Barraca de chá, Melhor amiga do Jack, Soneca com o Jack e Caça-fantasmas.',
    ],
  },
  {
    v: '5.9',
    items: [
      { id: 'silvana', icon: '🏡', title: 'Casa da vó Silvana', text: 'Junte 20 chaves douradas e a vovó abre o portão lá em Piratininga! Tem piscina, o churrasco do vô Camargo, a tia Mari e o tio Lucas com o microfone. 🎤', go: 'silvana', goLabel: '🏡 Quero ir' },
      { id: 'ponte', icon: '🐋', title: 'Ponte Rio-Niterói', text: 'A gente vai de carro pela ponte, no pôr do sol! Toque nos golfinhos e nas barcas. E, se tiver sorte, aparece uma baleia jubarte enorme! 🐬' },
      { id: 'carro', icon: '🚙', title: 'Carro novo', text: 'O nosso carro agora é um jipe! A Cereja e a Amora vão no banco de trás, olhando pela janela. 🐾' },
      { id: 'torta', icon: '🧪', title: 'Torta e poções', text: 'A vovó serve a famosa Torta Que Não Deu Certo 🍋 e a tia Mari me ensina poções de bruxinha, falando inglês! Ainda tem piscina de boia e chazinho de amora. A barraca de chá completa vem logo, logo! 😉' },
    ],
    parents: [
      '🗝️ A casa da vó Silvana abre com <b>20 chaves douradas</b>. Escolher “Casa da vó Silvana” em “Onde a família está?” abre a casa na hora e leva a Charllotte para lá.',
      '🐋 A baleia aparece sempre na primeira viagem pela ponte e depois mais ou menos uma vez a cada três (nunca falta três vezes seguidas). “Cochilar” pula a viagem.',
      '🏊 As gatinhas vão junto para a casa da vovó, mas ficam dentro de casa (não vão para a piscina).',
      '🛠️ <b>Modo dev</b> na Área dos pais: testa tudo (lugares, viagens, dias, missões) num progresso de teste separado. O progresso de verdade fica guardado e volta igualzinho quando você sai.',
    ],
  },
  {
    v: '5.8',
    items: [
      { id: 'arvore', icon: '🎄', title: 'Enfeitar a árvore', text: 'Agora a árvore da sala é sua! Escolha bolinhas, enfeites, a cor do pisca-pisca e o que vai lá no alto: estrela, anjinho, laço...', go: 'arvore', goLabel: '🎄 Enfeitar agora' },
      { id: 'presente', icon: '🎁', title: 'Embrulhar presentes', text: 'Escolha o presente, a caixa, o papel, passe o durex e a fita! Depois entregue para a família, para a turma da Lúcia, para as gatinhas, para o Jack lá no céu estrelado ⭐ ou para o Ossinho.', go: 'presente', goLabel: '🎁 Embrulhar um' },
      { id: 'decor', icon: '🎨', title: 'Modo decorar', text: 'No balão ➕ Mais tem 🎨 Decorar: coloque guirlandas, meias, bonecos de neve e muito mais em qualquer cômodo, de qualquer casa!', go: 'decor', goLabel: '🎨 Decorar agora' },
      { id: 'especiais', icon: '⭐', title: 'Enfeites especiais', text: 'Cada missão secreta cumprida dá um enfeite especial para o modo decorar. Tem rena, cobrinha, unicórnio... 🦌🐍🦄' },
    ],
    parents: [
      '🎁 Presentes para o <b>papai, a mamãe e as avós</b> abrem com um “passe o celular”: quem recebe toca três vezes para rasgar o papel.',
      '🎨 No modo decorar ela só coloca enfeites: os móveis nunca mudam de lugar. Perto do esconderijo do dia os enfeites ficam clarinhos, para não tampar a Charllotte.',
      '⭐ Se as missões estiverem desligadas, os enfeites especiais chegam conforme ela acha a Charllotte.',
    ],
  },
  {
    v: '5.7',
    items: [
      { id: 'piano', icon: '🎹', title: 'Aprender piano', text: 'No piano do seu quarto, a tecla certa acende e espera você tocar. Tem Brilha, brilha, estrelinha, Jingle Bells e The First Noel!', go: 'piano', goLabel: '🎹 Tocar agora' },
      { id: 'missao', icon: '🎯', title: 'Missão secreta', text: 'Depois que você me achar, eu deixo uma missão para fazer no mundo de verdade. Cumpriu? Ganha um adesivo novo! 🎁' },
      { id: 'verdade', icon: '📷', title: 'Charllotte de verdade', text: 'Achou a Charllotte de verdade aí na sua casa? Tire uma foto e guarde no álbum, ao lado da foto do jogo!', go: 'album', goLabel: '📔 Ver o álbum' },
      { id: 'ursinho', icon: '🧸', title: 'Ursinho da Lúcia', text: 'O ursinho amarelo da cama da Lúcia ficou com cara de ursinho mesmo, com lacinho azul!' },
    ],
    parents: [
      '💾 <b>Cópia do progresso</b>: na Área dos pais, “Salvar uma cópia” baixa um arquivo com tudo (inclusive as fotos). Com “Restaurar cópia” dá para levar o jogo para outro celular ou recuperar depois de limpar o navegador.',
      '🎯 As <b>missões do mundo real</b> são sempre gentis (desenhar, abraçar, ajudar a pôr a mesa...) e a própria criança confirma. Dá para desligar na Área dos pais.',
      '📷 As <b>fotos de verdade</b> ficam só neste celular; não vão para a internet.',
    ],
  },
  {
    v: '5.6',
    items: [
      { id: 'lucia', icon: '🚲', title: 'Casa da Lúcia', text: 'Agora a gente vai de bike até a casa da Lúcia! Lá moram o Márcio, a Jéssica e o bebê Tomás... que chora muito! 😅', go: 'lucia', goLabel: '🚲 Ir agora' },
      { id: 'japa', icon: '🍣', title: 'Jantar japonês', text: 'Na casa da Lúcia dá para montar oniguiri, sushi, temaki ou ramen. E tem o desafio do hashi! 🥢', go: 'japa', goLabel: '🍣 Quero jantar' },
      { id: 'dificil', icon: '🔎', title: 'Esconderijos mais difíceis', text: 'Agora eu me escondo melhor: às vezes até dentro dos móveis! E os meus bilhetes viraram charadas. 😉' },
      { id: 'viajar', icon: '✈️', title: 'Botão Viajar', text: 'Lá em cima tem o botão azul ✈️ Viajar: é por ele que a gente vai para a praia, para a casa da Lúcia e para lugares mágicos!', go: 'map', goLabel: '🗺️ Ver o mapa' },
    ],
    parents: [
      '🎯 <b>Dificuldade da caça</b>: Fácil (como era antes), Médio (padrão) ou Difícil. No Médio e no Difícil a Charllotte fica menor, o bilhete vira charada, a dica demora um pouco para liberar, aparecem mais Charllottes falsas e, alguns dias, ela se esconde dentro dos móveis.',
      '📍 Em <b>Onde a família está?</b> agora também dá para escolher a <b>Casa da Lúcia</b>.',
      '🔐 A Área dos pais abre tocando 5 vezes no título “Cadê a Charllotte?” na tela inicial.',
    ],
  },
  {
    v: '5.5',
    items: [
      { id: 'balao', icon: '🤸', title: 'Brincadeiras novas', text: 'Toque em você mesma e depois em ➕ Mais: estrela, cambalhota, cantar no microfone, caretas e carinho na cobrinha! 🐍', go: 'bubble', goLabel: '🤸 Experimentar' },
    ],
  },
];

// compara versões "5.10" > "5.9"
export function cmpVersion(a, b) {
  const pa = String(a || '0').split('.').map(Number);
  const pb = String(b || '0').split('.').map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const d = (pa[i] || 0) - (pb[i] || 0);
    if (d) return d > 0 ? 1 : -1;
  }
  return 0;
}

// o que ela ainda não viu (sem registro: as duas últimas versões)
export function pendingChanges(seen) {
  if (!seen) return CHANGES.slice(0, 2);
  return CHANGES.filter((c) => cmpVersion(c.v, seen) > 0);
}

// v5.24.1: os itens em ordem de destaque (top maior primeiro; no empate, a versão mais nova)
export const NEWS_TOP = 3; // destaques na cartinha
export const NEWS_MORE = 4; // nomes na linha "E mais"
export function newsPick(list) {
  const all = list.flatMap((c) => c.items.map((it, i) => ({ it, v: c.v, i })));
  all.sort((a, b) => (b.it.top || 0) - (a.it.top || 0) || cmpVersion(b.v, a.v) || a.i - b.i);
  const items = all.map((x) => x.it);
  return { top: items.slice(0, NEWS_TOP), more: items.slice(NEWS_TOP) };
}

const goBtn = (it) => (it.go ? `<button class="news-go" data-answer="go:${it.go}">${it.goLabel}</button>` : '');

// a cartinha curta: até 3 destaques (título + frase curta + Experimentar) e a linha "E mais".
// A voz lê só a saudação e os destaques: o que tem .no-read fica de fora (ver speakCard no main.js).
// all = mostra o botão "Ver tudo" (só no botão Novidades da tela inicial)
export function newsBody(list, { all = false } = {}) {
  const { top, more } = newsPick(list);
  const names = more.slice(0, NEWS_MORE).map((it) => `<span class="nm">${it.icon} ${it.title}</span>`);
  const rest = more.length - names.length;
  let line = '';
  if (names.length) {
    const last = rest > 0 ? `${names.join(', ')} e mais ${rest === 1 ? '1 surpresinha' : `${rest} surpresinhas`}!`
      : names.length > 1 ? `${names.slice(0, -1).join(', ')} e ${names[names.length - 1]}.` : `${names[0]}.`;
    line = `<b>E mais:</b> ${last}`;
  }
  const btnAll = all ? '<button class="news-all" data-answer="all">📜 Ver tudo</button>' : '';
  return `<p class="news-intro">Olha só o que chegou:</p>
    <div class="news-list news-short">${top.map((it) => `<div class="news-item"><div class="news-icon">${it.icon}</div>
      <div class="news-txt">${it.title ? `<b>${it.title}</b>` : ''}${it.short ? `<span>${it.short}</span>` : ''}</div>
      ${goBtn(it)}</div>`).join('')}</div>
    ${line || btnAll ? `<div class="news-more no-read">${line ? `<span>${line}</span>` : ''}${btnAll}</div>` : ''}`;
}
// o "Ver tudo": todos os itens com o texto longo
export function newsAll(list) {
  const items = list.flatMap((c) => c.items);
  return `<div class="news-list">${items.map((it) => `<div class="news-item"><div class="news-icon">${it.icon}</div>
      <div class="news-txt"><b>${it.title}</b><span>${it.text}</span></div>
      ${goBtn(it)}</div>`).join('')}</div>`;
}
// o quadrinho para os pais começa fechado e abre com um toque
export function newsParents(list) {
  const lines = list.flatMap((c) => c.parents || []);
  if (!lines.length) return '';
  return `<details class="news-parents"><summary>👨‍👩‍👧 Para os pais</summary><ul>${lines.map((l) => `<li>${l}</li>`).join('')}</ul></details>`;
}
