// The guided trail (/trilha/): the reader builds a persona in two taps and studies one step at a time,
// in order. A step unlocks only when the previous one is done ("I can explain it without looking").
// Step order comes from the ecosystem (site-data.ts), filtered by the persona's audience, plus the intros below.
import type { L } from "@/lib/i18n";

export type TrailRole = "dev" | "coordenador" | "pm" | "qa" | "agil" | "comecando";
export type TrailGoal = "recolocacao" | "promocao" | "entrevista" | "atualizar";

/** Persona key: "role:goal". */
export const trailKey = (role: TrailRole, goal: TrailGoal) => `${role}:${goal}`;

export const trailRoles: { id: TrailRole; audience: "engenharia" | "negocio" | "todos"; label: L; hint: L }[] = [
  { id: "dev", audience: "engenharia", label: { pt: "Dev com estrada", en: "Experienced dev" }, hint: { pt: "Back, front ou eng. de software. Conheço sistema antigo e quero me atualizar", en: "Back end, front end or software engineer. I know legacy systems and want to catch up" } },
  { id: "coordenador", audience: "todos", label: { pt: "Coordenador de TI", en: "IT manager" }, hint: { pt: "Lidero times e preciso me reciclar na engenharia de hoje", en: "I lead teams and need to refresh on today's engineering" } },
  { id: "pm", audience: "negocio", label: { pt: "PM ou PO", en: "PM or PO" }, hint: { pt: "Decido o produto e quero entender a engenharia", en: "I decide the product and want to understand engineering" } },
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
      { id: "coordenador", label: { pt: "Coordenação ou gestão de TI", en: "IT lead or manager" } },
      { id: "pm", label: { pt: "PM ou PO", en: "PM or PO" } },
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

export const trailGoals: { id: TrailGoal; label: L; aiHint: L }[] = [
  { id: "recolocacao", label: { pt: "Voltar ao mercado", en: "Get back to the market" }, aiHint: { pt: "Me ajude a contar esse tema como uma história real de experiência para uma entrevista.", en: "Help me tell this topic as a real experience story for an interview." } },
  { id: "promocao", label: { pt: "Ser promovido", en: "Get promoted" }, aiHint: { pt: "Mostre como eu levaria esse tema para uma decisão do meu time.", en: "Show how I would bring this topic into a decision for my team." } },
  { id: "entrevista", label: { pt: "Passar em entrevista", en: "Pass interviews" }, aiHint: { pt: "Faça as perguntas como numa entrevista técnica, e me dê nota de 0 a 10 em cada resposta.", en: "Ask the questions as in a technical interview, and grade each answer from 0 to 10." } },
  { id: "atualizar", label: { pt: "Só me atualizar", en: "Just catch up" }, aiHint: { pt: "Compare com o jeito que isso era feito em sistemas antigos.", en: "Compare it with how this was done in older systems." } },
];

// Steps before the ecosystem, by role (and by goal when it matters). Slugs must be published articles.
export const trailIntros: { role: TrailRole; goal?: TrailGoal; slugs: string[] }[] = [
  { role: "dev", goal: "recolocacao", slugs: ["do-layoff-a-lideranca"] },
  { role: "coordenador", goal: "recolocacao", slugs: ["do-layoff-a-lideranca"] },
  { role: "pm", slugs: ["pm-e-po-qual-a-diferenca", "do-po-ao-product-builder"] },
  { role: "agil", slugs: ["pm-e-po-qual-a-diferenca", "do-po-ao-product-builder"] },
];

export const trailCopy = {
  eyebrow: { pt: "Sua trilha", en: "Your trail" },
  title: { pt: "Um passo de cada vez, na ordem certa.", en: "One step at a time, in the right order." },
  lead: {
    pt: "Qualquer IA responde o que você pergunta. Aqui você recebe o caminho: do problema ao produto rodando, com a minha visão de quem viveu. O próximo passo só abre quando você consegue explicar o atual sem olhar.",
    en: "Any AI answers what you ask. Here you get the path: from the problem to the product running, with my view from experience. The next step only opens when you can explain the current one without looking.",
  },
  whoAreYou: { pt: "1. Quem é você?", en: "1. Who are you?" },
  goal: { pt: "2. O que você quer agora?", en: "2. What do you want now?" },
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
