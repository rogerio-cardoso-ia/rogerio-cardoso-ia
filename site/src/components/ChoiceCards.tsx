import Link from "next/link";
import { ArrowRight, Briefcase, Compass, Cpu, GitMerge, Layers, Network, Rocket, Sparkles, SquareTerminal, Zap } from "lucide-react";
import { contexts } from "@/content/registry";
import { T } from "@/components/T";
import { contextsEn, ui } from "@/content/ui-copy";
import { cn } from "@/lib/utils";

// The single choice of the site: engenharia or negócio, as two bento cards. Each opens the page with the whole context.
// Topic icons follow the order of contexts[id].topics in site-data.ts. Topics are static tags, not filters.
const items = [
  {
    id: "engenharia",
    data: contexts.engenharia,
    en: contextsEn.engenharia,
    Icon: SquareTerminal,
    icons: [Layers, Network, Cpu, Rocket],
    glow: "#38BDF8",
    tone: { icon: "bg-engine/15 text-engine ring-engine/30", badge: "border-engine/30 bg-engine/15 text-sky-300", chip: "hover:border-engine/50", cta: "text-engine" },
  },
  {
    id: "negocio",
    data: contexts.negocio,
    en: contextsEn.negocio,
    Icon: Briefcase,
    icons: [Compass, Zap, GitMerge, Sparkles],
    glow: "#818CF8",
    tone: { icon: "bg-business/15 text-business ring-business/30", badge: "border-business/40 bg-business/15 text-indigo-200", chip: "hover:border-business/50", cta: "text-business" },
  },
] as const;

export function ChoiceCards({ headingLevel = "h2" }: { headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {items.map(({ id, data, en, Icon, icons, glow, tone }) => (
        <li key={id} className="flex">
          <Link
            href={`/${id}/`}
            style={{ "--glow": glow } as React.CSSProperties}
            className="spot bento group flex w-full flex-col gap-4 p-6 transition-transform hover:-translate-y-0.5 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:p-8"
          >
            <span aria-hidden="true" className={cn("grid size-[52px] place-items-center rounded-2xl ring-1 ring-inset", tone.icon)}>
              <Icon className="size-[26px]" strokeWidth={1.75} />
            </span>
            <span className={cn("w-fit rounded-lg border px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider", tone.badge)}>
              <T pt={data.kicker} en={en.kicker} />
            </span>
            <Heading className="text-2xl font-extrabold leading-tight tracking-tight text-ink sm:text-[28px]"><T pt={data.title} en={en.title} /></Heading>
            <p className="text-[15px] leading-relaxed text-slate-600 sm:text-base"><T pt={data.text} en={en.text} /></p>
            <span className="flex flex-wrap gap-2">
              {data.topics.map((t, i) => {
                const TopicIcon = icons[i];
                return (
                  <span key={t} className={cn("inline-flex items-center gap-1.5 rounded-[10px] border border-white/10 bg-[#0E0E11] px-3 py-2 font-mono text-[12.5px] text-slate-700 transition-colors", tone.chip)}>
                    {TopicIcon && <TopicIcon className="size-[15px]" strokeWidth={1.75} aria-hidden="true" />}
                    <T pt={t} en={en.topics[i]} />
                  </span>
                );
              })}
            </span>
            <span className={cn("mt-auto inline-flex min-h-11 items-center gap-2 font-bold", tone.cta)}>
              <span><T t={ui.enter} /> <T pt={data.label} en={en.label} /></span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
