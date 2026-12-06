// The guided trail: the home is a short chat (2 to 4 taps) that routes to a persona, then /trilha/ shows one step at a time,
// in order: core steps first, advanced only after the core. A step unlocks only when the previous one is done ("I can explain it without looking").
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

// Entry chat (/trilha/): a few scripted questions route the reader to one persona, no AI behind it.
// Each option either opens another question (`next`) or picks the role. After the role comes the goal question.
export type ChatNodeId = "area" | "eng" | "lead" | "scope" | "product";
export type ChatOption = { label: L; hint?: L; next?: ChatNodeId; role?: TrailRole };
export const trailChat: Record<ChatNodeId, { ask: L; options: ChatOption[] }> = {
  area: {
    ask: { pt: "Oi! Vou montar seu módulo em poucas perguntas. Onde você está hoje?", en: "Hi! A few quick questions and you get your own module. Where are you today?" },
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

export const trailGoals: { id: TrailGoal; label: L }[] = [
  { id: "recolocacao", label: { pt: "Voltar ao mercado", en: "Get back to the market" } },
  { id: "promocao", label: { pt: "Ser promovido", en: "Get promoted" } },
  { id: "entrevista", label: { pt: "Passar em entrevista", en: "Pass interviews" } },
  { id: "atualizar", label: { pt: "Só me atualizar", en: "Just catch up" } },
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

// Advanced steps: they only open after every core step of the module is done.
// Everything else on the trail is core. Order inside each level follows the ecosystem.
export const advancedSlugs = [
  "eventos-e-mensageria",
  "saga-pattern",
  "outbox-pattern",
  "strangler-fig",
  "pod-x-load-balancer",
  "discovery-com-ia",
];

export const trailCopy = {
  eyebrow: { pt: "Sua trilha", en: "Your trail" },
  title: { pt: "Um passo de cada vez, na ordem certa.", en: "One step at a time, in the right order." },
  lead: {
    pt: "O próximo passo só abre quando você consegue explicar o atual sem olhar. O avançado só abre depois do essencial.",
    en: "The next step only opens when you can explain the current one without looking. Advanced only opens after the core.",
  },
  chatLabel: { pt: "Perguntas para montar sua trilha", en: "Questions to build your trail" },
  goal: { pt: "O que você quer agora?", en: "What do you want right now?" },
  nickAsk: { pt: "Último: escolha um apelido para o ranking anônimo do seu cargo.", en: "Last one: pick a nickname for your role's anonymous ranking." },
  nickHint: { pt: "Nada de nome real. 3 a 24 letras, números, espaço, - ou _.", en: "No real names. 3 to 24 letters, digits, spaces, - or _." },
  nickLabel: { pt: "Apelido", en: "Nickname" },
  nickShuffle: { pt: "Outro apelido", en: "Shuffle" },
  nickJoin: { pt: "Entrar no ranking anônimo do meu cargo", en: "Join my role's anonymous ranking" },
  nickBad: { pt: "Use 3 a 24 letras, números, espaço, - ou _.", en: "Use 3 to 24 letters, digits, spaces, - or _." },
  result: { pt: "Pronto. Seu módulo:", en: "Done. Your module:" },
  steps: { pt: "passos, na ordem", en: "steps, in order" },
  coreCount: { pt: "essenciais", en: "core" },
  advancedCount: { pt: "avançados", en: "advanced" },
  undo: { pt: "Voltar uma pergunta", en: "Back one question" },
  restart: { pt: "Recomeçar", en: "Start over" },
  start: { pt: "Abrir meu módulo", en: "Open my module" },
  starting: { pt: "Abrindo...", en: "Opening..." },
  savedHere: {
    pt: "Sem login, sem cadastro. Seu progresso fica neste navegador; no ranking vai só o apelido, o cargo e quantos passos você fez.",
    en: "No login, no sign-up. Your progress stays in this browser; the ranking only gets your nickname, role and how many steps you finished.",
  },
  step: { pt: "Passo", en: "Step" },
  of: { pt: "de", en: "of" },
  now: { pt: "Agora", en: "Now" },
  minutes: { pt: "min", en: "min" },
  open: { pt: "Estudar este passo", en: "Study this step" },
  done: { pt: "Concluí: consigo explicar sem olhar", en: "Done: I can explain it without looking" },
  doneHint: { pt: "Explicou para alguém sem olhar? Então pode marcar.", en: "Explained it to someone without looking? Then mark it." },
  next: { pt: "Próximo passo", en: "Next step" },
  continueStep: { pt: "Continuar: passo", en: "Continue: step" },
  myTrailBack: { pt: "Minha trilha", en: "My trail" },
  locked: { pt: "Trancado", en: "Locked" },
  completed: { pt: "Concluído", en: "Done" },
  core: { pt: "Essencial (obrigatório)", en: "Core (required)" },
  advanced: { pt: "Avançado", en: "Advanced" },
  advancedLocked: { pt: "Abre quando o essencial estiver completo.", en: "Opens once the core is complete." },
  advancedOpen: { pt: "Essencial completo. O avançado está liberado.", en: "Core complete. Advanced is unlocked." },
  finishedTitle: { pt: "Trilha completa.", en: "Trail complete." },
  finishedText: { pt: "Você passou por todo o caminho. Veja sua posição e conte o que faltou.", en: "You went through the whole path. Check your spot and tell us what was missing." },
  change: { pt: "Trocar módulo", en: "Change module" },
  gateLocked: { pt: "Na sua trilha, este passo ainda está trancado. Termine antes:", en: "On your trail, this step is still locked. Finish first:" },
  gateCurrent: { pt: "Este é o seu passo atual na trilha.", en: "This is your current step on the trail." },
  backToTrail: { pt: "Voltar para a minha trilha", en: "Back to my trail" },
  readFirst: { pt: "Leia, rode a simulação e só depois marque.", en: "Read it, run the simulation and only then mark it." },
  welcomeBack: { pt: "Bem-vindo de volta", en: "Welcome back" },
} satisfies Record<string, L>;
