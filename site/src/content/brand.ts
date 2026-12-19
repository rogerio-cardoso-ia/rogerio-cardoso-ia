// Site identity. The product is Reskill Trail; the owner appears only in the footer (content/owner.ts).
export const brand = {
  name: "Reskill Trail",
  mark: "RT",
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
