// The site is English only: readers who want another language use the browser's translate.
// Copy still lives as { pt, en } pairs (older content has only `pt`), and every helper here
// picks the English side, falling back to Portuguese when there is no English yet.

export type Lang = "pt" | "en";

/** A piece of copy. `en` is what shows; `pt` is the fallback for older content without English. */
export type L = { pt: string; en?: string };

export const readLang = (): Lang => "en";

/** Plain string for attributes (aria-label, title). */
export const pick = (t: L, _lang: Lang = "en"): string => t.en ?? t.pt;

export function formatDateIn(iso: string, _lang: Lang = "en"): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" });
}
