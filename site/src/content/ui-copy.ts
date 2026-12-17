import type { L } from "@/lib/i18n";

// Interface copy. The site shows English only (see lib/i18n.ts); the pt side is kept as reference.
// Articles have their own English file (slug.en.md, see lib/articles.ts); articles without one show in Portuguese.

export const ui = {
  skip: { pt: "Pular para o conteúdo", en: "Skip to content" },
  homeAria: { pt: "Reskill Trail, início", en: "Reskill Trail, home" },
  ranking: { pt: "Ranking", en: "Ranking" },
  contribute: { pt: "Contribuir", en: "Contribute" },
  footerLine: {
    pt: "Gratuito e anônimo. Mantido por contribuidores voluntários.",
    en: "Free and anonymous. Kept by volunteer contributors.",
  },
  footerIdeas: { pt: "Ideias, sugestões ou contato", en: "Ideas, suggestions or contact" },
  menu: { pt: "Menu", en: "Menu" },
  openMenu: { pt: "Abrir menu", en: "Open menu" },
  closeMenu: { pt: "Fechar menu", en: "Close menu" },
  nav: { pt: "Navegação", en: "Navigation" },
  navDesc: { pt: "Links principais do site", en: "Main site links" },
  home: { pt: "Início", en: "Home" },
  ecosystem: { pt: "Ecossistema", en: "Ecosystem" },
  allArticles: { pt: "Todos os artigos", en: "All articles" },
  contact: { pt: "Contato", en: "Contact" },
  myTrail: { pt: "Minha trilha", en: "My trail" },
  articles: { pt: "Artigos", en: "Articles" },
  minRead: { pt: "min de leitura", en: "min read" },
  ptOnly: { pt: "", en: "In Portuguese" },
  ptOnlyNote: { pt: "", en: "This step is still in Portuguese. Use your browser's translate for now: an English version is on the way." },
  backTo: { pt: "Voltar para", en: "Back to" },
  inThirtySeconds: { pt: "Em 30 segundos", en: "In 30 seconds" },
  myTake: { pt: "Na prática:", en: "In practice:" },
  wantDetail: { pt: "Quero o detalhe", en: "Show me the details" },
  inThisArticle: { pt: "Neste artigo", en: "In this article" },
  soon: { pt: "em breve", en: "soon" },
  footerLicense: { pt: "Pode compartilhar os textos citando a fonte, sem uso comercial.", en: "You may share the texts with credit, for non-commercial use." },
  filterAll: { pt: "Todos", en: "All" },
  filterAria: { pt: "Filtrar artigos por público", en: "Filter articles by audience" },
  articlesLead: { pt: "Leituras curtas, com a visão prática e as referências no fim.", en: "Short reads, with a practical take and the references at the end." },
} satisfies Record<string, L>;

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
  copy: { pt: "Copiar meu progresso", en: "Copy my progress" },
  copied: { pt: "Copiado. Cole onde quiser compartilhar.", en: "Copied. Paste it wherever you want to share it." },
  msgIntro: { pt: "Minha revisão de fundamentos do ecossistema:", en: "My ecosystem fundamentals review:" },
  msgKnown: { pt: "Conheço:", en: "I know:" },
  msgMissing: { pt: "Falta revisar:", en: "Still to review:" },
} satisfies Record<string, L>;

export const startCopy = {
  title: { pt: "Volte para o jogo, um passo de cada vez.", en: "Get back in the game, one step at a time." },
  lead: {
    pt: "Responda o chat, receba seu módulo e faça o essencial antes do avançado. Sem login.",
    en: "Answer the chat, get your own module, finish the core before the advanced. No login.",
  },
  continue: { pt: "Continuar minha trilha", en: "Continue my trail" },
  newModule: { pt: "Começar outro módulo", en: "Start a different module" },
} satisfies Record<string, L>;

export const rankingCopy = {
  title: { pt: "Ranking anônimo por cargo", en: "Anonymous ranking by role" },
  lead: {
    pt: "Só apelidos. Ninguém sabe quem é quem: o que conta é quanto da trilha do seu cargo você já fez.",
    en: "Nicknames only. Nobody knows who is who: what counts is how much of your role's trail you finished.",
  },
  pickRole: { pt: "Cargo", en: "Role" },
  empty: { pt: "Ninguém deste cargo ainda. Seja o primeiro.", en: "Nobody from this role yet. Be the first." },
  loading: { pt: "Carregando...", en: "Loading..." },
  offline: { pt: "Não deu para carregar o ranking agora. Tente de novo em instantes.", en: "Couldn't load the ranking right now. Try again in a moment." },
  you: { pt: "você", en: "you" },
  yourSpot: { pt: "Sua posição", en: "Your spot" },
  notIn: { pt: "Você ainda não está no ranking. Entre pelo chat da página inicial.", en: "You're not on the ranking yet. Join it from the chat on the home page." },
  start: { pt: "Começar pelo chat", en: "Start with the chat" },
  leave: { pt: "Sair do ranking e apagar meu apelido", en: "Leave the ranking and delete my nickname" },
  left: { pt: "Pronto: seu apelido foi apagado do ranking.", en: "Done: your nickname was deleted from the ranking." },
  steps: { pt: "passos", en: "steps" },
  retention: {
    pt: "Quem fica 180 dias sem avançar sai do ranking automaticamente.",
    en: "Anyone with no progress for 180 days drops off the ranking automatically.",
  },
} satisfies Record<string, L>;

export const contributeCopy = {
  title: { pt: "Contribuir", en: "Contribute" },
  lead: {
    pt: "Este site é mantido por voluntários. Tem uma ideia, achou um erro, quer ajudar ou falar com quem mantém? Mande aqui.",
    en: "This site is kept by volunteers. Got an idea, found a mistake, want to help or reach the people behind it? Send it here.",
  },
  kind: { pt: "Sobre o quê?", en: "What is it about?" },
  kindIdea: { pt: "Ideia ou sugestão", en: "Idea or suggestion" },
  kindVolunteer: { pt: "Quero ser voluntário", en: "I want to volunteer" },
  kindContact: { pt: "Falar com quem mantém", en: "Reach the maintainers" },
  message: { pt: "Mensagem", en: "Message" },
  messageHint: { pt: "10 a 1000 caracteres.", en: "10 to 1000 characters." },
  contact: { pt: "Como te responder (opcional)", en: "How to reply to you (optional)" },
  contactHint: { pt: "E-mail ou LinkedIn. Deixe vazio para ficar anônimo.", en: "Email or LinkedIn. Leave it empty to stay anonymous." },
  send: { pt: "Enviar", en: "Send" },
  sending: { pt: "Enviando...", en: "Sending..." },
  sent: { pt: "Recebido. Obrigado por ajudar.", en: "Got it. Thanks for helping." },
  tooMany: { pt: "Muitos envios seguidos. Tente de novo daqui a uma hora.", en: "Too many messages in a row. Try again in an hour." },
  failed: { pt: "Não deu para enviar agora. Confira a mensagem e tente de novo.", en: "Couldn't send it right now. Check the message and try again." },
  privacy: {
    pt: "Guardamos só o que você escreveu, por até 1 ano, e só os mantenedores leem.",
    en: "We keep only what you wrote, for up to one year, and only the maintainers read it.",
  },
} satisfies Record<string, L>;
