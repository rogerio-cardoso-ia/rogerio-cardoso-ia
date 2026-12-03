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

// The page behind each choice of the home: everything for that reader in one place.
// Order: who it is for, the journey (mind map), the articles, the ecosystem, then extras.
export function ContextHub({ audience }: { audience: Audience }) {
  const ctx = contexts[audience];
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
          <p className="eyebrow">{ctx.kicker}</p>
          <h1>{ctx.title}</h1>
          <p className="lead">{ctx.text}</p>
          <p>
            <Link
              href={`/${other}/`}
              className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-royal underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-royal"
            >
              <Repeat className="size-4" aria-hidden="true" /> Trocar para {contexts[other].label}
            </Link>
          </p>
        </div>
        <nav className="mm-tabs" aria-label="Nesta página">
          <a href="#jornada">Jornada</a>
          <a href="#artigos">Artigos</a>
          <a href="#ecossistema">Ecossistema</a>
        </nav>
      </section>

      {journey && (
        <section id="jornada" className="wrap section stack" aria-labelledby="jornada-titulo" style={{ paddingBottom: 0 }}>
          <h2 id="jornada-titulo">Sua jornada</h2>
          <p className="muted">Siga os passos na ordem. O que já está publicado tem link; o resto está na fila.</p>
          <JourneyMap track={journey} label={`Jornada ${ctx.label}`} />
        </section>
      )}

      <section id="artigos" className="wrap section stack" aria-labelledby="artigos-titulo" style={{ paddingBottom: 0 }}>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="artigos-titulo">Artigos para {ctx.label.toLowerCase()}</h2>
          <Link href={`/artigos/?para=${audience}`} className="font-bold text-royal underline-offset-4 hover:underline">Ver na lista</Link>
        </div>
        <ArticleCards articles={articles} />
      </section>

      <section id="ecossistema" className="wrap section" aria-labelledby="eco-titulo" style={{ paddingBottom: 0 }}>
        <Link
          href="/ecossistema/"
          className="group flex flex-col gap-4 rounded-3xl border-2 border-slate-200 bg-white p-6 transition-colors hover:border-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal sm:p-8"
        >
          <span className="eyebrow">Ecossistema</span>
          <h2 id="eco-titulo" className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">{eco.title}</h2>
          <p className="max-w-[62ch] text-slate-600">
            {eco.text} {published} artigos já publicados em {eco.stages.length} etapas, e a simulação de um clique atravessando o sistema.
          </p>
          <ol className="flex flex-wrap gap-2" aria-label="Etapas">
            {eco.stages.map((s, i) => (
              <li key={s.id} className="rounded-full border border-slate-200 px-3 py-1 text-[13px] font-medium text-slate-700">
                {i + 1}. {s.title}
              </li>
            ))}
          </ol>
          <span className="inline-flex items-center gap-2 font-bold text-royal">
            Ver o ciclo completo <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </Link>
      </section>

      {audience === "engenharia" && (
        <section className="wrap section stack" aria-labelledby="ia-producao">
          <div>
            <h2 id="ia-producao">Como um sistema de IA funciona em produção</h2>
            <p className="muted">Passe o mouse ou toque em cada etapa.</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-4 sm:p-6"><ArchitectureFlow /></div>
          <dl className="stats" aria-label="Resultados">
            {techStats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {beginners.length > 0 && (
        <section className="wrap section stack" aria-labelledby="comecando">
          <h2 id="comecando">Começando agora?</h2>
          <p className="muted">Primeiro emprego, mudança de área ou estudando por conta. Tem uma trilha de apoio para você também.</p>
          <div className="tracks">
            {beginners.map((t) => (
              <div className="track" key={t.id}>
                <h3>{t.title}</h3>
                <p className="muted">{t.text}</p>
                <ul>{t.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>
      )}

      <div style={{ height: 64 }} aria-hidden="true" />
      <ContactBand title="Tem uma dúvida de carreira?" text="Me manda. As perguntas que mais aparecem viram os próximos artigos." />
    </main>
  );
}
