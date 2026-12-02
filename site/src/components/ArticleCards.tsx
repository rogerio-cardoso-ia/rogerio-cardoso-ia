import Link from "next/link";
import { type ArticleMeta, formatDate } from "@/lib/articles";

const coverColor = (a: ArticleMeta) =>
  a.series === "Fundamentos" ? "orange" : a.category === "Estudos" ? "yellow" : "blue";

export function ArticleCards({ articles }: { articles: ArticleMeta[] }) {
  return (
    <div className="cards">
      {articles.map((a) => {
        const color = coverColor(a);
        return (
          <Link key={a.slug} href={`/artigos/${a.slug}/`} className="card">
            <div className={`card-cover cover-${color}`} aria-hidden="true">
              <div className="card-cover-dots">
                <span style={{ background: "var(--yellow)" }} />
                <span style={{ background: "var(--blue)" }} />
              </div>
              <div className={`note note-${color}`}>
                <span className="note-text">{a.cover ?? a.title}</span>
              </div>
            </div>
            <div className="card-body">
              <span className="card-series">{a.series ?? a.category}</span>
              <span className="card-title">{a.title}</span>
              <span className="card-desc">{a.description}</span>
              <span className="card-meta">{formatDate(a.date)}, {a.readingTime} min de leitura</span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
