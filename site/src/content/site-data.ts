// Raw content (pt-BR). Source of truth for the ecosystem (the trail order) and the /ecossistema page.
// Do not import this file directly: use @/content/registry, which validates it with Zod.
// Privacy rule: no personal data on this site. Nobody's name, photo or employer.

// Public base URL, used by metadata, the sitemap and the feed.
export const siteUrl = (process.env.SITE_URL ?? "https://rogerio-cardoso-ia.rogeriocardososp.workers.dev").replace(/\/$/, "");

// The ecosystem: the product cycle seen by a product engineer (FDE), from the problem to the product running and back.
// Shown on /ecossistema and at the end of each article (previous and next published stop).
// A topic with slug links to that article (the build fails if it does not exist); without slug it shows as "em breve".
export const ecosystem = {
  title: "Do problema ao produto rodando",
  text: "O ciclo de quem constrói produto com IA: cada etapa responde uma pergunta, e cada artigo é uma parada do caminho.",
  stages: [
    {
      id: "descobrir",
      title: "Descobrir",
      question: "Qual problema vale resolver?",
      topics: [
        { title: "Discovery: para que serve, de verdade", slug: "para-que-serve-discovery" },
        { title: "Discovery com IA: de semanas para horas", slug: "discovery-com-ia" },
        { title: "Quanto investir: validação, MVP, piloto ou produto" },
      ],
    },
    {
      id: "modelar",
      title: "Modelar",
      question: "Como o negócio funciona de verdade?",
      topics: [
        { title: "Event Storming explicado para PMs", slug: "event-storming-para-pm-e-po" },
        { title: "BIAN: do desenho de solução ao modelo de dados, sem cada time inventar o seu", slug: "bian-modelo-de-dados" },
        { title: "Legado x modernização: acabou a era do projeto de milhões", slug: "legado-x-modernizacao" },
        { title: "Strangler Fig: trocar o legado em fatias, sem virar convivência eterna", slug: "strangler-fig" },
      ],
    },
    {
      id: "desenhar",
      title: "Desenhar",
      question: "Qual é a solução, e por quê?",
      topics: [
        { title: "Spec testável e ADR: decidir antes de codar" },
        { title: "O que é uma API, explicado sem código", slug: "o-que-e-uma-api" },
        { title: "BFF: por que o app não chama os microsserviços direto?", slug: "bff-backend-for-frontend" },
        { title: "Eventos e mensageria: avisar sem esperar", slug: "eventos-e-mensageria" },
        { title: "Saga: como desfazer uma compra que passou por 3 sistemas", slug: "saga-pattern" },
        { title: "Outbox: gravar e avisar sem perder o evento no meio", slug: "outbox-pattern" },
      ],
    },
    {
      id: "construir",
      title: "Construir com IA",
      question: "Como codar rápido sem perder o controle?",
      topics: [
        { title: "IA com regras: skills, revisão e testes" },
        { title: "Segurança e LGPD desde o primeiro dia" },
      ],
    },
    {
      id: "entregar",
      title: "Entregar",
      question: "Como o código chega em produção?",
      topics: [
        { title: "Jar, Docker, imagem, container e pod: quem é quem", slug: "jar-docker-imagem-container-pod" },
        { title: "Cofre de senhas: o código guarda o nome, não a senha", slug: "cofre-de-senhas" },
        { title: "Esteira de CI/CD: do commit ao ar" },
        { title: "Nuvem com custo perto de zero" },
      ],
    },
    {
      id: "rodar",
      title: "Rodar",
      question: "Como fica de pé quando aperta?",
      topics: [
        { title: "DNS e CDN: como o clique acha o servidor", slug: "dns-e-cdn" },
        { title: "Pod x load balancer: por que rodar pelo menos 2 pods?", slug: "pod-x-load-balancer" },
        { title: "Logs, métricas e alertas: enxergar antes do cliente reclamar" },
      ],
    },
    {
      id: "aprender",
      title: "Medir e aprender",
      question: "Deu certo? O que muda agora?",
      topics: [{ title: "Métricas de produto: o que medir depois de lançar" }],
    },
  ],
};

// UI copy for /ecossistema. Each piece of the click simulation points to the article that explains it
// (slug) or to the upcoming topic of the same name in the ecosystem.
export const ecosystemPage = {
  eyebrow: "Ecossistema",
  heading: "Do problema ao produto rodando.",
  lead: "É o ciclo de quem constrói produto com IA, pensando como engenheiro de produto: descobrir, modelar, desenhar, construir, entregar, rodar e aprender. Cada etapa responde uma pergunta, e cada artigo é uma parada do caminho.",
  cycleTitle: "O ciclo, em 7 perguntas",
  loop: "E volta para o começo: o que você aprendeu vira o próximo discovery.",
  clickTitle: "Um clique, do começo ao fim",
  clickText: "Agora o sistema está no ar. Veja o que acontece quando alguém toca em Finalizar compra, e troque de cenário para ver o que dá errado e como cada peça segura.",
  // The same click before the cloud: who lived it recognizes it, who started later sees why the new flow exists.
  before: {
    title: "E como era antes?",
    text: "Se você começou com servidor no CPD, vai se reconhecer aqui. Se começou na nuvem, é daqui que vem cada peça do fluxo de hoje.",
    beforeLabel: "Antes",
    nowLabel: "Agora",
    rows: [
      { piece: "Onde o sistema roda", before: "Uma sala de infra com servidores físicos ligados 24 horas, ar-condicionado e nobreak", now: "Pods na nuvem, que sobem e descem sozinhos, pagando pelo uso" },
      { piece: "Como o clique chega", before: "O endereço apontava direto para um servidor da sala, sem plano B", now: "DNS e CDN perto do cliente, com mais de um caminho" },
      { piece: "Pico de acesso", before: "Comprar servidor levava semanas, e a Black Friday derrubava o site", now: "O load balancer divide a carga e novos pods sobem em minutos" },
      { piece: "O sistema", before: "Um sistema só fazia tudo: tela, regra e banco no mesmo pacote", now: "BFF e serviços pequenos, cada um com um papel" },
      { piece: "Subir versão", before: "Chamado para a infra, janela de madrugada e arquivos copiados na mão para o servidor", now: "Pipeline: o código entra, os testes rodam e o deploy é automático" },
      { piece: "Avisar outros sistemas", before: "Arquivo gerado à noite e processado no dia seguinte", now: "Fila de eventos, na hora" },
      { piece: "Quando dá errado", before: "Alguém entrava no servidor para abrir o log, depois que o cliente reclamava", now: "Logs, métricas e alertas avisam antes do cliente" },
    ],
    unchanged: "O que não mudou: o cliente só quer clicar e ver o pedido feito.",
  },
  piecesTitle: "Cada peça, um artigo",
  pieces: [
    { name: "DNS e CDN", slug: "dns-e-cdn" },
    { name: "Load balancer e 2 pods", slug: "pod-x-load-balancer" },
    { name: "O que roda em cada pod", slug: "jar-docker-imagem-container-pod" },
    { name: "Senhas fora do código", slug: "cofre-de-senhas" },
    { name: "BFF", slug: "bff-backend-for-frontend" },
    { name: "Login e token", topic: "Segurança e LGPD desde o primeiro dia" },
    { name: "Serviços conversando", slug: "o-que-e-uma-api" },
    { name: "Fila de eventos", slug: "eventos-e-mensageria" },
    { name: "Enxergar quando dá errado", topic: "Logs, métricas e alertas: enxergar antes do cliente reclamar" },
  ],
};
