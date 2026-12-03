"use client";

// Which context the reader chose on the home: engenharia or negocio.
// The context page (/engenharia/, /negocio/) sets it; the header menu, the bottom bar and the article
// "back" link follow it. Kept in the URL path first, then in localStorage as a light convenience.
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export type ReaderContext = "engenharia" | "negocio";

export const contextLabel: Record<ReaderContext, string> = { engenharia: "Engenharia", negocio: "Negócio" };
export const contextLabelL: Record<ReaderContext, { pt: string; en: string }> = {
  engenharia: { pt: "Engenharia", en: "Engineering" },
  negocio: { pt: "Negócio", en: "Business" },
};
export const contextPath = (c: ReaderContext) => `/${c}/`;
export const otherContext = (c: ReaderContext): ReaderContext => (c === "engenharia" ? "negocio" : "engenharia");

const KEY = "reader-context";
const EVENT = "reader-context-change";

const isContext = (v: unknown): v is ReaderContext => v === "engenharia" || v === "negocio";

export function saveReaderContext(c: ReaderContext | null) {
  try {
    if (c) localStorage.setItem(KEY, c);
    else localStorage.removeItem(KEY);
  } catch {
    // Storage can be blocked (private mode, embedded views). The path still carries the context.
  }
  window.dispatchEvent(new Event(EVENT));
}

function readStored(): ReaderContext | null {
  try {
    const v = localStorage.getItem(KEY);
    return isContext(v) ? v : null;
  } catch {
    return null;
  }
}

/** The current context: from the path on a context page, from ?para= on the article list, else the last choice. */
export function useReaderContext(): ReaderContext | null {
  const pathname = usePathname();
  const [ctx, setCtx] = useState<ReaderContext | null>(null);

  useEffect(() => {
    const fromPath = pathname.split("/")[1];
    const fromQuery = new URLSearchParams(window.location.search).get("para");
    if (isContext(fromPath)) {
      saveReaderContext(fromPath);
    } else if (pathname.startsWith("/artigos") && isContext(fromQuery)) {
      saveReaderContext(fromQuery);
    }
    const sync = () => setCtx(readStored());
    sync();
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, [pathname]);

  return ctx;
}
