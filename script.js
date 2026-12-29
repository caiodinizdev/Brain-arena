// Game State
const gameState = {
  user: null,
  isPremium: false,
  lives: 5,
  maxLives: 5,
  xp: 0,
  level: 1,
  streak: 0,
  currentArena: "",
  currentQuestion: 0,
  selectedAnswer: null,
  correctAnswers: 0,
  consecutiveCorrect: 0,
  questionsAnswered: 0,
  timerInterval: null,
  lifeTimerInterval: null,
  startTime: null,
  arenaProgress: {
    linguagens: 0,
    humanas: 0,
    natureza: 0,
    matematica: 0,
  },
}

// Banco de Questões do ENEM
const questionBank = {
  linguagens: [
    {
      question:
        'Leia o texto a seguir:\n\n"Não deixe de fazer algo de que gosta devido à falta de tempo, pois a única falta de tempo é da vida, o resto é só o tempo que sobrou."\n\nO texto apresenta uma reflexão sobre:',
      options: [
        "A importância de priorizar atividades prazerosas",
        "A necessidade de organização do tempo",
        "O desperdício de tempo em redes sociais",
        "A escassez de tempo na vida moderna",
        "A produtividade no trabalho",
      ],
      correct: 0,
      explanation:
        "O texto faz uma reflexão sobre aproveitar a vida e não deixar de fazer o que gosta por falta de tempo, pois o tempo da vida é limitado.",
      difficulty: 1,
    },
    {
      question: "Em relação às figuras de linguagem, qual alternativa apresenta uma METÁFORA?",
      options: [
        "A vida é como uma caixa de chocolates",
        "Meu coração é um balde despejado",
        "O amor é fogo que arde sem se ver",
        "Ela corre como o vento",
        "Trabalhei feito um condenado",
      ],
      correct: 1,
      explanation:
        "A metáfora é uma comparação implícita. 'Meu coração é um balde despejado' compara o coração a um balde sem usar conectivos comparativos.",
      difficulty: 1,
    },
    {
      question: "Qual das alternativas abaixo apresenta um exemplo de TEXTO DISSERTATIVO-ARGUMENTATIVO?",
      options: [
        "Era uma vez uma princesa que vivia em um castelo",
        "Misture os ingredientes e leve ao forno por 30 minutos",
        "A poluição ambiental é um dos maiores desafios contemporâneos, exigindo ações urgentes",
        "O céu estava azul e as nuvens pareciam algodão",
        "Querido diário, hoje foi um dia incrível",
      ],
      correct: 2,
      explanation:
        "O texto dissertativo-argumentativo apresenta uma tese e argumentos. A alternativa sobre poluição ambiental faz isso.",
      difficulty: 2,
    },
    {
      question: "Identifique a função de linguagem predominante: 'Alô! Você está me ouvindo? O sinal está ruim!'",
      options: ["Função referencial", "Função emotiva", "Função fática", "Função conativa", "Função metalinguística"],
      correct: 2,
      explanation:
        "A função fática tem como objetivo estabelecer, manter ou encerrar a comunicação. O exemplo verifica se o canal está funcionando.",
      difficulty: 1,
    },
    {
      question: "Sobre a Literatura Brasileira, o movimento Modernista de 1922 teve como característica:",
      options: [
        "Valorização das formas clássicas e da métrica",
        "Busca pela perfeição formal e equilíbrio",
        "Ruptura com padrões estéticos tradicionais",
        "Imitação dos modelos europeus do século XVIII",
        "Uso exclusivo de linguagem formal",
      ],
      correct: 2,
      explanation:
        "O Modernismo brasileiro rompeu com os padrões estéticos tradicionais, buscando uma arte mais livre e nacionalista.",
      difficulty: 2,
    },
    {
      question: "Em 'The book is on the table', qual é a tradução correta?",
      options: [
        "O livro está em cima da mesa",
        "O livro está embaixo da mesa",
        "O livro está ao lado da mesa",
        "O livro está dentro da mesa",
        "O livro está atrás da mesa",
      ],
      correct: 0,
      explanation: "'On the table' significa 'em cima da mesa' ou 'sobre a mesa'.",
      difficulty: 1,
    },
    {
      question: "Qual alternativa apresenta CORRETAMENTE a colocação pronominal?",
      options: [
        "Me disseram que você viajou",
        "Disseram-me que você viajou",
        "Nunca me falaram sobre isso",
        "Tudo se resolve com diálogo",
        "Alternatives C e D estão corretas",
      ],
      correct: 4,
      explanation:
        "Em português formal, não se inicia frase com pronome oblíquo. 'Nunca' e 'tudo' atraem o pronome (próclise).",
      difficulty: 2,
    },
    {
      question: "Sobre gêneros textuais, qual característica define uma CRÔNICA?",
      options: [
        "Texto longo e detalhado sobre fatos históricos",
        "Narrativa curta sobre fatos do cotidiano com linguagem leve",
        "Texto científico com linguagem técnica",
        "Poema com métrica e rima obrigatórias",
        "Manual de instruções detalhado",
      ],
      correct: 1,
      explanation:
        "A crônica é uma narrativa curta que retrata fatos do cotidiano com linguagem acessível e tom reflexivo.",
      difficulty: 1,
    },
    {
      question: "Identifique a oração com SUJEITO INDETERMINADO:",
      options: [
        "Choveu muito ontem à noite",
        "Precisa-se de vendedores",
        "Os alunos estudaram para a prova",
        "Há muitas pessoas na fila",
        "Faz dois anos que não nos vemos",
      ],
      correct: 1,
      explanation:
        "Em 'Precisa-se de vendedores', o sujeito é indeterminado. O verbo está na 3ª pessoa + SE (índice de indeterminação).",
      difficulty: 2,
    },
    {
      question: "Qual figura de linguagem está presente em: 'Esses jovens têm a cabeça nas nuvens'?",
      options: ["Metáfora", "Metonímia", "Hipérbole", "Eufemismo", "Ironia"],
      correct: 0,
      explanation:
        "É uma metáfora que significa que os jovens são sonhadores ou distraídos, fazendo uma comparação implícita.",
      difficulty: 1,
    },
    // Adding 40 more questions for Linguagens
    {
      question: "Qual é o plural correto de 'mal'?",
      options: ["males", "mals", "maus", "mau", "male"],
      correct: 0,
      explanation: "O plural de 'mal' (substantivo) é 'males'.",
      difficulty: 1,
    },
    {
      question: "Identifique a oração subordinada substantiva: 'É necessário que você estude.'",
      options: [
        "que você estude (subjetiva)",
        "É necessário (principal)",
        "você estude (reduzida)",
        "que você (incompleta)",
        "Não há oração subordinada",
      ],
      correct: 0,
      explanation: "'Que você estude' é uma oração subordinada substantiva subjetiva.",
      difficulty: 2,
    },
    {
      question: "O Romantismo no Brasil teve como característica:",
      options: [
        "Racionalismo excessivo",
        "Idealização da mulher e nacionalismo",
        "Objetividade científica",
        "Imitação dos clássicos greco-romanos",
        "Linguagem rebuscada apenas",
      ],
      correct: 1,
      explanation: "O Romantismo brasileiro valorizou o nacionalismo, a idealização amorosa e a natureza.",
      difficulty: 2,
    },
    {
      question: "Em 'I have been studying English for 5 years', qual é o tempo verbal?",
      options: [
        "Present Perfect Simple",
        "Present Perfect Continuous",
        "Past Perfect",
        "Present Continuous",
        "Simple Present",
      ],
      correct: 1,
      explanation:
        "'Have been studying' é Present Perfect Continuous, usado para ações que começaram no passado e continuam.",
      difficulty: 2,
    },
    {
      question: "A coesão textual é garantida principalmente por:",
      options: [
        "Uso de conectivos e pronomes",
        "Tamanho do texto",
        "Número de parágrafos",
        "Tipo de papel",
        "Cor da fonte",
      ],
      correct: 0,
      explanation: "Conectivos e pronomes são elementos fundamentais para garantir a coesão textual.",
      difficulty: 2,
    },
    {
      question: "Machado de Assis pertence a qual escola literária?",
      options: ["Romantismo", "Realismo", "Modernismo", "Barroco", "Arcadismo"],
      correct: 1,
      explanation: "Machado de Assis é o maior nome do Realismo brasileiro.",
      difficulty: 1,
    },
    {
      question: "Qual função sintática em: 'Dei o livro ao aluno'?",
      options: [
        "'ao aluno' é objeto indireto",
        "'o livro' é sujeito",
        "'ao aluno' é adjunto adverbial",
        "'Dei' é sujeito",
        "'o livro' é predicado",
      ],
      correct: 0,
      explanation: "'Ao aluno' é objeto indireto (complemento preposicionado do verbo 'dar').",
      difficulty: 2,
    },
    {
      question: "O que é uma PARÁFRASE?",
      options: [
        "Repetição de palavras",
        "Reescrita de texto mantendo o sentido original",
        "Cópia literal",
        "Resumo muito curto",
        "Citação direta",
      ],
      correct: 1,
      explanation: "Paráfrase é a reescrita de um texto com outras palavras, mantendo o sentido original.",
      difficulty: 2,
    },
    {
      question: "Em 'The cat is bigger than the mouse', qual é a estrutura?",
      options: [
        "Comparativo de superioridade",
        "Superlativo",
        "Comparativo de igualdade",
        "Comparativo de inferioridade",
        "Adjetivo simples",
      ],
      correct: 0,
      explanation: "'Bigger than' expressa comparativo de superioridade em inglês.",
      difficulty: 2,
    },
    {
      question: "O Modernismo brasileiro rompeu com:",
      options: [
        "A linguagem coloquial",
        "Os padrões tradicionais da arte",
        "A cultura brasileira",
        "A literatura nacional",
        "O uso de metáforas",
      ],
      correct: 1,
      explanation: "O Modernismo rompeu com padrões estéticos tradicionais, valorizando experimentação e nacionalismo.",
      difficulty: 2,
    },
    {
      question: "Qual é o feminino de 'réu'?",
      options: ["réia", "reia", "ré", "réu", "réa"],
      correct: 2,
      explanation: "O feminino de 'réu' é 'ré'.",
      difficulty: 1,
    },
    {
      question: "Identifique o tipo de predicado: 'O aluno está feliz.'",
      options: [
        "Predicado nominal",
        "Predicado verbal",
        "Predicado verbo-nominal",
        "Não há predicado",
        "Predicado misto",
      ],
      correct: 0,
      explanation: "'Está' é verbo de ligação, logo o predicado é nominal (característica do sujeito).",
      difficulty: 2,
    },
    {
      question: "O que caracteriza um texto NARRATIVO?",
      options: [
        "Presença de argumentos",
        "Sequência de fatos com personagens e tempo",
        "Descrição detalhada",
        "Instruções passo a passo",
        "Opinião do autor",
      ],
      correct: 1,
      explanation: "Texto narrativo conta uma história com personagens, tempo, espaço e sequência de fatos.",
      difficulty: 1,
    },
    {
      question: "Em 'She doesn't like coffee', a forma negativa usa:",
      options: ["doesn't (do + not)", "don't like", "not like", "no like", "isn't like"],
      correct: 0,
      explanation: "No Simple Present, usa-se 'doesn't' (does + not) para terceira pessoa do singular.",
      difficulty: 1,
    },
    {
      question: "O que é INTERTEXTUALIDADE?",
      options: [
        "Diálogo entre textos",
        "Texto muito longo",
        "Ausência de conexão",
        "Texto sem sentido",
        "Cópia ilegal",
      ],
      correct: 0,
      explanation: "Intertextualidade é o diálogo entre textos, onde um texto faz referência a outro.",
      difficulty: 2,
    },
    {
      question: "Qual pontuação está correta: 'Comprei maçã___ laranja___ e banana.'?",
      options: [
        "maçã; laranja; e banana",
        "maçã, laranja e banana",
        "maçã. laranja. e banana",
        "maçã: laranja: e banana",
        "maçã! laranja! e banana!",
      ],
      correct: 1,
      explanation: "Em enumerações, usa-se vírgula entre os elementos, exceto antes de 'e' no último.",
      difficulty: 1,
    },
    {
      question: "O Barroco brasileiro teve como principal autor:",
      options: ["Castro Alves", "Gonçalves Dias", "Gregório de Matos", "José de Alencar", "Machado de Assis"],
      correct: 2,
      explanation: "Gregório de Matos, o 'Boca do Inferno', é o principal nome do Barroco brasileiro.",
      difficulty: 2,
    },
    {
      question: "Qual é o superlativo de 'good' em inglês?",
      options: ["goodest", "better", "best", "more good", "most good"],
      correct: 2,
      explanation: "'Best' é o superlativo irregular de 'good' em inglês.",
      difficulty: 1,
    },
    {
      question: "O que é um VOCATIVO?",
      options: [
        "Termo que chama ou invoca alguém",
        "Sujeito da oração",
        "Tipo de verbo",
        "Complemento verbal",
        "Adjunto adverbial",
      ],
      correct: 0,
      explanation: "Vocativo é o termo usado para chamar ou invocar alguém, separado por vírgula.",
      difficulty: 2,
    },
    {
      question: "A crônica tem como característica principal:",
      options: [
        "Linguagem técnica",
        "Reflexão sobre o cotidiano com leveza",
        "Texto científico",
        "Manual de instruções",
        "Poesia metrificada",
      ],
      correct: 1,
      explanation: "A crônica reflete sobre fatos cotidianos com linguagem leve e acessível.",
      difficulty: 1,
    },
    {
      question: "Em 'If I were rich, I would travel', qual é o tempo verbal?",
      options: [
        "Second Conditional (hipótese presente/futuro)",
        "First Conditional",
        "Third Conditional",
        "Zero Conditional",
        "Simple Past",
      ],
      correct: 0,
      explanation:
        "Second Conditional expressa situações hipotéticas no presente/futuro (If + Simple Past, would + verbo).",
      difficulty: 3,
    },
    {
      question: "O Parnasianismo valorizava:",
      options: [
        "Sentimentalismo exagerado",
        "Arte pela arte, perfeição formal",
        "Engajamento político",
        "Linguagem popular",
        "Experimentação radical",
      ],
      correct: 1,
      explanation: "O Parnasianismo defendia a 'arte pela arte', com ênfase na perfeição formal e objetividade.",
      difficulty: 2,
    },
    {
      question: "Qual é o erro em: 'Haviam muitas pessoas na festa'?",
      options: [
        "Não há erro",
        "'Haver' no sentido de existir é impessoal: 'Havia muitas pessoas'",
        "Falta vírgula",
        "Erro de concordância nominal",
        "Uso errado de crase",
      ],
      correct: 1,
      explanation: "O verbo 'haver' no sentido de 'existir' é impessoal e fica sempre no singular: 'Havia'.",
      difficulty: 3,
    },
    {
      question: "O que caracteriza um ARTIGO DE OPINIÃO?",
      options: [
        "Imparcialidade total",
        "Defesa de um ponto de vista com argumentos",
        "Narração de fatos",
        "Descrição detalhada",
        "Ausência de tese",
      ],
      correct: 1,
      explanation: "O artigo de opinião defende um ponto de vista com argumentos e persuasão.",
      difficulty: 2,
    },
    {
      question: "Em 'I wish I had studied more', o que expressa?",
      options: ["Desejo sobre o passado (arrependimento)", "Plano futuro", "Ação presente", "Certeza", "Pergunta"],
      correct: 0,
      explanation: "'I wish + Past Perfect' expressa arrependimento sobre algo que não aconteceu no passado.",
      difficulty: 3,
    },
    {
      question: "O que é POLISSEMIA?",
      options: [
        "Palavra com múltiplos significados",
        "Palavra com único significado",
        "Erro gramatical",
        "Tipo de poema",
        "Figura de linguagem",
      ],
      correct: 0,
      explanation: "Polissemia é quando uma palavra possui vários significados conforme o contexto.",
      difficulty: 2,
    },
    {
      question: "Clarice Lispector pertence a qual geração modernista?",
      options: [
        "Primeira geração",
        "Segunda geração",
        "Terceira geração (Geração de 45)",
        "Pré-modernismo",
        "Pós-modernismo",
      ],
      correct: 2,
      explanation:
        "Clarice Lispector faz parte da Terceira Geração Modernista (Geração de 45), marcada pela introspecção.",
      difficulty: 2,
    },
    {
      question: "Qual é o plural de 'cidadão'?",
      options: ["cidadões", "cidadãos", "cidadães", "cidadans", "cidadãoes"],
      correct: 1,
      explanation: "O plural de 'cidadão' é 'cidadãos'.",
      difficulty: 1,
    },
    {
      question: "O que é AMBIGUIDADE em um texto?",
      options: [
        "Clareza absoluta",
        "Duplo sentido ou falta de clareza",
        "Uso de vírgulas",
        "Excesso de adjetivos",
        "Texto muito curto",
      ],
      correct: 1,
      explanation: "Ambiguidade ocorre quando uma frase apresenta duplo sentido, gerando confusão.",
      difficulty: 2,
    },
    {
      question: "Em 'They have been waiting for an hour', qual aspecto está presente?",
      options: [
        "Ação contínua desde o passado até agora",
        "Ação pontual passada",
        "Ação futura",
        "Ação habitual",
        "Ação concluída",
      ],
      correct: 0,
      explanation: "Present Perfect Continuous indica ação que começou no passado e continua até o presente.",
      difficulty: 3,
    },
    {
      question: "O Simbolismo valorizava:",
      options: [
        "Objetividade e clareza",
        "Subjetividade, musicalidade e misticismo",
        "Descrição realista",
        "Perfeição formal apenas",
        "Temas sociais",
      ],
      correct: 1,
      explanation: "O Simbolismo enfatizava a subjetividade, musicalidade dos versos e temas místicos/espirituais.",
      difficulty: 3,
    },
    {
      question: "Qual é a função de 'que' em: 'O livro que comprei é ótimo'?",
      options: ["Pronome relativo", "Conjunção", "Preposição", "Advérbio", "Interjeição"],
      correct: 0,
      explanation: "'Que' é pronome relativo, retomando 'livro' e introduzindo oração subordinada adjetiva.",
      difficulty: 2,
    },
    {
      question: "O que caracteriza o gênero EDITORIAL?",
      options: [
        "Opinião pessoal assinada",
        "Opinião institucional do veículo de comunicação",
        "Notícia imparcial",
        "Entrevista",
        "Classificados",
      ],
      correct: 1,
      explanation: "Editorial expressa a opinião institucional do jornal/revista, sem assinatura individual.",
      difficulty: 2,
    },
    {
      question: "Em 'She must be tired', 'must' expressa:",
      options: ["Dedução/probabilidade", "Obrigação", "Pedido", "Permissão", "Habilidade"],
      correct: 0,
      explanation:
        "Neste contexto, 'must' expressa dedução lógica (Ela deve estar cansada/provavelmente está cansada).",
      difficulty: 3,
    },
    {
      question: "O que é um OXÍMORO?",
      options: [
        "Figura que une termos contraditórios",
        "Exagero intencional",
        "Repetição de sons",
        "Comparação",
        "Pergunta retórica",
      ],
      correct: 0,
      explanation: "Oxímoro une termos de sentidos opostos, como 'silêncio ensurdecedor' ou 'amor cruel'.",
      difficulty: 3,
    },
    {
      question: "Carlos Drummond de Andrade pertence a qual fase do Modernismo?",
      options: [
        "Primeira geração (nacionalista)",
        "Segunda geração (poesia social)",
        "Terceira geração",
        "Pré-modernismo",
        "Realismo",
      ],
      correct: 1,
      explanation: "Drummond é destaque da Segunda Geração Modernista, marcada pela poesia social e reflexiva.",
      difficulty: 2,
    },
    {
      question: "Qual é a correto: 'A gente vamos' ou 'A gente vai'?",
      options: [
        "A gente vamos",
        "A gente vai (sempre 3ª pessoa singular)",
        "Ambos estão corretos",
        "A gente vão",
        "A gente íamos",
      ],
      correct: 1,
      explanation: "'A gente' é expressão de 3ª pessoa do singular, sempre: 'A gente vai', 'A gente foi'.",
      difficulty: 2,
    },
    {
      question: "O que são MODALIZADORES em um texto?",
      options: [
        "Elementos que indicam grau de certeza/atitude do autor",
        "Palavras muito longas",
        "Erros de digitação",
        "Títulos de seções",
        "Figuras de linguagem",
      ],
      correct: 0,
      explanation: "Modalizadores indicam o grau de certeza, dúvida ou julgamento do autor (talvez, certamente, etc.).",
      difficulty: 3,
    },
    {
      question: "Em 'I'd rather stay home than go out', o que expressa?",
      options: ["Preferência", "Obrigação", "Habilidade", "Permissão", "Proibição"],
      correct: 0,
      explanation: "'Would rather' (I'd rather) expressa preferência: 'Prefiro ficar em casa a sair'.",
      difficulty: 3,
    },
  ],
  humanas: [
    {
      question: "A Revolução Francesa (1789) teve como um de seus principais lemas:",
      options: [
        "Liberdade, Igualdade e Fraternidade",
        "Deus, Pátria e Família",
        "Ordem e Progresso",
        "Paz e Prosperidade",
        "Trabalho e Disciplina",
      ],
      correct: 0,
      explanation:
        "O lema da Revolução Francesa era 'Liberté, Égalité, Fraternité' (Liberdade, Igualdade e Fraternidade).",
      difficulty: 1,
    },
    {
      question: "O processo de independência do Brasil (1822) foi caracterizado principalmente por:",
      options: [
        "Uma guerra sangrenta entre Brasil e Portugal",
        "Negociação entre elites sem grande participação popular",
        "Revolução popular liderada por escravizados",
        "Intervenção militar dos Estados Unidos",
        "Acordo diplomático com a Inglaterra",
      ],
      correct: 1,
      explanation:
        "A independência brasileira foi um processo negociado entre as elites, mantendo a monarquia e com pouca participação popular.",
      difficulty: 2,
    },
    {
      question: "Na Geografia, o conceito de BIOMA refere-se a:",
      options: [
        "Um conjunto de ecossistemas com características semelhantes",
        "Apenas a fauna de uma região",
        "Somente o clima de um lugar",
        "A vegetação exclusivamente",
        "O relevo de uma área específica",
      ],
      correct: 0,
      explanation:
        "Bioma é um conjunto de ecossistemas que compartilham características climáticas, de vegetação e fauna semelhantes.",
      difficulty: 1,
    },
    {
      question:
        "A urbanização acelerada no Brasil causou diversos problemas sociais. Qual NÃO é uma consequência direta?",
      options: ["Formação de favelas", "Aumento da poluição", "Favelização", "Êxodo urbano", "Problemas no trânsito"],
      correct: 3,
      explanation:
        "Êxodo urbano é a saída da cidade para o campo. A urbanização acelerada causa êxodo RURAL (do campo para a cidade).",
      difficulty: 2,
    },
    {
      question: "Na Filosofia, Sócrates ficou conhecido por seu método que consistia em:",
      options: [
        "Escrever longos tratados filosóficos",
        "Fazer perguntas para levar à reflexão (maiêutica)",
        "Defender o poder absoluto dos reis",
        "Criar teorias científicas sobre a natureza",
        "Pregar o isolamento social",
      ],
      correct: 1,
      explanation:
        "O método socrático (maiêutica) consistia em fazer perguntas sucessivas para levar o interlocutor à reflexão e ao conhecimento.",
      difficulty: 2,
    },
    {
      question: "O período do Regime Militar no Brasil (1964-1985) foi marcado por:",
      options: [
        "Ampla liberdade de expressão",
        "Censura, repressão e perseguição política",
        "Eleições diretas para presidente",
        "Abertura total da economia",
        "Ausência de conflitos sociais",
      ],
      correct: 1,
      explanation:
        "O Regime Militar foi marcado pela censura, repressão política, tortura e perseguição aos opositores do regime.",
      difficulty: 2,
    },
    {
      question: "Sobre a Segunda Guerra Mundial, é CORRETO afirmar que:",
      options: [
        "O Brasil não participou do conflito",
        "Terminou com a rendição da Alemanha em 1945",
        "Foi causada exclusivamente por questões religiosas",
        "Não houve uso de armas nucleares",
        "Durou apenas dois anos",
      ],
      correct: 1,
      explanation: "A Segunda Guerra Mundial terminou em 1945 com a rendição da Alemanha (maio) e do Japão (setembro).",
      difficulty: 2,
    },
    {
      question: "A Globalização pode ser definida como:",
      options: [
        "Isolamento econômico entre países",
        "Integração econômica, cultural e social entre nações",
        "Retorno ao sistema feudal",
        "Fim do comércio internacional",
        "Ausência de tecnologia",
      ],
      correct: 1,
      explanation:
        "A globalização é o processo de integração econômica, cultural, política e social entre países, facilitado pela tecnologia.",
      difficulty: 1,
    },
    {
      question: "Os Direitos Humanos têm como base fundamental:",
      options: [
        "A desigualdade entre as pessoas",
        "A dignidade inerente a todo ser humano",
        "O poder econômico",
        "A religião específica",
        "A nacionalidade",
      ],
      correct: 1,
      explanation:
        "Os Direitos Humanos baseiam-se na dignidade inerente a todo ser humano, independente de qualquer condição.",
      difficulty: 1,
    },
    {
      question: "A Revolução Industrial iniciada na Inglaterra no século XVIII provocou:",
      options: [
        "O retorno ao sistema de produção artesanal",
        "A mecanização da produção e urbanização",
        "O fim do comércio internacional",
        "A redução da população urbana",
        "O fortalecimento do feudalismo",
      ],
      correct: 1,
      explanation:
        "A Revolução Industrial trouxe a mecanização da produção, substituindo o trabalho artesanal, e acelerou a urbanização.",
      difficulty: 2,
    },
    // Adding 40 more for total of 50
    {
      question: "A Guerra Fria foi caracterizada por:",
      options: [
        "Conflito militar direto entre EUA e URSS",
        "Disputa ideológica sem confronto direto",
        "Acordo de paz permanente",
        "Aliança entre capitalismo e socialismo",
        "Inexistência de conflitos",
      ],
      correct: 1,
      explanation:
        "A Guerra Fria foi marcada pela disputa ideológica entre EUA (capitalismo) e URSS (socialismo) sem guerra direta.",
      difficulty: 2,
    },
    {
      question: "Qual foi o principal objetivo da colonização da América pelos europeus?",
      options: [
        "Estudo científico",
        "Desenvolvimento cultural mútuo",
        "Exploração econômica e expansão territorial",
        "Turismo",
        "Troca pacífica de conhecimentos",
      ],
      correct: 2,
      explanation:
        "O principal objetivo da colonização era a exploração de recursos naturais e a expansão do poder europeu.",
      difficulty: 2,
    },
    {
      question: "O Renascimento Cultural, na Europa, foi marcado por:",
      options: [
        "Ênfase no teocentrismo",
        "Valorização da razão e do humanismo",
        "Retorno à Idade Média",
        "Domínio da Igreja sobre as artes",
        "Foco na vida após a morte",
      ],
      correct: 1,
      explanation:
        "O Renascimento valorizou o humanismo, a razão e o conhecimento científico, rompendo com a mentalidade medieval.",
      difficulty: 2,
    },
    {
      question: "Qual o nome da teoria que explica a origem do Universo?",
      options: [
        "Teoria do Big Bang",
        "Teoria da Evolução",
        "Teoria da Relatividade",
        "Teoria do Geocentrismo",
        "Teoria do Heliocentrismo",
      ],
      correct: 0,
      explanation: "A Teoria do Big Bang é a mais aceita para explicar a origem do Universo.",
      difficulty: 1,
    },
    {
      question: "O que foi o ILUMINISMO?",
      options: [
        "Movimento artístico",
        "Movimento filosófico e cultural",
        "Movimento religioso",
        "Movimento militar",
        "Movimento econômico",
      ],
      correct: 1,
      explanation:
        "O Iluminismo foi um movimento intelectual que enfatizava a razão, a ciência e os direitos individuais.",
      difficulty: 2,
    },
    {
      question: "Qual a capital do Japão?",
      options: ["Osaka", "Quioto", "Tóquio", "Nagoia", "Sapporo"],
      correct: 2,
      explanation: "A capital do Japão é Tóquio.",
      difficulty: 1,
    },
    {
      question: "O que foi a descolonização na África e Ásia após a Segunda Guerra Mundial?",
      options: [
        "Fortalecimento do colonialismo",
        "Processo de independência dos países colonizados",
        "Criação de novas colônias",
        "Domínio europeu permanente",
        "Guerras civis generalizadas",
      ],
      correct: 1,
      explanation:
        "A descolonização foi o processo de libertação dos países africanos e asiáticos do domínio colonial europeu.",
      difficulty: 2,
    },
    {
      question: "A democracia ateniense antiga se diferenciava da atual por:",
      options: [
        "Ser universal",
        "Excluir mulheres e escravos",
        "Ter sufrágio secreto",
        "Ser representativa",
        "Ser presidencialista",
      ],
      correct: 1,
      explanation: "A democracia ateniense era direta, mas exclusiva, excluindo grande parte da população.",
      difficulty: 3,
    },
    {
      question: "Qual a importância da Carta Magna (1215)?",
      options: [
        "Estabeleceu o poder absoluto do rei",
        "Limitou o poder do rei e garantiu direitos",
        "Criou a União Europeia",
        "Proibiu a escrita",
        "Definiu a pena de morte",
      ],
      correct: 1,
      explanation:
        "A Carta Magna é um documento histórico que limitou o poder do rei da Inglaterra e estabeleceu alguns direitos.",
      difficulty: 3,
    },
    {
      question: "O que significa o termo 'meritocracia'?",
      options: [
        "Governo dos mais fortes",
        "Sistema onde o poder é baseado no mérito e talento",
        "Governo hereditário",
        "Sistema onde todos são iguais",
        "Governo dos ricos",
      ],
      correct: 1,
      explanation:
        "Meritocracia é um sistema social onde o progresso e o sucesso dependem do mérito e do esforço individual.",
      difficulty: 2,
    },
    {
      question: "Qual evento histórico marcou o fim da Idade Média e o início da Idade Moderna?",
      options: [
        "A Primeira Cruzada",
        "A queda de Constantinopla (1453)",
        "A Peste Negra",
        "A Reforma Protestante",
        "A descoberta da América",
      ],
      correct: 1,
      explanation: "A Queda de Constantinopla em 1453 é um marco tradicional para o fim da Idade Média.",
      difficulty: 3,
    },
    {
      question: "Qual a principal característica do socialismo utópico?",
      options: [
        "Revolução violenta",
        "Planejamento econômico centralizado",
        "Busca por uma sociedade ideal e justa através de reformas pacíficas",
        "Defesa do livre mercado",
        "Abolição da propriedade privada",
      ],
      correct: 2,
      explanation:
        "O socialismo utópico buscava a criação de sociedades ideais e justas por meio de modelos pacíficos e cooperativos.",
      difficulty: 3,
    },
    {
      question: "Quem foi o principal líder da independência da Índia?",
      options: ["Jawaharlal Nehru", "Subhas Chandra Bose", "Mahatma Gandhi", "Indira Gandhi", "Sardar Patel"],
      correct: 2,
      explanation:
        "Mahatma Gandhi foi o principal líder do movimento de independência da Índia, baseado na não violência.",
      difficulty: 2,
    },
    {
      question: "O que é o Estado de Bem-Estar Social (Welfare State)?",
      options: [
        "Sistema onde o estado não intervém na economia",
        "Sistema que garante serviços sociais básicos aos cidadãos",
        "Sistema de governo autoritário",
        "Sistema de livre mercado puro",
        "Sistema que prioriza a elite",
      ],
      correct: 1,
      explanation:
        "O Estado de Bem-Estar Social é aquele que intervém na economia para garantir serviços públicos de qualidade (saúde, educação, etc.).",
      difficulty: 3,
    },
    {
      question: "Qual foi a causa principal da Primeira Guerra Mundial?",
      options: [
        "Disputa colonial e nacionalismo exacerbado",
        "Crise econômica global",
        "Ataque nuclear",
        "Revolução socialista",
        "Guerra religiosa",
      ],
      correct: 0,
      explanation:
        "As rivalidades imperialistas, o nacionalismo e o sistema de alianças foram as principais causas da Primeira Guerra Mundial.",
      difficulty: 3,
    },
    {
      question: "Qual o nome do sistema político em que o poder é exercido pelo povo?",
      options: ["Monarquia", "Ditadura", "República", "Democracia", "Oligarquia"],
      correct: 3,
      explanation: "Democracia é o sistema político onde o poder emana do povo.",
      difficulty: 1,
    },
    {
      question: "A expansão marítima europeia (séculos XV-XVI) foi motivada por:",
      options: [
        "Busca por novas rotas comerciais e riquezas",
        "Paz mundial",
        "Fim da escravidão",
        "Desinteresse por especiarias",
        "Isolamento voluntário",
      ],
      correct: 0,
      explanation: "A busca por especiarias, ouro, prata e novas rotas comerciais impulsionou a expansão marítima.",
      difficulty: 2,
    },
    {
      question: "O que caracteriza o pensamento POSITIVISTA?",
      options: [
        "Ênfase na fé e religião",
        "Valorização da ciência e da ordem social",
        "Defesa do irracionalismo",
        "Crítica à tecnologia",
        "Repúdio ao progresso",
      ],
      correct: 1,
      explanation:
        "O Positivismo prega a valorização da ciência como único caminho para o progresso e a organização social.",
      difficulty: 3,
    },
    {
      question: "Qual país foi colonizado por Portugal?",
      options: ["México", "Argentina", "Brasil", "Cuba", "Chile"],
      correct: 2,
      explanation: "O Brasil foi a principal colônia de Portugal na América.",
      difficulty: 1,
    },
    {
      question: "O que foi o período do Apartheid na África do Sul?",
      options: [
        "Um sistema de igualdade racial",
        "Uma política de segregação racial",
        "Um regime democrático",
        "Uma aliança militar",
        "Um movimento artístico",
      ],
      correct: 1,
      explanation: "O Apartheid foi um regime de segregação racial institucionalizada na África do Sul.",
      difficulty: 2,
    },
    {
      question: "Quem foi o principal filósofo do Existencialismo?",
      options: ["Platão", "Aristóteles", "Jean-Paul Sartre", "René Descartes", "Immanuel Kant"],
      correct: 2,
      explanation: "Jean-Paul Sartre é considerado um dos principais expoentes do Existencialismo.",
      difficulty: 3,
    },
    {
      question: "Qual a função da ONU (Organização das Nações Unidas)?",
      options: [
        "Promover guerras",
        "Manter a paz e a segurança internacional",
        "Controlar o clima",
        "Criar moedas",
        "Organizar competições esportivas",
      ],
      correct: 1,
      explanation:
        "A principal função da ONU é manter a paz e a segurança internacionais, além de promover a cooperação entre nações.",
      difficulty: 2,
    },
    {
      question: "O que foi a Reforma Protestante iniciada por Martinho Lutero?",
      options: [
        "Um acordo com o Papa",
        "Uma divisão na Igreja Católica e surgimento de novas denominações cristãs",
        "Uma nova aliança entre Igreja e Estado",
        "Um movimento de unificação religiosa",
        "Um rito pagão",
      ],
      correct: 1,
      explanation:
        "A Reforma Protestante questionou dogmas da Igreja Católica, levando à criação de novas igrejas cristãs.",
      difficulty: 2,
    },
    {
      question:
        "Qual o nome dado ao período de grande efervescência cultural e científica na Europa, a partir do século XIV?",
      options: ["Idade das Trevas", "Renascimento", "Iluminismo", "Revolução Industrial", "Romantismo"],
      correct: 1,
      explanation: "O Renascimento foi um período de renovação artística, científica e cultural.",
      difficulty: 1,
    },
    {
      question: "A Guerra do Vietnã foi um conflito marcado por:",
      options: [
        "Participação direta da URSS",
        "Apoio americano às forças comunistas",
        "Guerra de guerrilha e grande uso de tecnologia americana",
        "Rápida vitória americana",
        "Paz imediata após o início",
      ],
      correct: 2,
      explanation:
        "A Guerra do Vietnã foi longa e complexa, com os EUA enfrentando táticas de guerrilha e usando intensa tecnologia.",
      difficulty: 3,
    },
    {
      question: "Qual sistema econômico se baseia na propriedade privada dos meios de produção e na busca do lucro?",
      options: ["Socialismo", "Comunismo", "Capitalismo", "Feudalismo", "Anarquismo"],
      correct: 2,
      explanation: "O Capitalismo é o sistema econômico baseado na propriedade privada e na livre iniciativa.",
      difficulty: 1,
    },
    {
      question: "Quem foi o autor da teoria da evolução das espécies?",
      options: ["Gregor Mendel", "Louis Pasteur", "Charles Darwin", "Isaac Newton", "Albert Einstein"],
      correct: 2,
      explanation: "Charles Darwin formulou a teoria da evolução das espécies por seleção natural.",
      difficulty: 2,
    },
    {
      question: "O que foi o Holocausto?",
      options: [
        "Uma celebração religiosa",
        "Um genocídio contra judeus e outras minorias durante a Segunda Guerra Mundial",
        "Um festival de música",
        "Uma revolta popular",
        "Um tratado de paz",
      ],
      correct: 1,
      explanation:
        "O Holocausto foi o extermínio sistemático de aproximadamente seis milhões de judeus e milhões de outras vítimas pelos nazistas.",
      difficulty: 2,
    },
    {
      question: "Qual a importância da Declaração Universal dos Direitos Humanos (1948)?",
      options: [
        "Estabeleceu leis nacionais",
        "Promulgou direitos para todos os seres humanos",
        "Criou um exército mundial",
        "Definiu fronteiras",
        "Incentivou a colonização",
      ],
      correct: 1,
      explanation: "A DUDH estabelece direitos fundamentais que devem ser protegidos universalmente.",
      difficulty: 2,
    },
    {
      question: "O que foi a Revolução Russa de 1917?",
      options: [
        "Uma revolução burguesa",
        "A queda do regime czarista e ascensão dos bolcheviques",
        "A restauração da monarquia",
        "Uma revolta militar",
        "Um movimento separatista",
      ],
      correct: 1,
      explanation:
        "A Revolução Russa derrubou o czarismo e estabeleceu o poder bolchevique, levando à formação da União Soviética.",
      difficulty: 2,
    },
    {
      question: "Quem foi o imperador que construiu o Taj Mahal?",
      options: ["Akbar", "Shah Jahan", "Aurangzeb", "Humayun", "Babur"],
      correct: 1,
      explanation: "Shah Jahan ordenou a construção do Taj Mahal em memória de sua esposa Mumtaz Mahal.",
      difficulty: 2,
    },
    {
      question: "O que são as 'Primaveras Árabes'?",
      options: [
        "Movimentos artísticos",
        "Ondas de protestos e revoltas populares em países árabes",
        "Festival de flores",
        "Tratado de paz",
        "Movimento ecológico",
      ],
      correct: 1,
      explanation:
        "As Primaveras Árabes foram uma série de levantes populares que ocorreram em diversos países do Oriente Médio e Norte da África a partir de 2010.",
      difficulty: 3,
    },
    {
      question: "Qual o principal legado de Confúcio?",
      options: [
        "Desenvolvimento tecnológico",
        "Ética, moral e boa governança",
        "Conquistas militares",
        "Teorias científicas",
        "Filosofia materialista",
      ],
      correct: 1,
      explanation: "Confúcio é conhecido por seus ensinamentos éticos, morais e de filosofia política.",
      difficulty: 3,
    },
    {
      question: "A queda do Muro de Berlim (1989) simbolizou:",
      options: [
        "O fortalecimento da Guerra Fria",
        "O fim da Guerra Fria e a reunificação da Alemanha",
        "O início de uma nova guerra mundial",
        "A expansão do comunismo",
        "A ascensão do nazismo",
      ],
      correct: 1,
      explanation:
        "A Queda do Muro de Berlim foi um marco importante para o fim da Guerra Fria e a reunificação da Alemanha.",
      difficulty: 2,
    },
    {
      question:
        "Qual foi o movimento artístico que surgiu na Alemanha no início do século XX, com forte caráter de crítica social?",
      options: ["Impressionismo", "Expressionismo", "Surrealismo", "Cubismo", "Dadaísmo"],
      correct: 1,
      explanation:
        "O Expressionismo alemão buscou retratar as emoções e angústias humanas, frequentemente com um tom crítico.",
      difficulty: 3,
    },
    {
      question: "Quem foi o líder da Revolução Cubana?",
      options: ["Che Guevara", "Fidel Castro", "Raúl Castro", "Camilo Cienfuegos", "Ernesto Guevara"],
      correct: 1,
      explanation: "Fidel Castro foi o principal líder da Revolução Cubana.",
      difficulty: 2,
    },
    {
      question: "Qual a importância da descoberta do fogo para a humanidade primitiva?",
      options: [
        "Apenas para iluminação",
        "Cozinhar alimentos, aquecer-se e afastar predadores",
        "Construir casas",
        "Criar linguagem",
        "Desenvolver a agricultura",
      ],
      correct: 1,
      explanation: "O fogo foi fundamental para a sobrevivência e desenvolvimento da humanidade primitiva.",
      difficulty: 1,
    },
    {
      question: "O que foi a 'Era Vargas' no Brasil?",
      options: [
        "Período de democracia liberal",
        "Ditadura com políticas trabalhistas e nacionalistas",
        "Período de total liberdade econômica",
        "Governo monarquista",
        "Anarquia generalizada",
      ],
      correct: 1,
      explanation:
        "A Era Vargas (1930-1945) foi um período de centralização do poder, com políticas trabalhistas e nacionalistas.",
      difficulty: 2,
    },
  ],
  natureza: [
    {
      question: "Na Física, a Primeira Lei de Newton (Lei da Inércia) afirma que:",
      options: [
        "Todo corpo em movimento tende a parar",
        "Um corpo em repouso tende a permanecer em repouso, a menos que uma força atue sobre ele",
        "A força é sempre proporcional à aceleração",
        "Toda ação tem uma reação igual e contrária",
        "A velocidade é constante em qualquer situação",
      ],
      correct: 1,
      explanation:
        "A Lei da Inércia estabelece que um corpo permanece em seu estado de repouso ou movimento retilíneo uniforme, a menos que uma força atue sobre ele.",
      difficulty: 1,
    },
    {
      question: "Em Química, qual é o número atômico do Carbono?",
      options: ["4", "6", "8", "12", "14"],
      correct: 1,
      explanation: "O Carbono tem número atômico 6, o que significa que possui 6 prótons em seu núcleo.",
      difficulty: 1,
    },
    {
      question: "Qual processo permite que as plantas produzam seu próprio alimento?",
      options: ["Respiração celular", "Fotossíntese", "Fermentação", "Digestão", "Transpiração"],
      correct: 1,
      explanation:
        "A fotossíntese é o processo pelo qual as plantas convertem luz solar, água e CO₂ em glicose e oxigênio.",
      difficulty: 1,
    },
    {
      question: "A célula procarionte se diferencia da eucarionte por:",
      options: [
        "Ter núcleo definido",
        "Não possuir núcleo definido (carioteca)",
        "Ser maior",
        "Ter mais organelas",
        "Ser exclusiva de animais",
      ],
      correct: 1,
      explanation:
        "As células procariontes não possuem núcleo definido (carioteca), tendo seu material genético disperso no citoplasma.",
      difficulty: 2,
    },
    {
      question: "Em relação à energia cinética, podemos afirmar que ela:",
      options: [
        "Depende apenas da massa do corpo",
        "Depende da velocidade e da massa do corpo",
        "É sempre constante",
        "Não existe em corpos em movimento",
        "Depende apenas da altura",
      ],
      correct: 1,
      explanation: "A energia cinética (Ec = mv²/2) depende tanto da massa quanto da velocidade do corpo.",
      difficulty: 2,
    },
    {
      question: "A tabela periódica organiza os elementos químicos por:",
      options: [
        "Ordem alfabética",
        "Cor dos elementos",
        "Número atômico crescente",
        "Massa molecular decrescente",
        "Densidade",
      ],
      correct: 2,
      explanation: "A tabela periódica moderna organiza os elementos em ordem crescente de número atômico.",
      difficulty: 1,
    },
    {
      question: "Sobre o DNA, é CORRETO afirmar que:",
      options: [
        "É formado por uma única fita",
        "Contém apenas proteínas",
        "É uma molécula de dupla hélice que armazena informação genética",
        "Não está presente em bactérias",
        "É produzido apenas no núcleo",
      ],
      correct: 2,
      explanation:
        "O DNA é uma molécula de dupla hélice formada por nucleotídeos que armazena as informações genéticas dos seres vivos.",
      difficulty: 2,
    },
    {
      question: "Qual lei da Física explica por que sentimos um 'tranco' ao frear bruscamente um carro?",
      options: [
        "Lei da Gravitação Universal",
        "Lei da Inércia (1ª Lei de Newton)",
        "Lei de Ohm",
        "Lei de Coulomb",
        "Lei de Hooke",
      ],
      correct: 1,
      explanation:
        "A Lei da Inércia explica que nosso corpo tende a manter seu estado de movimento, por isso sentimos o 'tranco' ao frear.",
      difficulty: 2,
    },
    {
      question: "A reação de combustão da gasolina libera energia na forma de:",
      options: ["Apenas luz", "Calor e luz", "Apenas som", "Energia elétrica", "Energia nuclear"],
      correct: 1,
      explanation: "A combustão é uma reação exotérmica que libera energia principalmente na forma de calor e luz.",
      difficulty: 2,
    },
    {
      question: "O processo de mitose resulta em:",
      options: [
        "Quatro células diferentes",
        "Duas células idênticas à célula-mãe",
        "Uma célula gigante",
        "Células com metade do material genético",
        "Morte celular",
      ],
      correct: 1,
      explanation:
        "A mitose é um processo de divisão celular que gera duas células-filhas geneticamente idênticas à célula-mãe.",
      difficulty: 2,
    },
    // Adding 40 more for total of 50
    {
      question: "Qual a fórmula química da glicose?",
      options: ["CO₂", "H₂O", "C₆H₁₂O₆", "O₂", "NH₃"],
      correct: 2,
      explanation: "A glicose é um carboidrato com fórmula molecular C₆H₁₂O₆.",
      difficulty: 1,
    },
    {
      question: "Qual o nome da camada da atmosfera responsável pelas auroras boreais?",
      options: ["Troposfera", "Estratosfera", "Mesosfera", "Termosfera", "Exosfera"],
      correct: 3,
      explanation: "A termosfera, onde ocorrem as auroras, é a camada da atmosfera responsável por esse fenômeno.",
      difficulty: 3,
    },
    {
      question: "O que é um ecossistema?",
      options: [
        "Apenas os animais de uma região",
        "Um conjunto de seres vivos e o ambiente físico onde vivem",
        "Somente a vegetação",
        "Apenas o clima",
        "Uma cidade",
      ],
      correct: 1,
      explanation:
        "Ecossistema é a interação entre os componentes bióticos (seres vivos) e abióticos (ambiente físico) de uma área.",
      difficulty: 2,
    },
    {
      question: "Qual a unidade de medida da força na Física?",
      options: ["Watt (W)", "Joule (J)", "Newton (N)", "Pascal (Pa)", "Ampère (A)"],
      correct: 2,
      explanation: "A força é medida em Newtons (N).",
      difficulty: 1,
    },
    {
      question: "Qual o principal componente do ar atmosférico?",
      options: ["Oxigênio", "Dióxido de Carbono", "Nitrogênio", "Vapor d'água", "Argônio"],
      correct: 2,
      explanation: "O Nitrogênio compõe cerca de 78% do ar atmosférico.",
      difficulty: 1,
    },
    {
      question: "O que é a fotossíntese?",
      options: [
        "Processo de respiração das plantas",
        "Produção de alimento pelas plantas usando luz solar",
        "Degradação de matéria orgânica",
        "Absorção de água pelas raízes",
        "Liberação de CO₂ pelas plantas",
      ],
      correct: 1,
      explanation: "Fotossíntese é o processo pelo qual as plantas convertem energia luminosa em energia química.",
      difficulty: 1,
    },
    {
      question: "Qual o tipo de rocha formada pela solidificação do magma?",
      options: ["Sedimentar", "Metamórfica", "Ígnea (ou magmática)", "Calcária", "Arenosa"],
      correct: 2,
      explanation: "Rochas ígneas são formadas a partir do resfriamento e solidificação do magma ou lava.",
      difficulty: 2,
    },
    {
      question: "Qual a lei da termodinâmica que afirma que a energia total de um sistema isolado permanece constante?",
      options: [
        "Primeira Lei da Termodinâmica",
        "Segunda Lei da Termodinâmica",
        "Terceira Lei da Termodinâmica",
        "Lei de Boyle",
        "Lei de Newton",
      ],
      correct: 0,
      explanation:
        "A Primeira Lei da Termodinâmica (Princípio da Conservação da Energia) estabelece que a energia não pode ser criada nem destruída, apenas transformada.",
      difficulty: 3,
    },
    {
      question: "O que é um átomo?",
      options: [
        "A menor partícula da matéria, indivisível",
        "Uma molécula complexa",
        "Uma partícula subatômica com carga positiva",
        "Um conjunto de prótons e elétrons",
        "Um tipo de gás",
      ],
      correct: 0,
      explanation:
        "Tradicionalmente, o átomo é considerado a unidade básica da matéria, embora hoje saibamos que é composto por partículas menores.",
      difficulty: 1,
    },
    {
      question: "Qual planeta do sistema solar é conhecido como 'Planeta Vermelho'?",
      options: ["Vênus", "Terra", "Marte", "Júpiter", "Saturno"],
      correct: 2,
      explanation:
        "Marte é conhecido como o 'Planeta Vermelho' devido à cor de sua superfície, rica em óxido de ferro.",
      difficulty: 1,
    },
    {
      question: "Qual o nome do processo de transformação de água em vapor?",
      options: ["Condensação", "Fusão", "Solidificação", "Evaporação", "Sublimação"],
      correct: 3,
      explanation: "A evaporação é o processo de passagem da água do estado líquido para o gasoso.",
      difficulty: 1,
    },
    {
      question: "Qual o nome da força que atrai os corpos para o centro da Terra?",
      options: [
        "Força eletromagnética",
        "Força nuclear forte",
        "Força nuclear fraca",
        "Força gravitacional",
        "Força de atrito",
      ],
      correct: 3,
      explanation:
        "A força gravitacional é a responsável pela atração entre os corpos, incluindo a atração da Terra sobre nós.",
      difficulty: 1,
    },
    {
      question: "O que é um vírus?",
      options: [
        "Um tipo de bactéria",
        "Um organismo vivo complexo",
        "Um agente infeccioso que só se reproduz dentro de células vivas",
        "Um fungo",
        "Um protozoário",
      ],
      correct: 2,
      explanation:
        "Vírus são parasitas intracelulares obrigatórios, incapazes de se reproduzir sem infectar uma célula hospedeira.",
      difficulty: 2,
    },
    {
      question: "Qual a principal função do sistema circulatório?",
      options: [
        "Digestão de alimentos",
        "Respiração",
        "Transporte de oxigênio, nutrientes e hormônios",
        "Produção de energia",
        "Excreção de resíduos",
      ],
      correct: 2,
      explanation: "O sistema circulatório é responsável por transportar substâncias essenciais para todo o corpo.",
      difficulty: 1,
    },
    {
      question: "Qual a unidade de medida de energia?",
      options: ["Watt (W)", "Volt (V)", "Ampère (A)", "Joule (J)", "Ohm (Ω)"],
      correct: 3,
      explanation: "A energia é medida em Joules (J).",
      difficulty: 1,
    },
    {
      question: "O que é a velocidade da luz?",
      options: [
        "Varia constantemente",
        "É mais lenta no vácuo",
        "É aproximadamente 300.000 km/s no vácuo",
        "É igual à velocidade do som",
        "Depende da cor da luz",
      ],
      correct: 2,
      explanation: "A velocidade da luz no vácuo é uma constante fundamental da física.",
      difficulty: 2,
    },
    {
      question: "Qual a diferença entre um elemento e um composto químico?",
      options: [
        "Elementos são misturas, compostos são puros",
        "Elementos são substâncias puras, compostos são formados pela união de dois ou mais elementos",
        "Compostos são radioativos, elementos não são",
        "Não há diferença",
        "Elementos são líquidos, compostos são gasosos",
      ],
      correct: 1,
      explanation:
        "Um elemento é uma substância pura, enquanto um composto é formado pela combinação química de dois ou mais elementos.",
      difficulty: 2,
    },
    {
      question: "O que é a seleção natural?",
      options: [
        "O processo pelo qual a vida surgiu",
        "O mecanismo principal da evolução proposto por Darwin",
        "A reprodução assexuada",
        "A mutação genética aleatória",
        "O abandono dos mais fracos",
      ],
      correct: 1,
      explanation:
        "Seleção natural é o processo onde os indivíduos mais adaptados ao ambiente têm maior chance de sobreviver e reproduzir.",
      difficulty: 2,
    },
    {
      question: "Qual o nome do processo onde a água passa do estado gasoso para o líquido?",
      options: ["Evaporação", "Sublimação", "Condensação", "Fusão", "Vaporização"],
      correct: 2,
      explanation: "Condensação é a passagem do vapor d'água para o estado líquido.",
      difficulty: 1,
    },
    {
      question: "O que é um buraco negro?",
      options: [
        "Uma estrela gigante",
        "Uma região no espaço com gravidade tão forte que nada, nem mesmo a luz, pode escapar",
        "Um planeta desconhecido",
        "Um tipo de nebulosa",
        "Um buraco em um asteroide",
      ],
      correct: 1,
      explanation:
        "Buracos negros são objetos astronômicos com uma gravidade intensa devido à concentração de massa em um volume muito pequeno.",
      difficulty: 3,
    },
    {
      question: "Qual a função do pâncreas no corpo humano?",
      options: [
        "Produzir bile",
        "Filtrar o sangue",
        "Produzir insulina e enzimas digestivas",
        "Bombear sangue",
        "Armazenar oxigênio",
      ],
      correct: 2,
      explanation: "O pâncreas produz insulina (hormônio regulador da glicose) e enzimas importantes para a digestão.",
      difficulty: 2,
    },
    {
      question: "O que é a relatividade geral de Einstein?",
      options: [
        "Teoria sobre a velocidade da luz",
        "Teoria sobre a gravitação e a curvatura do espaço-tempo",
        "Teoria sobre a origem do universo",
        "Teoria sobre a constituição da matéria",
        "Teoria sobre a genética",
      ],
      correct: 1,
      explanation:
        "A relatividade geral descreve a gravidade como uma curvatura do espaço-tempo causada pela massa e energia.",
      difficulty: 3,
    },
    {
      question: "Qual a diferença entre um ácido e uma base?",
      options: [
        "Ácidos liberam íons hidroxila (OH⁻), bases liberam íons hidrogênio (H⁺)",
        "Ácidos têm pH maior que 7, bases menor que 7",
        "Ácidos neutralizam bases, bases neutralizam ácidos",
        "Ácidos são geralmente corrosivos, bases são suaves",
        "Não há diferença química significativa",
      ],
      correct: 2,
      explanation: "Ácidos e bases reagem entre si em uma reação de neutralização, formando sal e água.",
      difficulty: 2,
    },
    {
      question: "O que é um terremoto?",
      options: [
        "Uma erupção vulcânica",
        "Uma tempestade de areia",
        "Um tremor de terra causado pelo movimento das placas tectônicas",
        "Uma chuva intensa",
        "Uma formação de gelo",
      ],
      correct: 2,
      explanation: "Terremotos são vibrações causadas pela liberação súbita de energia na crosta terrestre.",
      difficulty: 1,
    },
    {
      question: "Qual é o estado físico da água a 100°C (ao nível do mar)?",
      options: ["Sólido", "Líquido", "Gasoso", "Plasma", "Amorfo"],
      correct: 2,
      explanation: "A água ferve a 100°C, passando para o estado gasoso (vapor).",
      difficulty: 1,
    },
    {
      question: "O que é a resistência elétrica?",
      options: [
        "A capacidade de conduzir eletricidade",
        "A oposição à passagem de corrente elétrica",
        "A quantidade de carga elétrica",
        "A velocidade dos elétrons",
        "A voltagem",
      ],
      correct: 1,
      explanation: "Resistência elétrica é a dificuldade que um material oferece à passagem da corrente elétrica.",
      difficulty: 2,
    },
    {
      question: "Qual o nome do principal hormônio sexual masculino?",
      options: ["Estrogênio", "Progesterona", "Testosterona", "Insulina", "Adrenalina"],
      correct: 2,
      explanation: "A testosterona é o principal hormônio sexual masculino.",
      difficulty: 1,
    },
    {
      question: "Qual a função do núcleo celular?",
      options: [
        "Produção de energia",
        "Síntese de proteínas",
        "Armazenar e proteger o material genético",
        "Transportar substâncias",
        "Digestão celular",
      ],
      correct: 2,
      explanation: "O núcleo celular contém o DNA e controla as atividades da célula.",
      difficulty: 2,
    },
    {
      question: "O que é um prisma?",
      options: [
        "Um tipo de pirâmide",
        "Um poliedro com duas bases paralelas e faces laterais retangulares",
        "Uma figura geométrica com curvas",
        "Um objeto pontiagudo",
        "Um plano infinito",
      ],
      correct: 1,
      explanation:
        "Um prisma é um sólido geométrico com duas bases poligonais idênticas e paralelas, e faces laterais em forma de paralelogramos.",
      difficulty: 2,
    },
    {
      question: "Qual a unidade de medida da pressão?",
      options: ["Watt (W)", "Metro (m)", "Pascal (Pa)", "Newton (N)", "Joule (J)"],
      correct: 2,
      explanation: "A pressão é medida em Pascal (Pa).",
      difficulty: 1,
    },
    {
      question: "O que é a bioacumulação?",
      options: [
        "Aumento da população de uma espécie",
        "Acúmulo de substâncias tóxicas em organismos ao longo do tempo",
        "Reprodução acelerada",
        "Transferência de calor",
        "Produção de oxigênio",
      ],
      correct: 1,
      explanation:
        "Bioacumulação é o acúmulo de substâncias químicas em um organismo, geralmente em concentrações maiores do que as encontradas no ambiente.",
      difficulty: 3,
    },
    {
      question: "Qual planeta é conhecido por seus anéis?",
      options: ["Júpiter", "Urano", "Netuno", "Saturno", "Marte"],
      correct: 3,
      explanation: "Saturno é o planeta mais famoso por seus anéis proeminentes.",
      difficulty: 1,
    },
    {
      question: "O que é a entropia?",
      options: [
        "Ordem e organização",
        "Medida da desordem ou aleatoriedade de um sistema",
        "Energia total",
        "Temperatura absoluta",
        "Velocidade de reação",
      ],
      correct: 1,
      explanation: "Entropia é uma medida da desordem ou aleatoriedade em um sistema termodinâmico.",
      difficulty: 3,
    },
    {
      question: "Qual a função do fígado?",
      options: [
        "Produzir urina",
        "Bombear sangue",
        "Filtrar sangue, desintoxicar o corpo e produzir bile",
        "Armazenar oxigênio",
        "Converter glicose em energia",
      ],
      correct: 2,
      explanation:
        "O fígado desempenha diversas funções vitais, incluindo desintoxicação, produção de bile e metabolismo de nutrientes.",
      difficulty: 2,
    },
    {
      question:
        "Qual o estado da matéria em que as partículas estão muito próximas e organizadas em uma estrutura rígida?",
      options: ["Líquido", "Gasoso", "Plasma", "Sólido", "Condensado de Bose-Einstein"],
      correct: 3,
      explanation: "No estado sólido, as partículas têm posições fixas e vibram em torno delas.",
      difficulty: 1,
    },
    {
      question: "O que é a força de atrito?",
      options: [
        "Força que impulsiona objetos",
        "Força que se opõe ao movimento relativo entre superfícies em contato",
        "Força que atrai objetos",
        "Força que estica materiais",
        "Força que gera calor",
      ],
      correct: 1,
      explanation:
        "A força de atrito é uma força de resistência que surge quando duas superfícies deslizam uma sobre a outra.",
      difficulty: 2,
    },
    {
      question: "Qual o nome da principal artéria do corpo humano?",
      options: ["Veia cava", "Artéria pulmonar", "Aorta", "Veia jugular", "Artéria carótida"],
      correct: 2,
      explanation:
        "A Aorta é a maior e mais importante artéria do corpo, transportando sangue oxigenado do coração para o resto do organismo.",
      difficulty: 2,
    },
  ],
  matematica: [
    {
      question: "Qual é o resultado de 15% de 200?",
      options: ["15", "20", "30", "35", "40"],
      correct: 2,
      explanation: "15% de 200 = 0,15 × 200 = 30",
      difficulty: 1,
    },
    {
      question: "A equação 2x + 6 = 18 tem como solução:",
      options: ["x = 4", "x = 6", "x = 8", "x = 10", "x = 12"],
      correct: 1,
      explanation: "2x + 6 = 18 → 2x = 12 → x = 6",
      difficulty: 1,
    },
    {
      question: "Qual é a área de um triângulo com base 10 cm e altura 6 cm?",
      options: ["16 cm²", "30 cm²", "60 cm²", "20 cm²", "25 cm²"],
      correct: 1,
      explanation: "Área do triângulo = (base × altura) / 2 = (10 × 6) / 2 = 30 cm²",
      difficulty: 1,
    },
    {
      question: "Um produto custa R$ 80,00 e teve um aumento de 25%. Qual o novo preço?",
      options: ["R$ 90,00", "R$ 95,00", "R$ 100,00", "R$ 105,00", "R$ 110,00"],
      correct: 2,
      explanation: "25% de 80 = 20. Novo preço = 80 + 20 = R$ 100,00. Ou diretamente: 80 × 1,25 = 100",
      difficulty: 2,
    },
    {
      question: "Qual é o valor de x na equação x² = 49?",
      options: ["x = 5", "x = 6", "x = ±7", "x = 7 apenas", "x = 9"],
      correct: 2,
      explanation: "x² = 49 → x = ±√49 → x = ±7 (tanto 7 quanto -7 elevados ao quadrado resultam em 49)",
      difficulty: 1,
    },
    {
      question: "A média aritmética dos números 10, 15, 20 e 35 é:",
      options: ["15", "18", "20", "22", "25"],
      correct: 2,
      explanation: "Média = (10 + 15 + 20 + 35) / 4 = 80 / 4 = 20",
      difficulty: 1,
    },
    {
      question: "Qual é o perímetro de um quadrado com lado de 8 cm?",
      options: ["16 cm", "24 cm", "32 cm", "40 cm", "64 cm"],
      correct: 2,
      explanation: "Perímetro do quadrado = 4 × lado = 4 × 8 = 32 cm",
      difficulty: 1,
    },
    {
      question: "Uma função é definida por f(x) = 3x + 2. Qual é o valor de f(4)?",
      options: ["10", "12", "14", "16", "18"],
      correct: 2,
      explanation: "f(4) = 3(4) + 2 = 12 + 2 = 14",
      difficulty: 1,
    },
    {
      question: "Qual é o volume de um cubo com aresta de 5 cm?",
      options: ["25 cm³", "75 cm³", "100 cm³", "125 cm³", "150 cm³"],
      correct: 3,
      explanation: "Volume do cubo = aresta³ = 5³ = 125 cm³",
      difficulty: 1,
    },
    {
      question: "Em uma proporção, se 3/4 = x/20, qual é o valor de x?",
      options: ["12", "15", "18", "20", "24"],
      correct: 1,
      explanation: "3/4 = x/20 → 4x = 60 → x = 15",
      difficulty: 1,
    },
    // Adding 40 more for total of 50
    {
      question: "Resolva a inequação: x - 5 > 10",
      options: ["x < 15", "x > 15", "x = 15", "x ≤ 15", "x ≥ 15"],
      correct: 1,
      explanation: "x - 5 > 10  =>  x > 10 + 5  =>  x > 15",
      difficulty: 2,
    },
    {
      question: "Qual o valor de 2³ + 3²?",
      options: ["8", "9", "11", "17", "25"],
      correct: 3,
      explanation: "2³ = 8; 3² = 9.  8 + 9 = 17",
      difficulty: 1,
    },
    {
      question:
        "A hipotenusa de um triângulo retângulo mede 13 cm e um dos catetos mede 5 cm. Qual o comprimento do outro cateto?",
      options: ["8 cm", "10 cm", "12 cm", "15 cm", "20 cm"],
      correct: 2,
      explanation:
        "Pelo Teorema de Pitágoras: a² = b² + c² => 13² = 5² + c² => 169 = 25 + c² => c² = 144 => c = 12 cm.",
      difficulty: 2,
    },
    {
      question: "Em um conjunto de dados, o que representa a MODA?",
      options: [
        "O valor central",
        "O valor que mais se repete",
        "A média dos valores",
        "O valor máximo",
        "O valor mínimo",
      ],
      correct: 1,
      explanation: "A moda é o valor que aparece com maior frequência em um conjunto de dados.",
      difficulty: 1,
    },
    {
      question: "Qual a área de um círculo com raio de 7 cm? (Use π ≈ 22/7)",
      options: ["49 cm²", "154 cm²", "22 cm²", "77 cm²", "100 cm²"],
      correct: 1,
      explanation: "Área = π * r² = (22/7) * 7² = (22/7) * 49 = 22 * 7 = 154 cm².",
      difficulty: 2,
    },
    {
      question: "Qual o valor de log₂(8)?",
      options: ["1", "2", "3", "4", "8"],
      correct: 2,
      explanation: "log₂(8) = x  <=>  2ˣ = 8  <=>  2³ = 8  => x = 3.",
      difficulty: 2,
    },
    {
      question: "Um evento tem 4 resultados possíveis. A probabilidade de ocorrer um resultado específico é:",
      options: ["1/4", "1/2", "4/4", "0", "1"],
      correct: 0,
      explanation: "Se há 4 resultados possíveis e equiprováveis, a probabilidade de um deles ocorrer é 1/4.",
      difficulty: 1,
    },
    {
      question: "Qual a soma dos ângulos de um quadrilátero?",
      options: ["180°", "270°", "360°", "540°", "720°"],
      correct: 2,
      explanation: "A soma dos ângulos internos de qualquer quadrilátero é sempre 360°.",
      difficulty: 1,
    },
    {
      question: "Simplifique a expressão: (x²y³) * (x³y²)",
      options: ["x⁵y⁵", "x⁶y⁶", "x⁵y⁶", "x⁶y⁵", "x²y³x³y²"],
      correct: 0,
      explanation:
        "Ao multiplicar potências de mesma base, somamos os expoentes: x² * x³ = x⁵; y³ * y² = y⁵. Resultado: x⁵y⁵.",
      difficulty: 2,
    },
    {
      question: "Qual o valor de 'sen(30°)'?",
      options: ["0", "1/2", "√2/2", "√3/2", "1"],
      correct: 1,
      explanation: "O seno de 30 graus é igual a 1/2.",
      difficulty: 1,
    },
    {
      question: "Em uma progressão aritmética, o primeiro termo é 5 e a razão é 3. Qual o quarto termo?",
      options: ["8", "11", "14", "17", "20"],
      correct: 2,
      explanation: "O quarto termo (a₄) é a₁ + (n-1)r = 5 + (4-1)*3 = 5 + 3*3 = 5 + 9 = 14.",
      difficulty: 2,
    },
    {
      question: "Qual o valor de 'cos(60°)'?",
      options: ["0", "1/2", "√2/2", "√3/2", "1"],
      correct: 1,
      explanation: "O cosseno de 60 graus é igual a 1/2.",
      difficulty: 1,
    },
    {
      question: "Resolva: (x + 2)²",
      options: ["x² + 4", "x² + 2x + 4", "x² + 4x + 4", "x² + 4x + 2", "x² + 2"],
      correct: 2,
      explanation: "Usando o produto notável (a+b)² = a² + 2ab + b²: (x+2)² = x² + 2*x*2 + 2² = x² + 4x + 4.",
      difficulty: 1,
    },
    {
      question: "Quantos lados tem um hexágono?",
      options: ["4", "5", "6", "7", "8"],
      correct: 2,
      explanation: "Um hexágono é um polígono de seis lados.",
      difficulty: 1,
    },
    {
      question: "Qual a fórmula da área de um círculo?",
      options: ["2πr", "πr²", "2πr²", "πd", "d²/4"],
      correct: 1,
      explanation: "A área de um círculo é dada pela fórmula A = πr², onde r é o raio.",
      difficulty: 1,
    },
    {
      question: "Se o preço de um item é R$ 50 e ele sofre um desconto de 10%, qual o valor do desconto?",
      options: ["R$ 5,00", "R$ 10,00", "R$ 15,00", "R$ 20,00", "R$ 25,00"],
      correct: 0,
      explanation: "10% de R$ 50,00 = 0,10 * 50 = R$ 5,00.",
      difficulty: 1,
    },
    {
      question: "Qual o resultado de (√16 + √25) / √9?",
      options: ["1", "2", "3", "4", "5"],
      correct: 2,
      explanation: "√16 = 4, √25 = 5, √9 = 3.  (4 + 5) / 3 = 9 / 3 = 3.",
      difficulty: 2,
    },
    {
      question: "Em uma progressão geométrica, o primeiro termo é 2 e a razão é 3. Qual o terceiro termo?",
      options: ["6", "18", "54", "162", "486"],
      correct: 1,
      explanation: "O terceiro termo (a₃) é a₁ * r^(n-1) = 2 * 3^(3-1) = 2 * 3² = 2 * 9 = 18.",
      difficulty: 2,
    },
    {
      question: "Qual o valor de 'tan(45°)'?",
      options: ["0", "1/2", "√2/2", "√3/2", "1"],
      correct: 4,
      explanation: "A tangente de 45 graus é igual a 1.",
      difficulty: 1,
    },
    {
      question: "Se a base de um retângulo é 8 cm e a altura é 5 cm, qual a sua área?",
      options: ["13 cm²", "26 cm²", "30 cm²", "40 cm²", "48 cm²"],
      correct: 3,
      explanation: "Área do retângulo = base × altura = 8 × 5 = 40 cm².",
      difficulty: 1,
    },
    {
      question: "Qual o valor de x na equação 3x - 7 = 2x + 1?",
      options: ["x = 2", "x = 4", "x = 6", "x = 8", "x = 10"],
      correct: 3,
      explanation: "3x - 7 = 2x + 1  =>  3x - 2x = 1 + 7  =>  x = 8.",
      difficulty: 2,
    },
    {
      question: "Em um conjunto de dados, o que representa a MEDIANA?",
      options: [
        "O valor que mais se repete",
        "A média dos valores",
        "O valor central quando os dados estão ordenados",
        "O valor máximo",
        "O valor mínimo",
      ],
      correct: 2,
      explanation:
        "A mediana é o valor do meio em um conjunto de dados ordenado. Se houver dois valores centrais, é a média deles.",
      difficulty: 1,
    },
    {
      question: "Qual a fórmula para calcular a área de um paralelogramo?",
      options: ["base × altura", "(base + altura) / 2", "base × altura × 2", "base + altura", "base²"],
      correct: 0,
      explanation: "A área de um paralelogramo é calculada multiplicando-se a base pela altura correspondente.",
      difficulty: 1,
    },
    {
      question: "Se um produto custa R$ 120 e é vendido por R$ 150, qual o percentual de lucro?",
      options: ["10%", "15%", "20%", "25%", "30%"],
      correct: 3,
      explanation:
        "Lucro = 150 - 120 = 30. Percentual de lucro = (Lucro / Custo) * 100 = (30 / 120) * 100 = 0,25 * 100 = 25%.",
      difficulty: 2,
    },
    {
      question: "Qual o valor de 5! (Fatorial de 5)?",
      options: ["15", "20", "60", "120", "24"],
      correct: 3,
      explanation: "5! = 5 × 4 × 3 × 2 × 1 = 120.",
      difficulty: 2,
    },
    {
      question: "Resolva a equação do 2º grau: x² - 5x + 6 = 0",
      options: ["x = 1, x = 6", "x = 2, x = 3", "x = -1, x = -6", "x = -2, x = -3", "Não possui raízes reais"],
      correct: 1,
      explanation: "As raízes são x = 2 e x = 3. (Soma = 5, Produto = 6).",
      difficulty: 2,
    },
    {
      question: "Qual a relação entre o raio (r) e o diâmetro (d) de um círculo?",
      options: ["d = 2r", "r = 2d", "d = r/2", "r = d/2", "d = r"],
      correct: 0,
      explanation: "O diâmetro é o dobro do raio (d = 2r) ou o raio é a metade do diâmetro (r = d/2).",
      difficulty: 1,
    },
    {
      question: "Qual é o nome do polígono com 9 lados?",
      options: ["Octógono", "Eneágono", "Decágono", "Heptágono", "Hendecágono"],
      correct: 1,
      explanation: "Um polígono de 9 lados é chamado de eneágono.",
      difficulty: 1,
    },
    {
      question: "Se uma viagem dura 2 horas e 30 minutos, qual a duração total em minutos?",
      options: ["120 min", "150 min", "180 min", "210 min", "240 min"],
      correct: 1,
      explanation: "2 horas = 120 minutos. 120 + 30 = 150 minutos.",
      difficulty: 1,
    },
    {
      question: "Qual o valor de (√100) / (√4)?",
      options: ["5", "10", "20", "25", "50"],
      correct: 0,
      explanation: "√100 = 10. √4 = 2.  10 / 2 = 5.",
      difficulty: 1,
    },
    {
      question: "Em um dado justo de seis faces, qual a probabilidade de sair um número par?",
      options: ["1/6", "1/3", "1/2", "2/3", "5/6"],
      correct: 2,
      explanation: "Os números pares são 2, 4, 6 (3 resultados). A probabilidade é 3/6 = 1/2.",
      difficulty: 1,
    },
    {
      question: "Qual é o termo geral de uma PA: 3, 7, 11, 15...?",
      options: ["an = 3 + 4n", "an = 4n + 3", "an = 4n - 1", "an = 3n + 4", "an = 4n - 3"],
      correct: 2,
      explanation: "A razão é 4. O termo geral é an = a₁ + (n-1)r = 3 + (n-1)4 = 3 + 4n - 4 = 4n - 1.",
      difficulty: 3,
    },
    {
      question: "Qual a área de um trapézio com bases 8 cm e 12 cm e altura 5 cm?",
      options: ["50 cm²", "70 cm²", "100 cm²", "120 cm²", "150 cm²"],
      correct: 2,
      explanation:
        "Área = [(Base maior + Base menor) * altura] / 2 = [(12 + 8) * 5] / 2 = (20 * 5) / 2 = 100 / 2 = 50 cm².",
      difficulty: 2,
    },
    {
      question: "Resolva a equação: sen(x) = 1/2, para 0° ≤ x ≤ 90°",
      options: ["0°", "30°", "45°", "60°", "90°"],
      correct: 1,
      explanation: "O ângulo cujo seno é 1/2 no primeiro quadrante é 30°.",
      difficulty: 2,
    },
  ],
  diagnostico: [
    {
      question: "Complete a frase: 'A fotossíntese é realizada principalmente nos ____ das plantas.'",
      options: ["Raízes", "Caules", "Cloroplastos", "Núcleos", "Mitocôndrias"],
      correct: 2,
      explanation: "A fotossíntese ocorre nos cloroplastos, organelas que contêm clorofila.",
      difficulty: 1,
    },
    {
      question: "Qual o valor de 50% de 80?",
      options: ["30", "35", "40", "45", "50"],
      correct: 2,
      explanation: "50% de 80 = 0,5 × 80 = 40",
      difficulty: 1,
    },
    {
      question: "A Independência do Brasil ocorreu em:",
      options: ["1500", "1789", "1822", "1889", "1922"],
      correct: 2,
      explanation: "A Independência do Brasil foi proclamada em 7 de setembro de 1822.",
      difficulty: 1,
    },
    {
      question: "Qual figura de linguagem: 'Aquela mulher é uma flor'?",
      options: ["Comparação", "Metáfora", "Metonímia", "Hipérbole", "Personificação"],
      correct: 1,
      explanation: "Metáfora é uma comparação implícita, sem uso de conectivos como 'como'.",
      difficulty: 1,
    },
    {
      question: "Qual é a fórmula da água?",
      options: ["H₂O", "CO₂", "O₂", "NaCl", "H₂SO₄"],
      correct: 0,
      explanation: "A água tem a fórmula H₂O (dois átomos de hidrogênio e um de oxigênio).",
      difficulty: 1,
    },
    {
      question: "A área de um retângulo é calculada por:",
      options: ["2 × (base + altura)", "base × altura", "(base × altura) / 2", "base + altura", "base²"],
      correct: 1,
      explanation: "A área do retângulo = base × altura",
      difficulty: 1,
    },
    {
      question: "Qual foi o período da ditadura militar no Brasil?",
      options: ["1930-1945", "1950-1960", "1964-1985", "1990-2000", "2000-2010"],
      correct: 2,
      explanation: "O regime militar brasileiro durou de 1964 a 1985.",
      difficulty: 1,
    },
    {
      question: "Qual das palavras está CORRETA?",
      options: ["Excessão", "Exceção", "Escessão", "Eseção", "Exeção"],
      correct: 1,
      explanation: "A forma correta é 'exceção', com 'ç'.",
      difficulty: 1,
    },
    {
      question: "Na Física, a velocidade é medida em:",
      options: ["Metros (m)", "Metros por segundo (m/s)", "Quilogramas (kg)", "Newtons (N)", "Joules (J)"],
      correct: 1,
      explanation: "Velocidade é a razão entre distância e tempo, medida em m/s ou km/h.",
      difficulty: 1,
    },
    {
      question: "A soma dos ângulos internos de um triângulo é sempre:",
      options: ["90°", "120°", "180°", "270°", "360°"],
      correct: 2,
      explanation: "A soma dos ângulos internos de qualquer triângulo é sempre 180°.",
      difficulty: 1,
    },
    // Adding 40 more questions for a total of 50
    {
      question: "Qual o nome do conjunto de ossos que forma o esqueleto humano?",
      options: [
        "Sistema nervoso",
        "Sistema muscular",
        "Sistema esquelético",
        "Sistema circulatório",
        "Sistema digestório",
      ],
      correct: 2,
      explanation: "O sistema esquelético é formado pelos ossos que sustentam o corpo.",
      difficulty: 1,
    },
    {
      question: "O que significa H₂SO₄?",
      options: ["Água oxigenada", "Ácido clorídrico", "Ácido sulfúrico", "Ácido nítrico", "Amônia"],
      correct: 2,
      explanation: "H₂SO₄ é a fórmula química do ácido sulfúrico.",
      difficulty: 1,
    },
    {
      question: "Quem descobriu a penicilina?",
      options: ["Marie Curie", "Albert Einstein", "Alexander Fleming", "Isaac Newton", "Galileu Galilei"],
      correct: 2,
      explanation: "Alexander Fleming descobriu a penicilina acidentalmente em 1928.",
      difficulty: 2,
    },
    {
      question: "Qual a capital da França?",
      options: ["Londres", "Berlim", "Roma", "Paris", "Madri"],
      correct: 3,
      explanation: "Paris é a capital da França.",
      difficulty: 1,
    },
    {
      question: "O que é um vulcão?",
      options: [
        "Uma montanha com água",
        "Uma montanha que expele rocha derretida, cinzas e gases",
        "Um tipo de caverna",
        "Um vale profundo",
        "Um lago",
      ],
      correct: 1,
      explanation: "Um vulcão é uma estrutura geológica que permite a saída de magma do interior da Terra.",
      difficulty: 1,
    },
    {
      question: "Qual a unidade de medida da corrente elétrica?",
      options: ["Volt (V)", "Ohm (Ω)", "Watt (W)", "Ampère (A)", "Farad (F)"],
      correct: 3,
      explanation: "A corrente elétrica é medida em Ampères (A).",
      difficulty: 1,
    },
    {
      question: "Qual o nome do principal órgão do sistema nervoso?",
      options: ["Coração", "Pulmão", "Estômago", "Cérebro", "Fígado"],
      correct: 3,
      explanation: "O cérebro é o centro de controle do sistema nervoso.",
      difficulty: 1,
    },
    {
      question: "Qual a fórmula química do gás carbônico?",
      options: ["O₂", "H₂O", "N₂", "CO₂", "CH₄"],
      correct: 3,
      explanation: "A fórmula química do gás carbônico é CO₂.",
      difficulty: 1,
    },
    {
      question: "Quem foi o autor de 'Dom Quixote'?",
      options: ["William Shakespeare", "Miguel de Cervantes", "Charles Dickens", "Victor Hugo", "Machado de Assis"],
      correct: 1,
      explanation: "Miguel de Cervantes é o autor da famosa obra 'Dom Quixote de la Mancha'.",
      difficulty: 2,
    },
    {
      question:
        "Qual a lei da termodinâmica que descreve a tendência natural dos sistemas de evoluir para um estado de maior desordem (entropia)?",
      options: ["Primeira Lei", "Segunda Lei", "Terceira Lei", "Lei de Joule", "Lei de Ohm"],
      correct: 1,
      explanation: "A Segunda Lei da Termodinâmica estabelece que a entropia de um sistema isolado nunca diminui.",
      difficulty: 3,
    },
    {
      question: "O que é a fusão nuclear?",
      options: [
        "Processo de divisão de átomos",
        "Processo onde núcleos atômicos se unem para formar um núcleo maior, liberando energia",
        "Processo de combustão",
        "Processo de desintegração radioativa",
        "Processo de geração de calor",
      ],
      correct: 1,
      explanation:
        "Fusão nuclear é a reação que ocorre no Sol, onde núcleos leves se unem para formar núcleos mais pesados, liberando grande quantidade de energia.",
      difficulty: 3,
    },
    {
      question: "Qual planeta do sistema solar é conhecido como o maior?",
      options: ["Saturno", "Terra", "Marte", "Júpiter", "Netuno"],
      correct: 3,
      explanation: "Júpiter é o maior planeta do nosso sistema solar.",
      difficulty: 1,
    },
    {
      question: "Qual a unidade de medida da resistência elétrica?",
      options: ["Volt (V)", "Ampère (A)", "Watt (W)", "Ohm (Ω)", "Farad (F)"],
      correct: 3,
      explanation: "A resistência elétrica é medida em Ohms (Ω).",
      difficulty: 1,
    },
    {
      question: "Quem foi o principal responsável pela Teoria da Relatividade?",
      options: ["Isaac Newton", "Galileu Galilei", "Nikola Tesla", "Albert Einstein", "Max Planck"],
      correct: 3,
      explanation: "Albert Einstein desenvolveu as teorias da relatividade especial e geral.",
      difficulty: 2,
    },
    {
      question: "O que é a osmose?",
      options: [
        "A passagem de solutos através de uma membrana semipermeável",
        "A passagem de solventes (geralmente água) através de uma membrana semipermeável, do meio menos concentrado para o mais concentrado",
        "Uma reação química",
        "Um tipo de respiração",
        "A liberação de energia",
      ],
      correct: 1,
      explanation: "Osmose é o movimento de água através de uma membrana semipermeável para equalizar concentrações.",
      difficulty: 2,
    },
    {
      question: "Qual a capital da Itália?",
      options: ["Milão", "Veneza", "Florença", "Roma", "Nápoles"],
      correct: 3,
      explanation: "Roma é a capital da Itália.",
      difficulty: 1,
    },
    {
      question: "O que é um terremoto?",
      options: [
        "Uma tempestade de raio",
        "Uma erupção vulcânica",
        "Um movimento brusco na crosta terrestre",
        "Uma chuva de granizo",
        "Uma onda gigante",
      ],
      correct: 2,
      explanation: "Terremotos são tremores de terra causados pela liberação de energia na crosta terrestre.",
      difficulty: 1,
    },
    {
      question: "Qual o nome do processo em que a água líquida se transforma em vapor?",
      options: ["Condensação", "Congelamento", "Fusão", "Evaporação", "Sublimação"],
      correct: 3,
      explanation: "Evaporação é a passagem da água do estado líquido para o gasoso.",
      difficulty: 1,
    },
    {
      question: "Quem pintou a Mona Lisa?",
      options: ["Michelangelo", "Rafael", "Leonardo da Vinci", "Donatello", "Botticelli"],
      correct: 2,
      explanation: "Leonardo da Vinci é o autor da famosa pintura 'Mona Lisa'.",
      difficulty: 1,
    },
    {
      question: "Qual a fórmula química do sal de cozinha?",
      options: ["KOH", "H₂SO₄", "NaCl", "HCl", "CH₄"],
      correct: 2,
      explanation: "A fórmula química do sal de cozinha (cloreto de sódio) é NaCl.",
      difficulty: 1,
    },
    {
      question: "O que é um fóssil?",
      options: [
        "Uma rocha qualquer",
        "Restos ou vestígios de organismos que viveram no passado",
        "Um tipo de minério",
        "Uma planta moderna",
        "Uma pegada de animal atual",
      ],
      correct: 1,
      explanation: "Fósseis são remanescentes ou impressões de seres vivos preservados em rochas.",
      difficulty: 1,
    },
    {
      question: "Qual a unidade de medida da potência elétrica?",
      options: ["Volt (V)", "Ampère (A)", "Ohm (Ω)", "Joule (J)", "Watt (W)"],
      correct: 4,
      explanation: "A potência elétrica é medida em Watts (W).",
      difficulty: 1,
    },
    {
      question: "Quem desenvolveu a teoria da gravitação universal?",
      options: ["Albert Einstein", "Galileu Galilei", "Nikola Tesla", "Isaac Newton", "Max Planck"],
      correct: 3,
      explanation: "Isaac Newton formulou a lei da gravitação universal.",
      difficulty: 2,
    },
    {
      question: "O que é a respiração celular?",
      options: [
        "Processo de fotossíntese nas plantas",
        "Processo onde as células obtêm energia da glicose",
        "Processo de troca gasosa nos pulmões",
        "Produção de hormônios",
        "Digestão de alimentos",
      ],
      correct: 1,
      explanation: "Respiração celular é o processo bioquímico que libera energia da glicose para a célula.",
      difficulty: 2,
    },
    {
      question: "Qual planeta é conhecido como o 'Gigante Gasoso'?",
      options: ["Marte", "Vênus", "Mercúrio", "Júpiter", "Urano"],
      correct: 3,
      explanation: "Júpiter é o maior planeta e é composto principalmente por gases.",
      difficulty: 1,
    },
    {
      question: "Qual a função do rim?",
      options: [
        "Bombear sangue",
        "Produzir saliva",
        "Filtrar o sangue e produzir urina",
        "Armazenar alimento",
        "Digerir gorduras",
      ],
      correct: 2,
      explanation: "Os rins filtram o sangue, removendo resíduos e produzindo urina.",
      difficulty: 1,
    },
    {
      question: "O que é a fotossíntese?",
      options: [
        "Processo de respiração das células",
        "Processo onde as plantas produzem seu alimento usando luz solar",
        "Degradação de matéria orgânica",
        "Liberação de oxigênio pelas plantas",
        "Absorção de nutrientes do solo",
      ],
      correct: 1,
      explanation:
        "Fotossíntese é o processo pelo qual as plantas convertem luz solar, água e dióxido de carbono em glicose e oxigênio.",
      difficulty: 1,
    },
    {
      question: "Quem foi o cientista que formulou as leis do movimento?",
      options: ["Albert Einstein", "Galileu Galilei", "Nikola Tesla", "Isaac Newton", "Marie Curie"],
      correct: 3,
      explanation: "Isaac Newton formulou as três leis do movimento.",
      difficulty: 2,
    },
    {
      question: "Qual a fórmula química do oxigênio molecular?",
      options: ["O", "O₂", "O₃", "H₂O", "CO₂"],
      correct: 1,
      explanation: "O oxigênio molecular, que respiramos, tem a fórmula O₂.",
      difficulty: 1,
    },
    {
      question: "O que é a mutação genética?",
      options: [
        "A transferência de genes entre organismos",
        "Uma mudança permanente no DNA",
        "A reprodução assexuada",
        "A recombinação de genes",
        "A seleção natural",
      ],
      correct: 1,
      explanation: "Mutação genética é qualquer alteração na sequência do DNA de um organismo.",
      difficulty: 2,
    },
    {
      question: "Qual a unidade de medida do tempo?",
      options: ["Metro (m)", "Quilograma (kg)", "Segundo (s)", "Ampère (A)", "Volt (V)"],
      correct: 2,
      explanation: "A unidade padrão de tempo no SI é o segundo (s).",
      difficulty: 1,
    },
    {
      question: "Quem foi o poeta autor de 'Os Lusíadas'?",
      options: [
        "Fernando Pessoa",
        "Luís de Camões",
        "Carlos Drummond de Andrade",
        "Cecília Meireles",
        "Gregório de Matos",
      ],
      correct: 1,
      explanation: "Luís de Camões é o autor da grande epopeia portuguesa 'Os Lusíadas'.",
      difficulty: 2,
    },
    {
      question: "O que é a Ley de Boyle?",
      options: [
        "Relação entre pressão e volume de um gás a temperatura constante",
        "Lei da conservação da energia",
        "Lei da gravitação",
        "Lei de Ohm",
        "Lei da inércia",
      ],
      correct: 0,
      explanation:
        "A Lei de Boyle afirma que, para uma quantidade fixa de gás a temperatura constante, a pressão é inversamente proporcional ao volume.",
      difficulty: 3,
    },
    {
      question: "Qual o nome da estrutura que transporta informações no sistema nervoso?",
      options: ["Vasos sanguíneos", "Células musculares", "Neurônios", "Glóbulos vermelhos", "Placas tectônicas"],
      correct: 2,
      explanation: "Os neurônios são as células nervosas responsáveis pela transmissão de impulsos nervosos.",
      difficulty: 1,
    },
    {
      question: "Qual a principal função da hemoglobina?",
      options: [
        "Produzir energia",
        "Transportar oxigênio no sangue",
        "Eliminar toxinas",
        "Digerir alimentos",
        "Construir ossos",
      ],
      correct: 1,
      explanation:
        "A hemoglobina, presente nos glóbulos vermelhos, é responsável por transportar o oxigênio dos pulmões para os tecidos do corpo.",
      difficulty: 2,
    },
    {
      question: "O que é a sublimação?",
      options: [
        "Passagem do estado líquido para gasoso",
        "Passagem do estado gasoso para sólido",
        "Passagem do estado sólido diretamente para gasoso",
        "Passagem do estado gasoso para líquido",
        "Passagem do estado sólido para líquido",
      ],
      correct: 2,
      explanation:
        "Sublimação é a transição direta de uma substância do estado sólido para o gasoso, sem passar pelo estado líquido.",
      difficulty: 3,
    },
    {
      question: "Qual a capital da Espanha?",
      options: ["Barcelona", "Valência", "Madri", "Sevilha", "Bilbao"],
      correct: 2,
      explanation: "Madri é a capital da Espanha.",
      difficulty: 1,
    },
    {
      question: "Quem foi o físico que desenvolveu a teoria quântica?",
      options: ["Albert Einstein", "Isaac Newton", "Niels Bohr", "Max Planck", "Richard Feynman"],
      correct: 3,
      explanation: "Max Planck é considerado o pai da teoria quântica.",
      difficulty: 3,
    },
    {
      question: "O que é a digestão?",
      options: [
        "Processo de respiração celular",
        "Processo de eliminação de resíduos",
        "Processo de quebra de alimentos em moléculas menores para absorção",
        "Transporte de oxigênio",
        "Produção de hormônios",
      ],
      correct: 2,
      explanation:
        "A digestão é o processo de decomposição dos alimentos em nutrientes que podem ser absorvidos pelo corpo.",
      difficulty: 1,
    },
    {
      question: "Qual a unidade de medida da massa?",
      options: ["Metro (m)", "Litro (L)", "Segundo (s)", "Quilograma (kg)", "Newton (N)"],
      correct: 3,
      explanation: "A unidade padrão de massa no SI é o quilograma (kg).",
      difficulty: 1,
    },
  ],
}

