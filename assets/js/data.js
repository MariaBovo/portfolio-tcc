/* =========================================================
   Conteúdo do portfólio — edite AQUI os textos.
   O layout (index.html) e a lógica (main.js) leem deste arquivo.

   Marcação permitida nos textos: **negrito**.
   Blocos de texto (campo `blocks`):
     { type: "p",       text: "..." }        parágrafo
     { type: "list",    items: ["...", ...] } lista
     { type: "learned", text: "..." }        caixa "O que aprendi"
   ========================================================= */

window.PO_DATA = {
  profile: {
    name: "Maria Eduarda Bovo de Souza",
    shortName: "Maria Eduarda",
    // no hero: o nome (shortName) é o título, em letras pixel
    greeting: "Maria Eduarda",
    status: "Aberta a oportunidades em IA & Dados",
    opening: "Esta é a história de como saí da linha de produção e cheguei à Inteligência Artificial.",
    // ação principal do site: contato; secundária: projetos
    cta: "Vamos conversar", // abre o LinkedIn (profile.links.linkedin) numa nova aba
    ctaSecondary: "Ver projetos",
    ctaSecondaryHref: "#projetos",
    // informações essenciais do hero (cada uma com um ícone pixel de assets/js/pixelart.js)
    essentials: [
      { icon: "cap", text: "FATEC Rio Claro" },
      { icon: "chip", text: "IA" },
      { icon: "flag", text: "Aberta a novos desafios" },
    ],
    footer: "TCC · FATEC Rio Claro",
    // Avatar em pixel art (desenhado em assets/js/pixelart.js)
    avatarLabel: "Player 1",
    avatarAlt: "Avatar em pixel art: uma garota de olhos verdes, cabelo castanho-claro longo e moletom ciano",
    // ano de entrada na FATEC
    entryYear: "2025",
    // Links vazios ("") ficam OCULTOS no site até serem preenchidos.
    links: {
      linkedin: "https://www.linkedin.com/in/mariaeduardabovo/",
      github: "https://github.com/MariaBovo",
      email: "", // TODO: informar e-mail
    },
  },

  // Rótulos fixos da interface
  ui: {
    nav: [
      { href: "#top", label: "Início" },
      { href: "#rev1", label: "Fases" },
      { href: "#projetos", label: "Projetos" },
      { href: "#antes-depois", label: "Status" },
      { href: "#rev4", label: "Contato" },
    ],
    talkCta: "Vamos conversar",
    progressLabel: "Progresso da história",
    progressStart: "Início",
    projectsTitle: "Projetos",
    learned: "O que aprendi",
    repo: "ver repositório",
    readMore: "Ler mais",
    readLess: "Ler menos",
    learningLabel: "Aprendizado",
    roleLabel: "Meu papel",
    photoShow: "Ver foto",
    youAreHere: "Você está aqui",
    levelLocked: "Bloqueada",
    levelOpen: "Em definição",
    levelsLabel: "Mapa das próximas fases",
    photoHide: "Esconder foto",
    // nota abaixo do título "Projetos" (Fase 2)
    projectsNote: "Todos os projetos foram feitos em grupo e são protótipos acadêmicos, ainda sem uso real. Em “Meu papel”, conto só a parte que eu fiz; o restante foi feito pelos colegas.",
    // CTA de contato repetido, de forma discreta, no fim da trajetória e na Fase 4
    contactNudge: "Vamos conversar",
    turningPoint: "a virada",
    bridgeLabel: "Linha que une os projetos",
    contactLabels: { linkedin: "LinkedIn", github: "GitHub", email: "E-mail" },
  },

  // Fases (capítulos) em ordem cronológica. `phase` + `period` formam o rótulo "FASE 1 · ANTES DA FACULDADE".
  chapters: [
    {
      id: "rev1",
      phase: "Fase 1",
      name: "A fábrica",
      period: "Antes da faculdade",
      blocks: [
        { type: "p", text: "Minha história começa no chão de fábrica. Como aprendiz industrial no setor de qualidade da Termotécnica, eu conferia peças, seguia padrões e aprendia que todo detalhe importa. Era um bom trabalho, mas algo me dizia que aquele ainda não era o meu lugar." },
        { type: "p", text: "A história das revoluções industriais sempre me fascinou: o vapor, a eletricidade, a automação. E, bem diante de mim, a quarta revolução já estava acontecendo." },
        { type: "p", text: "Quando uma FATEC abriu as portas na minha cidade, decidi arriscar. Eu não tinha nenhuma bagagem em tecnologia; do computador, conhecia apenas o Ctrl+C e o Ctrl+V. Ainda assim, passei no vestibular. E entrei com uma única certeza: eu queria entender como tudo aquilo funcionava." },
      ],
      tags: ["qualidade", "padronização", "processos"],
    },
    {
      id: "rev2",
      phase: "Fase 2",
      name: "A faculdade",
      period: "1º ao 4º semestre",
      blocks: [
        { type: "p", text: "Os primeiros semestres foram um choque. Aprender a programar do zero já seria desafio suficiente, mas a faculdade também exigia trabalhar em equipe, com Scrum, sprints e prazos de entrega." },
      ],
      tags: ["scrum", "trabalho em equipe", "gestão de projetos"],
      // Projetos, cada um no seu semestre.
      semesters: [
        {
          id: "sentinela",
          photos: [
            { src: "assets/img/evidencias/sentinela-esp32.jpg", alt: "Protoboard com a placa ESP32, o sensor de gases MQ-135 e o sensor de temperatura e umidade DHT11 ligados por fios coloridos", caption: "Montagem do protótipo: ESP32 com o sensor de gases MQ-135 e o sensor de temperatura e umidade DHT11." },
          ],
          semester: "1º semestre",
          name: "Sentinela Verde",
          icon: "leaf",
          category: "Meio ambiente · IoT e IA",
          // resumo = as duas primeiras frases do texto completo
          summary: "O primeiro projeto nasceu olhando para a minha própria cidade. Com um ESP32 e sensores de temperatura, umidade e gases, passamos a medir o ar de Rio Claro e a cruzar essas leituras com dados públicos de poluição.",
          learning: "Pela primeira vez, vi o caminho completo funcionar, do sensor à previsão, ainda como protótipo.",
          role: "ajudei na escolha do tema e na montagem do ESP32 e dos sensores; dei continuidade ao painel em Flet criado por um colega, acrescentando a consulta à API WAQI por cidade, a atualização em tempo real, as recomendações de saúde e a correção do gráfico de previsão; ajudei nos slides e na documentação.",
          blocks: [
            { type: "p", text: "O primeiro projeto nasceu olhando para a minha própria cidade. Com um ESP32 e sensores de temperatura, umidade e gases, passamos a medir o ar de Rio Claro e a cruzar essas leituras com dados públicos de poluição. Uma árvore de decisão classificava a qualidade do ar, e um modelo Holt-Winters projetava as 24 horas seguintes." },
            { type: "p", text: "É um protótipo acadêmico, rodando localmente, com leituras reais do ESP32 e da API WAQI e um gerador de dados simulados para testar sem o hardware. Os sensores não passaram por calibração, e os modelos não tiveram métricas de desempenho registradas. Os próximos passos seriam calibrar os sensores, medir a precisão dos modelos e levar o painel para a web." },
            { type: "p", text: "Pela primeira vez, vi o caminho completo funcionar, do sensor à previsão, ainda como protótipo." },
          ],
          tags: ["ESP32", "MQTT", "scikit-learn", "statsmodels", "Flet"],
          repo: "https://github.com/nicolassilv04/SentinelaAI",
        },
        {
          id: "smith",
          photoButton: "Ver código",
          photoButtonHide: "Esconder código",
          photos: [
            { src: "assets/img/evidencias/smithai-regras.jpg", alt: "Trecho de código Python com os limites de atenção e críticos de consumo, temperatura e vibração da máquina CAF-98", caption: "Trecho do código com os limites de atenção e críticos da máquina CAF-98, definidos a partir da pesquisa das máquinas." },
          ],
          semester: "2º semestre",
          name: "SmithAI",
          icon: "gear",
          category: "Indústria · LLMs",
          summary: "O SmithAI simula sensores de quatro máquinas industriais. Dois agentes de IA, com um modelo de linguagem rodando localmente, verificam as leituras, registram alertas e escrevem um diagnóstico.",
          learning: "Era como voltar à fábrica, agora do outro lado: na qualidade, eu encontrava o defeito depois; aqui, a ideia era enxergá-lo antes.",
          highlight: true, // destaque visual: a virada da história
          role: "pesquisei as máquinas simuladas e os limites de atenção e críticos dos sensores; testei o agente, conferindo no banco se os alertas e os diagnósticos eram registrados; e ajudei na documentação.",
          blocks: [
            { type: "p", text: "O segundo semestre foi o capítulo mais difícil. Problemas pessoais me abalaram a ponto de eu pensar em trancar o curso. Foi o apoio de pessoas próximas que me fez ficar." },
            { type: "p", text: "E foi justamente nesse semestre que surgiu o projeto de que mais gostei. O SmithAI simula sensores de quatro máquinas industriais: dois moedores, um router CNC e um torno. Dois agentes usam o modelo Qwen3, rodando localmente pelo LM Studio: o de monitoramento consulta o MariaDB e registra um alerta quando um sensor passa do limite crítico, e o orquestrador escreve um diagnóstico com causa provável e ações corretivas. Uma API em FastAPI expõe sensores, alertas e diagnósticos." },
            { type: "p", text: "É um protótipo local, testado só com dados simulados. Nos testes, o modelo compacto errou com frequência nos diagnósticos, e a versão final ainda tem pendências de integração. Os próximos passos seriam testar com dados de sensores reais e avaliar os diagnósticos com especialistas em manutenção." },
            { type: "p", text: "Era como voltar à fábrica, agora do outro lado: na qualidade, eu encontrava o defeito depois; aqui, a ideia era enxergá-lo antes." },
          ],
          tags: ["Python", "FastAPI", "MariaDB", "Qwen3 (LLM local)", "LM Studio", "agentes de IA"],
          repo: "https://github.com/nicolassilv04/SmithAI",
        },
        {
          id: "pata",
          photos: [
            { src: "assets/img/evidencias/pata-canil.jpg", alt: "Três integrantes da equipe em frente à placa de inauguração do Canil Municipal de Rio Claro", caption: "Eu e colegas da equipe no Canil Municipal de Rio Claro, parceiro do projeto." },
          ],
          semester: "3º semestre",
          name: "Pata",
          icon: "paw",
          category: "Gestão pública · ML",
          summary: "No terceiro semestre, a tecnologia foi parar no canil municipal. O Pata foi feito para um stakeholder real, o Canil Municipal de Rio Claro.",
          learning: "O projeto me mostrou a importância de ouvir o usuário antes de desenvolver: a funcionalidade de IA nasceu de uma necessidade relatada pela equipe do canil.",
          role: "conversei com o canil para entender a rotina e levantar os requisitos; escrevi a maior parte do PRD e do documento de sprint review; e fiz o protótipo inicial, em Python, da tela de cadastro de animais, depois substituído pelas telas em PHP.",
          blocks: [
            { type: "p", text: "No terceiro semestre, a tecnologia foi parar no canil municipal. O Pata reúne fichas de atendimento, animais em quarentena e adotados, controle de estoque e um painel com o fluxo dos animais. A inteligência artificial entra na gestão do dia a dia: um modelo de regressão Ridge prevê o consumo de ração, vacinas e água sanitária, e avisa quando algum item está perto de acabar." },
            { type: "p", text: "Como o canil não tinha registros digitais, o modelo foi treinado com 420 dias de dados sintéticos. Nos 30 dias de teste, errou em média 1,95 kg de ração e 0,59 L de água sanitária por dia; para as vacinas, de uso concentrado em campanhas, o desempenho foi fraco. O sistema é um protótipo e ainda não foi implantado no canil. Os próximos passos seriam implantá-lo, acumular dados reais e reavaliar o modelo com eles." },
          ],
          tags: ["PHP", "Python", "SQLite", "scikit-learn", "Docker"],
          repo: "https://github.com/MariaBovo/PataConnect",
        },
        {
          id: "agro",
          semester: "4º semestre",
          icon: "sprout",
          category: "Agro · Dados",
          summary: "No quarto semestre, os dados foram para o campo. O STS é um painel de agricultura de precisão que mostra talhões, clima e a umidade do solo, com alertas como o de estresse hídrico.",
          name: "STS",
          fullName: "Sistema de Telemetria de Solo", // aparece em letra menor, logo abaixo do nome
          learning: "Um bom painel depende de dados confiáveis: a interface está pronta, mas o valor real virá da integração com sensores físicos e com a rede neural.",
          role: "auxiliei o colega responsável pelo front-end, acompanhando a construção das telas, testando a navegação e sugerindo ajustes; e fiz os slides da apresentação.",
          blocks: [
            { type: "p", text: "No quarto semestre, os dados foram para o campo. O STS é um painel de agricultura de precisão que mostra talhões, clima e a umidade do solo, com alertas como o de estresse hídrico. Tem seis telas, relatórios em PDF e 12 testes automatizados." },
            { type: "p", text: "É um protótipo de interface: usa dados de demonstração, os alertas vêm de limites fixos e a rede neural em C++ ainda não está integrada ao painel. Os próximos passos seriam ler os dados do banco e de sensores físicos e integrar a rede neural aos alertas." },
          ],
          tags: ["Python", "Flet", "SQLite", "relatórios em PDF", "C++ (rede neural, protótipo)"],
          repo: "https://github.com/GabeAlv/Projeto-Agro",
        },
      ],
      bridge: ["ouvir o ambiente", "proteger a máquina", "cuidar dos animais", "cultivar o campo"],
    },
    {
      id: "rev3",
      phase: "Fase 3",
      name: "Agora",
      period: "Último semestre · ago–dez/2026",
      blocks: [
        { type: "p", text: "Hoje, no último semestre, a teoria encontrou o trabalho real. Faço estágio na Business Intelligence Consultoria Contábil, onde uso IA no dia a dia do Departamento Pessoal." },
        { type: "p", text: "E um novo passo já está garantido: fui aprovada no bootcamp da New Rizon, na trilha de Engenharia de IA." },
      ],
      tags: ["IA", "Engenharia de IA"],
    },
    {
      id: "rev4",
      phase: "Fase 4",
      name: "O próximo capítulo",
      period: "Próximas missões",
      blocks: [
        { type: "p", text: "O próximo capítulo ainda está sendo escrito. Não tenho todas as respostas, mas já sei quais são as próximas fases. Clique em cada uma para ver:" },
        {
          type: "levels",
          items: [
            { short: "Faculdade", icon: "cap", when: "Dez/2026", title: "Concluir a faculdade", text: "Terminar o curso de Inteligência Artificial na FATEC Rio Claro e seguir aplicando IA no estágio, no Departamento Pessoal." },
            { short: "Bootcamp", icon: "chip", when: "Próximo passo", title: "Bootcamp da New Rizon", text: "Fazer a trilha de Engenharia de IA para aprofundar a parte técnica e ganhar autonomia para construir projetos do começo ao fim." },
            { short: "Intercâmbio", icon: "flag", when: "Médio prazo", title: "Intercâmbio", text: "Estudar fora para ganhar fluência em outro idioma e conhecer como a tecnologia é usada em outros lugares." },
            { short: "Pós", icon: "star", when: "Em definição", open: true, title: "Pós-graduação", text: "Ainda estou escolhendo a área. Quero usar o bootcamp e o estágio para descobrir o caminho que mais combina comigo dentro de IA e dados." },
          ],
        },
        { type: "p", text: "Busco novos desafios que me tirem da zona de conforto. Se essa história combina com a sua equipe, vamos escrever a próxima página juntos." },
      ],
      tags: ["intercâmbio", "pós-graduação", "engenharia de IA", "dados"],
    },
  ],

  // Tela de "status do personagem" (entre a Fase 3 e a Fase 4)
  beforeAfter: {
    id: "antes-depois",
    title: "Status do personagem",
    levels: ["Nível 1", "Nível atual"],
    columns: ["Quando entrei", "Agora que saio"],
    rows: [
      ["Eu conferia peças no chão de fábrica.", "Hoje estou no último semestre de Inteligência Artificial."],
      ["Do computador, conhecia o Ctrl+C e o Ctrl+V.", "Hoje participo de projetos com Python, APIs, bancos de dados, IoT e LLMs."],
      ["Eu encontrava o defeito depois.", "Hoje tento enxergá-lo antes."],
      ["Pensei em trancar o curso.", "Fiquei, participei de quatro projetos em grupo, consegui um estágio e tenho o bootcamp da New Rizon pela frente."],
      ["Eu via a quarta revolução de fora.", "Hoje faço parte dela."],
    ],
  },
};
