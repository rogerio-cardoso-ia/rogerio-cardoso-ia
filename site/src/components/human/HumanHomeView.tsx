import { ArrowRight, Bot, GraduationCap, Handshake, Landmark, MapPin } from "lucide-react";
import { ChoiceCards } from "@/components/ChoiceCards";
import { ContactBand } from "@/components/ContactBand";
import { HeroBeam } from "@/components/human/HeroBeam";
import { ImpactPanel } from "@/components/human/ImpactPanel";
import { contact, impactGoal, photo, techStats } from "@/content/registry";
import { T } from "@/components/T";
import { aiSkills, homeCopy } from "@/content/ui-copy";
import { ContinueTrail } from "@/components/trail/ContinueTrail";
import { getTrails } from "@/lib/trail";

// Counts come from techStats (site-data.ts): placements after a layoff, new devs in the market, promotions.
const placed = Number(techStats[0]?.value ?? 0);
const newDevs = Number(techStats[1]?.value ?? 0);
const promoted = Number(techStats[2]?.value ?? 0);
const target = impactGoal.placementTarget;

const creds = [
  { Icon: GraduationCap, t: homeCopy.credEng, s: homeCopy.credEngSub },
  { Icon: Landmark, t: homeCopy.credMba, s: homeCopy.credMbaSub },
  { Icon: Bot, t: homeCopy.credAi, s: homeCopy.credAiSub },
];

// Mission Control home: hero, the public goal, the living architecture, the track choice, tech specs and contact.
export function HumanHomeView() {
  return (
    <main>
      {/* Hero */}
      <section className="mx-auto max-w-[1180px] px-4 pb-6 pt-10 text-center sm:px-6 md:pt-20">
        <p className="mx-auto inline-flex max-w-full items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-3.5 py-1.5 text-left font-mono text-[11.5px] font-semibold uppercase tracking-wider text-emerald-200">
          <span className="relative flex size-2 shrink-0" aria-hidden="true">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          <span><T t={homeCopy.badgeMission} /> {impactGoal.year} • <T t={homeCopy.badge} /></span>
        </p>
        <h1 className="metal mx-auto mt-6 max-w-[15ch] pb-1 text-[clamp(36px,6.4vw,68px)] font-extrabold leading-[1.03] tracking-[-0.035em]">
          <T t={homeCopy.title} />
        </h1>
        <p className="mx-auto mt-5 max-w-[62ch] text-[clamp(16px,1.6vw,18px)] leading-relaxed text-slate-600 text-pretty">
          <T t={homeCopy.lead} /> <strong className="font-semibold text-ink"><T t={homeCopy.leadStrong} /></strong>
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a href="/trilha/" className="no-trail btn btn-primary active:scale-[0.98]">
            <T t={homeCopy.ctaTrail} />
            <ArrowRight className="size-4" strokeWidth={2} aria-hidden="true" />
          </a>
          <span className="only-trail contents"><ContinueTrail trails={getTrails()} /></span>
          <a href="#contato" className="btn btn-outline active:scale-[0.98]">
            <Handshake className="size-5" strokeWidth={1.75} aria-hidden="true" />
            <T t={homeCopy.ctaLayoff} />
          </a>
        </div>
      </section>

      {/* Public goal */}
      <section id="meta" className="mx-auto max-w-[1180px] scroll-mt-24 px-4 py-6 sm:px-6">
        <ImpactPanel placed={placed} newDevs={newDevs} promoted={promoted} target={target} />
      </section>

      {/* Living architecture */}
      <section className="no-trail mx-auto max-w-[1180px] px-4 py-6 sm:px-6">
        <HeroBeam />
      </section>

      {/* Track choice */}
      <section id="trilhas" className="no-trail mx-auto max-w-[1180px] scroll-mt-24 px-4 py-6 sm:px-6">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-[clamp(24px,3vw,32px)] font-extrabold tracking-tight text-ink"><T t={homeCopy.tracksTitle} /></h2>
          <p className="font-mono text-sm text-slate-500"><T t={homeCopy.tracksHint} /></p>
        </div>
        <ChoiceCards />
      </section>

      {/* Tech specs */}
      <section id="sobre" className="mx-auto max-w-[1180px] scroll-mt-24 px-4 py-6 sm:px-6">
        <div className="spot bento grid items-center gap-8 p-5 sm:p-8 md:grid-cols-[200px_minmax(0,1fr)]" style={{ "--glow": "#38BDF8" } as React.CSSProperties}>
          <div className="relative mx-auto w-[180px] md:w-[200px]">
            <div className="aspect-square rounded-3xl bg-[conic-gradient(from_210deg,#38BDF8,#818CF8,#10B981,#38BDF8)] p-[2px] shadow-[0_0_40px_rgba(56,189,248,0.18)]">
              {photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={photo} alt="Rogério Cardoso" className="size-full rounded-[22px] object-cover" />
              ) : (
                <span aria-hidden="true" className="grid size-full place-items-center rounded-[22px] bg-[radial-gradient(circle_at_30%_20%,#26262C,#111114)] text-6xl font-extrabold tracking-tighter text-slate-800">
                  RC
                </span>
              )}
            </div>
            <span className="absolute -bottom-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/10 bg-[#0B0B0E] px-2.5 py-1.5 font-mono text-[11px] font-semibold text-slate-600">
              <MapPin className="size-3.5 text-engine" aria-hidden="true" />
              <T pt="SP • BRASIL" en="SP • BRAZIL" />
            </span>
          </div>
          <div className="flex flex-col gap-4">
            <span className="w-fit rounded-lg border border-accent/30 bg-accent/15 px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-sky-300">Tech specs</span>
            <h2 className="text-[clamp(24px,3vw,32px)] font-extrabold leading-tight tracking-tight text-ink"><T t={homeCopy.aboutTitle} /></h2>
            <p className="text-[16.5px] leading-relaxed text-slate-600"><T t={homeCopy.about} /></p>
            <ul className="grid gap-2.5 sm:grid-cols-3">
              {creds.map(({ Icon, t, s }) => (
                <li key={t.pt} className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#0E0E11] px-3.5 py-3 font-mono text-[13px] leading-snug text-ink">
                  <Icon className="size-[18px] shrink-0 text-accent" strokeWidth={1.75} aria-hidden="true" />
                  <span>
                    <T t={t} />
                    <span className="block text-[11.5px] text-slate-500"><T t={s} /></span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-2">
              <p className="font-mono text-[12px] font-bold uppercase tracking-wider text-slate-500"><T t={homeCopy.aiSkillsLabel} /></p>
              <ul className="flex flex-wrap gap-2">
                {aiSkills.map((t) => (
                  <li key={t.pt} className="rounded-lg border border-white/10 bg-[#0E0E11] px-2.5 py-1 font-mono text-[12px] text-slate-700">
                    <T t={t} />
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-[15px] text-slate-600">
              <T t={homeCopy.codeOn} /> <a className="font-semibold text-accent underline-offset-4 hover:underline" href={contact.github}>GitHub</a>.{" "}
              <T t={homeCopy.newsOn} /> <a className="font-semibold text-accent underline-offset-4 hover:underline" href={contact.linkedin}>LinkedIn</a>.
            </p>
          </div>
        </div>
      </section>

      <ContactBand title={homeCopy.contactTitle} text={homeCopy.contactText} quickTopics />
    </main>
  );
}