function showLogin() {
  document.getElementById("registerForm").style.display = "none"
  document.getElementById("loginForm").style.display = "flex"
}

function showRegister() {
  document.getElementById("loginForm").style.display = "none"
  document.getElementById("registerForm").style.display = "flex"
}

function handleLogin() {
  const email = document.getElementById("loginEmail").value
  const password = document.getElementById("loginPassword").value

  if (!email || !password) {
    alert("Por favor, preencha todos os campos!")
    return
  }

  // Simulate authentication
  const savedUser = localStorage.getItem("brainArenaUser")
  if (savedUser) {
    const user = JSON.parse(savedUser)
    if (user.email === email && user.password === password) {
      gameState.user = user
      gameState.isPremium = user.isPremium || false
      loadUserProgress()
      showHomePage()
    } else {
      alert("Email ou senha incorretos!")
    }
  } else {
    alert("Usuário não encontrado! Por favor, cadastre-se.")
  }
}

function handleRegister() {
  const name = document.getElementById("registerName").value
  const email = document.getElementById("registerEmail").value
  const password = document.getElementById("registerPassword").value

  if (!name || !email || !password) {
    alert("Por favor, preencha todos os campos!")
    return
  }

  if (password.length < 6) {
    alert("A senha deve ter no mínimo 6 caracteres!")
    return
  }

  // Save user
  const user = {
    name,
    email,
    password,
    isPremium: false,
    createdAt: new Date().toISOString(),
  }

  localStorage.setItem("brainArenaUser", JSON.stringify(user))
  gameState.user = user

  alert("Cadastro realizado com sucesso!")
  showHomePage()
}

