"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { T } from "@/components/T";
import { pick, type L } from "@/lib/i18n";
import { ui } from "@/content/ui-copy";
import { brand } from "@/content/brand";
import { CommandMenu, type SearchItem } from "@/components/CommandMenu";
import { ThemeToggle } from "@/components/ThemeToggle";

// Lean header with two groups: the owner's personal site, then the Reskill Trail product.
const personal: { href: string; label: L }[] = [
  { href: "/", label: ui.home },
  { href: "/#projetos", label: { pt: "Projetos", en: "Projects" } },
  { href: "/#ferramentas", label: { pt: "Ferramentas de IA", en: "AI tools" } },
  { href: "/artigos/", label: { pt: "Artigos", en: "Articles" } },
  { href: "/contribute/", label: { pt: "Contato", en: "Contact" } },
];
const reskill: { href: string; label: L }[] = [
  { href: "/reskill/", label: { pt: "Começar a trilha", en: "Start the trail" } },
  { href: "/trilha/", label: ui.myTrail },
  { href: "/ranking/", label: ui.ranking },
  { href: "/reskill/#skills", label: { pt: "Skills", en: "Skills" } },
  { href: "/reskill/#lab", label: { pt: "Laboratório", en: "Lab" } },
];
// Desktop bar: the personal sections plus one entry point to the product.
const desktop: { href: string; label: L }[] = [
  ...personal.slice(1, 4),
  { href: "/reskill/", label: { pt: "Reskill Trail", en: "Reskill Trail" } },
];

export function Header({ articles }: { articles: SearchItem[] }) {
  const pathname = usePathname();
  const item = (l: { href: string; label: L }) => {
    const current = l.href === pathname;
    return (
      <SheetClose asChild key={l.href}>
        <Link
          href={l.href}
          aria-current={current ? "page" : undefined}
          className={cn(
            "rounded-xl px-3 py-2.5 text-base font-medium text-navy hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-accent",
            current && "bg-slate-100",
          )}
        >
          <T t={l.label} />
        </Link>
      </SheetClose>
    );
  };
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-200 bg-paper/70 backdrop-blur-md backdrop-saturate-150">
      <div className="mx-auto flex h-[72px] max-w-[1180px] items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="group flex min-w-0 items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-accent" aria-label={pick(ui.homeAria)}>
          <span
            aria-hidden="true"
            className="grid size-10 shrink-0 place-items-center rounded-[10px] border border-engine/40 text-[15px] font-extrabold tracking-tighter text-ink shadow-[inset_0_0_12px_rgba(56,189,248,0.12)] transition-shadow group-hover:shadow-[0_0_22px_rgba(56,189,248,0.3),inset_0_0_12px_rgba(56,189,248,0.18)]"
          >
            {brand.mark}
          </span>
          <span className="truncate text-lg font-semibold tracking-tight text-navy">{brand.name}</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {desktop.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={l.href === pathname ? "page" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center rounded-full px-4 text-sm font-bold text-slate-600 hover:text-navy focus-visible:outline-2 focus-visible:outline-accent",
                l.href === pathname && "bg-slate-100 text-navy",
              )}
            >
              <T t={l.label} />
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
        <CommandMenu articles={articles} />
        <ThemeToggle />
        <Sheet>
          <SheetTrigger
            aria-label={pick(ui.openMenu)}
            className="grid size-11 place-items-center rounded-xl border border-slate-200 bg-slate-50 text-navy transition-transform hover:bg-slate-100 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:hidden"
          >
            <Menu className="size-6" strokeWidth={1.75} aria-hidden="true" />
          </SheetTrigger>
          <SheetContent aria-describedby="menu-desc" closeLabel={pick(ui.closeMenu)}>
            <SheetTitle className="text-xl font-semibold text-navy"><T t={ui.nav} /></SheetTitle>
            <SheetDescription id="menu-desc" className="sr-only"><T t={ui.navDesc} /></SheetDescription>
            <nav aria-label={brand.name} className="flex flex-col">
              <p className="px-3 pb-1 font-mono text-xs uppercase tracking-wider text-slate-500">{brand.name}</p>
              {personal.map(item)}
            </nav>
            <hr className="my-3 border-slate-200" />
            <nav aria-label="Reskill Trail" className="flex flex-col">
              <p className="px-3 pb-1 font-mono text-xs uppercase tracking-wider text-slate-500">Reskill Trail</p>
              {reskill.map(item)}
            </nav>
          </SheetContent>
        </Sheet>
        </div>
      </div>
    </header>
  );
}
