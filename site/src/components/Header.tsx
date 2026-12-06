"use client";

import Link from "next/link";
import { Menu, MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useDualMode } from "@/components/DualModeProvider";
import { SocialLinks } from "@/components/SocialLinks";
import { type ReaderContext, contextLabelL, contextPath, otherContext, useReaderContext } from "@/lib/reader-context";
import { LangSwitch } from "@/components/LangSwitch";
import { ModeSwitch } from "@/components/ModeSwitch";
import { T } from "@/components/T";
import { useLang } from "@/components/useLang";
import { pick, type L } from "@/lib/i18n";
import { ui } from "@/content/ui-copy";
import { primaryContact } from "@/content/registry";
import { usePersona } from "@/lib/trail-state";

type NavLink = { href: string; label: L };

const join = (a: L, b: L, lower = false): L => {
  const f = (x: string) => (lower ? x.toLowerCase() : x);
  return { pt: `${a.pt} ${f(b.pt)}`, en: `${a.en} ${f(b.en ?? b.pt)}` };
};

// No context yet: the menu offers the choice. With a context: only what belongs to it, plus a way to switch.
// With a trail persona: the trail first and little else, so the reader follows the order.
function menuLinks(ctx: ReaderContext | null, trail: boolean): { main: NavLink[]; more: NavLink[] } {
  if (trail) {
    return {
      main: [
        { href: "/trilha/", label: ui.myTrail },
        { href: "/ecossistema/", label: ui.ecosystem },
        { href: "/#contato", label: ui.contact },
      ],
      more: [
        { href: "/", label: ui.home },
        { href: "/artigos/", label: ui.allArticles },
        { href: "/laboratorio/", label: ui.lab },
      ],
    };
  }
  if (!ctx) {
    return {
      main: [
        { href: "/", label: ui.home },
        { href: "/trilha/", label: ui.myTrail },
        { href: contextPath("engenharia"), label: ui.iAmEngineering },
        { href: contextPath("negocio"), label: ui.iAmBusiness },
      ],
      more: [
        { href: "/ecossistema/", label: ui.ecosystem },
        { href: "/artigos/", label: ui.allArticles },
        { href: "/laboratorio/", label: ui.lab },
        { href: "/#contato", label: ui.contact },
      ],
    };
  }
  const other = otherContext(ctx);
  return {
    main: [
      { href: "/trilha/", label: ui.myTrail },
      { href: contextPath(ctx), label: ui.myJourney },
      { href: `/artigos/?para=${ctx}`, label: join(ui.articlesOf, contextLabelL[ctx], true) },
      { href: "/ecossistema/", label: ui.ecosystem },
      { href: "/laboratorio/", label: ui.lab },
    ],
    more: [
      { href: contextPath(other), label: join(ui.switchTo, contextLabelL[other]) },
      { href: "/", label: ui.home },
      { href: "/#contato", label: ui.contact },
    ],
  };
}

export function Header() {
  const { mode } = useDualMode();
  const pathname = usePathname();
  const ctx = useReaderContext();
  const agent = mode === "agent";
  const { persona } = usePersona();
  const links = menuLinks(ctx, Boolean(persona));
  const lang = useLang();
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
          <T t={l.label} />
        </Link>
      </SheetClose>
    );
  };
  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b backdrop-blur-md transition-colors",
        agent ? "border-zinc-800 bg-terminal/85" : "border-white/[0.08] bg-paper/70 backdrop-saturate-150",
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-[1180px] items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="group flex min-w-0 items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-accent" aria-label={pick(ui.homeAria, lang)}>
          <span
            aria-hidden="true"
            className="grid size-10 shrink-0 place-items-center rounded-[10px] border border-engine/40 text-[15px] font-extrabold tracking-tighter text-ink shadow-[inset_0_0_12px_rgba(56,189,248,0.12)] transition-shadow group-hover:shadow-[0_0_22px_rgba(56,189,248,0.3),inset_0_0_12px_rgba(56,189,248,0.18)]"
          >
            RC
          </span>
          <span className={cn("hidden truncate text-lg font-extrabold tracking-tight sm:block", agent ? "font-mono text-zinc-100" : "text-navy")}>
            Rogério Cardoso
          </span>
        </Link>
        {ctx && !agent && !persona && (
          <Link
            href={contextPath(ctx)}
            className="hidden min-h-11 shrink-0 items-center rounded-full border border-white/10 bg-slate-100 px-4 text-sm font-bold text-navy hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-accent md:inline-flex"
          >
            <T t={contextLabelL[ctx]} />
          </Link>
        )}
        <span className="flex-1" aria-hidden="true" />

        <div className="flex items-center gap-1 sm:gap-3">
          <SocialLinks className={cn("hidden md:flex", agent ? "text-zinc-100" : "text-navy")} />
          {!agent && <LangSwitch className="text-navy" />}
          <ModeSwitch />
          <Sheet>
            <SheetTrigger
              aria-label={pick(ui.openMenu, lang)}
              className={cn(
                "grid size-11 place-items-center rounded-xl transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                agent ? "text-zinc-100 hover:bg-zinc-800" : "border border-white/10 bg-[#0E0E11] text-navy hover:bg-slate-100",
              )}
            >
              <Menu className="size-6" strokeWidth={1.75} aria-hidden="true" />
            </SheetTrigger>
            <SheetContent aria-describedby="menu-desc" closeLabel={pick(ui.closeMenu, lang)}>
              <SheetTitle className="text-xl font-extrabold text-navy"><T t={ui.nav} /></SheetTitle>
              <SheetDescription id="menu-desc" className="sr-only"><T t={ui.navDesc} /></SheetDescription>
              {ctx && !persona && <p className="px-3 pt-2 text-sm font-semibold text-slate-500"><T t={ui.youAreIn} /> <T t={contextLabelL[ctx]} /></p>}
              <nav aria-label="Principal" className="flex flex-col">
                {links.main.map(item)}
              </nav>
              <hr className="my-2 border-slate-200" />
              <nav aria-label="Mais" className="flex flex-col">
                {links.more.map(item)}
              </nav>
              <div className="mt-auto flex flex-col gap-3 pt-4">
                <a
                  href={primaryContact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary w-full active:scale-[0.98]"
                >
                  <MessageCircle className="size-5" strokeWidth={1.75} aria-hidden="true" />
                  <T t={ui.talkCareer} />
                </a>
                <SocialLinks className="justify-center text-navy" />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
