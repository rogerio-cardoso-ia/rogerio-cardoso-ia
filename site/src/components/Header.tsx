"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useDualMode } from "@/components/DualModeProvider";
import { SocialLinks } from "@/components/SocialLinks";

const links = [
  { href: "/", label: "Início" },
  { href: "/tecnologia/", label: "Trilhas" },
  { href: "/ecossistema/", label: "Ecossistema" },
  { href: "/artigos/", label: "Artigos" },
  { href: "/#arquitetura", label: "Arquitetura & IA" },
  { href: "/#contato", label: "Contato" },
];

export function Header() {
  const { mode, setMode } = useDualMode();
  const pathname = usePathname();
  const agent = mode === "agent";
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
              <nav aria-label="Principal" className="flex flex-col">
                {links.map((l) => {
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
                })}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
