import type { Metadata } from "next";
import Link from "next/link";
import { PurchaseFlow } from "@/components/article/PurchaseFlow";
import { FlowProgress, KnownMark } from "@/components/KnownFlow";
import { contact, ecosystemPage as copy } from "@/content/registry";
import { getEcosystem } from "@/lib/ecosystem";

export const metadata: Metadata = {
  title: "Ecossistema",
  description:
    "O ciclo de quem constrói produto com IA, do problema ao produto rodando, e a simulação de um clique em Finalizar compra atravessando CDN, load balancer, pods, BFF, serviços e fila de eventos.",
};

export default function Ecossistema() {
  const eco = getEcosystem();
  const published = new Map(eco.stages.flatMap((s) => s.topics.flatMap((t) => (t.article ? [[t.article.slug, t.article] as const] : []))));
  const topics = new Set(eco.stages.flatMap((s) => s.topics.map((t) => t.title)));
  const pieces = copy.pieces.map((p) => {
    if ("slug" in p && p.slug) {
      const a = published.get(p.slug);
      if (!a) throw new Error(`Ecosystem piece "${p.name}" links to an article outside the ecosystem: ${p.slug}`);
      return { name: p.name, article: a, topic: null };
    }
    if (!topics.has(p.topic!)) throw new Error(`Ecosystem piece "${p.name}" points to an unknown topic: ${p.topic}`);
    return { name: p.name, article: null, topic: p.topic! };
  });

  const flows = eco.stages.flatMap((s) => s.topics.flatMap((t) => (t.article ? [{ slug: t.article.slug, title: t.article.title }] : [])));

  return (
    <main className="wrap section">
      <div className="stack intro" style={{ maxWidth: 760 }}>
        <p className="eyebrow">{copy.eyebrow}</p>
        <h1>{copy.heading}</h1>
        <p className="lead">{copy.lead}</p>
      </div>

      <section className="stack" style={{ marginTop: 48 }} aria-labelledby="ciclo">
        <h2 id="ciclo">{copy.cycleTitle}</h2>
        <FlowProgress flows={flows} whatsapp={contact.whatsapp} />
        <ol className="eco-map">
          {eco.stages.map((s, i) => (
            <li key={s.id} id={s.id} className={i === eco.stages.length - 1 ? "is-loop" : undefined}>
              <h3><span>{i + 1}</span>{s.title}</h3>
              <p className="q">{s.question}</p>
              <ul>
                {s.topics.map((t) =>
                  t.article ? (
                    <li key={t.title}><Link href={`/artigos/${t.article.slug}/`}>{t.title}</Link> <KnownMark slug={t.article.slug} /></li>
                  ) : (
                    <li key={t.title} className="is-soon">{t.title} <em>em breve</em></li>
                  ),
                )}
              </ul>
              {i === eco.stages.length - 1 && <p className="eco-loop">↻ {copy.loop}</p>}
            </li>
          ))}
        </ol>
      </section>

      <section className="stack" style={{ marginTop: 64 }} aria-labelledby="clique">
        <div style={{ maxWidth: 760 }}>
          <h2 id="clique">{copy.clickTitle}</h2>
          <p className="lead" style={{ marginTop: 12 }}>{copy.clickText}</p>
        </div>
        <figure className="diagram diagram-live" style={{ margin: 0 }}><PurchaseFlow /></figure>
        <div>
          <h3>{copy.piecesTitle}</h3>
          <ul className="eco-pieces">
            {pieces.map((p) => (
              <li key={p.name}>
                <b>{p.name}</b>
                {p.article ? <Link href={`/artigos/${p.article.slug}/`}>{p.article.title}</Link> : <span>{p.topic} (em breve)</span>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="stack" style={{ marginTop: 64 }} aria-labelledby="antes">
        <div style={{ maxWidth: 760 }}>
          <h2 id="antes">{copy.before.title}</h2>
          <p className="lead" style={{ marginTop: 12 }}>{copy.before.text}</p>
        </div>
        <ul className="then-now">
          {copy.before.rows.map((r) => (
            <li key={r.piece}>
              <h3>{r.piece}</h3>
              <div className="then"><span>{copy.before.beforeLabel}</span><p>{r.before}</p></div>
              <div className="now"><span>{copy.before.nowLabel}</span><p>{r.now}</p></div>
            </li>
          ))}
        </ul>
        <p className="then-now-note">{copy.before.unchanged}</p>
      </section>
    </main>
  );
}
