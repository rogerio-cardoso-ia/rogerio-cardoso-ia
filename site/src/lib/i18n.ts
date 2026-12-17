// Site copy is Brazilian Portuguese: the audience reads Portuguese. Code, names and docs stay in English.
// Copy lives as { pt, en } pairs; `pt` is what shows. `en` is kept only as a reference for older content.

export type Lang = "pt" | "en";

/** A piece of copy. `pt` is what shows. */
export type L = { pt: string; en?: string };

export const readLang = (): Lang => "pt";

/** Plain string for attributes (aria-label, title). */
export const pick = (t: L, _lang: Lang = "pt"): string => t.pt;

export function formatDateIn(iso: string, _lang: Lang = "pt"): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
}
