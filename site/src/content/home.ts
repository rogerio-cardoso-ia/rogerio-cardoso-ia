// Copy for the home sections below the entry chat: newsletter, skills, articles, lab and roadmap.
// Site copy is Brazilian Portuguese. No personal identity: the site is kept by volunteer contributors.

export const newsletterCopy = {
  title: "Um e-mail curto quando sair coisa nova.",
  text: "Artigos, skills e simulações novas. Sem spam, sem rastreamento.",
  label: "Seu e-mail",
  placeholder: "voce@exemplo.com",
  send: "Quero receber",
  sending: "Enviando...",
  done: "Pronto, você está na lista. Até o próximo.",
  invalid: "Esse e-mail parece errado. Confira e tente de novo.",
  tooMany: "Muitas tentativas seguidas. Tente de novo daqui a uma hora.",
  failed: "Não deu para inscrever agora. Tente de novo em instantes.",
  privacy: "Guardamos só o seu e-mail, usamos só para esta lista e apagamos quando você pedir pela página Contribuir.",
};

export const skillsCopy = {
  eyebrow: "Skills",
  title: "Skills para o seu agente de IA",
  text: "Arquivos SKILL.md simples, em inglês, que funcionam no Claude, no Cursor e em qualquer agente que leia skills. O agente responde no idioma em que você escrever. Copie o pedido de instalação, cole no seu agente e ele faz o resto.",
  copyInstall: "Copiar pedido de instalação",
  copied: "Copiado. Cole no seu agente.",
  open: "Ver o SKILL.md",
  // Portuguese card text. The SKILL.md files themselves are in English.
  summaries: {
    "discovery-grill":
      "Use antes de construir uma funcionalidade, produto ou ferramenta interna nova. Questiona a ideia com perguntas anti-viés sobre o problema, os dados, o custo, a segurança e como medir, e escreve um resumo de decisão de uma página.",
    "flow-quiz":
      "Use quando quiser checar se entende de verdade um fluxo de sistema (chamada de API, fila de eventos, saga, pipeline de deploy). Faz um quiz socrático, uma pergunta por vez, e fecha com um relatório curto do que falta.",
    "legacy-map":
      "Use quando descrever um sistema legado (jobs em lote, monólito, VB, Java ou .NET antigos, arquivos trocados de madrugada) e quiser planejar a versão moderna. Liga cada peça ao padrão moderno e propõe um caminho de migração seguro.",
    lesson:
      "Use quando quiser aprender ou revisar um conceito técnico ou de produto. Ensina em forma de aula curta, ancorada no seu próprio sistema, com um diagrama e uma checagem no fim.",
  } as Record<string, string>,
  // Credit for skills inspired by open source skills from other authors.
  credits: {
    "discovery-grill": {
      before: "Inspirada no ",
      name: "grill-me, de Matt Pocock",
      href: "https://github.com/mattpocock/skills",
      after: ". Esta versão é focada em produto e termina num resumo de decisão.",
    },
  } as Record<string, { before: string; name: string; href: string; after: string }>,
  // Open source skills from other authors that the owner uses and recommends.
  market: {
    title: "Skills de mercado que eu uso",
    text: "Skills abertas de outros autores que uso nos meus projetos pessoais.",
    copy: "Copiar comando",
    copied: "Copiado",
    items: [
      {
        name: "grill-me",
        author: "Matt Pocock",
        href: "https://github.com/mattpocock/skills",
        text: "O agente te entrevista sem parar sobre um plano ou ideia, um ramo de decisão por vez, até vocês dois entenderem a mesma coisa. Serve para qualquer assunto, não só código.",
        install: "npx skills@latest add mattpocock/skills --skill=grill-me --skill=grilling",
        note: "Instala também a /grilling, que a grill-me usa por baixo.",
      },
    ],
  },
  // {list} is replaced by one skill URL per line.
  install:
    "Instale estas skills de agente. Para cada URL, baixe o arquivo e salve como <sua pasta de skills>/<nome>/SKILL.md, sem mudar o conteúdo:\n{list}\nDepois me diga quais comandos ficaram disponíveis.",
};

export const contextCopy = {
  eyebrow: "Artigos",
  title: "Leia, ou entregue para o seu agente",
  text: "Cada artigo tem uma versão em Markdown puro. Copie o contexto, cole no seu agente e peça para ele explicar a ideia com o seu próprio sistema, ou para te testar.",
  copy: "Copiar contexto",
  copied: "Copiado",
  minRead: "min de leitura",
  all: "Ver todos os artigos →",
  // {url} is replaced by the article's /context/<slug>.md address.
  prompt:
    "Leia {url} e use como contexto. Depois explique a ideia com um exemplo do sistema em que eu trabalho (me pergunte sobre ele antes) e termine com 3 perguntas para ver se eu entendi. Não dê as respostas antes de eu tentar.",
};

export const labCopy = {
  eyebrow: "Laboratório",
  title: "Simulações e experimentos na prática",
  text: "Clique e veja como sistemas de verdade se comportam, quebre de propósito e veja o que aguenta. Experimentos ainda em andamento estão marcados.",
  live: "No ar",
  soon: "Em andamento",
};

// href points to a page on this site; items without href are experiments still in progress.
export const labItems: { title: string; text: string; tags: string[]; href?: string; cta?: string }[] = [
  {
    title: "Um clique, do começo ao fim",
    text: "Acompanhe um clique em Finalizar compra passando por DNS, CDN, load balancer, pods, BFF, serviços e fila de eventos. Troque o cenário para ver o que falha e como cada peça segura.",
    tags: ["Simulação", "Arquitetura"],
    href: "/ecossistema/",
    cta: "Abrir a simulação",
  },
  {
    title: "Virada com Strangler Fig",
    text: "Coloque uma fachada na frente do legado e passe rotas para o sistema novo, com caminho de volta em cada passo.",
    tags: ["Simulação", "Legado"],
    href: "/artigos/strangler-fig/",
    cta: "Testar",
  },
  {
    title: "Saga sob falha",
    text: "Uma compra distribuída em que um passo falha no meio, e as compensações que desfazem o resto.",
    tags: ["Simulação", "Eventos"],
    href: "/artigos/saga-pattern/",
    cta: "Testar",
  },
  {
    title: "Outbox, sem perder evento",
    text: "Grave o dado e o evento na mesma transação e veja o publicador entregar mesmo depois de uma queda.",
    tags: ["Simulação", "Eventos"],
    href: "/artigos/outbox-pattern/",
    cta: "Testar",
  },
  {
    title: "De mensagens a pedidos",
    text: "Um assistente de chat que transforma mensagens de clientes em pedidos organizados para o comércio local, usando o histórico para entender pedidos vagos.",
    tags: ["IA", "Chatbot"],
  },
];

export const roadmapCopy = {
  eyebrow: "Roadmap",
  title: "Do legado à IA, em sete perguntas",
  text: "Para quem sabe como os sistemas funcionavam e quer se atualizar sem começar do zero. Cada etapa responde uma pergunta; cada tópico é uma leitura curta.",
  soon: "em breve",
  cta: "Montar meu módulo",
  full: "Ver o ciclo completo →",
};
