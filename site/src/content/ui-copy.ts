import type { L } from "@/lib/i18n";

// Interface copy in both languages (pt-BR and en). The site picks one from the phone or browser
// language, and the PT/EN switch in the header changes it. Articles have their own English file
// (slug.en.md, see lib/articles.ts); articles without one stay in Portuguese only.
// The Portuguese side of contexts and tracks lives in site-data.ts; here is only its English overlay.

export const ui = {
  skip: { pt: "Pular para o conteúdo", en: "Skip to content" },
  homeAria: { pt: "Rogério Cardoso, início", en: "Rogério Cardoso, home" },
  menu: { pt: "Menu", en: "Menu" },
  openMenu: { pt: "Abrir menu", en: "Open menu" },
  closeMenu: { pt: "Fechar menu", en: "Close menu" },
  talkCareer: { pt: "Conversar sobre carreira", en: "Talk about your career" },
  nav: { pt: "Navegação", en: "Navigation" },
  navDesc: { pt: "Links principais do site", en: "Main site links" },
  youAreIn: { pt: "Você está em", en: "You are in" },
  backToSite: { pt: "Voltar ao site", en: "Back to the site" },
  home: { pt: "Início", en: "Home" },
  iAmEngineering: { pt: "Sou de engenharia", en: "I'm in engineering" },
  iAmBusiness: { pt: "Sou de negócio", en: "I'm in business" },
  ecosystem: { pt: "Ecossistema", en: "Ecosystem" },
  allArticles: { pt: "Todos os artigos", en: "All articles" },
  lab: { pt: "Laboratório", en: "Lab" },
  contact: { pt: "Contato", en: "Contact" },
  myJourney: { pt: "Minha jornada", en: "My journey" },
  journey: { pt: "Jornada", en: "Journey" },
  articles: { pt: "Artigos", en: "Articles" },
  articlesOf: { pt: "Artigos de", en: "Articles for" },
  switchTo: { pt: "Trocar para", en: "Switch to" },
  enter: { pt: "Entrar em", en: "Enter" },
  chooseAria: { pt: "Escolha o seu caminho", en: "Choose your path" },
  minRead: { pt: "min de leitura", en: "min read" },
  ptOnly: { pt: "", en: "In Portuguese" },
  ptOnlyNote: { pt: "", en: "This article is available in Portuguese only. An English version is on the way." },
  backTo: { pt: "Voltar para", en: "Back to" },
  inThirtySeconds: { pt: "Em 30 segundos", en: "In 30 seconds" },
  myTake: { pt: "Meu pitaco:", en: "My take:" },
  wantDetail: { pt: "Quero o detalhe", en: "Show me the details" },
  inThisArticle: { pt: "Neste artigo", en: "In this article" },
  soon: { pt: "em breve", en: "soon" },
  footerLicense: { pt: "Textos sob CC BY-NC 4.0.", en: "Texts under CC BY-NC 4.0." },
  agentVersion: { pt: "Versão para IAs", en: "Version for AIs" },
  agentHint: { pt: "o site resumido em texto para assistentes de IA", en: "the site summed up in plain text for AI assistants" },
  sendEmail: { pt: "Enviar e-mail", en: "Send an email" },
  whatsapp: { pt: "Chamar no WhatsApp", en: "Message me on WhatsApp" },
  linkedin: { pt: "Falar comigo no LinkedIn", en: "Talk to me on LinkedIn" },
  contactTitle: { pt: "Tem uma dúvida de carreira?", en: "Got a career question?" },
  contactText: { pt: "Me manda. As perguntas que mais aparecem viram os próximos artigos.", en: "Send it over. The questions that come up most become the next articles." },
  contactPick: { pt: "Escolha o assunto. Eu copio a mensagem para você colar.", en: "Pick the topic. I'll copy the message for you to paste." },
  copied: { pt: "Mensagem copiada. Agora é só colar.", en: "Message copied. Just paste it." },
  filterAll: { pt: "Todos", en: "All" },
  filterAria: { pt: "Filtrar artigos por público", en: "Filter articles by audience" },
  articlesLead: { pt: "Leituras curtas, com o meu pitaco e as referências no fim.", en: "Short reads, with my take and the references at the end." },
} satisfies Record<string, L>;

