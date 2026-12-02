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
    "Ajuda devs e PMs com estrada a se atualizar em arquitetura moderna e IA sem recomeçar do zero. Escreve artigos curtos sobre arquitetura, IA em produção, produto e carreira.",
};

// Bento cards on the home page.
export const bentoTracks = {
  devs: {
    kicker: "Trilha Devs",
    title: "Engenharia que aguenta produção",
    text: "Para quem já tem estrada: legado, arquitetura e IA em produção, sem jogar fora o que você já sabe.",
    topics: ["Legado x modernização", "Guardrails", "RAG", "Avaliação determinística"],
  },
  product: {
    kicker: "Trilha PMs",
    title: "Decidir sem precisar codar",
    text: "Para PMs com estrada (que muitas vezes também fazem o papel de PO): decisões técnicas e o que está por trás de um produto com IA.",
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
export const writingNote =
  "A ideia, a estrutura e os exemplos são meus. Uso inteligência artificial para organizar o rascunho, reviso cada parágrafo e confiro as referências antes de publicar.";

export const credentials = [
  "Engenheiro de Computação",
  "MBA em Engenharia de Software pela USP",
  "Especialização em Inteligência Artificial pela FIAP",
  "Mais de 10 anos construindo sistemas para o mercado financeiro",
];

export const studySteps = [
  {
    title: "Chega a revisão",
    text: "Uma foto ou o texto da revisão que a escola mandou para a prova.",
  },
  {
    title: "O material é preparado",
    text: "Uma inteligência artificial separa os temas e monta resumos curtos e exercícios no nível do aluno.",
  },
  {
    title: "Um adulto confere",
    text: "Pai, mãe ou responsável revisa antes. Nada chega ao aluno sem essa conferência.",
  },
  {
    title: "O aluno estuda",
    text: "No papel ou no celular, com resumo, exercícios e gabarito.",
  },
];

export const studyPrinciples = [
  { title: "Menos tela", text: "A folha é feita para imprimir. A tela serve para preparar, não para prender." },
  { title: "Gratuito e sem anúncio", text: "Não vende nada para o aluno e não mostra propaganda." },
  { title: "Dados mínimos", text: "Sem nome, foto ou escola do aluno. Só o conteúdo da revisão." },
  { title: "Adulto no controle", text: "A tecnologia prepara, um adulto aprova. Sempre." },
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
    stage: "testing",
    title: "Caderno de Estudos",
    text: "Transforma a revisão da escola em uma folha de estudo para imprimir. Usado em casa: 2 de 2 alunos com nota máxima.",
    link: { href: "/reforco-escolar/", label: "Ver o projeto" },
  },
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

// Experienced people come first: they are the main focus. Beginners have their own track.
export const devTracks = [
  {
    id: "lapidar-quem-tem-estrada",
    audience: "dev" as const,
    level: "experiente" as const,
    title: "Lapidar quem já tem estrada",
    text: "Para devs que conhecem sistemas e fluxos antigos por dentro e querem se atualizar sem jogar fora o que já sabem.",
    topics: [
      "Legado x modernização: acabou a era do projeto de milhões",
      "Do VB6, .NET e Java para arquitetura moderna: o que muda de verdade",
      "Como entender um sistema que ninguém documentou",
      "IA com regras: como evitar que o modelo erre no que importa",
      "Usar IA no trabalho sem ficar dependente dela",
    ],
  },
  {
    id: "po-ao-product-builder",
    audience: "pm" as const,
    level: "experiente" as const,
    title: "De PM a product builder",
    text: "Para PMs com estrada, que muitas vezes também fazem o papel de PO: entender engenharia, prototipar com IA e conversar de igual com o time, sem virar programador.",
    topics: [
      "De PM a product builder: o que muda e como se preparar",
      "PM e PO: qual a diferença?",
      "Discovery: para que serve, de verdade",
      "Event Storming explicado para PMs",
      "O que é uma API, explicado sem código",
      "IA no produto: quando faz sentido e quanto custa",
    ],
  },
  {
    id: "entrar-no-mercado",
    audience: "dev" as const,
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

// Real results only. No names, schools or photos of children. Ask the parents before adding a result.
export const studyStats = [
  { value: "2", label: "alunos acompanhados" },
  { value: "2 de 2", label: "com nota máxima depois de estudar com o Caderno" },
  { value: "[X]", label: "provas e trabalhos estudados" },
];

export const studyResults = [
  {
    who: "Aluno do [ANO]º ano",
    result: "Nota máxima nas provas de [MATÉRIAS / BIMESTRE]",
    note: "Estudou com as folhas de revisão, [X] minutos por dia na semana da prova.",
  },
  {
    who: "Aluna do [ANO]º ano",
    result: "Nota máxima no trabalho de [MATÉRIA]",
    note: "[UMA LINHA SOBRE COMO USOU O CADERNO]",
  },
];

// Only keep this if it is true: how many families you can follow closely at the same time.
export const pilotCapacity = {
  text: "Estou acompanhando poucas famílias por vez, para conferir cada folha de perto.",
  slots: "[N] famílias por vez",
};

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
  { value: "2 de 2", label: "alunos com nota máxima depois de estudar com o Caderno" },
  { value: "1", label: "dev recolocado no mercado" },
  { value: "1", label: "dev promovido" },
];
