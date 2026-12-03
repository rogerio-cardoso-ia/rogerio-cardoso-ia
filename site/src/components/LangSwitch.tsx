"use client";

import { Languages } from "lucide-react";
import { cn } from "@/lib/utils";
import { setLang } from "@/lib/i18n";
import { useLang } from "@/components/useLang";

// PT/EN switch in the header. Shows the language you switch TO, labelled in that language.
export function LangSwitch({ className }: { className?: string }) {
  const lang = useLang();
  const next = lang === "pt" ? "en" : "pt";
  return (
    <button
      type="button"
      onClick={() => setLang(next)}
      aria-label={next === "en" ? "Read in English" : "Ler em português"}
      title={next === "en" ? "Read in English" : "Ler em português"}
      className={cn(
        "inline-flex min-h-11 items-center gap-1.5 rounded-xl px-2.5 text-sm font-bold opacity-80 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        className,
      )}
    >
      <Languages className="size-5" aria-hidden="true" />
      <span>{next === "en" ? "EN" : "PT"}</span>
    </button>
  );
}
