import Link from "next/link";
import { ChoiceCards } from "@/components/ChoiceCards";
import { ContactBand } from "@/components/ContactBand";
import { contact, credentials, photo, techResults, techStats } from "@/content/registry";
import { T } from "@/components/T";
import { credentialsEn, homeCopy, statsEn, ui } from "@/content/ui-copy";

// The home is one choice: engenharia or negócio. Everything else lives behind it, on /engenharia/ and /negocio/.
export function HumanHomeView() {
  return (
    <main>
      {/* Hero + choice */}
      <section className="mx-auto flex max-w-[1180px] flex-col gap-10 px-4 pb-16 pt-10 sm:px-6 md:pb-24 md:pt-16">
        <div className={`grid items-center gap-10 ${photo ? "md:grid-cols-[1.4fr_1fr]" : ""}`}>
          <div className="flex max-w-[820px] flex-col gap-5">
            <h1 className="text-[clamp(36px,5.2vw,60px)] font-extrabold leading-[1.04] tracking-tight text-navy text-balance">
              <T t={homeCopy.title} />
            </h1>
            <p className="max-w-[60ch] text-lg leading-relaxed text-slate-600">
              <T t={homeCopy.lead} />
            </p>
          </div>
          {/* Photo only when there is a real one: a placeholder card filled a whole phone screen. */}
          {photo && (
            <figure className="mx-auto w-full max-w-[220px] md:max-w-[300px]" aria-label="Rogério Cardoso">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo} alt="Rogério Cardoso" className="aspect-[4/5] w-full rounded-3xl object-cover shadow-[0_30px_60px_-30px_rgba(15,23,42,0.7)]" />
            </figure>
          )}
        </div>
        <ChoiceCards />
      </section>

      {/* Results */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center gap-6 px-4 py-14 sm:px-6">
          <div className="flex min-w-[240px] flex-1 flex-col gap-2">
            <h2 className="text-3xl font-extrabold tracking-tight text-navy"><T t={homeCopy.resultsTitle} /></h2>
            <p className="text-slate-600"><T t={homeCopy.resultsText} /></p>
            {techResults.length > 0 && (
              <Link href="/tecnologia/#resultados" className="font-bold text-royal underline-offset-4 hover:underline"><T t={homeCopy.resultsLink} /></Link>
            )}
          </div>
          {techStats.map((s, i) => (
            <div
              key={s.label}
              className={`flex min-h-36 min-w-[140px] max-w-[220px] flex-1 flex-col justify-between rounded-[4px] p-5 shadow-lg ${
                i % 2 ? "rotate-2 bg-periwinkle" : "-rotate-2 bg-terracotta"
              }`}
            >
              <span className="text-5xl font-extrabold text-navy">{s.value}</span>
              <span className="font-hand text-2xl font-bold leading-tight text-navy"><T pt={s.label} en={statsEn[s.label]} /></span>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="mx-auto flex max-w-[1180px] flex-col gap-4 px-4 py-20 sm:px-6 [&>*]:max-w-[720px]">
        <h2 className="text-3xl font-extrabold tracking-tight text-navy"><T t={homeCopy.aboutTitle} /></h2>
        <p className="leading-relaxed text-slate-600">
          <T t={homeCopy.about} />
        </p>
        <p className="text-sm leading-relaxed text-slate-500"><T pt={`${credentials.slice(0, 3).join(". ")}.`} en={`${credentialsEn.slice(0, 3).join(". ")}.`} /></p>
        <p className="text-slate-600">
          <T t={homeCopy.codeOn} /> <a className="font-semibold text-royal underline-offset-4 hover:underline" href={contact.github}>GitHub</a>.
          <T t={homeCopy.newsOn} /> <a className="font-semibold text-royal underline-offset-4 hover:underline" href={contact.linkedin}>LinkedIn</a>.
        </p>
      </section>

      <ContactBand title={ui.contactTitle} text={ui.contactText} />
    </main>
  );
}