export const homeCopy = {
  badge: { pt: "Missão: ajudar devs e PMs a passar pelo layoff", en: "Mission: helping devs and PMs get through layoffs" },
  title: { pt: "Do código legado à IA: não deixe o mercado te deixar para trás.", en: "From legacy code to AI: don't let the market leave you behind." },
  lead: {
    pt: "Ajudo profissionais experientes a se atualizar sem recomeçar do zero, e apoio quem passou por um layoff a voltar ao mercado. Sem fórmula mágica, só engenharia de verdade.",
    en: "I help experienced professionals catch up without starting from scratch, and I support people coming back to the market after a layoff. No magic formula, just real engineering.",
  },
  ctaChoose: { pt: "Escolher minha trilha", en: "Choose my track" },
  ctaLayoff: { pt: "Preciso de ajuda pós-layoff", en: "I need help after a layoff" },
  impactTitle: { pt: "Movimento na prática", en: "The movement in practice" },
  impactText: {
    pt: "Minha meta pessoal é usar minha rede e minha experiência para destravar carreiras reais. O placar é público.",
    en: "My personal goal is to use my network and experience to unlock real careers. The score is public.",
  },
  placementTitle: { pt: "Meta: ajudar amigos no layoff", en: "Goal: helping friends through layoffs" },
  placementText: {
    pt: "Acompanhamento 1:1 de currículo, arquitetura, portfólio e preparação técnica para entrevistas.",
    en: "One-on-one help with résumé, architecture, portfolio and technical interview prep.",
  },
  placed: { pt: "amigos recolocados", en: "friends back at work" },
  goalFor: { pt: "Meta", en: "Goal for" },
  refer: { pt: "Conhece alguém que passou por um layoff? Me indica", en: "Know someone hit by a layoff? Send them my way" },
  promoTitle: { pt: "Aceleração e promoções", en: "Growth and promotions" },
  promoText: {
    pt: "Mentoria prática para quem já está no mercado, mas travou na transição do legado para sistemas modernos e IA.",
    en: "Hands-on mentoring for people already working who got stuck moving from legacy to modern systems and AI.",
  },
  promoted: { pt: "dev promovido", en: "dev promoted" },
  resultsLink: { pt: "Ver os detalhes", en: "See the details" },
  aboutTitle: { pt: "Do Visual Basic à IA", en: "From Visual Basic to AI" },
  about: {
    pt: "Sou engenheiro de computação e trabalho com software em São Paulo há mais de 10 anos, construindo sistemas para o mercado financeiro. Comecei no VB6, passei por .NET e Java e hoje trabalho com Python e IA. Precisei me reinventar várias vezes. É esse caminho que eu quero encurtar para você.",
    en: "I'm a computer engineer who has been building software in São Paulo for more than 10 years, mostly systems for the financial market. I started with VB6, went through .NET and Java, and today I work with Python and AI. I had to reinvent myself several times. That is the path I want to shorten for you.",
  },
  badgeYears: { pt: "+10 anos no mercado financeiro (SP)", en: "10+ years in the financial market (São Paulo)" },
  badgeStack: { pt: "VB6 → .NET e Java → Python e IA", en: "VB6 → .NET and Java → Python and AI" },
  badgeStudy: { pt: "Eng. de Computação · MBA USP · IA na FIAP", en: "Computer Eng. · MBA USP · AI at FIAP" },
  aiSkillsLabel: { pt: "Na prática com IA", en: "Hands-on AI" },
  codeOn: { pt: "Código e projetos no", en: "Code and projects on" },
  newsOn: { pt: "Novidades no", en: "News on" },
} satisfies Record<string, L>;

// Quick topics in the contact band: one tap copies a ready message.
export const contactTopics: L[] = [
  { pt: "Fui afetado por um layoff e preciso de direção", en: "I was hit by a layoff and need direction" },
  { pt: "Quero migrar de stack ou aprender IA na prática", en: "I want to switch stacks or learn AI hands-on" },
  { pt: "Sou recrutador e tenho vagas para indicar", en: "I'm a recruiter with openings to share" },
];

export const hubCopy = {
  onThisPage: { pt: "Nesta página", en: "On this page" },
  yourJourney: { pt: "Sua jornada", en: "Your journey" },
  journeyHint: { pt: "Siga os passos na ordem. O que já está publicado tem link; o resto está na fila.", en: "Follow the steps in order. What is published has a link; the rest is in the queue." },
  articlesFor: { pt: "Artigos para", en: "Articles for" },
  seeList: { pt: "Ver na lista", en: "See as a list" },
  ecoPublished: { pt: "artigos já publicados em", en: "articles published across" },
  ecoStages: { pt: "etapas, e a simulação de um clique atravessando o sistema.", en: "stages, plus a simulation of one click going through the system." },
  ecoSeeAll: { pt: "Ver o ciclo completo", en: "See the full cycle" },
  aiProdTitle: { pt: "Como um sistema de IA funciona em produção", en: "How an AI system works in production" },
  aiProdHint: { pt: "Passe o mouse ou toque em cada etapa.", en: "Hover or tap each step." },
  beginnersTitle: { pt: "Começando agora?", en: "Just getting started?" },
  beginnersText: { pt: "Primeiro emprego, mudança de área ou estudando por conta. Tem uma trilha de apoio para você também.", en: "First job, career change or studying on your own. There is a support track for you too." },
} satisfies Record<string, L>;

