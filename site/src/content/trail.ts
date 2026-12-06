// The guided trail (/trilha/): the reader answers a short chat (2 to 4 taps) that routes to a persona, then studies one step at a time,
// in order. A step unlocks only when the previous one is done ("I can explain it without looking").
// Step order comes from the ecosystem (site-data.ts), filtered by the persona's audience, plus the intros below.
import type { L } from "@/lib/i18n";

export type TrailRole =
  | "dev"
  | "qa"
  | "techlead"
  | "coordenador"
  | "gerente-sistemas"
  | "pm"
  | "gerente-produtos"
  | "agil"
  | "comecando";
export type TrailGoal = "recolocacao" | "promocao" | "entrevista" | "atualizar";

/** Persona key: "role:goal". */
export const trailKey = (role: TrailRole, goal: TrailGoal) => `${role}:${goal}`;

export const trailRoles: { id: TrailRole; audience: "engenharia" | "negocio" | "todos"; label: L; hint: L }[] = [
  { id: "dev", audience: "engenharia", label: { pt: "Dev com estrada", en: "Experienced dev" }, hint: { pt: "Back, front ou eng. de software. Conheço sistema antigo e quero me atualizar", en: "Back end, front end or software engineer. I know legacy systems and want to catch up" } },
  { id: "techlead", audience: "engenharia", label: { pt: "Tech lead", en: "Tech lead" }, hint: { pt: "Lidero tecnicamente o time e ainda escrevo ou reviso código", en: "I lead the team technically and still write or review code" } },
  { id: "coordenador", audience: "todos", label: { pt: "Coordenação de sistemas", en: "Engineering manager" }, hint: { pt: "Tech manager, coordenador de sistemas ou IT lead: cuido de pessoas, entregas e sustentação de 1 a 3 squads", en: "Tech manager, systems coordinator or IT lead: I handle people, delivery and support for 1 to 3 squads" } },
  { id: "gerente-sistemas", audience: "todos", label: { pt: "Gerente de sistemas", en: "IT manager" }, hint: { pt: "Respondo por vários sistemas ou áreas, orçamento, fornecedores e coordenadores", en: "I own several systems or areas, budget, vendors and leads" } },
  { id: "pm", audience: "negocio", label: { pt: "PM ou PO", en: "PM or PO" }, hint: { pt: "Decido o produto e quero entender a engenharia", en: "I decide the product and want to understand engineering" } },
  { id: "gerente-produtos", audience: "negocio", label: { pt: "Gerente de produtos", en: "Product manager lead" }, hint: { pt: "Head ou group PM: lidero PMs e o portfólio de produtos", en: "Head of product or group PM: I lead PMs and the product portfolio" } },
  { id: "qa", audience: "engenharia", label: { pt: "QA", en: "QA" }, hint: { pt: "Meu papel está mudando com a IA e quero chegar na frente", en: "My role is changing with AI and I want to get ahead" } },
  { id: "agil", audience: "negocio", label: { pt: "Scrum Master ou Agile Master", en: "Scrum Master or Agile Master" }, hint: { pt: "Meu cargo está sumindo e quero migrar para produto ou engenharia", en: "My role is fading and I want to move into product or engineering" } },
  { id: "comecando", audience: "todos", label: { pt: "Começando agora", en: "Just starting" }, hint: { pt: "Estudando ou mudando de área", en: "Studying or changing careers" } },
];

// Home: the six personas grouped into three clean track cards. Each link opens /trilha/?perfil=<role>.
export const trailGroups: { id: "dev" | "gestao" | "base"; title: L; text: L; roles: { id: TrailRole; label: L }[] }[] = [
  {
    id: "dev",
    title: { pt: "Dev com estrada (Revisão & Reciclagem)", en: "Seasoned dev (Review & Reskilling)" },
    text: {
      pt: "Já programa ou atuou em sistemas antigos e quer revisar fundamentos, arquitetura e práticas atuais sem começar do zero.",
      en: "You already code or worked on older systems and want to review fundamentals, architecture and today's practices without starting over.",
    },
    roles: [
      { id: "dev", label: { pt: "Back, front ou eng. de software", en: "Back end, front end or software eng." } },
      { id: "qa", label: { pt: "QA", en: "QA" } },
      { id: "techlead", label: { pt: "Tech lead", en: "Tech lead" } },
    ],
  },
  {
    id: "gestao",
    title: { pt: "Coordenação, Gestão & PMs", en: "Leads, Managers & PMs" },
    text: {
      pt: "Para quem lidera ou decide o produto e quer reciclar engenharia, produto e IA para decidir melhor e apoiar o time sem ruído.",
      en: "For people who lead or own the product and want to refresh engineering, product and AI to decide better and back the team without noise.",
    },
    roles: [
      { id: "coordenador", label: { pt: "Coordenação de sistemas", en: "Engineering manager" } },
      { id: "gerente-sistemas", label: { pt: "Gerente de sistemas", en: "IT manager" } },
      { id: "pm", label: { pt: "PM ou PO", en: "PM or PO" } },
      { id: "gerente-produtos", label: { pt: "Gerente de produtos", en: "Product manager lead" } },
      { id: "agil", label: { pt: "Scrum ou Agile Master", en: "Scrum or Agile Master" } },
    ],
  },
  {
    id: "base",
    title: { pt: "Começando agora (Base limpa)", en: "Just starting (Clean slate)" },
    text: {
      pt: "Entrando na área ou migrando? Entenda como produto, código e entrega funcionam na vida real.",
      en: "Getting into tech or switching careers? See how product, code and delivery work in real life.",
    },
    roles: [{ id: "comecando", label: { pt: "Começar pela base", en: "Start from the basics" } }],
  },
];

