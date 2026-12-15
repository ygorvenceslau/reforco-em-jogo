// Conteúdo do protótipo da masmorra: classes, ondas de monstros, recompensas e questões.
// No protótipo tudo fica no próprio site (sem banco), para dar para jogar sem login.
// Na versão final, as questões vêm do banco e a correção é feita no servidor.

export const CLASSES = [
  {
    id: "guerreiro",
    nome: "Guerreiro(a)",
    icone: "escudo",
    descricao: "Mais resistente: começa com 5 corações.",
    vida: 5,
    criticoACada: 3,
    pocoes: { cura: 1, visao: 1, escudo: 0 },
  },
  {
    id: "mago",
    nome: "Mago(a)",
    icone: "cristal",
    descricao: "Começa com uma Poção de Visão a mais.",
    vida: 4,
    criticoACada: 3,
    pocoes: { cura: 1, visao: 2, escudo: 0 },
  },
  {
    id: "arqueiro",
    nome: "Arqueiro(a)",
    icone: "arco",
    descricao: "Golpe crítico a cada 2 acertos seguidos.",
    vida: 4,
    criticoACada: 2,
    pocoes: { cura: 1, visao: 1, escudo: 0 },
  },
  {
    id: "curandeiro",
    nome: "Curandeiro(a)",
    icone: "pocao",
    descricao: "Começa com duas Poções de Cura.",
    vida: 4,
    criticoACada: 3,
    pocoes: { cura: 2, visao: 1, escudo: 0 },
  },
];

// As 3 ondas da masmorra: vida do monstro e cenário de cada uma. A última é o chefão.
// As regras do jogo (regras.js) usam só a vida daqui; o monstro de cada onda é sorteado abaixo.
export const ONDAS = [
  { vida: 3, cenario: "entrada", lugar: "Entrada da masmorra" },
  { vida: 4, cenario: "corredor", lugar: "Corredor das sombras" },
  { vida: 6, cenario: "trono", lugar: "Sala do trono", chefao: true },
];

// Monstros por disciplina: para cada onda, uma lista (um é sorteado a cada partida).
// "cor" é a cor do brilho em volta do monstro. Estilo cartoon: ninguém se machuca, os monstros são desencantados.
const m = (nome, tipo, cor, fala) => ({ nome, tipo, cor, fala });