// English overlay for site-data.ts (contexts, tracks, ecosystem, stats). Keyed by id.
export const contextsEn = {
  engenharia: {
    label: "Engineering",
    kicker: "I'm in engineering",
    title: "Engineering that survives production",
    text: "For devs who know legacy systems inside out and want to master modern architecture, microservices and applied AI without throwing away their experience.",
    topics: ["Legacy vs modernization", "BFF and microservices", "AI with rules", "From commit to live"],
  },
  negocio: {
    label: "Business",
    kicker: "I'm in business",
    title: "Decide without having to code",
    text: "For PMs, managers and leaders who need to understand the engineering behind the product, prototype fast with AI and speak the team's language.",
    topics: ["Discovery", "APIs without code", "Event Storming", "AI in the product"],
  },
};

export const tracksEn: Record<string, { title: string; text: string; branches?: string[]; topics?: string[] }> = {
  "lapidar-quem-tem-estrada": {
    title: "Level up the experience you already have",
    text: "For devs who know legacy systems and flows inside out and want to catch up without throwing away what they already know.",
    branches: ["Legacy and modernization", "AI day to day", "Speaking the business language"],
  },
  "po-ao-product-builder": {
    title: "From PM to product builder",
    text: "For PMs (who often also play the PO role), managers and whoever decides the product: understand engineering, prototype with AI and talk to the team as an equal, without becoming a programmer.",
    branches: ["Understand the role", "Find the right problem", "Understand engineering", "AI in the product"],
  },
  "entrar-no-mercado": {
    title: "Getting into the market",
    text: "For people studying, changing careers or looking for their first job in tech.",
    topics: [
      "How to build a portfolio recruiters actually open",
      "First job in tech: what changed with AI",
      "What project to build when you have no experience",
    ],
  },
};

export const ecosystemEn = {
  title: "From the problem to the product running",
  text: "The cycle of building products with AI: each stage answers one question, and each article is a stop along the way.",
  stages: {
    descobrir: "Discover",
    modelar: "Model",
    desenhar: "Design",
    construir: "Build with AI",
    entregar: "Deliver",
    rodar: "Run",
    aprender: "Measure and learn",
  } as Record<string, string>,
  questions: {
    descobrir: "Which problem is worth solving?",
    modelar: "How does the business really work?",
    desenhar: "What is the solution, and why?",
    construir: "How do you code fast without losing control?",
    entregar: "How does the code reach production?",
    rodar: "How does it stay up under pressure?",
    aprender: "Did it work? What changes now?",
  } as Record<string, string>,
};

export const statsEn: Record<string, string> = {
  "dev recolocado no mercado": "dev placed in a new job",
  "dev promovido": "dev promoted",
};

export const credentialsEn = [
  "Computer Engineer",
  "MBA in Software Engineering from USP",
  "Specialization in Artificial Intelligence from FIAP",
  "More than 10 years building systems for the financial market",
];

// AI keywords shown as chips in the About section (FIAP AI Experts program).
export const aiSkills: L[] = [
  { pt: "RAG", en: "RAG" },
  { pt: "Embeddings", en: "Embeddings" },
  { pt: "Busca híbrida (BM25 + semântica)", en: "Hybrid search (BM25 + semantic)" },
  { pt: "LangGraph", en: "LangGraph" },
  { pt: "Multi-agentes (CrewAI)", en: "Multi-agent (CrewAI)" },
  { pt: "MCP", en: "MCP" },
  { pt: "Google ADK", en: "Google ADK" },
  { pt: "Guardrails", en: "Guardrails" },
  { pt: "Observabilidade (Langfuse, LangSmith)", en: "Observability (Langfuse, LangSmith)" },
  { pt: "n8n", en: "n8n" },
  { pt: "Ollama", en: "Ollama" },
  { pt: "FinOps de LLM", en: "LLM FinOps" },
];
