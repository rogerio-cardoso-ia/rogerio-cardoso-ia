import { owner } from "@/content/owner";

// Copy for the personal home: who the owner is, projects (AI tools included) and articles.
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
    "Comecei com Microsoft Visual Basic, como programador júnior numa software house que trabalhou no Show do Milhão em CD-ROM. Depois de mais de uma década entre .NET, Java, mercado financeiro e agora Python e IA, ajudo profissionais experientes a levar o que sabem de sistemas antigos para a era dos agentes.",
  ctaProjects: "Ver projetos",
  ctaArticles: "Ler artigos",
};

type Card = { title: string; text: string; tags: string[]; href?: string; cta?: string; status: string; live: boolean };

export const projectsCopy = {
  eyebrow: "Projetos",
  title: "O que estou construindo",
  text: "Produtos, estudos e ferramentas de IA que desenvolvo por conta própria, nos meus projetos pessoais.",
  // Private repos: named in one line, no cards and no links.
  privateNote: "Também mantenho ferramentas privadas: agent-factory, onde nascem e são versionadas as minhas skills, e second-brain, minha base de conhecimento organizada para agentes.",
};

export const projects: Card[] = [
  {
    title: "Reskill Trail",
    text: "Trilha de estudo gratuita e anônima para quem já trabalha com tecnologia e precisa se atualizar: um chat curto monta o seu módulo e o essencial vem antes do avançado.",
    tags: ["Next.js", "Supabase", "Cloudflare"],
    href: "/reskill/",
    cta: "Abrir a trilha",
    status: "No ar",
    live: true,
  },
  {
    title: "Skills de IA",
    text: "Minha esteira de desenvolvimento com IA para projetos pessoais, do discovery ao deploy, com perguntas antes de codar, limites de custo e segurança desde o começo. Parte dela é aberta para qualquer agente carregar.",
    tags: ["Agent skills", "Discovery", "Open source"],
    href: "/reskill/#skills",
    cta: "Ver as skills abertas",
    status: "Aberto",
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
    title: "Laboratório de arquitetura",
    text: "Simulações interativas para ver sistemas se comportando: um clique passando por DNS, CDN, pods e filas, Strangler Fig, Saga e Outbox sob falha.",
    tags: ["Simulação", "Arquitetura"],
    href: "/ecossistema/",
    cta: "Abrir a simulação",
    status: "No ar",
    live: true,
  },
];

// Stats strip below the hero. Counts marked "auto" are filled at build time.
export const statsCopy = {
  years: { value: "10+", label: "anos construindo e mantendo sistemas" },
  articles: { label: "artigos curtos de engenharia e produto" },
  results: { value: "2", label: "devs que estudaram comigo" },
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