// Entry chat (/trilha/): a few scripted questions route the reader to one persona, no AI behind it.
// Each option either opens another question (`next`) or picks the role. After the role comes the goal question.
export type ChatNodeId = "area" | "eng" | "lead" | "scope" | "product";
export type ChatOption = { label: L; hint?: L; next?: ChatNodeId; role?: TrailRole };
export const trailChat: Record<ChatNodeId, { ask: L; options: ChatOption[] }> = {
  area: {
    ask: { pt: "Oi! Vou montar seu módulo em poucas perguntas. Onde você está hoje?", en: "Hi! I'll build your module in a few questions. Where are you today?" },
    options: [
      { label: { pt: "Escrevo código ou testo", en: "I write code or test" }, next: "eng" },
      { label: { pt: "Lidero time ou área de TI", en: "I lead a team or IT area" }, next: "lead" },
      { label: { pt: "Produto ou agilidade", en: "Product or agile" }, next: "product" },
      { label: { pt: "Estou começando", en: "I'm just starting" }, role: "comecando" },
    ],
  },
  eng: {
    ask: { pt: "Qual é o seu foco?", en: "What's your focus?" },
    options: [
      { label: { pt: "Back, front ou eng. de software", en: "Back end, front end or software eng." }, role: "dev" },
      { label: { pt: "QA", en: "QA" }, role: "qa" },
    ],
  },
  lead: {
    ask: { pt: "Você ainda escreve ou revisa código no dia a dia?", en: "Do you still write or review code day to day?" },
    options: [
      { label: { pt: "Sim, sou referência técnica", en: "Yes, I'm the technical reference" }, role: "techlead" },
      { label: { pt: "Não, cuido de pessoas e entregas", en: "No, I handle people and delivery" }, next: "scope" },
    ],
  },
  scope: {
    ask: { pt: "Qual é o tamanho do seu escopo?", en: "How big is your scope?" },
    options: [
      { label: { pt: "1 a 3 squads", en: "1 to 3 squads" }, hint: { pt: "Tech manager, coordenador de sistemas, IT lead", en: "Tech manager, systems coordinator, IT lead" }, role: "coordenador" },
      { label: { pt: "Vários sistemas ou áreas", en: "Several systems or areas" }, hint: { pt: "Orçamento, fornecedores e coordenadores abaixo de mim", en: "Budget, vendors and leads reporting to me" }, role: "gerente-sistemas" },
    ],
  },
  product: {
    ask: { pt: "Qual é o seu papel?", en: "What's your role?" },
    options: [
      { label: { pt: "PM ou PO", en: "PM or PO" }, role: "pm" },
      { label: { pt: "Gerente de produtos", en: "Product manager lead" }, hint: { pt: "Lidero PMs e o portfólio", en: "I lead PMs and the portfolio" }, role: "gerente-produtos" },
      { label: { pt: "Scrum ou Agile Master", en: "Scrum or Agile Master" }, role: "agil" },
    ],
  },
};

export const trailGoals: { id: TrailGoal; label: L; aiHint: L }[] = [
  { id: "recolocacao", label: { pt: "Voltar ao mercado", en: "Get back to the market" }, aiHint: { pt: "Me ajude a contar esse tema como uma história real de experiência para uma entrevista.", en: "Help me tell this topic as a real experience story for an interview." } },
  { id: "promocao", label: { pt: "Ser promovido", en: "Get promoted" }, aiHint: { pt: "Mostre como eu levaria esse tema para uma decisão do meu time.", en: "Show how I would bring this topic into a decision for my team." } },
  { id: "entrevista", label: { pt: "Passar em entrevista", en: "Pass interviews" }, aiHint: { pt: "Faça as perguntas como numa entrevista técnica, e me dê nota de 0 a 10 em cada resposta.", en: "Ask the questions as in a technical interview, and grade each answer from 0 to 10." } },
  { id: "atualizar", label: { pt: "Só me atualizar", en: "Just catch up" }, aiHint: { pt: "Compare com o jeito que isso era feito em sistemas antigos.", en: "Compare it with how this was done in older systems." } },
];

