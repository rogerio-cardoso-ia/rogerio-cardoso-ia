import { owner } from "@/content/owner";

// Copy for the personal home: who the owner is, projects and the AI tools the owner built.
// Public repo rule: no employer, client, internal system or internal term anywhere here.

export const aboutHero = {
  eyebrow: "Rogério Cardoso de Oliveira",
  // Rendered as plain text with the emphasis parts in italics.
  title: [
    { text: "Ajudo quem conhece os " },
    { text: "sistemas antigos", em: true },
    { text: " a chegar na " },
    { text: "era da IA", em: true },
    { text: "." },
  ] as { text: string; em?: boolean }[],
  lead:
    "Mais de uma década construindo e mantendo sistemas, do VBA e .NET ao Java, Python e IA. Hoje estudo Product Engineering e Forward Deployed Engineering e construo ferramentas de IA para o meu próprio trabalho. Aqui ficam os projetos, as ferramentas e o que escrevo.",
  ctaProjects: "Ver projetos",
  ctaTools: "Ferramentas de IA",
};

type Card = { title: string; text: string; tags: string[]; href?: string; cta?: string; status: string; live: boolean };

export const projectsCopy = {
  eyebrow: "Projetos",
  title: "O que estou construindo",
  text: "Produtos e estudos que estão no ar ou em andamento. Cada um nasceu de um problema real que eu queria entender melhor.",
};

export const projects: Card[] = [
  {
    title: "Reskill Trail",
    text: "Trilha de estudo gratuita e anônima para quem já trabalha com tecnologia e precisa se atualizar: um chat curto monta o seu módulo, o essencial vem antes do avançado e existe um ranking anônimo por cargo.",
    tags: ["Next.js", "Supabase", "Cloudflare"],
    href: "/reskill/",
    cta: "Abrir a trilha",
    status: "No ar",
    live: true,
  },
  {
    title: "Estudos de Product Engineer",
    text: "Minhas notas de estudo sobre Product Engineer, FDE, system design, arquitetura, IA e segurança, com exemplos fictícios e um estudo de caso completo.",
    tags: ["Next.js", "MDX", "Vercel"],
    href: owner.productStudies,
    cta: "Abrir os estudos",
    status: "No ar",
    live: true,
  },
  {
    title: "De mensagens a pedidos",
    text: "TCC do MBA em Engenharia de Software (USP/ESALQ): um assistente de chat que transforma mensagens de clientes em pedidos organizados para o comércio local, usando o histórico para entender pedidos vagos.",
    tags: ["Python", "LLM", "Arquitetura hexagonal"],
    status: "Em andamento",
    live: false,
  },
  {
    title: "Laboratório de arquitetura",
    text: "Simulações interativas para ver sistemas se comportando: um clique passando por DNS, CDN, pods e filas, Strangler Fig, Saga e Outbox sob falha.",
    tags: ["Simulação", "Arquitetura"],
    href: "/ecossistema/",
    cta: "Abrir a simulação",
    status: "No ar",
    live: true,
  },
];

export const toolsCopy = {
  eyebrow: "Ferramentas de IA",
  title: "Skills e agentes que eu criei para trabalhar",
  text: "Não uso IA solta. Criei um conjunto de skills e agentes que guiam o meu trabalho do discovery ao deploy, com perguntas antes de codar, limites de custo e segurança desde o começo. Algumas são abertas, outras ficam privadas.",
};

export const tools: Card[] = [
  {
    title: "Skills FDE (fde-*)",
    text: "Minha esteira de trabalho com IA: discovery com perguntas anti-viés, escolha do nível de investimento, design da solução com spec testável e ADR, tarefas, padrão de código, UX, segurança e LGPD, e nuvem com custo perto de zero.",
    tags: ["Agent skills", "Discovery", "Spec"],
    status: "Uso pessoal",
    live: false,
  },
  {
    title: "Skills públicas deste site",
    text: "Skills abertas que qualquer agente pode carregar: aula guiada, mapa de legado, quiz de fluxos e um discovery que te faz as perguntas difíceis.",
    tags: ["Agent skills", "Open source"],
    href: "/reskill/#skills",
    cta: "Ver as skills",
    status: "Aberto",
    live: true,
  },
  {
    title: "agent-skills-study",
    text: "Estudo das skills open source do mercado: como são escritas, o que funciona e o que eu adaptei para o meu jeito de trabalhar.",
    tags: ["Agent skills", "Estudo"],
    status: "Privado",
    live: false,
  },
  {
    title: "agent-factory",
    text: "Onde nascem e são versionadas as minhas skills e agentes próprios. É a fábrica de onde saem as skills FDE.",
    tags: ["Agentes", "Versionamento"],
    status: "Privado",
    live: false,
  },
  {
    title: "second-brain",
    text: "Minha base de conhecimento pessoal, organizada para ser lida por agentes: como eu penso, decido e organizo os projetos.",
    tags: ["Base de conhecimento", "Agentes"],
    status: "Privado",
    live: false,
  },
];

// Career journey, shown below the stats strip. No employer names (public repo rule).
export const journeyCopy = {
  eyebrow: "Trajetória",
  title: "Do VB6 à era dos agentes",
  text: "Meu primeiro emprego CLT foi como programador júnior numa software house que trabalhou no Show do Milhão em CD-ROM, aquele jogo que muita gente instalou no computador da família no começo dos anos 2000. Foi lá que comecei a programar de verdade e aprendi cedo que software bom é o que as pessoas usam no dia a dia.",
  steps: [
    { title: "Primeiro emprego", text: "Programador júnior com VB6 e VB.NET, numa software house de jogos e CD-ROMs." },
    { title: "Ecossistema Microsoft", text: "C#, VB.NET e ASP.NET WebForms em sistemas que ficam anos em produção." },
    { title: "Java e mercado financeiro", text: "Renda fixa e derivativos, onde legado e regra de negócio andam juntos." },
    { title: "Python e IA", text: "Agentes e skills ligando o que os sistemas antigos sabem ao que a IA consegue fazer." },
  ] as { title: string; text: string }[],
};

// Stats strip below the hero. Counts marked "auto" are filled at build time.
export const statsCopy = {
  years: { value: "10+", label: "anos construindo e mantendo sistemas" },
  articles: { label: "artigos curtos de engenharia e produto" },
  simulations: { label: "simulações de arquitetura para clicar" },
  skills: { label: "skills de IA abertas para usar" },
  results: { value: "2", label: "devs que estudaram comigo: 1 realocado, 1 promovido" },
};

// Articles split by audience, like a shelf per reader.
export const audienceCopy = {
  eyebrow: "Artigos",
  title: "Leia pelo seu lado da mesa",
  text: "Os mesmos sistemas, vistos por quem constrói e por quem decide. Cada artigo é curto e pode ser entregue ao seu agente de IA.",
  groups: [
    { id: "engenharia", title: "Para quem constrói", text: "Devs, QAs e tech leads.", all: "Ver todos para quem constrói" },
    { id: "negocio", title: "Para quem decide", text: "PMs, gestores e agilistas.", all: "Ver todos para quem decide" },
  ] as { id: "engenharia" | "negocio"; title: string; text: string; all: string }[],
};
