"use client";

import { Command } from "cmdk";
import { FileText, Search, Compass } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export type SearchItem = { href: string; title: string; hint?: string };

const PAGES: SearchItem[] = [
  { href: "/trilha/", title: "Minha trilha" },
  { href: "/ranking/", title: "Ranking" },
  { href: "/ecossistema/", title: "Ecossistema" },
  { href: "/artigos/", title: "Todos os artigos" },
  { href: "/contribute/", title: "Contribuir" },
];

const groupClass =
  "[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:text-slate-500";
const itemClass =
  "flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-navy data-[selected=true]:bg-slate-100";

/** Search over articles and pages. Opens with Cmd+K or Ctrl+K. */
export function CommandMenu({ articles }: { articles: SearchItem[] }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Buscar"
        className="flex h-11 items-center gap-2 rounded-xl border border-slate-200 px-3 text-sm text-slate-600 transition-colors hover:text-navy focus-visible:outline-2 focus-visible:outline-accent"
      >
        <Search className="size-5" strokeWidth={1.75} />
        <span className="hidden lg:inline">Buscar</span>
        <kbd className="hidden rounded border border-slate-200 px-1.5 font-mono text-[11px] lg:inline">⌘K</kbd>
      </button>

      <Command.Dialog
        open={open}
        onOpenChange={setOpen}
        label="Buscar no site"
        overlayClassName="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
        contentClassName="fixed left-1/2 top-[14vh] z-[61] w-[min(560px,92vw)] -translate-x-1/2 overflow-hidden rounded-2xl border border-slate-200 bg-surface shadow-2xl"
      >
        <Command.Input
          placeholder="Buscar artigos e páginas"
          className="w-full border-b border-slate-200 bg-transparent px-4 py-4 text-base text-navy outline-none placeholder:text-slate-500"
        />
        <Command.List className="max-h-[52vh] overflow-y-auto p-2">
          <Command.Empty className="px-3 py-6 text-center text-sm text-slate-500">
            Nenhum artigo com esse termo.
          </Command.Empty>
          <Command.Group heading="Artigos" className={groupClass}>
            {articles.map((a) => (
              <Command.Item key={a.href} value={`${a.title} ${a.hint ?? ""}`} onSelect={() => go(a.href)} className={itemClass}>
                <FileText className="size-4 shrink-0 text-engine" />
                {a.title}
              </Command.Item>
            ))}
          </Command.Group>
          <Command.Group heading="Páginas" className={groupClass}>
            {PAGES.map((p) => (
              <Command.Item key={p.href} value={p.title} onSelect={() => go(p.href)} className={itemClass}>
                <Compass className="size-4 shrink-0 text-slate-500" />
                {p.title}
              </Command.Item>
            ))}
          </Command.Group>
        </Command.List>
      </Command.Dialog>
    </>
  );
}
