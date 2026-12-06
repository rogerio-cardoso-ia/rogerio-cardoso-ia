import type { L } from "@/lib/i18n";

// Interface copy in both languages (pt-BR and en). The site opens in English, and the PT/EN
// switch in the header changes it. Articles have their own English file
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
  myTrail: { pt: "Minha trilha", en: "My trail" },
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
  linkedin: { pt: "Falar comigo no LinkedIn", en: "Talk to me on LinkedIn" },
  contactTitle: { pt: "Tem uma dúvida de carreira?", en: "Got a career question?" },
  contactText: { pt: "Me manda. As perguntas que mais aparecem viram os próximos artigos.", en: "Send it over. The questions that come up most become the next articles." },
  contactPick: { pt: "O que você precisa?", en: "What do you need?" },
  copied: { pt: "Mensagem copiada. Agora é só colar.", en: "Message copied. Just paste it." },
  filterAll: { pt: "Todos", en: "All" },
  filterAria: { pt: "Filtrar artigos por público", en: "Filter articles by audience" },
  articlesLead: { pt: "Leituras curtas, com o meu pitaco e as referências no fim.", en: "Short reads, with my take and the references at the end." },
} satisfies Record<string, L>;

export const homeCopy = {
  badgeMission: { pt: "Missão", en: "Mission" },
  badge: { pt: "Recolocação pós-layoff & evolução tech", en: "Post-layoff comeback & tech growth" },
  eyebrow: { pt: "Revisão, reciclagem e ajuda mútua • Sem cadastro", en: "Review, reskilling and mutual help • No sign-up" },
  title: { pt: "Recicle sua base, atualize sua visão e avance sem recomeçar do zero.", en: "Refresh your foundations, update your view and move forward without starting over." },
  subhead: {
    pt: "Um espaço direto ao ponto para revisar fundamentos, fazer reciclagem técnica e ajudar devs, coordenadores e PMs a falarem a mesma língua na engenharia moderna.",
    en: "A straight-to-the-point space to review fundamentals, refresh your technical skills and help devs, managers and PMs speak the same language in modern engineering.",
  },
  ctaReview: { pt: "Responder 3 perguntas e começar", en: "Answer 3 questions and start" },
  ctaHelp: { pt: "Pedir ajuda ou indicar alguém", en: "Ask for help or refer someone" },
  noJudgment: {
    pt: "Ninguém aqui precisa fingir que sabe tudo. Sem login, sem cadastro: seu progresso fica salvo só neste navegador.",
    en: "Nobody here needs to pretend they know it all. No login, no sign-up: your progress stays only in this browser.",
  },
  lead: {
    pt: "Ajudo devs e líderes a dominarem arquitetura moderna, e apoio amigos e talentos a conquistarem a recolocação depois de um layoff.",
    en: "I help devs and leaders master modern architecture, and I support friends and talented people getting back to work after a layoff.",
  },
  leadStrong: { pt: "Engenharia real para quem quer voltar ou subir de nível no mercado.", en: "Real engineering for people who want to come back or level up." },
  ctaChoose: { pt: "Explorar trilhas", en: "Explore the tracks" },
  ctaTrail: { pt: "Começar minha trilha", en: "Start my trail" },
  ctaLayoff: { pt: "Fui afetado por layoff", en: "I was hit by a layoff" },
  archCaption: { pt: "arquitetura.viva // legado → produção", en: "living.architecture // legacy → production" },
  archAria: {
    pt: "Diagrama animado: pulsos saem do sistema legado, passam por BFF e microsserviços e chegam em Cloud e IA em produção.",
    en: "Animated diagram: pulses leave the legacy system, go through a BFF and microservices and reach cloud and AI in production.",
  },
  goalHeader: { pt: "Ajuda & recolocação", en: "Help & getting back to work" },
  inProgress: { pt: "Em andamento", en: "In progress" },
  placed: { pt: "amigos e devs recolocados", en: "friends and devs back at work" },
  ofGoal: { pt: "da meta", en: "of the goal" },
  placementText: {
    pt: "Perdeu espaço num layoff ou sente que ficou para trás nas práticas atuais? Eu ajudo 1:1 com currículo, revisão técnica e simulação de entrevista.",
    en: "Lost your seat in a layoff or feel behind on today's practices? I help one-on-one with résumé, technical review and mock interviews.",
  },
  refer: { pt: "Indicar um amigo de layoff ou pedir apoio", en: "Refer a friend hit by a layoff or ask for help" },
  flowLink: { pt: "Ver o fluxo de reposicionamento", en: "See the repositioning flow" },
  statPlaced: { pt: "recolocados após layoff", en: "back at work after a layoff" },
  statNew: { pt: "devs novos no mercado", en: "new devs in the market" },
  statPromoted: { pt: "promovidos", en: "promoted" },
  logPlaced: { pt: "Recolocado", en: "Placed" },
  logPlacedText: { pt: "Dev backend • transição para stack moderna", en: "Backend dev • move to a modern stack" },
  logPlacedMore: { pt: "mais 2 amigos de volta ao mercado após layoff", en: "2 more friends back at work after a layoff" },
  logNext: { pt: "Próximo", en: "Next" },
  logNextText: { pt: "sua história pode entrar aqui", en: "your story could be here" },
  nicheTitle: { pt: "Trilhas de revisão e reciclagem", en: "Review and reskilling tracks" },
  nicheHint: { pt: "Já sabe seu papel? Vá direto. Você estuda na ordem, um passo por vez.", en: "Already know your role? Go straight in. You study in order, one step at a time." },
  nicheSteps: { pt: "passos", en: "steps" },
  nicheStartsWith: { pt: "Começa por", en: "Starts with" },
  nicheCta: { pt: "Começar meu estudo", en: "Start my study" },
  helpRefer: { pt: "Indicar alguém em layoff", en: "Refer someone hit by a layoff" },
  helpAsk: { pt: "Pedir orientação", en: "Ask for guidance" },
  helpLinkedIn: { pt: "Chamar no LinkedIn", en: "Message me on LinkedIn" },
  helpCopied: { pt: "Mensagem copiada. Cole no LinkedIn que abriu.", en: "Message copied. Paste it into the LinkedIn tab that opened." },
  helpReferMsg: {
    pt: "Oi Rogério! Vi seu site. Conheço alguém que foi afetado(a) por um layoff e acho que seu apoio pode ajudar. Posso te apresentar?",
    en: "Hi Rogério! I saw your site. I know someone who was hit by a layoff and I think your help could make a difference. Can I introduce you?",
  },
  helpAskMsg: {
    pt: "Oi Rogério! Vi seu site. Estou querendo revisar minha base e me atualizar, e queria uma orientação sobre por onde começar.",
    en: "Hi Rogério! I saw your site. I want to review my foundations and catch up, and would like some guidance on where to start.",
  },
  homeContactTitle: { pt: "Dúvida ou indicação?", en: "A question or a referral?" },
  homeContactText: { pt: "Me chama no LinkedIn. As perguntas que mais aparecem viram os próximos artigos.", en: "Reach me on LinkedIn. The questions that come up most become the next articles." },
  tracksTitle: { pt: "Escolha sua trilha", en: "Pick your track" },
  tracksHint: { pt: "2 jornadas • 1 ecossistema", en: "2 journeys • 1 ecosystem" },
  aboutTitle: { pt: "De VB6 à Inteligência Artificial", en: "From VB6 to Artificial Intelligence" },
  about: {
    pt: "Sou engenheiro de computação e trabalho com software em São Paulo há mais de 10 anos, construindo sistemas para o mercado financeiro. Comecei no VB6, passei por .NET e Java e hoje trabalho com Python e IA. Precisei me reinventar várias vezes. É esse caminho que eu quero encurtar para você.",
    en: "I'm a computer engineer who has been building software in São Paulo for more than 10 years, mostly systems for the financial market. I started with VB6, went through .NET and Java, and today I work with Python and AI. I had to reinvent myself several times. That is the path I want to shorten for you.",
  },
  credEng: { pt: "Eng. Computação", en: "Computer Eng." },
  credEngSub: { pt: "graduação", en: "degree" },
  credMba: { pt: "MBA USP", en: "MBA USP" },
  credMbaSub: { pt: "Eng. de Software", en: "Software Eng." },
  credAi: { pt: "IA na FIAP", en: "AI at FIAP" },
  credAiSub: { pt: "especialização", en: "specialization" },
  aiSkillsLabel: { pt: "Na prática com IA", en: "Hands-on AI" },
  codeOn: { pt: "Código e projetos no", en: "Code and projects on" },
  newsOn: { pt: "Novidades no", en: "News on" },
  contactTitle: { pt: "Bora destravar seu próximo passo?", en: "Ready to unlock your next step?" },
  contactText: { pt: "Seja para sair do layoff, migrar de stack ou tirar uma dúvida de arquitetura.", en: "Bouncing back from a layoff, switching stacks or an architecture question: it all starts here." },
} satisfies Record<string, L>;

