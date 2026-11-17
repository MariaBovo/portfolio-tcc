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
    // TODO: ano de entrada na FATEC (deixe "" enquanto não definido)
    entryYear: "",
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
    // nota abaixo do título "Projetos" (Fase 2)
    projectsNote: "Todos os projetos foram feitos em grupo. Dentro de cada grupo, trabalhei em dupla em uma das frentes, a que aparece em “Meu papel”.",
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
          semester: "1º semestre",
          name: "Sentinela Verde",
          icon: "leaf",
          category: "Meio ambiente · IoT e IA",
          // resumo = as duas primeiras frases do texto completo
          summary: "O primeiro projeto nasceu olhando para a minha própria cidade. Com um ESP32 e sensores de temperatura, umidade e gases, passamos a medir o ar de Rio Claro e a cruzar essas leituras com dados públicos de poluição.",
          learning: "Pela primeira vez, vi o caminho completo funcionar: do sensor à previsão.",
          role: "desenvolvimento do front-end, o painel que exibe os dados, a classificação e as previsões.",
          blocks: [
            { type: "p", text: "O primeiro projeto nasceu olhando para a minha própria cidade. Com um ESP32 e sensores de temperatura, umidade e gases, passamos a medir o ar de Rio Claro e a cruzar essas leituras com dados públicos de poluição. Uma árvore de decisão classificava a qualidade do ar, e um modelo Holt-Winters projetava as 24 horas seguintes." },
            { type: "p", text: "Pela primeira vez, vi o caminho completo funcionar: do sensor à previsão." },
          ],
          tags: ["ESP32", "MQTT", "scikit-learn", "statsmodels", "Flet"],
          repo: "https://github.com/nicolassilv04/SentinelaAI",
        },
        {
          id: "smith",
          semester: "2º semestre",
          name: "SmithAI",
          icon: "gear",
          category: "Indústria · LLMs",
          summary: "O SmithAI simula sensores de máquinas industriais: um modelo de linguagem pequeno (Qwen 0.6b) vigia os dados em busca de anomalias, e um modelo maior (Qwen 4b) escreve o diagnóstico.",
          learning: "Era como voltar à fábrica, agora do outro lado: na qualidade, eu encontrava o defeito depois; aqui, a ideia era enxergá-lo antes.",
          highlight: true, // destaque visual: a virada da história
          role: "configuração dos modelos de linguagem (LLMs) e da integração com o LM Studio.",
          blocks: [
            { type: "p", text: "O segundo semestre foi o capítulo mais difícil. Problemas pessoais me abalaram a ponto de eu pensar em trancar o curso. Foi o apoio de pessoas próximas que me fez ficar." },
            { type: "p", text: "E foi justamente nesse semestre que surgiu o projeto que mais gostei de desenvolver. O SmithAI simula sensores de máquinas industriais: um modelo de linguagem pequeno (Qwen 0.6b) vigia os dados em busca de anomalias, e um modelo maior (Qwen 4b) escreve o diagnóstico. Tudo armazenado em MariaDB e servido por uma API em FastAPI, mesmo rodando apenas no terminal." },
            { type: "p", text: "Era como voltar à fábrica, agora do outro lado: na qualidade, eu encontrava o defeito depois; aqui, a ideia era enxergá-lo antes." },
          ],
          tags: ["Python", "FastAPI", "MariaDB", "Qwen (LLMs locais)", "LM Studio"],
          repo: "https://github.com/nicolassilv04/SmithAI",
        },
        {
          id: "pata",
          semester: "3º semestre",
          name: "Pata",
          icon: "paw",
          category: "Gestão pública · ML",
          summary: "No terceiro semestre, a tecnologia foi parar no canil municipal. O Pata foi feito para um stakeholder real, o Canil Municipal de Rio Claro.",
          // sem frase de aprendizado no texto: a linha "Aprendizado" não aparece
          role: "desenvolvimento do front-end e conversas com os stakeholders do canil para entender as dores da rotina.",
          blocks: [
            { type: "p", text: "No terceiro semestre, a tecnologia foi parar no canil municipal. O Pata reúne fichas de atendimento, animais em quarentena e adotados, controle de estoque e um painel com o fluxo dos animais. A inteligência artificial entra na gestão do dia a dia: um modelo de regressão Ridge prevê o consumo de ração, vacinas e desinfetante, e avisa quando algum item está perto de acabar." },
          ],
          tags: ["PHP", "Python", "PostgreSQL", "scikit-learn", "Docker"],
          repo: "https://github.com/MariaBovo/PataConnect",
        },
        {
          id: "agro",
          semester: "4º semestre",
          icon: "sprout",
          category: "Agro · Dados",
          // o texto completo já é curto: resumo = texto completo (sem botão "Ler mais")
          summary: "No quarto semestre, os dados foram para o campo. O Projeto Agro é um painel de agricultura de precisão que acompanha talhões, clima e a umidade do solo em diferentes profundidades, com alertas como o de estresse hídrico.",
          name: "Projeto Agro", // TODO: nome final do projeto (era "TwinTerra IA" no rascunho antigo)
          role: "desenvolvimento do front-end do painel.",
          blocks: [
            { type: "p", text: "No quarto semestre, os dados foram para o campo. O Projeto Agro é um painel de agricultura de precisão que acompanha talhões, clima e a umidade do solo em diferentes profundidades, com alertas como o de estresse hídrico." },
          ],
          tags: ["Python", "Flet", "SQLite", "Machine Learning"],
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
      period: "Em aberto",
      blocks: [
        { type: "p", text: "O próximo capítulo ainda está em branco, e isso é uma boa notícia. Hoje já trabalho com IA, mas quero ir além: busco novos desafios que me tirem da zona de conforto e me façam crescer com IA e dados." },
        { type: "p", text: "Se essa história combina com a sua equipe, vamos escrever a próxima página juntos." },
      ],
      tags: ["IA aplicada", "dados", "MLOps", "engenharia de IA"],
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
      ["Do computador, conhecia o Ctrl+C e o Ctrl+V.", "Hoje programo em Python e trabalho com APIs, bancos de dados, IoT e LLMs."],
      ["Eu encontrava o defeito depois.", "Hoje tento enxergá-lo antes."],
      ["Pensei em trancar o curso.", "Fiquei, fiz quatro projetos, um estágio e tenho o bootcamp da New Rizon pela frente."],
      ["Eu via a quarta revolução de fora.", "Hoje faço parte dela."],
    ],
  },
};