function handleLogout() {
  if (confirm("Tem certeza que deseja sair?")) {
    saveUserProgress()
    gameState.user = null
    document.getElementById("dashboardPage").classList.remove("active")
    document.getElementById("loginPage").classList.add("active")
  }
}

function showHomePage() {
  document.getElementById("loginPage").classList.remove("active")
  document.getElementById("homePage").classList.add("active")
  if (gameState.user) {
    document.getElementById("userName").textContent = gameState.user.name
  }
}

function loseLife() {
  if (gameState.isPremium) {
    return true // Premium users have unlimited lives
  }

  gameState.lives--
  updateLivesDisplay()

  if (gameState.lives <= 0) {
    showNoLivesModal()
    return false
  }
  return true
}

function updateLivesDisplay() {
  document.getElementById("livesCount").textContent = gameState.lives
}

function showNoLivesModal() {
  document.getElementById("noLivesModal").classList.add("active")
  startLifeTimer()
}

function startLifeTimer() {
  let timeRemaining = 30 * 60 // 30 minutes in seconds

  gameState.lifeTimerInterval = setInterval(() => {
    timeRemaining--
    const minutes = Math.floor(timeRemaining / 60)
    const seconds = timeRemaining % 60
    document.getElementById("lifeTimer").textContent = `${minutes}:${seconds.toString().padStart(2, "0")}`

    if (timeRemaining <= 0) {
      clearInterval(gameState.lifeTimerInterval)
      gameState.lives = Math.min(gameState.lives + 1, gameState.maxLives)
      updateLivesDisplay()
      closeNoLivesModal()
    }
  }, 1000)
}

