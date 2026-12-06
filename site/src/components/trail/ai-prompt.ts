// Builds the "Study with my AI" script: the step, the author's view and tutor rules,
// so any AI the reader uses follows this site's direction instead of a generic answer.
import { trailGoals, trailRoles } from "@/content/trail";
import { type Lang, pick } from "@/lib/i18n";
import type { Persona } from "@/lib/trail-state";
import type { TrailStep } from "@/lib/trail";

export function buildAiPrompt(step: TrailStep, next: TrailStep | undefined, persona: Persona, lang: Lang): string {
  const role = trailRoles.find((r) => r.id === persona.role)!;
  const goal = trailGoals.find((g) => g.id === persona.goal)!;
  const en = lang === "en";
  const title = en && step.title.en ? step.title.en : step.title.pt;
  const summary = en && step.summary.en ? step.summary.en : step.summary.pt;
  const take = en ? step.take.en ?? step.take.pt : step.take.pt;
  const nextTitle = next ? (en && next.title.en ? next.title.en : next.title.pt) : null;

  if (en) {
    return [
      `I want to study "${title}" following Rogério Cardoso's trail (${step.url}).`,
      `My profile: ${pick(role.label, lang)} (${pick(role.hint, lang).toLowerCase()}). My goal: ${pick(goal.label, lang).toLowerCase()}.`,
      "",
      "Key points of this step:",
      ...summary.map((s) => `- ${s}`),
      take ? `\nThe author's view: "${take}"` : "",
      "",
      "Be my tutor, following this direction and not a generic answer:",
      "1. Explain the topic in a few lines, with an example from my day to day.",
      "2. Then ask me 3 questions, one at a time, and wait for my answer before correcting.",
      `3. ${pick(goal.aiHint, lang)}`,
      "4. If I get it wrong, explain again in a different way.",
      "5. At the end, tell me whether I can explain it without looking.",
      nextTitle ? `Do not move on to other topics: the next step of my trail is "${nextTitle}".` : "This is the last step of my trail.",
    ].filter((l) => l !== "").join("\n");
  }
  return [
    `Quero estudar "${title}" seguindo a trilha do Rogério Cardoso (${step.url}).`,
    `Meu perfil: ${pick(role.label, lang)} (${pick(role.hint, lang).toLowerCase()}). Meu objetivo: ${pick(goal.label, lang).toLowerCase()}.`,
    "",
    "Pontos principais deste passo:",
    ...summary.map((s) => `- ${s}`),
    take ? `\nVisão do autor: "${take}"` : "",
    "",
    "Seja meu tutor, seguindo essa direção e não uma resposta genérica:",
    "1. Explique o tema em poucas linhas, com um exemplo do meu dia a dia.",
    "2. Depois me faça 3 perguntas, uma de cada vez, e espere minha resposta antes de corrigir.",
    `3. ${pick(goal.aiHint, lang)}`,
    "4. Se eu errar, explique de novo de outro jeito.",
    "5. No fim, me diga se eu já consigo explicar sem olhar.",
    nextTitle ? `Não avance para outros temas: o próximo passo da minha trilha é "${nextTitle}".` : "Este é o último passo da minha trilha.",
  ].filter((l) => l !== "").join("\n");
}
