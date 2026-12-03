"use client";

import { useEffect, useState } from "react";
import type { ArticleMeta } from "@/lib/articles";
import { ArticleCards } from "@/components/ArticleCards";
import { cn } from "@/lib/utils";
import { saveReaderContext } from "@/lib/reader-context";

type Filter = "todos" | "engenharia" | "negocio";
const options: { id: Filter; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "engenharia", label: "Engenharia" },
  { id: "negocio", label: "Negócio" },
];

// Audience filter for the article list. Reads ?para=engenharia|negocio so the home can link straight to a filtered list.
export function ArticleFilter({ articles }: { articles: ArticleMeta[] }) {
  const [filter, setFilter] = useState<Filter>("todos");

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
      <div role="radiogroup" aria-label="Filtrar artigos por público" className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={filter === o.id}
            onClick={() => choose(o.id)}
            className={cn(
              "min-h-11 rounded-full border-2 px-5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
              filter === o.id ? "border-ink bg-ink text-white" : "border-slate-300 bg-white text-ink hover:border-ink",
            )}
          >
            {o.label}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status" aria-live="polite">
        {shown.length} artigos
      </p>
      <ArticleCards articles={shown} />
    </div>
  );
}