function closeNoLivesModal() {
  document.getElementById("noLivesModal").classList.remove("active")
  if (gameState.lifeTimerInterval) {
    clearInterval(gameState.lifeTimerInterval)
  }
}

function showPayment() {
  closeNoLivesModal()
  document.getElementById("paymentModal").classList.add("active")
}

function closePayment() {
  document.getElementById("paymentModal").classList.remove("active")
}

function copyPixKey() {
  const pixKey = document.getElementById("pixKey").textContent
  navigator.clipboard.writeText(pixKey).then(() => {
    alert("Chave PIX copiada! Cole no seu app de pagamento.")
  })
}

function confirmPayment() {
  alert(
    "Obrigado! Após a confirmação do pagamento, você receberá o acesso Premium por email. Nossa equipe verificará seu comprovante em até 24 horas.",
  )
  closePayment()
}

function saveUserProgress() {
  if (!gameState.user) return

  const progress = {
    lives: gameState.lives,
    xp: gameState.xp,
    level: gameState.level,
    streak: gameState.streak,
    isPremium: gameState.isPremium,
    arenaProgress: gameState.arenaProgress,
  }

  localStorage.setItem(`progress_${gameState.user.email}`, JSON.stringify(progress))
}

function loadUserProgress() {
  if (!gameState.user) return

  const savedProgress = localStorage.getItem(`progress_${gameState.user.email}`)
  if (savedProgress) {
    const progress = JSON.parse(savedProgress)
    gameState.lives = progress.lives || 5
    gameState.xp = progress.xp || 0
    gameState.level = progress.level || 1
    gameState.streak = progress.streak || 0
    gameState.isPremium = progress.isPremium || false
    gameState.arenaProgress = progress.arenaProgress || {
      linguagens: 0,
      humanas: 0,
      natureza: 0,
      matematica: 0,
    }

    updateUI()
  }
}

