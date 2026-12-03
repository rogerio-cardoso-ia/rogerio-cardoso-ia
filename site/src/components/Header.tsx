"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useDualMode } from "@/components/DualModeProvider";
import { SocialLinks } from "@/components/SocialLinks";
import { type ReaderContext, contextLabel, contextPath, otherContext, useReaderContext } from "@/lib/reader-context";

type NavLink = { href: string; label: string };

// No context yet: the menu offers the choice. With a context: only what belongs to it, plus a way to switch.
function menuLinks(ctx: ReaderContext | null): { main: NavLink[]; more: NavLink[] } {
  if (!ctx) {
    return {
      main: [
        { href: "/", label: "Início" },
        { href: contextPath("engenharia"), label: "Sou de engenharia" },
        { href: contextPath("negocio"), label: "Sou de negócio" },
      ],
      more: [
        { href: "/ecossistema/", label: "Ecossistema" },
        { href: "/artigos/", label: "Todos os artigos" },
        { href: "/laboratorio/", label: "Laboratório" },
        { href: "/#contato", label: "Contato" },
      ],
    };
  }
  const other = otherContext(ctx);
  return {
    main: [
      { href: contextPath(ctx), label: "Minha jornada" },
      { href: `/artigos/?para=${ctx}`, label: `Artigos de ${contextLabel[ctx].toLowerCase()}` },
      { href: "/ecossistema/", label: "Ecossistema" },
      { href: "/laboratorio/", label: "Laboratório" },
    ],
    more: [
      { href: contextPath(other), label: `Trocar para ${contextLabel[other]}` },
      { href: "/", label: "Início" },
      { href: "/#contato", label: "Contato" },
    ],
  };
}

export function Header() {
  const { mode, setMode } = useDualMode();
  const pathname = usePathname();
  const ctx = useReaderContext();
  const agent = mode === "agent";
  const links = menuLinks(ctx);
  const item = (l: NavLink) => {
    const current = l.href === pathname;
    return (
      <SheetClose asChild key={l.href}>
        <Link
          href={l.href}
          aria-current={current ? "page" : undefined}
          className={cn(
            "rounded-xl px-3 py-3 text-lg font-semibold text-navy hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-accent",
            current && "bg-slate-100",
          )}
        >
          {l.label}
        </Link>
      </SheetClose>
    );
  };
  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b backdrop-blur-md transition-colors",
        agent ? "border-zinc-800 bg-terminal/85" : "border-slate-200/70 bg-white/80",
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-[1180px] items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="group flex min-w-0 items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-accent" aria-label="Rogério Cardoso, início">
          <span
            aria-hidden="true"
            className="grid size-10 shrink-0 -rotate-6 place-items-center rounded-[4px] bg-terracotta font-hand text-[22px] font-bold text-navy shadow-md transition-transform group-hover:rotate-0"
          >
            RC
          </span>
          <span className={cn("hidden truncate text-lg font-extrabold tracking-tight sm:block", agent ? "font-mono text-zinc-100" : "text-navy")}>
            Rogério Cardoso
          </span>
        </Link>
        {ctx && !agent && (
          <Link
            href={contextPath(ctx)}
            className="hidden min-h-11 shrink-0 items-center rounded-full bg-slate-100 px-4 text-sm font-bold text-navy hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-accent md:inline-flex"
          >
            {contextLabel[ctx]}
          </Link>
        )}
        <span className="flex-1" aria-hidden="true" />

        <div className="flex items-center gap-2 sm:gap-3">
          <SocialLinks className={agent ? "text-zinc-100" : "text-navy"} />
          {agent && (
            <button
              type="button"
              onClick={() => setMode("human")}
              className="min-h-11 rounded-xl bg-terminal-accent px-4 font-mono text-sm font-bold text-terminal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terminal-accent"
            >
              Voltar ao site
            </button>
          )}
          <Sheet>
            <SheetTrigger
              className={cn(
                "min-h-11 rounded-xl border-2 px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                agent ? "border-zinc-600 font-mono text-zinc-100 hover:bg-zinc-800" : "border-navy text-navy hover:bg-slate-100",
              )}
            >
              Menu
            </SheetTrigger>
            <SheetContent aria-describedby="menu-desc">
              <SheetTitle className="text-xl font-extrabold text-navy">Navegação</SheetTitle>
              <SheetDescription id="menu-desc" className="sr-only">Links principais do site</SheetDescription>
              {ctx && <p className="px-3 pt-2 text-sm font-semibold text-slate-500">Você está em {contextLabel[ctx]}</p>}
              <nav aria-label="Principal" className="flex flex-col">
                {links.main.map(item)}
              </nav>
              <hr className="my-2 border-slate-200" />
              <nav aria-label="Mais" className="flex flex-col">
                {links.more.map(item)}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
