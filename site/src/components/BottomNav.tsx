"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Home, Map, Network, Repeat } from "lucide-react";
import { useDualMode } from "@/components/DualModeProvider";
import { cn } from "@/lib/utils";
import { contextLabelL, contextPath, otherContext, useReaderContext } from "@/lib/reader-context";
import { T } from "@/components/T";
import { useLang } from "@/components/useLang";
import { pick } from "@/lib/i18n";
import { ui } from "@/content/ui-copy";

// Phone-only bar, like an app tab bar: shows up once the reader has chosen a context.
// Hidden on the home (the choice is already on screen), on desktop (the header has room) and in the Agent view.
export function BottomNav() {
  const pathname = usePathname();
  const ctx = useReaderContext();
  const { mode } = useDualMode();
  const lang = useLang();
  if (!ctx || pathname === "/" || mode === "agent") return null;

  const other = otherContext(ctx);
  const items = [
    { href: "/", label: ui.home, Icon: Home, match: (p: string) => p === "/" },
    { href: contextPath(ctx), label: ui.journey, Icon: Map, match: (p: string) => p === contextPath(ctx) },
    { href: `/artigos/?para=${ctx}`, label: ui.articles, Icon: BookOpen, match: (p: string) => p.startsWith("/artigos") },
    { href: "/ecossistema/", label: ui.ecosystem, Icon: Network, match: (p: string) => p.startsWith("/ecossistema") },
    { href: contextPath(other), label: contextLabelL[other], Icon: Repeat, match: () => false },
  ];

  return (
    <>
      <div className="h-[calc(64px+env(safe-area-inset-bottom))] md:hidden" aria-hidden="true" />
      <nav
        aria-label={`Menu ${pick(contextLabelL[ctx], lang)}`}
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
              <T t={label} />
            </Link>
          );
        })}
      </nav>
    </>
  );
}