function updateUI() {
  document.getElementById("livesCount").textContent = gameState.lives
  document.getElementById("xpCount").textContent = gameState.xp
  document.getElementById("userLevel").textContent = gameState.level
  document.getElementById("streakCount").textContent = gameState.streak
  document.getElementById("userName").textContent = gameState.user.name

  Object.keys(gameState.arenaProgress).forEach((arena) => {
    const element = document.getElementById(`${arena}Progress`)
    if (element) {
      element.textContent = `${gameState.arenaProgress[arena]}/50`
    }
  })

  // Update progress bar
  const xpForLevel = gameState.level * 100
  const xpProgress = (gameState.xp % 100) / 100
  document.getElementById("progressFill").style.width = `${xpProgress * 100}%`
}

// Navigation Functions
function showDiagnostico() {
  document.getElementById("homePage").classList.remove("active")
  document.getElementById("diagnosticoPage").classList.add("active")
}

function startDiagnostic() {
  gameState.currentArena = "diagnostico"
  gameState.currentQuestion = 0
  gameState.correctAnswers = 0
  gameState.questionsAnswered = 0
  startArena()
}

function selectArena(arena) {
  if (!gameState.isPremium && gameState.lives <= 0) {
    showNoLivesModal()
    return
  }

  gameState.currentArena = arena
  gameState.currentQuestion = 0
  gameState.correctAnswers = 0
  // gameState.questionsAnswered = 0 // This was removed to keep previous progress

  if (arena === "simulado") {
    // Misturar questões de todas as áreas
    alert("Simulado completo com 40 questões! (Disponível na versão PRO)")
    return
  }

  startArena()
}

