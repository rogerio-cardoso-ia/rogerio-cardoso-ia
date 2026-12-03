"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Home, Map, Network, Repeat } from "lucide-react";
import { useDualMode } from "@/components/DualModeProvider";
import { cn } from "@/lib/utils";
import { contextLabel, contextPath, otherContext, useReaderContext } from "@/lib/reader-context";

// Phone-only bar, like an app tab bar: shows up once the reader has chosen a context.
// Hidden on the home (the choice is already on screen), on desktop (the header has room) and in the Agent view.
export function BottomNav() {
  const pathname = usePathname();
  const ctx = useReaderContext();
  const { mode } = useDualMode();
  if (!ctx || pathname === "/" || mode === "agent") return null;

  const other = otherContext(ctx);
  const items = [
    { href: "/", label: "Início", Icon: Home, match: (p: string) => p === "/" },
    { href: contextPath(ctx), label: "Jornada", Icon: Map, match: (p: string) => p === contextPath(ctx) },
    { href: `/artigos/?para=${ctx}`, label: "Artigos", Icon: BookOpen, match: (p: string) => p.startsWith("/artigos") },
    { href: "/ecossistema/", label: "Ecossistema", Icon: Network, match: (p: string) => p.startsWith("/ecossistema") },
    { href: contextPath(other), label: contextLabel[other], Icon: Repeat, match: () => false },
  ];

  return (
    <>
      <div className="h-[calc(64px+env(safe-area-inset-bottom))] md:hidden" aria-hidden="true" />
      <nav
        aria-label={`Menu de ${contextLabel[ctx]}`}
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
      >
        {items.map(({ href, label, Icon, match }) => {
          const current = match(pathname);
          return (
            <Link
              key={href}
              href={href}
              aria-current={current ? "page" : undefined}
              className={cn(
                "flex min-h-16 flex-col items-center justify-center gap-1 text-[11px] font-semibold focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent",
                current ? "text-navy" : "text-slate-500",
              )}
            >
              <span className={cn("grid size-8 place-items-center rounded-full transition-colors", current ? "bg-navy text-white" : "bg-slate-100 text-navy")}>
                <Icon className="size-[18px]" aria-hidden="true" />
              </span>
              {label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
