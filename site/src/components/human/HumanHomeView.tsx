import Link from "next/link";
import { ArrowRight, Briefcase, Bug, Repeat, Sprout, SquareTerminal, Users } from "lucide-react";
import { ImpactPanel } from "@/components/human/ImpactPanel";
import { SocialLinks } from "@/components/SocialLinks";
import { impactGoal, primaryContact, techStats } from "@/content/registry";
import { T } from "@/components/T";
import { homeCopy } from "@/content/ui-copy";
import { trailKey, trailRoles, type TrailRole } from "@/content/trail";
import { ContinueTrail } from "@/components/trail/ContinueTrail";
import { getTrails } from "@/lib/trail";
import { cn } from "@/lib/utils";

// Counts come from techStats (site-data.ts): placements after a layoff, new devs in the market, promotions.
const placed = Number(techStats[0]?.value ?? 0);
const newDevs = Number(techStats[1]?.value ?? 0);
const promoted = Number(techStats[2]?.value ?? 0);
const target = impactGoal.placementTarget;

const looks: Record<TrailRole, { Icon: typeof SquareTerminal; glow: string; icon: string; cta: string }> = {
  dev: { Icon: SquareTerminal, glow: "#38BDF8", icon: "bg-engine/15 text-engine ring-engine/30", cta: "text-engine" },
  coordenador: { Icon: Users, glow: "#F59E0B", icon: "bg-amber-500/15 text-amber-400 ring-amber-500/30", cta: "text-amber-400" },
  pm: { Icon: Briefcase, glow: "#818CF8", icon: "bg-business/15 text-business ring-business/30", cta: "text-business" },
  qa: { Icon: Bug, glow: "#F43F5E", icon: "bg-rose-500/15 text-rose-400 ring-rose-500/30", cta: "text-rose-400" },
  agil: { Icon: Repeat, glow: "#A78BFA", icon: "bg-violet-500/15 text-violet-400 ring-violet-500/30", cta: "text-violet-400" },
  comecando: { Icon: Sprout, glow: "#10B981", icon: "bg-emerald-500/15 text-emerald-400 ring-emerald-500/30", cta: "text-emerald-400" },
};

// Clean home: one line about the site, then each niche goes straight to its own study on the guided trail
// (/trilha/?perfil=<role>), the public goal, and a single contact on LinkedIn.
export function HumanHomeView() {
  const trails = getTrails();
  return (
    <main>
      {/* Hero */}
      <section className="mx-auto max-w-[1180px] px-4 pb-4 pt-12 text-center sm:px-6 md:pt-20">
        <h1 className="metal mx-auto max-w-[16ch] pb-1 text-[clamp(34px,6vw,60px)] font-extrabold leading-[1.05] tracking-[-0.035em]">
          <T t={homeCopy.title} />
        </h1>
        <p className="mx-auto mt-5 max-w-[56ch] text-[clamp(16px,1.6vw,18px)] leading-relaxed text-slate-600 text-pretty">
          <T t={homeCopy.leadStrong} />
        </p>
        <div className="only-trail mt-8 flex justify-center">
          <ContinueTrail trails={trails} />
        </div>
      </section>

      {/* One study per niche */}
      <section id="trilhas" className="no-trail mx-auto max-w-[1180px] scroll-mt-24 px-4 py-8 sm:px-6">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-[clamp(22px,2.6vw,28px)] font-extrabold tracking-tight text-ink"><T t={homeCopy.nicheTitle} /></h2>
          <p className="font-mono text-sm text-slate-500"><T t={homeCopy.nicheHint} /></p>
        </div>
        <ul className="grid gap-4 md:grid-cols-3">
          {trailRoles.map((r) => {
            const { Icon, glow, icon, cta } = looks[r.id];
            const steps = trails[trailKey(r.id, "atualizar")] ?? [];
            const first = steps[0];
            return (
              <li key={r.id} className="flex">
                <Link
                  href={`/trilha/?perfil=${r.id}`}
                  style={{ "--glow": glow } as React.CSSProperties}
                  className="spot bento group flex w-full flex-col gap-3 p-6 transition-transform hover:-translate-y-0.5 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <span aria-hidden="true" className={cn("grid size-12 place-items-center rounded-2xl ring-1 ring-inset", icon)}>
                    <Icon className="size-6" strokeWidth={1.75} />
                  </span>
                  <h3 className="text-[22px] font-extrabold leading-tight tracking-tight text-ink"><T t={r.label} /></h3>
                  <p className="text-[15px] leading-relaxed text-slate-600"><T t={r.hint} /></p>
                  {first && (
                    <p className="font-mono text-[12.5px] leading-snug text-slate-500">
                      {steps.length} <T t={homeCopy.nicheSteps} /> · <T t={homeCopy.nicheStartsWith} />{" "}
                      <span className="text-slate-700"><T pt={first.title.pt} en={first.title.en ?? first.title.pt} /></span>
                    </p>
                  )}
                  <span className={cn("mt-auto inline-flex min-h-11 items-center gap-2 font-bold", cta)}>
                    <T t={homeCopy.nicheCta} />
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Public goal */}
      <section id="meta" className="mx-auto max-w-[1180px] scroll-mt-24 px-4 py-6 sm:px-6">
        <ImpactPanel placed={placed} newDevs={newDevs} promoted={promoted} target={target} />
      </section>

      {/* Contact: LinkedIn only */}
      <section id="contato" className="mx-auto max-w-[1180px] scroll-mt-24 px-4 pb-16 pt-6 text-center sm:px-6">
        <h2 className="text-[clamp(22px,2.6vw,28px)] font-extrabold tracking-tight text-ink"><T t={homeCopy.homeContactTitle} /></h2>
        <p className="mx-auto mt-2 max-w-[52ch] text-slate-600"><T t={homeCopy.homeContactText} /></p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a className="btn btn-primary active:scale-[0.98]" href={primaryContact.href} target="_blank" rel="noopener noreferrer"><T t={primaryContact.label} /></a>
          <SocialLinks className="text-slate-600" />
        </div>
      </section>
    </main>
  );
}
