import Link from "next/link";
import { ArrowRight, Briefcase, Code2, Compass, Cpu, GitBranch, Layers, Rocket, Sparkles, Workflow, Zap } from "lucide-react";
import { contexts } from "@/content/registry";
import { T } from "@/components/T";
import { contextsEn, ui } from "@/content/ui-copy";

// The single choice of the site: engenharia or negócio. Each card opens the page with the whole context.
// Topic icons follow the order of contexts[id].topics in site-data.ts. Topics are static tags, not filters.
const items = [
  { id: "engenharia", data: contexts.engenharia, en: contextsEn.engenharia, Icon: Code2, note: "-rotate-2 bg-terracotta", icons: [Layers, GitBranch, Cpu, Rocket] },
  { id: "negocio", data: contexts.negocio, en: contextsEn.negocio, Icon: Briefcase, note: "rotate-2 bg-periwinkle", icons: [Compass, Zap, Workflow, Sparkles] },
] as const;

export function ChoiceCards({ headingLevel = "h2" }: { headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
      {items.map(({ id, data, en, Icon, note, icons }) => (
        <li key={id} className="flex">
          <Link
            href={`/${id}/`}
            className="group flex w-full flex-col gap-4 rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-[0_1px_0_rgba(15,23,42,0.04)] transition-[border-color,transform] hover:-translate-y-0.5 hover:border-navy active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal sm:p-8"
          >
            <span className="flex items-center justify-between gap-3">
              <span className={`rounded-[4px] px-3 py-1 font-hand text-2xl font-bold text-navy shadow-sm ${note}`}><T pt={data.kicker} en={en.kicker} /></span>
              <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-2xl bg-navy text-white">
                <Icon className="size-6" />
              </span>
            </span>
            <Heading className="text-2xl font-extrabold leading-tight tracking-tight text-navy sm:text-3xl"><T pt={data.title} en={en.title} /></Heading>
            <p className="text-[15px] leading-relaxed text-slate-600 sm:text-base"><T pt={data.text} en={en.text} /></p>
            <span className="flex flex-wrap gap-2">
              {data.topics.map((t, i) => {
                const TopicIcon = icons[i];
                return (
                  <span key={t} className="inline-flex items-center gap-1.5 rounded-md bg-slate-100 px-2.5 py-1 text-[13px] font-medium text-slate-700">
                    {TopicIcon && <TopicIcon className="size-3.5 text-slate-500" strokeWidth={1.75} aria-hidden="true" />}
                    <T pt={t} en={en.topics[i]} />
                  </span>
                );
              })}
            </span>
            <span className="mt-auto inline-flex min-h-11 items-center gap-2 font-bold text-royal">
              <span><T t={ui.enter} /> <T pt={data.label} en={en.label} /></span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
