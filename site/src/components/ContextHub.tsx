import Link from "next/link";
import { ArrowRight, Repeat } from "lucide-react";
import { ArticleCards } from "@/components/ArticleCards";
import { ContactBand } from "@/components/ContactBand";
import { JourneyMap } from "@/components/JourneyMap";
import { ArchitectureFlow } from "@/components/human/ArchitectureFlow";
import { contexts, devTracks, techStats } from "@/content/registry";
import { listByAudience } from "@/lib/articles";
import { getEcosystem } from "@/lib/ecosystem";
import type { Audience } from "@/lib/schemas";
import { T } from "@/components/T";
import { contextsEn, ecosystemEn, hubCopy, statsEn, tracksEn, ui } from "@/content/ui-copy";

// The page behind each choice of the home: everything for that reader in one place.
// Order: who it is for, the journey (mind map), the articles, the ecosystem, then extras.
export function ContextHub({ audience }: { audience: Audience }) {
  const ctx = contexts[audience];
  const en = contextsEn[audience];
  const other = audience === "engenharia" ? "negocio" : "engenharia";
  const journey = devTracks.find((t) => t.audience === audience && t.level === "experiente" && t.branches);
  const beginners = devTracks.filter((t) => t.audience === audience && t.level === "comecando");
  const articles = listByAudience(audience);
  const eco = getEcosystem();
  const published = eco.stages.reduce((n, s) => n + s.topics.filter((t) => t.article).length, 0);

  return (
    <main>
      <section className="wrap section" style={{ paddingBottom: 0 }}>
        <div className="stack intro" style={{ maxWidth: 760 }}>
          <p className="eyebrow"><T pt={ctx.kicker} en={en.kicker} /></p>
          <h1><T pt={ctx.title} en={en.title} /></h1>
          <p className="lead"><T pt={ctx.text} en={en.text} /></p>
          <p>
            <Link
              href={`/${other}/`}
              className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-royal underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-royal"
            >
              <Repeat className="size-4" aria-hidden="true" /> <span><T t={ui.switchTo} /> <T pt={contexts[other].label} en={contextsEn[other].label} /></span>
            </Link>
          </p>
        </div>
        <nav className="mm-tabs" aria-label="Nesta página">
          <a href="#jornada"><T t={ui.journey} /></a>
          <a href="#artigos"><T t={ui.articles} /></a>
          <a href="#ecossistema"><T t={ui.ecosystem} /></a>
        </nav>
      </section>

      {journey && (
        <section id="jornada" className="wrap section stack" aria-labelledby="jornada-titulo" style={{ paddingBottom: 0 }}>
          <h2 id="jornada-titulo"><T t={hubCopy.yourJourney} /></h2>
          <p className="muted"><T t={hubCopy.journeyHint} /></p>
          <JourneyMap track={journey} label={{ pt: `Jornada ${ctx.label}`, en: `${en.label} journey` }} />
        </section>
      )}

      <section id="artigos" className="wrap section stack" aria-labelledby="artigos-titulo" style={{ paddingBottom: 0 }}>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="artigos-titulo"><T t={hubCopy.articlesFor} /> <T pt={ctx.label.toLowerCase()} en={en.label.toLowerCase()} /></h2>
          <Link href={`/artigos/?para=${audience}`} className="font-bold text-royal underline-offset-4 hover:underline"><T t={hubCopy.seeList} /></Link>
        </div>
        <ArticleCards articles={articles} />
      </section>

      <section id="ecossistema" className="wrap section" aria-labelledby="eco-titulo" style={{ paddingBottom: 0 }}>
        <Link
          href="/ecossistema/"
          className="group flex flex-col gap-4 rounded-3xl border-2 border-slate-200 bg-surface p-6 transition-colors hover:border-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal sm:p-8"
        >
          <span className="eyebrow"><T t={ui.ecosystem} /></span>
          <h2 id="eco-titulo" className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl"><T pt={eco.title} en={ecosystemEn.title} /></h2>
          <p className="max-w-[62ch] text-slate-600">
            <T pt={eco.text} en={ecosystemEn.text} /> {published} <T t={hubCopy.ecoPublished} /> {eco.stages.length} <T t={hubCopy.ecoStages} />
          </p>
          <ol className="flex flex-wrap gap-2">
            {eco.stages.map((s, i) => (
              <li key={s.id} className="rounded-full border border-slate-200 px-3 py-1 text-[13px] font-medium text-slate-700">
                {i + 1}. <T pt={s.title} en={ecosystemEn.stages[s.id]} />
              </li>
            ))}
          </ol>
          <span className="inline-flex items-center gap-2 font-bold text-royal">
            <span><T t={hubCopy.ecoSeeAll} /></span> <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </Link>
      </section>

      {audience === "engenharia" && (
        <section className="wrap section stack" aria-labelledby="ia-producao">
          <div>
            <h2 id="ia-producao"><T t={hubCopy.aiProdTitle} /></h2>
            <p className="muted"><T t={hubCopy.aiProdHint} /></p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-surface p-4 sm:p-6"><ArchitectureFlow /></div>
          <dl className="stats">
            {techStats.map((s) => (
              <div key={s.label}>
                <dt><T pt={s.label} en={statsEn[s.label]} /></dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {beginners.length > 0 && (
        <section className="wrap section stack" aria-labelledby="comecando">
          <h2 id="comecando"><T t={hubCopy.beginnersTitle} /></h2>
          <p className="muted"><T t={hubCopy.beginnersText} /></p>
          <div className="tracks">
            {beginners.map((t) => (
              <div className="track" key={t.id}>
                <h3><T pt={t.title} en={tracksEn[t.id]?.title} /></h3>
                <p className="muted"><T pt={t.text} en={tracksEn[t.id]?.text} /></p>
                <ul>{t.topics.map((topic, i) => <li key={topic}><T pt={topic} en={tracksEn[t.id]?.topics?.[i]} /></li>)}</ul>
              </div>
            ))}
          </div>
        </section>
      )}

      <div style={{ height: 64 }} aria-hidden="true" />
      <ContactBand title={ui.contactTitle} text={ui.contactText} />
    </main>
  );
}
