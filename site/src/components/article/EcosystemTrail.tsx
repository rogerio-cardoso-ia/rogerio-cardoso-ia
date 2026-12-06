import Link from "next/link";
import { getEcosystemPosition } from "@/lib/ecosystem";
import { T } from "@/components/T";
import { KnownFlowButton } from "@/components/KnownFlow";
import { ecosystemEn, ui } from "@/content/ui-copy";
import type { Trails } from "@/lib/trail";

// "Onde isso se encaixa": the product cycle with the current stage highlighted,
// plus cards for the previous and next published stop. Renders nothing for articles outside the ecosystem.

export function EcosystemTrail({ slug, trails }: { slug: string; trails?: Trails }) {
  const pos = getEcosystemPosition(slug);
  if (!pos) return null;
  const here = pos.stages[pos.stage];
  return (
    <nav className="eco" aria-label={`${pos.title}: stop ${pos.step} of ${pos.total}`}>
      <p className="eco-label"><T pt="Onde isso se encaixa" en="Where this fits" /></p>
      <p className="eco-title"><T pt={pos.title} en={ecosystemEn.title} /></p>
      <ol className="eco-steps" aria-label="Etapas do ciclo">
        {pos.stages.map((s, i) => (
          <li key={s.id} className={i === pos.stage ? "is-here" : i < pos.stage ? "is-done" : undefined} aria-current={i === pos.stage ? "step" : undefined}>
            <Link href={`/ecossistema/#${s.id}`}><span>{i + 1}</span><T pt={s.title} en={ecosystemEn.stages[s.id]} /></Link>
          </li>
        ))}
      </ol>
      <div className="eco-here">
        <p><b><T pt={here.title} en={ecosystemEn.stages[here.id]} />:</b> <T pt={here.question} en={ecosystemEn.questions[here.id]} /></p>
        <ul>
          {here.topics.map((t) =>
            t.article?.slug === slug ? (
              <li key={t.title} aria-current="page"><span>{t.title}</span></li>
            ) : t.article ? (
              <li key={t.title}><Link href={`/artigos/${t.article.slug}/`}>{t.title}</Link></li>
            ) : (
              <li key={t.title} className="is-soon">{t.title} <em><T t={ui.soon} /></em></li>
            ),
          )}
        </ul>
      </div>
      <KnownFlowButton slug={slug} trails={trails} />
      <div className="eco-nav no-trail">
        {pos.prev ? (
          <Link className="eco-card" href={`/artigos/${pos.prev.article.slug}/`}>
            <small><T pt="Antes" en="Before" /> · {pos.prev.stage}</small>
            <b>{pos.prev.article.en?.title ?? pos.prev.article.title}</b>
          </Link>
        ) : <span />}
        {pos.next && (
          <Link className="eco-card is-next" href={`/artigos/${pos.next.article.slug}/`}>
            <small><T pt="Próxima parada" en="Next stop" /> · {pos.next.stage}</small>
            <b>{pos.next.article.en?.title ?? pos.next.article.title}</b>
          </Link>
        )}
      </div>
      <Link className="eco-all no-trail" href="/ecossistema/"><T pt="Ver o ecossistema inteiro, com a simulação de um clique" en="See the whole ecosystem, with the simulation of one click" /></Link>
    </nav>
  );
}
