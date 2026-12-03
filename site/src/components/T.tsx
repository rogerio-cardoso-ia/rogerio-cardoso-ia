import type { L } from "@/lib/i18n";

// Renders copy in both languages; CSS shows the one in <html data-lang>. Works in server and client components.
// Without an English version, the Portuguese text shows in both languages.
export function T({ t, pt, en }: { t?: L; pt?: string; en?: string }) {
  const p = t?.pt ?? pt ?? "";
  const e = t ? t.en : en;
  if (!e || e === p) return <>{p}</>;
  return (
    <>
      <span data-l="pt" lang="pt-BR">{p}</span>
      <span data-l="en" lang="en">{e}</span>
    </>
  );
}