// Steps before the ecosystem, by role (and by goal when it matters). Slugs must be published articles.
export const trailIntros: { role: TrailRole; goal?: TrailGoal; slugs: string[] }[] = [
  { role: "dev", goal: "recolocacao", slugs: ["do-layoff-a-lideranca"] },
  { role: "techlead", goal: "recolocacao", slugs: ["do-layoff-a-lideranca"] },
  { role: "coordenador", goal: "recolocacao", slugs: ["do-layoff-a-lideranca"] },
  { role: "gerente-sistemas", goal: "recolocacao", slugs: ["do-layoff-a-lideranca"] },
  { role: "gerente-sistemas", slugs: ["legado-x-modernizacao", "discovery-com-ia"] },
  { role: "pm", slugs: ["pm-e-po-qual-a-diferenca", "do-po-ao-product-builder"] },
  { role: "gerente-produtos", slugs: ["do-po-ao-product-builder", "para-que-serve-discovery", "discovery-com-ia"] },
  { role: "agil", slugs: ["pm-e-po-qual-a-diferenca", "do-po-ao-product-builder"] },
];

export const trailCopy = {
  eyebrow: { pt: "Sua trilha", en: "Your trail" },
  title: { pt: "Um passo de cada vez, na ordem certa.", en: "One step at a time, in the right order." },
  lead: {
    pt: "Qualquer IA responde o que você pergunta. Aqui você recebe o caminho: do problema ao produto rodando, com a minha visão de quem viveu. O próximo passo só abre quando você consegue explicar o atual sem olhar.",
    en: "Any AI answers what you ask. Here you get the path: from the problem to the product running, with my view from experience. The next step only opens when you can explain the current one without looking.",
  },
  chatLabel: { pt: "Perguntas para montar sua trilha", en: "Questions to build your trail" },
  goal: { pt: "Último: o que você quer agora?", en: "Last one: what do you want now?" },
  result: { pt: "Pronto. Seu módulo:", en: "Done. Your module:" },
  steps: { pt: "passos, na ordem", en: "steps, in order" },
  undo: { pt: "Voltar uma pergunta", en: "Back one question" },
  restart: { pt: "Recomeçar", en: "Start over" },
  start: { pt: "Começar minha trilha", en: "Start my trail" },
  savedHere: { pt: "Fica salvo só neste navegador. Sem login, sem cadastro.", en: "Saved only in this browser. No login, no sign-up." },
  step: { pt: "Passo", en: "Step" },
  of: { pt: "de", en: "of" },
  now: { pt: "Agora", en: "Now" },
  minutes: { pt: "min", en: "min" },
  open: { pt: "Estudar este passo", en: "Study this step" },
  studyAi: { pt: "Estudar com minha IA", en: "Study with my AI" },
  studyAiHint: { pt: "Copia um roteiro com a minha visão para colar no ChatGPT, Claude ou Gemini. A IA vira seu tutor e testa você.", en: "Copies a script with my view to paste into ChatGPT, Claude or Gemini. The AI becomes your tutor and tests you." },
  copied: { pt: "Roteiro copiado. Cole na sua IA.", en: "Script copied. Paste it into your AI." },
  done: { pt: "Concluí: consigo explicar sem olhar", en: "Done: I can explain it without looking" },
  doneHint: { pt: "Explicou para a sua IA ou para alguém? Então pode marcar.", en: "Explained it to your AI or to someone? Then you can mark it." },
  next: { pt: "Próximo passo", en: "Next step" },
  continueStep: { pt: "Continuar: passo", en: "Continue: step" },
  myTrailBack: { pt: "Minha trilha", en: "My trail" },
  locked: { pt: "Trancado", en: "Locked" },
  completed: { pt: "Concluído", en: "Done" },
  ahead: { pt: "O que vem depois", en: "What comes next" },
  finishedTitle: { pt: "Trilha completa.", en: "Trail complete." },
  finishedText: { pt: "Você passou por todo o caminho. Me conta no LinkedIn: eu respondo pessoalmente.", en: "You went through the whole path. Tell me on LinkedIn: I answer personally." },
  change: { pt: "Trocar persona", en: "Change persona" },
  gateLocked: { pt: "Na sua trilha, este passo ainda está trancado. Termine antes:", en: "On your trail, this step is still locked. Finish first:" },
  gateCurrent: { pt: "Este é o seu passo atual na trilha.", en: "This is your current step on the trail." },
  backToTrail: { pt: "Voltar para a minha trilha", en: "Back to my trail" },
  readFirst: { pt: "Leia o artigo, rode a simulação e só depois marque.", en: "Read the article, run the simulation and only then mark it." },
} satisfies Record<string, L>;
