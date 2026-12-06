import type { L } from "@/lib/i18n";

// Renders the English copy, or the Portuguese text when there is no English version yet.
export function T({ t, pt, en }: { t?: L; pt?: string; en?: string }) {
  const e = t ? t.en : en;
  return <>{e ?? t?.pt ?? pt ?? ""}</>;
}
