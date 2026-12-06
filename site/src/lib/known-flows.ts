"use client";

// Flows the reader marked as "I know this flow" (thumbs up at the end of each ecosystem article).
// Kept only in this browser's localStorage: no backend, no tracking. The reader can send the progress
// to the author by WhatsApp from /ecossistema/.
import { useEffect, useState } from "react";

const KEY = "known-flows";
const EVENT = "known-flows-change";

function read(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(v) ? v.filter((s): s is string => typeof s === "string") : [];
  } catch {
    return [];
  }
}

function write(list: string[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    // Storage can be blocked (private mode, embedded views). The mark then lasts only for this page view.
  }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: list }));
}

export function useKnownFlows() {
  const [known, setKnown] = useState<string[]>([]);
  useEffect(() => {
    setKnown(read());
    const sync = (e: Event) => setKnown(e instanceof CustomEvent && Array.isArray(e.detail) ? e.detail : read());
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  const toggle = (slug: string) => {
    const now = read();
    write(now.includes(slug) ? now.filter((s) => s !== slug) : [...now, slug]);
  };
  const add = (slug: string) => {
    const now = read();
    if (!now.includes(slug)) write([...now, slug]);
  };
  return { known, toggle, add };
}
