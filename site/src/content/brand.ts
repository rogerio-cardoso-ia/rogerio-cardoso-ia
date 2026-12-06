// Site identity. The site is not about any one person: it is kept by volunteer contributors.
export const brand = {
  name: "Reskill Trail",
  mark: "RT",
  tagline: "Tech changes all the time. Get back on track, one step at a time.",
  description:
    "A free, anonymous study trail for devs, QAs, tech leads, managers, PMs and agile folks: answer a short chat, get your own module, finish the core before the advanced, and climb the anonymous ranking of your role.",
};

// Public by design: the publishable key only reaches the RPCs in supabase/migrations
// (tables are in a private schema, deny-all). Change both if the project moves.
export const backend = {
  url: "https://ucedfpiocihjrfjsbbmv.supabase.co",
  publishableKey: "sb_publishable_UgaD9b0TM4bMLcHejmM-vQ_OiyIIUL4",
};
