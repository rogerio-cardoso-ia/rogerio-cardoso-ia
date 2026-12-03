"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/articles";
import { cn } from "@/lib/utils";

// Lateral index on desktop, collapsible list on phones. Highlights the section in view.
export function ArticleToc({ items, label = "Neste artigo" }: { items: TocItem[]; label?: string }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-88px 0px -65% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [items]);

  if (items.length < 2) return null;
  const list = (
    <ol className="flex flex-col gap-1 border-l border-slate-200 text-sm">
      {items.map((i) => (
        <li key={i.id}>
          <a
            href={`#${i.id}`}
            aria-current={active === i.id ? "location" : undefined}
            className={cn(
              "-ml-px block border-l-2 py-1.5 pl-3 leading-snug transition-colors focus-visible:outline-2 focus-visible:outline-accent",
              active === i.id ? "border-accent font-semibold text-ink" : "border-transparent text-slate-600 hover:text-ink",
            )}
          >
            {i.text}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <details className="mb-6 rounded-xl border border-slate-200 bg-surface p-4 lg:hidden">
        <summary className="min-h-6 cursor-pointer font-bold text-ink">{label}</summary>
        <nav aria-label={label} className="mt-3">{list}</nav>
      </details>
      <nav aria-label={label} className="sticky top-[96px] hidden max-h-[calc(100vh-120px)] overflow-auto lg:block">
        <p className="mb-3 text-sm font-bold text-ink">{label}</p>
        {list}
      </nav>
    </>
  );
}