function startArena() {
  document.getElementById("dashboardPage").classList.remove("active")
  document.getElementById("diagnosticoPage").classList.remove("active")
  document.getElementById("arenaPage").classList.add("active")

  const arenaNames = {
    linguagens: "Linguagens",
    humanas: "Ciências Humanas",
    natureza: "Ciências da Natureza",
    matematica: "Matemática",
    diagnostico: "Diagnóstico Inicial",
  }

  document.getElementById("arenaTitle").textContent = arenaNames[gameState.currentArena]
  document.getElementById("totalQuestions").textContent = questionBank[gameState.currentArena].length

  gameState.startTime = Date.now()
  startTimer()
  loadQuestion()
}

function startTimer() {
  gameState.timerInterval = setInterval(() => {
    const elapsed = Math.floor((Date.now() - gameState.startTime) / 1000)
    const minutes = Math.floor(elapsed / 60)
    const seconds = elapsed % 60
    document.getElementById("timer").textContent =
      `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
  }, 1000)
}

function loadQuestion() {
  const questions = questionBank[gameState.currentArena]
  const question = questions[gameState.currentQuestion]

  document.getElementById("currentQuestion").textContent = gameState.currentQuestion + 1
  document.getElementById("questionNum").textContent = gameState.currentQuestion + 1
  document.getElementById("questionText").textContent = question.question

  const optionsContainer = document.getElementById("optionsContainer")
  optionsContainer.innerHTML = ""

  question.options.forEach((option, index) => {
    const optionDiv = document.createElement("div")
    optionDiv.className = "option"
    optionDiv.textContent = option
    optionDiv.onclick = () => selectOption(index, optionDiv)
    optionsContainer.appendChild(optionDiv)
  })

  gameState.selectedAnswer = null
  document.getElementById("submitButton").disabled = true
}

function selectOption(index, element) {
  // Remove seleção anterior
  document.querySelectorAll(".option").forEach((opt) => {
    opt.classList.remove("selected")
  })

  element.classList.add("selected")
  gameState.selectedAnswer = index
  document.getElementById("submitButton").disabled = false
}

function checkAnswer() {
  if (gameState.selectedAnswer === null) {
    alert("Por favor, selecione uma resposta!")
    return
  }

  const question = questionBank[gameState.currentArena][gameState.currentQuestion]
  const isCorrect = gameState.selectedAnswer === question.correct

  // Show feedback
  const options = document.querySelectorAll(".option")
  options[question.correct].classList.add("correct")

  if (!isCorrect) {
    options[gameState.selectedAnswer].classList.add("incorrect")
    if (!loseLife()) {
      // No more lives
      setTimeout(() => {
        backToDashboard()
      }, 2000)
      return
    }
  }

  if (isCorrect) {
    gameState.correctAnswers++
    gameState.consecutiveCorrect++

    if (gameState.currentArena !== "diagnostico") {
      gameState.arenaProgress[gameState.currentArena]++
    }

    // Award XP
    const xpGain = question.difficulty ? question.difficulty * 10 : 10
    gameState.xp += xpGain

    // Level up check
    if (gameState.xp >= gameState.level * 100) {
      gameState.level++
      alert(`Parabéns! Você subiu para o nível ${gameState.level}!`)
    }

    document.getElementById("xpCount").textContent = gameState.xp
    document.getElementById("userLevel").textContent = gameState.level
    document.getElementById("xpGain").textContent = `+${xpGain} XP` // This was likely intended for the modal

    showFeedback(true, question.explanation)
  } else {
    gameState.consecutiveCorrect = 0
    showFeedback(false, question.explanation)
  }

  gameState.questionsAnswered++
  updateMissions()
  saveUserProgress() // Auto-save progress
}

function showFeedback(isCorrect, explanation) {
  const modal = document.getElementById("feedbackModal")
  const icon = document.getElementById("feedbackIcon")
  const title = document.getElementById("feedbackTitle")
  const text = document.getElementById("feedbackText")
  const xpDisplay = document.getElementById("xpGain") // Element to show XP gain

  if (isCorrect) {
    icon.textContent = "🎉"
    title.textContent = "Excelente!"
    title.style.color = "#10B981"
    // xpDisplay.textContent = `+${xpGained} XP` // xpGained is not passed here, assuming it should be calculated or passed
    xpDisplay.style.display = "inline-block"

    const messages = [
      "Boa estratégia!",
      "Você está evoluindo!",
      "Incrível! Continue assim!",
      "Perfeito! Você domina este tema!",
    ]
    text.textContent = messages[Math.floor(Math.random() * messages.length)] + "\n\n" + explanation
  } else {
    icon.textContent = "💪"
    title.textContent = "Continue tentando!"
    title.style.color = "#FFB703"
    xpDisplay.style.display = "none" // Hide XP gain for incorrect answers
    text.textContent = "Não desista! Todo erro é uma oportunidade de aprender.\n\n" + explanation
  }

  modal.classList.add("active")
}

function nextQuestion() {
  document.getElementById("feedbackModal").classList.remove("active")

  gameState.currentQuestion++

  if (gameState.currentQuestion >= questionBank[gameState.currentArena].length) {
    finishArena()
  } else {
    loadQuestion()
  }
}

function finishArena() {
  clearInterval(gameState.timerInterval)

  const percentage = Math.round((gameState.correctAnswers / gameState.questionsAnswered) * 100)

  let message = ""
  if (percentage >= 80) {
    message = "🏆 Excelente desempenho! Você é um mestre!"
    gameState.streak++
  } else if (percentage >= 60) {
    message = "👏 Bom trabalho! Continue praticando!"
    gameState.streak++
  } else {
    message = "💪 Continue estudando! Você vai melhorar!"
  }

  alert(
    `Arena Concluída!\n\nAcertos: ${gameState.correctAnswers}/${gameState.questionsAnswered}\nDesempenho: ${percentage}%\n\n${message}`,
  )

  backToDashboard()
}

function updateMissions() {
  document.querySelector("#mission1 .mission-progress").textContent = `${gameState.questionsAnswered}/15`

  document.querySelector("#mission2 .mission-progress").textContent = `${Math.min(gameState.consecutiveCorrect, 5)}/5`
}

// Removed redundant updateUI call from checkAnswer and added one to backToDashboard
// function updateUI() { // This function was updated in the changes section
//   document.getElementById("xpCount").textContent = gameState.xp
//   document.getElementById("rankingXP").textContent = gameState.xp
//   document.getElementById("streakCount").textContent = gameState.streak

//   // Atualiza nível
//   const newLevel = Math.floor(gameState.xp / 500) + 1
//   gameState.level = newLevel
//   document.getElementById("userLevel").textContent = newLevel

//   // Atualiza barra de progresso
//   const progressToNextLevel = ((gameState.xp % 500) / 500) * 100
//   document.getElementById("progressFill").style.width = progressToNextLevel + "%"
// }

function backToDashboard() {
  saveUserProgress() // Save when returning to dashboard
  clearInterval(gameState.timerInterval)
  document.getElementById("arenaPage").classList.remove("active")
  document.getElementById("dashboardPage").classList.add("active")
  updateUI() // Refresh UI with latest data
}

function showRanking() {
  document.getElementById("dashboardPage").classList.remove("active")
  document.getElementById("rankingPage").classList.add("active")
}

window.addEventListener("load", () => {
  const savedUser = localStorage.getItem("brainArenaUser")
  if (savedUser) {
    // Auto-login if user exists
    gameState.user = JSON.parse(savedUser)
    loadUserProgress()
    // Keep on login page but could auto-redirect
  }
})
