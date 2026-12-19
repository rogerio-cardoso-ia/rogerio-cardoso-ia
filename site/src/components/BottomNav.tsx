"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageSquarePlus, Route, Trophy } from "lucide-react";
import { usePersona } from "@/lib/trail-state";
import { cn } from "@/lib/utils";
import { T } from "@/components/T";
import { pick } from "@/lib/i18n";
import { ui } from "@/content/ui-copy";

// Phone-only tab bar, once the reader has a module. Hidden on the personal home, on /reskill/ (the chat is the screen) and on desktop.
const items = [
  { href: "/trilha/", label: ui.myTrail, Icon: Route },
  { href: "/ranking/", label: ui.ranking, Icon: Trophy },
  { href: "/contribute/", label: ui.contribute, Icon: MessageSquarePlus },
];

export function BottomNav() {
  const pathname = usePathname();
  const { persona } = usePersona();
  if (!persona || pathname === "/" || pathname === "/reskill/") return null;
  return (
    <>
      <div className="h-[calc(64px+env(safe-area-inset-bottom))] md:hidden" aria-hidden="true" />
      <nav
        aria-label={pick(ui.myTrail)}
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-slate-200 bg-paper/85 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
      >
        {items.map(({ href, label, Icon }) => {
          const current = pathname.startsWith(href);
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
              <span className={cn("grid size-8 place-items-center rounded-full transition-colors", current ? "bg-ink text-paper" : "bg-slate-100 text-navy")}>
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
