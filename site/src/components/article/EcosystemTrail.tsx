import Link from "next/link";
import { getEcosystemPosition } from "@/lib/ecosystem";

// "Onde isso se encaixa": the product cycle with the current stage highlighted,
// plus cards for the previous and next published stop. Renders nothing for articles outside the ecosystem.

export function EcosystemTrail({ slug }: { slug: string }) {
  const pos = getEcosystemPosition(slug);
  if (!pos) return null;
  const here = pos.stages[pos.stage];
  return (
    <nav className="eco" aria-label={`${pos.title}: parada ${pos.step} de ${pos.total}`}>
      <p className="eco-label">Onde isso se encaixa</p>
      <p className="eco-title">{pos.title}</p>
      <ol className="eco-steps" aria-label="Etapas do ciclo">
        {pos.stages.map((s, i) => (
          <li key={s.id} className={i === pos.stage ? "is-here" : i < pos.stage ? "is-done" : undefined} aria-current={i === pos.stage ? "step" : undefined}>
            <Link href={`/ecossistema/#${s.id}`}><span>{i + 1}</span>{s.title}</Link>
          </li>
        ))}
      </ol>
      <div className="eco-here">
        <p><b>{here.title}:</b> {here.question}</p>
        <ul>
          {here.topics.map((t) =>
            t.article?.slug === slug ? (
              <li key={t.title} aria-current="page"><span>{t.title}</span></li>
            ) : t.article ? (
              <li key={t.title}><Link href={`/artigos/${t.article.slug}/`}>{t.title}</Link></li>
            ) : (
              <li key={t.title} className="is-soon">{t.title} <em>em breve</em></li>
            ),
          )}
        </ul>
      </div>
      <div className="eco-nav">
        {pos.prev ? (
          <Link className="eco-card" href={`/artigos/${pos.prev.article.slug}/`}>
            <small>Antes · {pos.prev.stage}</small>
            <b>{pos.prev.article.title}</b>
          </Link>
        ) : <span />}
        {pos.next && (
          <Link className="eco-card is-next" href={`/artigos/${pos.next.article.slug}/`}>
            <small>Próxima parada · {pos.next.stage}</small>
            <b>{pos.next.article.title}</b>
          </Link>
        )}
      </div>
      <Link className="eco-all" href="/ecossistema/">Ver o ecossistema inteiro, com a simulação de um clique</Link>
    </nav>
  );
}