const MONSTROS = {
  "Língua Portuguesa": [
    [
      m("Monstrinho Troca-Letras", "geleca", "#b07cff", "Hehe! Vou bagunçar suas letras!"),
      m("Sapo Soletrador", "sapo", "#6bdc7a", "Croac! Soletre se for capaz!"),
      m("Lagartixa Come-Vírgula", "lagarto", "#9be15d", "Nhac! Comi todas as vírgulas!"),
    ],
    [
      m("Morcego Sem-Acento", "morcego", "#8f7cff", "Shhh... roubei todos os acentos!"),
      m("Fantasma do Ponto Final", "fantasma", "#d9e6ff", "Buuu! Sumi com os pontos finais!"),
      m("Aranha da Crase", "aranha", "#c9a0ff", "Teci uma teia de crases!"),
    ],
    [
      m("Dragão da Gramática", "dragao", "#5ee07a", "Só passa quem sabe a língua!"),
      m("Troll do Dicionário", "troll", "#a3d977", "Grrr! Conheço todas as palavras!"),
      m("Dragão das Rimas", "dragao", "#ff9f5e", "Rima comigo se tiver coragem!"),
    ],
  ],
  "Matemática": [
    [
      m("Monstrinho Conta-Errada", "geleca", "#b07cff", "Hehe! 2 + 2 = 5!"),
      m("Lesma da Tabuada", "lesma", "#ffd166", "Devagar... quanto é 7 × 8?"),
      m("Caranguejo dos Sinais", "caranguejo", "#ff7b6b", "Mais vira menos, menos vira mais!"),
    ],
    [
      m("Polvo das Contas", "polvo", "#ff8ad1", "Oito braços, oito contas difíceis!"),
      m("Coruja dos Problemas", "coruja", "#e0b07a", "Huu! Problema difícil à vista!"),
      m("Lobo do Resto", "lobo", "#9fb4d6", "Auuu! Quero o resto da divisão!"),
    ],
    [
      m("Dragão dos Números", "dragao", "#5ee07a", "Só passa quem domina os números!"),
      m("Rex da Geometria", "rex", "#7be0a0", "ROAR! Quantos lados tem um hexágono?"),
      m("Dragão das Equações", "dragao", "#ff9f5e", "Descubra o x ou não passa!"),
    ],
  ],
  "Tecnologia e Computação": [
    [
      m("Bug Saltitante", "inseto", "#9be15d", "Bzzz! Entrei no seu código!"),
      m("Vírus Espirrento", "virus", "#6be0c8", "Atchim! Vou infectar seus arquivos!"),
      m("Pixel Fujão", "geleca", "#b07cff", "Pega o pixel se for capaz!"),
    ],
    [
      m("Robô Desconfigurado", "robo", "#8fd3ff", "Bip bop... erro 404!"),
      m("Cobra do Phishing", "cobra", "#9be15d", "Ssss... clique neste link..."),
      m("Fantasma do Spam", "fantasma", "#d9e6ff", "Buuu! Mil e-mails para você!"),
    ],
    [
      m("Dragão do Firewall", "dragao", "#ff9f5e", "Só passa quem navega com segurança!"),
      m("Dragão Binário", "dragao", "#5ee07a", "01001111... você decifra?"),
      m("Disco Voador do Malware", "ovni", "#8fd3ff", "Vou abduzir suas senhas!"),
    ],
  ],
  "Ciências": [
    [
      m("Ameba Gosmenta", "geleca", "#7be0a0", "Glub! Eu me divido em duas!"),
      m("Sapo Anfíbio", "sapo", "#6bdc7a", "Croac! Vivo na água e na terra!"),
      m("Joaninha Zumbidora", "inseto", "#ff7b6b", "Bzzz! Seis patas: conta aí!"),
    ],
    [
      m("Vírus do Resfriado", "virus", "#6be0c8", "Atchim! Lavou as mãos hoje?"),
      m("Morcego Noturno", "morcego", "#8f7cff", "Shhh... eu me guio pelo som!"),
      m("Polvo das Profundezas", "polvo", "#ff8ad1", "Tenho três corações, sabia?"),
    ],
    [
      m("Dragão do Vulcão", "dragao", "#ff7b6b", "Minha lava vem lá do fundo da Terra!"),
      m("Rex Fóssil", "rex", "#c9b08a", "ROAR! Vivi milhões de anos antes de você!"),
      m("Disco Voador Interplanetário", "ovni", "#8fd3ff", "Qual é o maior planeta do Sistema Solar?"),
    ],
  ],
  "História": [
    [
      m("Fantasma do Museu", "fantasma", "#d9e6ff", "Buuu! Eu guardo segredos do passado!"),
      m("Coruja Historiadora", "coruja", "#e0b07a", "Huu! Em que século isso aconteceu?"),
      m("Lagartixa das Ruínas", "lagarto", "#c9b08a", "Morei entre as pirâmides do Egito!"),
    ],
    [
      m("Lobo de Roma", "lobo", "#9fb4d6", "Auuu! Conhece a lenda de Rômulo e Remo?"),
      m("Aranha do Castelo", "aranha", "#c9a0ff", "Teci teias num castelo medieval!"),
      m("Cobra do Faraó", "cobra", "#e9b949", "Ssss... eu enfeitava a coroa do faraó!"),
    ],
    [
      m("Dragão do Império", "dragao", "#ff9f5e", "Só passa quem conhece a história!"),
      m("Troll Bárbaro", "troll", "#a3d977", "Grrr! Eu derrubei um império!"),
      m("Rex da Pré-História", "rex", "#7be0a0", "ROAR! Eu vim antes da escrita!"),
    ],
  ],
  "Geografia": [
    [
      m("Caranguejo do Mangue", "caranguejo", "#ff7b6b", "O mangue é a minha casa!"),
      m("Lesma da Chuva", "lesma", "#ffd166", "Devagar... quando vai chover?"),
      m("Sapo da Mata Atlântica", "sapo", "#6bdc7a", "Croac! Conhece os biomas do Brasil?"),
    ],
    [
      m("Polvo dos Oceanos", "polvo", "#ff8ad1", "Conheço todos os oceanos da Terra!"),
      m("Coruja Cartógrafa", "coruja", "#e0b07a", "Huu! Para que lado fica o Norte?"),
      m("Morcego das Cavernas", "morcego", "#8f7cff", "Shhh... moro debaixo da terra!"),
    ],
    [
      m("Dragão dos Continentes", "dragao", "#5ee07a", "Só passa quem conhece o mapa!"),
      m("Troll da Montanha", "troll", "#a3d977", "Grrr! Moro no ponto mais alto!"),
      m("Disco Voador do Satélite", "ovni", "#8fd3ff", "Vejo a Terra inteira daqui de cima!"),
    ],
  ],
  "Língua Inglesa": [
    [
      m("Geleca Speller", "geleca", "#b07cff", "Hello! Can you spell my name?"),
      m("Sapo Bilíngue", "sapo", "#6bdc7a", "Ribbit! Good morning, aprendiz!"),
      m("Bug do Vocabulário", "inseto", "#9be15d", "Bzzz! What is the word in English?"),
    ],
    [
      m("Robô Tradutor", "robo", "#8fd3ff", "Beep! \"Livro\" in English is...?"),
      m("Fantasma do Verb To Be", "fantasma", "#d9e6ff", "Boo! I am, you are, he is..."),
      m("Morcego Night", "morcego", "#8f7cff", "Shhh... \"morcego\" is \"bat\"!"),
    ],
    [
      m("Dragão da Grammar", "dragao", "#5ee07a", "Only the brave speak English!"),
      m("Troll do Do or Does", "troll", "#a3d977", "Grrr! Do or does? Choose wisely!"),
      m("Dragão do Past Tense", "dragao", "#ff9f5e", "Yesterday I flew. Today you fight!"),
    ],
  ],
};

