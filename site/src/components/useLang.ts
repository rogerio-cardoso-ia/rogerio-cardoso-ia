"use client";

import { useEffect, useState } from "react";
import { type Lang, LANG_EVENT, readLang } from "@/lib/i18n";

/** Current language for client components that need a plain string (aria-label, title). Starts as "pt" to match the static HTML. */
export function useLang(): Lang {
  const [lang, setLangState] = useState<Lang>("pt");
  useEffect(() => {
    const sync = () => setLangState(readLang());
    sync();
    window.addEventListener(LANG_EVENT, sync);
    return () => window.removeEventListener(LANG_EVENT, sync);
  }, []);
  return lang;
}
