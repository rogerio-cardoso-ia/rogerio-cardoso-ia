import type { Stage } from "@/lib/schemas";

// Raw content (pt-BR). Single source of truth for the human pages AND the agent views.
// Do not import this file directly: use @/content/registry, which validates it with Zod.
// Fill the [PLACEHOLDERS] before publishing.
// Privacy rule: never put a child's name, school, class or photo on this site.

// Public base URL, used by /llms.txt, metadata and structured data. Replace with your domain.
export const siteUrl = (process.env.SITE_URL ?? "https://rogerio-cardoso-ia.rogeriocardososp.workers.dev").replace(/\/$/, "");

export const author = {
  name: "Rogério Cardoso de Oliveira",
  shortName: "Rogério Cardoso",
  role: "Engenheiro de computação e engenheiro de software",
  location: "São Paulo, Brasil",
  experience: "10+ anos construindo sistemas críticos",
  education: [
    "Engenharia de Computação",
    "MBA em Engenharia de Software (USP/ESALQ)",
    "Especialização em Inteligência Artificial (FIAP)",
  ],
  summary:
    "Ajuda quem tem estrada em engenharia e em negócio a se atualizar em arquitetura moderna e IA sem recomeçar do zero. Escreve artigos curtos sobre arquitetura, IA em produção, produto e carreira.",
};

// The two contexts. The home only asks "engenharia or negócio?"; each one opens its own page
// (/engenharia/ and /negocio/) with the journey, the articles and the ecosystem for that reader.
export const contexts = {
  engenharia: {
    label: "Engenharia",
    kicker: "Sou de engenharia",
    title: "Engenharia que aguenta produção",
    text: "Para devs que conhecem sistemas antigos por dentro e querem dominar arquitetura moderna, microsserviços e IA aplicada sem jogar fora a bagagem.",
    topics: ["Legado x modernização", "BFF e microsserviços", "IA com regras", "Do commit ao ar"],
  },
  negocio: {
    label: "Negócio",
    kicker: "Sou de negócio",
    title: "Decidir sem precisar codar",
    text: "Para PMs, gestores e líderes que precisam entender a engenharia por trás do produto, prototipar rápido com IA e falar a mesma língua do time.",
    topics: ["Discovery", "APIs sem código", "Event Storming", "IA no produto"],
  },
};

export const contact = {
  whatsapp: "https://wa.me/5511000000000", // [SEU NÚMERO] with country and area code, digits only
  email: "mailto:[SEU E-MAIL]",
  github: "https://github.com/rogerio-cardoso-ia",
  linkedin: "https://linkedin.com/in/rogerio-cardoso-de-oliveira",
};

// Put your photo at site/public/rogerio.jpg and set photo: "/rogerio.jpg". Empty shows a placeholder.
export const photo = "";

export const timeline = [
  { year: "Início", text: "VBA e VB6" },
  { year: "Anos .NET", text: "C#, VB.NET e ASP.NET" },
  { year: "Mercado financeiro", text: "Java e sistemas críticos" },
  { year: "Hoje", text: "Python e inteligência artificial" },
];

// Shown at the end of every article. Edit to match how you actually write.
export const credentials = [
  "Engenheiro de Computação",
  "MBA em Engenharia de Software pela USP",
  "Especialização em Inteligência Artificial pela FIAP",
  "Mais de 10 anos construindo sistemas para o mercado financeiro",
];

export const steps = [
  { title: "Entender o dia a dia", text: "Converso com quem vai usar e vejo como as coisas acontecem de verdade." },
  { title: "Mostrar funcionando", text: "Em poucos dias existe uma versão real para testar." },
  { title: "Colocar pra rodar", text: "Com regras claras, limites para a IA e custo sob controle." },
  { title: "Ajustar com o uso", text: "Acompanho de perto e melhoro a partir do que acontece." },
];


export const stageLabel: Record<Stage, string> = {
  prototype: "Protótipo",
  testing: "Em teste",
  live: "No ar",
};

export const projects: {
  stage: Stage;
  title: string;
  text: string;
  link?: { href: string; label: string };
}[] = [
  {
    stage: "prototype",
    title: "Assistente de pedidos para o comércio local",
    text: "Entende pedidos ambíguos pelo histórico do cliente. Nasceu no meu MBA.",
    link: { href: "/projetos/assistente-de-pedidos/", label: "Ler o case" },
  },
  {
    stage: "prototype",
    title: "[NOME DO JOGO]",
    text: "Jogo web de perguntas e respostas. [UMA LINHA SOBRE O JOGO]",
  },
];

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