// Header switch between the human site and the Agent view.
export const modeCopy = {
  aria: { pt: "Modo de visualização", en: "View mode" },
  human: { pt: "UI", en: "UI" },
  agent: { pt: ">_ IA", en: ">_ AI" },
} satisfies Record<string, L>;

// Contact palette: one tap copies a ready message to paste on LinkedIn .
export const contactTopics: { label: L; hint: L; message: L }[] = [
  {
    label: { pt: "Preciso de ajuda para recolocação", en: "I need help getting back to work" },
    hint: { pt: "Layoff ou mercado", en: "Layoff or job market" },
    message: {
      pt: "Oi Rogério! Vi a meta de recolocação no seu site. Fui afetado(a) por um layoff (ou conheço alguém que foi) e queria apoio com currículo, portfólio e preparação técnica.",
      en: "Hi Rogério! I saw the placement goal on your site. I was hit by a layoff (or know someone who was) and would like help with résumé, portfolio and technical prep.",
    },
  },
  {
    label: { pt: "Tenho uma dúvida técnica ou de carreira", en: "I have a technical or career question" },
    hint: { pt: "Pode virar artigo!", en: "It might become an article!" },
    message: {
      pt: "Oi Rogério! Vim pelo seu site e tenho uma dúvida de arquitetura ou carreira que talvez renda artigo:",
      en: "Hi Rogério! I came from your site and have an architecture or career question that might make a good article:",
    },
  },
  {
    label: { pt: "Sou recrutador e tenho vagas", en: "I'm a recruiter with openings" },
    hint: { pt: "Para a comunidade", en: "For the community" },
    message: {
      pt: "Oi Rogério! Sou recrutador(a) e tenho vagas que podem servir para a comunidade que você apoia.",
      en: "Hi Rogério! I'm a recruiter and have openings that could fit the community you support.",
    },
  },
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

// Thumbs up "I know this flow" at the end of ecosystem articles and the progress on /ecossistema.
export const knownFlowCopy = {
  question: { pt: "Consegue explicar esse fluxo para alguém, sem olhar?", en: "Can you explain this flow to someone without looking?" },
  button: { pt: "Conheço esse fluxo", en: "I know this flow" },
  done: { pt: "Você marcou que conhece esse fluxo.", en: "You marked that you know this flow." },
  undo: { pt: "Desfazer joinha", en: "Undo thumbs up" },
  markLabel: { pt: "Você conhece esse fluxo", en: "You know this flow" },
  progressTitle: { pt: "Sua revisão de fundamentos", en: "Your fundamentals review" },
  flows: { pt: "fluxos", en: "flows" },
  howTo: {
    pt: "Leia cada artigo do ciclo e, no fim, dê joinha só se conseguir explicar o fluxo sem olhar. Fica salvo neste navegador.",
    en: "Read each article in the cycle and, at the end, give it a thumbs up only if you can explain the flow without looking. It stays saved in this browser.",
  },
  allDone: { pt: "Todos os fluxos revisados. Hora de mostrar isso numa entrevista.", en: "Every flow reviewed. Time to show it in an interview." },
  send: { pt: "Enviar meu progresso para o Rogério", en: "Send my progress to Rogério" },
  copy: { pt: "Copiar meu progresso", en: "Copy my progress" },
  copied: { pt: "Copiado. Cole na conversa com o Rogério.", en: "Copied. Paste it in your chat with Rogério." },
  msgIntro: { pt: "Oi Rogério! Revisão de fundamentos do ecossistema:", en: "Hi Rogério! Ecosystem fundamentals review:" },
  msgKnown: { pt: "Conheço:", en: "I know:" },
  msgMissing: { pt: "Falta revisar:", en: "Still to review:" },
} satisfies Record<string, L>;
