import Link from "next/link";
import { getEcosystemPosition } from "@/lib/ecosystem";

// "Onde isso se encaixa": the ecosystem path with the current article highlighted,
// plus cards for the previous and next stop. Renders nothing for articles outside the ecosystem.

export function EcosystemTrail({ slug }: { slug: string }) {
  const pos = getEcosystemPosition(slug);
  if (!pos) return null;
  return (
    <nav className="eco" aria-label={`${pos.title}: parada ${pos.step} de ${pos.total}`}>
      <p className="eco-label">Onde isso se encaixa</p>
      <p className="eco-title">{pos.title}</p>
      <ol className="eco-stages">
        {pos.stages.map((s, i) => (
          <li key={s.title} className={i === pos.stage ? "is-here" : i < pos.stage ? "is-done" : undefined}>
            <span className="eco-stage"><b>{s.title}</b> {s.text}</span>
            <ul>
              {s.articles.map((a) =>
                a.slug === slug ? (
                  <li key={a.slug} aria-current="page"><span>{a.title}</span></li>
                ) : (
                  <li key={a.slug}><Link href={`/artigos/${a.slug}/`}>{a.title}</Link></li>
                ),
              )}
            </ul>
          </li>
        ))}
      </ol>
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
    </nav>
  );
}