// Experienced people come first: they are the main focus. Beginners have their own track.
// Main tracks are journeys: branches are ordered steps, shown as a mind map on /engenharia and /negocio.
// A topic with slug links to that article (the build fails if it does not exist); without slug it shows as "em breve".
export const devTracks = [
  {
    id: "lapidar-quem-tem-estrada",
    audience: "engenharia" as const,
    level: "experiente" as const,
    title: "Lapidar quem já tem estrada",
    text: "Para devs que conhecem sistemas e fluxos antigos por dentro e querem se atualizar sem jogar fora o que já sabem.",
    branches: [
      {
        title: "Legado e modernização",
        topics: [
          { title: "Legado x modernização: acabou a era do projeto de milhões", slug: "legado-x-modernizacao" },
          { title: "Strangler Fig: trocar o legado em fatias, sem virar convivência eterna", slug: "strangler-fig" },
          { title: "Como entender um sistema que ninguém documentou" },
          { title: "Do VB6, .NET e Java para arquitetura moderna: o que muda de verdade" },
          { title: "BFF: por que o app não chama os microsserviços direto?", slug: "bff-backend-for-frontend" },
          { title: "Saga: como desfazer uma compra que passou por 3 sistemas", slug: "saga-pattern" },
          { title: "Outbox: gravar e avisar sem perder o evento no meio", slug: "outbox-pattern" },
        ],
      },
      {
        title: "IA no dia a dia",
        topics: [
          { title: "Discovery com IA: de semanas para horas", slug: "discovery-com-ia" },
          { title: "IA com regras: como evitar que o modelo erre no que importa" },
          { title: "Usar IA no trabalho sem ficar dependente dela" },
        ],
      },
      {
        title: "Falar a língua do negócio",
        topics: [
          { title: "Event Storming explicado para PMs", slug: "event-storming-para-pm-e-po" },
          { title: "O que é uma API, explicado sem código", slug: "o-que-e-uma-api" },
        ],
      },
    ],
  },
  {
    id: "po-ao-product-builder",
    audience: "negocio" as const,
    level: "experiente" as const,
    title: "De PM a product builder",
    text: "Para PMs (que muitas vezes também fazem o papel de PO), gestores e quem decide o produto: entender engenharia, prototipar com IA e conversar de igual com o time, sem virar programador.",
    branches: [
      {
        title: "Entender o papel",
        topics: [
          { title: "PM e PO: qual a diferença?", slug: "pm-e-po-qual-a-diferenca" },
          { title: "De PM a product builder: o que muda e como se preparar", slug: "do-po-ao-product-builder" },
        ],
      },
      {
        title: "Descobrir o problema certo",
        topics: [
          { title: "Discovery: para que serve, de verdade", slug: "para-que-serve-discovery" },
          { title: "Discovery com IA: de semanas para horas", slug: "discovery-com-ia" },
          { title: "Event Storming explicado para PMs", slug: "event-storming-para-pm-e-po" },
        ],
      },
      {
        title: "Entender a engenharia",
        topics: [
          { title: "O que é uma API, explicado sem código", slug: "o-que-e-uma-api" },
          { title: "Eventos e mensageria: avisar sem esperar", slug: "eventos-e-mensageria" },
          { title: "Saga: como desfazer uma compra que passou por 3 sistemas", slug: "saga-pattern" },
          { title: "Legado x modernização: acabou a era do projeto de milhões", slug: "legado-x-modernizacao" },
          { title: "Strangler Fig: trocar o legado em fatias, sem virar convivência eterna", slug: "strangler-fig" },
          { title: "BFF: por que o app não chama os microsserviços direto?", slug: "bff-backend-for-frontend" },
        ],
      },
      {
        title: "IA no produto",
        topics: [{ title: "IA no produto: quando faz sentido e quanto custa" }],
      },
    ],
  },
  {
    id: "entrar-no-mercado",
    audience: "engenharia" as const,
    level: "comecando" as const,
    title: "Entrar no mercado",
    text: "Para quem está estudando, mudando de área ou buscando o primeiro emprego em tecnologia.",
    topics: [
      "Como montar um portfólio que o recrutador abre",
      "Primeiro emprego em tecnologia: o que mudou com a IA",
      "Que projeto fazer quando você não tem experiência",
    ],
  },
];

// Real results only. Ask each person before publishing. Use a first name only with their permission.
export const techStats = [
  { value: "3", label: "amigos e devs recolocados após layoff" },
  { value: "0", label: "devs novos no mercado" },
  { value: "0", label: "devs promovidos" },
];

// Public goal shown on the home ("Movimento na prática"). The current count comes from techStats above.
export const impactGoal = { year: "2027", placementTarget: 15 };

export const techResults = [
  {
    who: "Dev [NÍVEL OU ÁREA]",
    result: "Recolocado no mercado como [CARGO]",
    note: "[EM QUANTO TEMPO E O QUE TRABALHAMOS JUNTOS: PORTFÓLIO, ENTREVISTA, ESTUDO]",
  },
  {
    who: "Dev [NÍVEL OU ÁREA]",
    result: "Promovido a [NOVO CARGO]",
    note: "[O QUE TRABALHAMOS JUNTOS ATÉ A PROMOÇÃO]",
  },
];

// Summary shown on the home page.
export const homeStats = [
  { value: "1", label: "dev recolocado no mercado" },
  { value: "1", label: "dev promovido" },
];
