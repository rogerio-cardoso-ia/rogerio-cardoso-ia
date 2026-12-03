// Site language: Brazilian Portuguese or English. Browser-safe (no Node APIs).
// Static export, no server: both languages ship in the HTML and CSS hides the inactive one
// (see `T` and the [data-l] rules in globals.css). The language comes from the reader's choice
// (PT/EN switch in the header, kept in localStorage) or, on the first visit, from the phone or browser language.

export type Lang = "pt" | "en";

/** A piece of copy in both languages. `en` is optional: without it the Portuguese text shows in both. */
export type L = { pt: string; en?: string };

export const LANG_KEY = "lang";
export const LANG_EVENT = "lang-change";

// Runs in <head> before the first paint, so there is no flash of the wrong language.
export const langBootScript = `(function(){try{var l=localStorage.getItem("${LANG_KEY}");if(l!=="pt"&&l!=="en"){var n=(navigator.languages&&navigator.languages[0])||navigator.language||"";l=/^pt/i.test(n)?"pt":"en"}var d=document.documentElement;d.dataset.lang=l;d.lang=l==="pt"?"pt-BR":"en"}catch(e){}})();`;

export function readLang(): Lang {
  if (typeof document === "undefined") return "pt";
  return document.documentElement.dataset.lang === "en" ? "en" : "pt";
}

export function setLang(lang: Lang) {
  const d = document.documentElement;
  d.dataset.lang = lang;
  d.lang = lang === "pt" ? "pt-BR" : "en";
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    // Storage can be blocked (private mode, embedded views). The switch still works for this page.
  }
  window.dispatchEvent(new Event(LANG_EVENT));
}

/** Plain string for attributes (aria-label, title) that CSS cannot swap. */
export const pick = (t: L, lang: Lang): string => (lang === "en" && t.en ? t.en : t.pt);

export function formatDateIn(iso: string, lang: Lang): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString(lang === "en" ? "en-US" : "pt-BR", { day: "numeric", month: "long", year: "numeric" });
}
