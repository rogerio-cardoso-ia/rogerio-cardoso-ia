import Link from "next/link";
import { ArrowRight, Sprout, SquareTerminal, Users } from "lucide-react";
import { ImpactPanel } from "@/components/human/ImpactPanel";
import { HelpActions } from "@/components/human/HelpActions";
import { impactGoal, primaryContact, techStats } from "@/content/registry";
import { T } from "@/components/T";
import { homeCopy } from "@/content/ui-copy";
import { trailGroups, trailKey } from "@/content/trail";

type TrailGroup = (typeof trailGroups)[number];
import { ContinueTrail } from "@/components/trail/ContinueTrail";
import { getTrails } from "@/lib/trail";
import { cn } from "@/lib/utils";

// Counts come from techStats (site-data.ts): placements after a layoff, new devs in the market, promotions.
const placed = Number(techStats[0]?.value ?? 0);
const newDevs = Number(techStats[1]?.value ?? 0);
const promoted = Number(techStats[2]?.value ?? 0);
const target = impactGoal.placementTarget;

const looks: Record<TrailGroup["id"], { Icon: typeof SquareTerminal; glow: string; icon: string; cta: string }> = {
  dev: { Icon: SquareTerminal, glow: "#38BDF8", icon: "bg-engine/15 text-engine ring-engine/30", cta: "text-engine" },
  gestao: { Icon: Users, glow: "#818CF8", icon: "bg-business/15 text-business ring-business/30", cta: "text-business" },
  base: { Icon: Sprout, glow: "#10B981", icon: "bg-emerald-500/15 text-emerald-400 ring-emerald-500/30", cta: "text-emerald-400" },
};

// Clean home: hero with two clear actions (the main one opens the entry chat at /trilha/), three track cards (each persona goes straight to /trilha/?perfil=<role>)
// and one compact help block (goal, short log, direct links). Footer carries the rest.
export function HumanHomeView() {
  const trails = getTrails();
  return (
    <main>
      {/* Hero */}
      <section className="mx-auto max-w-[1180px] px-4 pb-6 pt-10 text-center sm:px-6 md:pt-20">
        <p className="mx-auto w-fit rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
          <T t={homeCopy.eyebrow} />
        </p>
        <h1 className="metal mx-auto mt-5 max-w-[20ch] pb-1 text-[clamp(30px,5.4vw,56px)] font-extrabold leading-[1.08] tracking-[-0.03em] text-balance">
          <T t={homeCopy.title} />
        </h1>
        <p className="mx-auto mt-4 max-w-[58ch] text-[clamp(16px,1.6vw,18px)] leading-relaxed text-slate-600 text-pretty">
          <T t={homeCopy.subhead} />
        </p>
        <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <span className="only-trail contents">
            <ContinueTrail trails={trails} />
          </span>
          <Link href="/trilha/" className="no-trail btn btn-primary active:scale-[0.98]">
            <T t={homeCopy.ctaReview} />
            <ArrowRight className="size-4" strokeWidth={2} aria-hidden="true" />
          </Link>
          <a href="#ajuda" className="btn btn-outline active:scale-[0.98]">
            <T t={homeCopy.ctaHelp} />
          </a>
        </div>
        <p className="mx-auto mt-5 max-w-[52ch] text-[13.5px] leading-relaxed text-slate-500 text-pretty">
          <T t={homeCopy.noJudgment} />
        </p>
      </section>

      {/* Review and reskilling tracks */}
      <section id="trilhas" className="no-trail mx-auto max-w-[1180px] scroll-mt-24 px-4 py-10 sm:px-6">
        <div className="mb-5">
          <h2 className="text-[clamp(22px,2.6vw,28px)] font-extrabold tracking-tight text-ink"><T t={homeCopy.nicheTitle} /></h2>
          <p className="mt-1 text-[15px] text-slate-500"><T t={homeCopy.nicheHint} /></p>
        </div>
        <ul className="grid gap-4 md:grid-cols-3">
          {trailGroups.map((g) => {
            const { Icon, glow, icon, cta } = looks[g.id];
            return (
              <li key={g.id} style={{ "--glow": glow } as React.CSSProperties} className="spot bento flex flex-col gap-3 p-5 sm:p-6">
                <span aria-hidden="true" className={cn("grid size-11 place-items-center rounded-2xl ring-1 ring-inset", icon)}>
                  <Icon className="size-[22px]" strokeWidth={1.75} />
                </span>
                <h3 className="text-[20px] font-extrabold leading-tight tracking-tight text-ink"><T t={g.title} /></h3>
                <p className="text-[15px] leading-relaxed text-slate-600"><T t={g.text} /></p>
                <ul className="mt-auto flex flex-col divide-y divide-white/10 border-t border-white/10 pt-1">
                  {g.roles.map((r) => {
                    const steps = trails[trailKey(r.id, "atualizar")] ?? [];
                    return (
                      <li key={r.id}>
                        <Link
                          href={`/trilha/?perfil=${r.id}`}
                          className="group flex min-h-12 items-center justify-between gap-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        >
                          <span className={cn("font-bold", cta)}><T t={r.label} /></span>
                          <span className="inline-flex items-center gap-2 font-mono text-[12px] text-slate-500">
                            {steps.length > 0 && <>{steps.length} <T t={homeCopy.nicheSteps} /></>}
                            <ArrowRight className={cn("size-4 transition-transform group-hover:translate-x-1", cta)} aria-hidden="true" />
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Help and placement */}
      <section id="ajuda" className="mx-auto max-w-[1180px] scroll-mt-24 px-4 pb-16 pt-6 sm:px-6">
        <ImpactPanel placed={placed} newDevs={newDevs} promoted={promoted} target={target}>
          <HelpActions href={primaryContact.href} />
        </ImpactPanel>
      </section>
    </main>
  );
}
