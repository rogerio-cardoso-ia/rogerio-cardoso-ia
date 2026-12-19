import Link from "next/link";
import { GraduationCap, NotebookPen } from "lucide-react";
import type { ReactNode } from "react";
import { T } from "@/components/T";
import { ui } from "@/content/ui-copy";
import { brand } from "@/content/brand";
import { owner } from "@/content/owner";

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-4">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-4">
      <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57v-2c-3.34.73-4.04-1.6-4.04-1.6-.55-1.4-1.34-1.77-1.34-1.77-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.6-2.67-.31-5.47-1.34-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.6-2.8 5.62-5.48 5.92.42.36.81 1.1.81 2.22v3.29c0 .32.21.69.82.57A12 12 0 0 0 12 .3Z" />
    </svg>
  );
}

// Brand tiles use each network's official color so they read at a glance.
const LINKS: { href: string; label: string; icon: ReactNode; tile: string }[] = [
  { href: owner.linkedin, label: "LinkedIn", icon: <LinkedInIcon />, tile: "bg-[#0A66C2] text-white" },
  { href: owner.github, label: "GitHub", icon: <GitHubIcon />, tile: "bg-[#181717] text-white ring-1 ring-white/15" },
  {
    href: owner.productStudies,
    label: "Estudos de Product Engineer",
    icon: <NotebookPen className="size-4" aria-hidden />,
    tile: "bg-gradient-to-br from-engine to-business text-white",
  },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xl font-semibold tracking-tight text-navy">{owner.name}</p>
          <p className="mt-1 max-w-md text-sm leading-relaxed text-slate-600">{owner.bio}</p>
          <ul className="mt-4 space-y-1.5 text-sm text-navy">
            {owner.credentials.map((c) => (
              <li key={c.title} className="flex items-center gap-2.5">
                <GraduationCap className="size-4 shrink-0 text-engine" aria-hidden />
                <span>
                  {c.title}
                  {c.school && <span className="text-slate-600">, {c.school}</span>}
                </span>
              </li>
            ))}
          </ul>
          {/* Same pattern as the Product Engineer study site: on phones LinkedIn and GitHub side by side,
              the last link full width below; wider screens: one row. */}
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
            {LINKS.map((l, i) => (
              <li key={l.label} className={i === LINKS.length - 1 ? "col-span-2" : undefined}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center gap-2.5 rounded-xl border border-slate-200 py-2 pl-2 pr-4 text-sm font-medium text-navy no-underline transition-colors hover:border-engine hover:text-navy"
                >
                  <span className={`grid size-8 place-items-center rounded-lg ${l.tile}`}>{l.icon}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3 text-sm text-slate-600 md:items-end md:text-right">
          <nav aria-label="Footer" className="flex flex-wrap gap-5">
            <Link href="/contribute/"><T t={ui.footerIdeas} /></Link>
            <Link href="/artigos/"><T t={ui.allArticles} /></Link>
            <a href="/feed.xml">RSS</a>
          </nav>
          <span className="max-w-sm">
            © {new Date().getFullYear()} {brand.name}. <T t={ui.footerLine} /> <T t={ui.footerLicense} />
          </span>
        </div>
      </div>
    </footer>
  );
}
