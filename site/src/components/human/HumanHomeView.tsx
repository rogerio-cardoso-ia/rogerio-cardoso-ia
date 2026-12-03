import Link from "next/link";
import { ArrowDown, ArrowRight, Building2, GraduationCap, HeartHandshake, Repeat, Rocket, Users } from "lucide-react";
import { ChoiceCards } from "@/components/ChoiceCards";
import { ContactBand } from "@/components/ContactBand";
import { contact, impactGoal, photo, techResults, techStats } from "@/content/registry";
import { T } from "@/components/T";
import { homeCopy, ui } from "@/content/ui-copy";

// Counts come from techStats (site-data.ts): first entry is placements, second is promotions.
const placed = Number(techStats[0]?.value ?? 0);
const promoted = Number(techStats[1]?.value ?? 0);
const target = impactGoal.placementTarget;
const progress = Math.min(100, Math.round((placed / target) * 100));

const badges = [
  { Icon: Building2, t: homeCopy.badgeYears },
  { Icon: Repeat, t: homeCopy.badgeStack },
  { Icon: GraduationCap, t: homeCopy.badgeStudy },
];

// The home is still one choice: engenharia or negócio. Hero and choice come first; impact and bio sit below.
export function HumanHomeView() {
  return (
    <main>
      {/* Hero + choice */}
      <section className="mx-auto flex max-w-[1180px] flex-col gap-10 px-5 pb-12 pt-10 sm:px-6 md:pb-20 md:pt-16">
        <div className="flex max-w-[820px] flex-col gap-5">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[13px] font-semibold text-emerald-800">
            <span className="relative flex size-2.5" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
            </span>
            <T t={homeCopy.badge} />
          </p>
          <h1 className="text-[clamp(34px,5.2vw,60px)] font-extrabold leading-[1.05] tracking-tight text-navy text-balance">
            <T t={homeCopy.title} />
          </h1>
          <p className="max-w-[60ch] text-lg leading-relaxed text-slate-600">
            <T t={homeCopy.lead} />
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="#trilhas" className="btn btn-primary active:scale-[0.98]">
              <T t={homeCopy.ctaChoose} />
              <ArrowDown className="size-4" strokeWidth={2} aria-hidden="true" />
            </a>
            <a href="#contato" className="btn btn-outline active:scale-[0.98]">
              <HeartHandshake className="size-5" strokeWidth={1.75} aria-hidden="true" />
              <T t={homeCopy.ctaLayoff} />
            </a>
          </div>
        </div>
        <div id="trilhas" className="scroll-mt-24">
          <ChoiceCards />
        </div>
      </section>

      {/* Impact: public goal instead of two lonely numbers */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-8 px-5 py-12 sm:px-6 md:py-16">
          <div className="flex max-w-[720px] flex-col gap-2">
            <h2 className="text-3xl font-extrabold tracking-tight text-navy"><T t={homeCopy.impactTitle} /></h2>
            <p className="text-slate-600"><T t={homeCopy.impactText} /></p>
          </div>
          <div className="grid gap-4 md:grid-cols-[1.4fr_1fr] md:gap-6">
            <article className="flex flex-col gap-4 rounded-3xl border-2 border-slate-200 p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="grid size-11 place-items-center rounded-2xl bg-terracotta text-navy">
                  <Users className="size-5" strokeWidth={1.75} />
                </span>
                <h3 className="text-xl font-extrabold text-navy"><T t={homeCopy.placementTitle} /></h3>
              </div>
              <p className="flex items-baseline gap-2 text-navy">
                <span className="text-5xl font-extrabold">{placed}</span>
                <span className="text-lg font-semibold text-slate-500">/ {target}</span>
                <span className="text-base font-semibold"><T t={homeCopy.placed} /></span>
              </p>
              <div
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={target}
                aria-valuenow={placed}
                aria-label={`${placed} / ${target}`}
                className="h-3 w-full overflow-hidden rounded-full bg-slate-100"
              >
                <div className="h-full rounded-full bg-emerald-500" style={{ width: `${Math.max(progress, 3)}%` }} />
              </div>
              <p className="text-sm font-semibold text-slate-500"><T t={homeCopy.goalFor} /> {impactGoal.year}</p>
              <p className="leading-relaxed text-slate-600"><T t={homeCopy.placementText} /></p>
              <a href="#contato" className="inline-flex min-h-11 items-center gap-2 font-bold text-royal underline-offset-4 hover:underline">
                <T t={homeCopy.refer} />
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </article>
            <article className="flex flex-col gap-4 rounded-3xl border-2 border-slate-200 p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="grid size-11 place-items-center rounded-2xl bg-periwinkle text-navy">
                  <Rocket className="size-5" strokeWidth={1.75} />
                </span>
                <h3 className="text-xl font-extrabold text-navy"><T t={homeCopy.promoTitle} /></h3>
              </div>
              <p className="flex items-baseline gap-2 text-navy">
                <span className="text-5xl font-extrabold">+{promoted}</span>
                <span className="text-base font-semibold"><T t={homeCopy.promoted} /></span>
              </p>
              <p className="leading-relaxed text-slate-600"><T t={homeCopy.promoText} /></p>
              {techResults.length > 0 && (
                <Link href="/tecnologia/#resultados" className="mt-auto font-bold text-royal underline-offset-4 hover:underline"><T t={homeCopy.resultsLink} /></Link>
              )}
            </article>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="mx-auto flex max-w-[1180px] flex-col gap-6 px-5 py-14 sm:flex-row sm:items-start sm:gap-10 sm:px-6 md:py-20">
        <div className="shrink-0">
          {photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photo} alt="Rogério Cardoso" className="size-28 -rotate-3 rounded-[6px] border-4 border-white object-cover shadow-[6px_6px_0_#0f172a] sm:size-36" />
          ) : (
            <span aria-hidden="true" className="grid size-24 -rotate-6 place-items-center rounded-[6px] bg-terracotta font-hand text-5xl font-bold text-navy shadow-[6px_6px_0_#0f172a] sm:size-28">
              RC
            </span>
          )}
        </div>
        <div className="flex max-w-[720px] flex-col gap-4">
          <h2 className="text-3xl font-extrabold tracking-tight text-navy"><T t={homeCopy.aboutTitle} /></h2>
          <ul className="flex flex-col gap-2">
            {badges.map(({ Icon, t }) => (
              <li key={t.pt} className="inline-flex w-fit items-center gap-2 rounded-xl bg-slate-100 px-3 py-2 text-[15px] font-semibold text-navy">
                <Icon className="size-4 shrink-0 text-slate-500" strokeWidth={1.75} aria-hidden="true" />
                <T t={t} />
              </li>
            ))}
          </ul>
          <p className="leading-relaxed text-slate-600"><T t={homeCopy.about} /></p>
          <p className="text-slate-600">
            <T t={homeCopy.codeOn} /> <a className="font-semibold text-royal underline-offset-4 hover:underline" href={contact.github}>GitHub</a>.{" "}
            <T t={homeCopy.newsOn} /> <a className="font-semibold text-royal underline-offset-4 hover:underline" href={contact.linkedin}>LinkedIn</a>.
          </p>
        </div>
      </section>

      <ContactBand title={ui.contactTitle} text={ui.contactText} quickTopics />
    </main>
  );
}
