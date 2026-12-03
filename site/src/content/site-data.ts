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

// Bento cards on the home page.
export const bentoTracks = {
  devs: {
    kicker: "Trilha Engenharia",
    title: "Engenharia que aguenta produção",
    text: "Para quem já tem estrada: legado, arquitetura e IA em produção, sem jogar fora o que você já sabe.",
    topics: ["Legado x modernização", "Guardrails", "RAG", "Avaliação determinística"],
  },
  product: {
    kicker: "Trilha Negócio",
    title: "Decidir sem precisar codar",
    text: "Para PMs, gestores e quem decide o produto: decisões técnicas e o que está por trás de um produto com IA.",
    topics: ["Custo de LLMs", "Latência", "APIs", "Ciclo de vida de software"],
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

// The ecosystem: how the articles connect into one path, from the problem to the system running.
// Each article page shows where it sits, with the previous and next stop. Slugs must exist (the build fails otherwise).
export const ecosystem = {
  title: "Do problema ao sistema no ar",
  text: "Cada artigo é uma parada do mesmo caminho. Veja onde este se encaixa e siga para a próxima.",
  stages: [
    { title: "Descobrir", text: "o problema certo", slugs: ["para-que-serve-discovery", "discovery-com-ia"] },
    { title: "Modelar", text: "o fluxo do negócio", slugs: ["event-storming-para-pm-e-po", "legado-x-modernizacao"] },
    { title: "Integrar", text: "os sistemas", slugs: ["o-que-e-uma-api", "bff-backend-for-frontend"] },
    { title: "Rodar", text: "em produção", slugs: ["jar-docker-imagem-container-pod", "pod-x-load-balancer"] },
  ],
};

// Experienced people come first: they are the main focus. Beginners have their own track.
// Main tracks are journeys: branches are ordered steps, shown as a mind map on /tecnologia.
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
          { title: "Como entender um sistema que ninguém documentou" },
          { title: "Do VB6, .NET e Java para arquitetura moderna: o que muda de verdade" },
          { title: "BFF: por que o app não chama os microsserviços direto?", slug: "bff-backend-for-frontend" },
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
          { title: "Legado x modernização: acabou a era do projeto de milhões", slug: "legado-x-modernizacao" },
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
  { value: "1", label: "dev recolocado no mercado" },
  { value: "1", label: "dev promovido" },
];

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
