"use client";

import { useEffect, useState } from "react";
import type { ArticleMeta } from "@/lib/articles";
import { ArticleCards } from "@/components/ArticleCards";
import { cn } from "@/lib/utils";
import { contextLabelL, saveReaderContext } from "@/lib/reader-context";
import { T } from "@/components/T";
import { useLang } from "@/components/useLang";
import { type L, pick } from "@/lib/i18n";
import { ui } from "@/content/ui-copy";

type Filter = "todos" | "engenharia" | "negocio";
const options: { id: Filter; label: L }[] = [
  { id: "todos", label: ui.filterAll },
  { id: "engenharia", label: contextLabelL.engenharia },
  { id: "negocio", label: contextLabelL.negocio },
];

// Audience filter for the article list. Reads ?para=engenharia|negocio so the home can link straight to a filtered list.
export function ArticleFilter({ articles }: { articles: ArticleMeta[] }) {
  const [filter, setFilter] = useState<Filter>("todos");
  const lang = useLang();

  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("para");
    if (p === "engenharia" || p === "negocio") setFilter(p);
  }, []);

  function choose(f: Filter) {
    setFilter(f);
    // Picking a side on the list is the same choice as on the home: the menu follows it.
    saveReaderContext(f === "todos" ? null : f);
    const url = new URL(window.location.href);
    if (f === "todos") url.searchParams.delete("para");
    else url.searchParams.set("para", f);
    window.history.replaceState(window.history.state, "", url);
  }

  const shown = filter === "todos" ? articles : articles.filter((a) => a.audience.includes(filter));

  return (
    <div className="flex flex-col gap-8">
      <div role="radiogroup" aria-label={pick(ui.filterAria, lang)} className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={filter === o.id}
            onClick={() => choose(o.id)}
            className={cn(
              "min-h-11 rounded-full border-2 px-5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
              filter === o.id ? "border-ink bg-ink text-paper" : "border-slate-300 bg-surface text-ink hover:border-ink",
            )}
          >
            <T t={o.label} />
          </button>
        ))}
      </div>
      <p className="sr-only" role="status" aria-live="polite">
        {shown.length} {pick(ui.articles, lang).toLowerCase()}
      </p>
      <ArticleCards articles={shown} />
    </div>
  );
}
