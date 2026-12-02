// Missões do mundo real (v5.7): depois de achar a Charllotte, ela deixa uma missão secreta para fazer fora da tela.
// Sempre gentis e positivas — nada de "comportamento vigiado". Quem confirma é a própria criança.
// sticker = adesivo novo que ela ganha para as fotos quando cumpre a missão.

export const MISSIONS = [
  { id: 'papainoel', icon: '🎨', text: 'Desenhe o Papai Noel e mostre para alguém da família.', sticker: '🎅' },
  { id: 'abraco', icon: '🤗', text: 'Dê um abraço bem apertado em quem fez o seu café da manhã.', sticker: '🤗' },
  { id: 'jingle', icon: '🎤', text: 'Cante Jingle Bells para alguém da família.', sticker: '🔔' },
  { id: 'piada', icon: '😂', text: 'Conte uma piada para o papai ou para a mamãe e faça eles rirem.', sticker: '😂' },
  { id: 'mesa', icon: '🍽️', text: 'Ajude a pôr a mesa do jantar, como uma elfa ajudante.', sticker: '🍽️' },
  { id: 'gatas', icon: '🐱', text: 'Faça um carinho de verdade na Cereja e na Amora.', sticker: '🐾' },
  { id: 'bilhete', icon: '💌', text: 'Escreva um bilhetinho carinhoso e esconda para alguém achar.', sticker: '💌' },
  { id: 'estrela', icon: '⭐', text: 'Recorte uma estrela de papel e cole na janela.', sticker: '🌟' },
  { id: 'danca', icon: '💃', text: 'Invente uma dancinha de Natal e apresente para a família.', sticker: '💃' },
  { id: 'planta', icon: '🌱', text: 'Regue uma plantinha da casa (com cuidado!).', sticker: '🌱' },
  { id: 'historia', icon: '📖', text: 'Leia uma historinha para alguém da família.', sticker: '📖' },
  { id: 'obrigada', icon: '💖', text: 'Diga “obrigada” para três pessoas hoje.', sticker: '💖' },
  { id: 'floco', icon: '❄️', text: 'Faça um floco de neve de papel: dobre, recorte e abra!', sticker: '❄️' },
  { id: 'lanche', icon: '🍓', text: 'Ajude a preparar um lanche gostoso para a família.', sticker: '🍓' },
  { id: 'rena', icon: '🦌', text: 'Imite uma rena por 1 minuto e faça alguém rir.', sticker: '🦌' },
  { id: 'mao', icon: '✋', text: 'Desenhe o contorno da sua mão e transforme numa rena ou numa árvore.', sticker: '✋' },
  { id: 'vovo', icon: '📞', text: 'Mande um áudio carinhoso de “Feliz Natal” para uma das vovós.', sticker: '📞' },
  { id: 'ceu', icon: '🌙', text: 'À noite, olhe o céu e procure a estrelinha mais brilhante. Dê boa-noite para ela!', sticker: '🌙' },
  { id: 'presente', icon: '🎁', text: 'Faça um presentinho surpresa (pode ser um desenho!) e entregue para alguém.', sticker: '🎁' },
  { id: 'tocaaqui', icon: '🙌', text: 'Dê um “toca aqui” em todo mundo da casa.', sticker: '🙌' },
  { id: 'fruta', icon: '🥝', text: 'Experimente uma fruta que você quase nunca come.', sticker: '🥝' },
  { id: 'jogo', icon: '🧩', text: 'Jogue um jogo de tabuleiro ou monte um quebra-cabeça com a família.', sticker: '🧩' },
  { id: 'cama', icon: '🛏️', text: 'Arrume a sua cama bem caprichada.', sticker: '🛏️' },
  { id: 'banda', icon: '🥁', text: 'Faça uma bandinha de Natal com panelas e colheres (com permissão!).', sticker: '🥁' },
  { id: 'cabana', icon: '⛺', text: 'Monte uma cabaninha de lençol e leia ou brinque lá dentro.', sticker: '⛺' },
  { id: 'elogio', icon: '😊', text: 'Faça um elogio bem bonito para alguém da família.', sticker: '😊' },
  { id: 'charllotte', icon: '🧝', text: 'Desenhe a Charllotte do jeitinho que você imagina.', sticker: '🧝' },
  { id: 'arcoiris', icon: '🌈', text: 'Desenhe um arco-íris e dê de presente para alguém.', sticker: '🌈' },
  { id: 'brinquedos', icon: '🧸', text: 'Guarde os brinquedos do quarto bem rapidinho, como uma elfa apressada!', sticker: '🧸' },
  { id: 'sorriso', icon: '📷', text: 'Tire uma foto da família inteira fazendo careta (peça ajuda!).', sticker: '🤪' },
  { id: 'musica', icon: '🎶', text: 'Ensine uma música de Natal para alguém.', sticker: '🎶' },
  { id: 'janela', icon: '🎄', text: 'Conte quantas bolinhas tem uma árvore de Natal de verdade.', sticker: '🎄' },
];

// a missão de cada dia (32 missões, 7 é primo com 32: não repete por 32 dias)
export function missionFor(d) {
  return MISSIONS[(d * 7 + 3) % MISSIONS.length];
}
