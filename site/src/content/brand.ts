// Site identity. The site is the owner's personal site (content/owner.ts, content/about.ts).
// Reskill Trail is one of the owner's projects and lives at /reskill/.
export const brand = {
  name: "Rogério Cardoso",
  mark: "RC",
  tagline: "Engenharia de software, produto e IA, estudados em público.",
  description:
    "Site pessoal de Rogério Cardoso de Oliveira: engenheiro de software há mais de uma década, estudando IA, Product Engineering e Forward Deployed Engineering. Projetos, ferramentas de IA que criei e artigos.",
};

export const product = {
  name: "Reskill Trail",
  tagline: "A tecnologia muda o tempo todo. Volte para o jogo, um passo de cada vez.",
  description:
    "Uma trilha de estudo gratuita e anônima para devs, QAs, tech leads, gestores, PMs e agilistas: responda um chat curto, receba seu módulo, faça o essencial antes do avançado e suba no ranking anônimo do seu cargo.",
};

// Public by design: the publishable key only reaches the RPCs in supabase/migrations
// (tables are in a private schema, deny-all). Change both if the project moves.
export const backend = {
  url: "https://ucedfpiocihjrfjsbbmv.supabase.co",
  publishableKey: "sb_publishable_UgaD9b0TM4bMLcHejmM-vQ_OiyIIUL4",
};