// Para qualquer outra matéria que o Mestre criar (Física, Arte, Filosofia, cursos livres...).
const MONSTROS_GERAIS = [
  [
    m("Monstrinho Esquecido", "geleca", "#b07cff", "Hehe! Você não vai lembrar!"),
    m("Sapo Distraído", "sapo", "#6bdc7a", "Croac! Esqueci o que ia dizer!"),
    m("Bug da Preguiça", "inseto", "#9be15d", "Bzzz... só mais cinco minutinhos!"),
  ],
  [
    m("Morcego da Dúvida", "morcego", "#8f7cff", "Shhh... será que é essa mesmo?"),
    m("Fantasma da Prova", "fantasma", "#d9e6ff", "Buuu! Estudou para hoje?"),
    m("Polvo das Mil Perguntas", "polvo", "#ff8ad1", "Oito braços, oito perguntas!"),
  ],
  [
    m("Dragão do Saber", "dragao", "#5ee07a", "Só passa quem estudou!"),
    m("Troll da Preguiça", "troll", "#a3d977", "Grrr! Estudar dá sono!"),
    m("Disco Voador do Conhecimento", "ovni", "#8fd3ff", "Vim de longe testar o que você sabe!"),
  ],
];

// O Mestre digita a disciplina livremente ("ciencias", "Inglês", "História do Brasil"...).
// Por isso a busca ignora maiúsculas e acentos e reconhece os nomes mais comuns.
const semAcento = (t) => (t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const APELIDOS = [
  ["portugues", "Língua Portuguesa"], ["matematica", "Matemática"], ["tecnologia", "Tecnologia e Computação"],
  ["computacao", "Tecnologia e Computação"], ["informatica", "Tecnologia e Computação"], ["ciencia", "Ciências"],
  ["biologia", "Ciências"], ["historia", "História"], ["geografia", "Geografia"], ["ingles", "Língua Inglesa"],
  ["english", "Língua Inglesa"],
];
function monstrosDa(disciplina) {
  if (MONSTROS[disciplina]) return MONSTROS[disciplina];
  const d = semAcento(disciplina);
  const achado = APELIDOS.find(([palavra]) => d.includes(palavra));
  return achado ? MONSTROS[achado[1]] : MONSTROS_GERAIS;
}

// Monta as 3 ondas de uma disciplina. Com sortear = true, cada onda ganha um monstro aleatório da lista
// (cada partida fica diferente); sem sortear, usa sempre o primeiro (ex.: o chefão da lousa).
export function ondasDe(disciplina, sortear = false) {
  const listas = monstrosDa(disciplina);
  return ONDAS.map((onda, i) => {
    const lista = listas[i];
    const monstro = sortear ? lista[Math.floor(Math.random() * lista.length)] : lista[0];
    return { ...onda, ...monstro };
  });
}

export const POCOES = {
  cura: { nome: "Poção de Cura", efeito: "Recupera 2 corações." },
  visao: { nome: "Poção de Visão", efeito: "Elimina 2 alternativas erradas." },
  escudo: { nome: "Poção de Escudo", efeito: "Protege do próximo erro." },
};

// Recompensas do baú entre as ondas (o aprendiz escolhe 1 de 3).
export const RECOMPENSAS = [
  { id: "cura", tipo: "pocao", nome: "Poção de Cura", efeito: "Recupera 2 corações quando usar." },
  { id: "visao", tipo: "pocao", nome: "Poção de Visão", efeito: "Elimina 2 alternativas erradas." },
  { id: "escudo", tipo: "pocao", nome: "Poção de Escudo", efeito: "Protege do próximo erro." },
  { id: "espada", tipo: "equipamento", nome: "Espada Afiada", icone: "espada", efeito: "Seus ataques causam +1 de dano." },
  { id: "coracao", tipo: "equipamento", nome: "Amuleto do Coração", icone: "coracao", efeito: "+1 coração máximo (e cura 1)." },
];

// Medalhas do fim da aventura.
export function medalha(acertos, total, erros) {
  if (erros === 0) return { icone: "trofeu", nome: "Lenda da Masmorra", texto: "Nenhum erro!" };
  if (acertos / total >= 0.8) return { icone: "louros", nome: "Caçador(a) de Dragões", texto: "Mais de 80% de acertos." };
  if (acertos / total >= 0.6) return { icone: "medalha", nome: "Aventureiro(a) Corajoso(a)", texto: "Mais de 60% de acertos." };
  return { icone: "fita", nome: "Aprendiz Persistente", texto: "Você não desistiu: isso é o mais importante!" };
}

// Questões de exemplo (Língua Portuguesa, anos iniciais e finais do Fundamental).
// "correta" é o índice da alternativa certa. "explicacao" aparece depois de um erro.
export const QUESTOES = [
  {
    assunto: "Ortografia",
    enunciado: "Qual palavra está escrita corretamente?",
    opcoes: ["exceção", "esceção", "eceção", "exessão"],
    correta: 0,
    explicacao: "Exceção se escreve com X e C: ex-ce-ção. É da mesma família de \"exceto\".",
  },
  {
    assunto: "Ortografia",
    enunciado: "Complete: \"Ele ___ o dever de casa ontem.\"",
    opcoes: ["fêz", "fes", "fez", "fés"],
    correta: 2,
    explicacao: "Fez (do verbo fazer) termina com Z e não tem acento.",
  },
  {
    assunto: "Ortografia",
    enunciado: "Qual palavra está escrita corretamente?",
    opcoes: ["caxorro", "cachorro", "cachoro", "cashorro"],
    correta: 1,
    explicacao: "Cachorro tem CH e RR: ca-chor-ro. O RR aparece entre vogais para o som forte.",
  },
  {
    assunto: "Ortografia",
    enunciado: "Qual palavra completa a frase? \"Usamos a ___ para cortar o papel.\"",
    opcoes: ["tisoura", "tesoura", "tezoura", "tesora"],
    correta: 1,
    explicacao: "Tesoura se escreve com E e S. O S entre vogais tem som de Z.",
  },
  {
    assunto: "Ortografia",
    enunciado: "Em qual frase a palavra destacada está certa?",
    opcoes: ["Eu vou \"mas\" tarde.", "Ele quer \"mais\" bolo.", "Não sei \"porque\" ele saiu?", "Ela \"concerta\" o carro."],
    correta: 1,
    explicacao: "\"Mais\" indica quantidade (mais bolo). \"Mas\" indica oposição, como \"porém\".",
  },
  {
    assunto: "Ortografia",
    enunciado: "Qual palavra precisa de acento?",
    opcoes: ["mesa", "lapis", "casa", "bola"],
    correta: 1,
    explicacao: "Lápis é paroxítona terminada em S (com I antes), por isso leva acento: lá-pis.",
  },
  {
    assunto: "Classes de palavras",
    enunciado: "Em \"Ela comprou frutas frescas\", qual palavra é o adjetivo?",
    opcoes: ["Ela", "comprou", "frutas", "frescas"],
    correta: 3,
    explicacao: "Adjetivo dá uma característica ao substantivo. \"Frescas\" diz como são as frutas.",
  },
  {
    assunto: "Classes de palavras",
    enunciado: "Em \"Os alunos leram o livro\", qual palavra é o verbo?",
    opcoes: ["alunos", "leram", "livro", "Os"],
    correta: 1,
    explicacao: "Verbo indica ação. \"Leram\" é a ação que os alunos fizeram.",
  },
  {
    assunto: "Classes de palavras",
    enunciado: "Qual destas palavras é um substantivo?",
    opcoes: ["rapidamente", "bonito", "cadeira", "correr"],
    correta: 2,
    explicacao: "Substantivo dá nome a seres e objetos. \"Cadeira\" é o nome de um objeto.",
  },
  {
    assunto: "Classes de palavras",
    enunciado: "Em \"Nós brincamos no parque\", a palavra \"Nós\" é um:",
    opcoes: ["pronome", "verbo", "adjetivo", "advérbio"],
    correta: 0,
    explicacao: "Pronome substitui o nome das pessoas. \"Nós\" fala de quem está falando e de outras pessoas.",
  },
  {
    assunto: "Classes de palavras",
    enunciado: "Qual palavra indica COMO a ação aconteceu em \"Ele correu rapidamente\"?",
    opcoes: ["Ele", "correu", "rapidamente", "nenhuma"],
    correta: 2,
    explicacao: "\"Rapidamente\" é um advérbio de modo: mostra como ele correu.",
  },
  {
    assunto: "Classes de palavras",
    enunciado: "Qual é o plural de \"pão\"?",
    opcoes: ["pãos", "pães", "pões", "pãoes"],
    correta: 1,
    explicacao: "Algumas palavras em -ão fazem plural em -ães: pão, pães; cão, cães.",
  },
  {
    assunto: "Interpretação de texto",
    enunciado: "Ana levou o guarda-chuva porque o céu estava cheio de nuvens escuras. Por que Ana levou o guarda-chuva?",
    opcoes: ["Porque podia chover", "Porque queria brincar", "Porque estava com frio", "Porque ganhou de presente"],
    correta: 0,
    explicacao: "O texto diz que o céu tinha nuvens escuras: sinal de que podia chover.",
  },
  {
    assunto: "Interpretação de texto",
    enunciado: "Em \"Maria ficou radiante com a notícia\", Maria ficou:",
    opcoes: ["muito triste", "muito feliz", "com sono", "com medo"],
    correta: 1,
    explicacao: "Radiante quer dizer cheia de alegria, como se estivesse brilhando de felicidade.",
  },
  {
    assunto: "Interpretação de texto",
    enunciado: "Pedro acordou tarde, correu para a escola e chegou depois do sinal. Qual é o assunto principal?",
    opcoes: ["Pedro chegou atrasado", "Pedro gosta de correr", "Pedro perdeu o lanche", "A escola fechou"],
    correta: 0,
    explicacao: "Todas as ações do texto levam ao fato principal: Pedro chegou atrasado à escola.",
  },
  {
    assunto: "Interpretação de texto",
    enunciado: "\"O cachorro de Lia fugiu. Ela procurou por ele até encontrá-lo na praça.\" O que Lia fez?",
    opcoes: ["Foi dormir", "Procurou e achou o cachorro", "Ganhou outro cachorro", "Fechou o portão e esperou"],
    correta: 1,
    explicacao: "O texto diz que Lia procurou o cachorro até encontrá-lo na praça.",
  },
  {
    assunto: "Interpretação de texto",
    enunciado: "\"Choveu tanto que a rua virou um rio.\" A frase quer dizer que:",
    opcoes: ["Um rio passou pela rua", "A rua ficou muito alagada", "A rua foi fechada", "Parou de chover"],
    correta: 1,
    explicacao: "É uma comparação (exagero): a rua ficou com tanta água que parecia um rio.",
  },
  {
    assunto: "Interpretação de texto",
    enunciado: "Em um convite de aniversário, qual informação NÃO pode faltar?",
    opcoes: ["A cor do bolo", "O dia, a hora e o local", "O nome dos presentes", "A previsão do tempo"],
    correta: 1,
    explicacao: "Um convite precisa dizer quando e onde a festa vai acontecer.",
  },
];

// Colegas simulados do modo turma (só no protótipo).
export const COLEGAS = [
  { nome: "Ana", chance: 0.85 },
  { nome: "Bruno", chance: 0.7 },
  { nome: "Carla", chance: 0.55 },
  { nome: "Davi", chance: 0.4 },
  { nome: "Elisa", chance: 0.75 },
  { nome: "Felipe", chance: 0.6 },
];
