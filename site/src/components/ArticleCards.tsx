import Link from "next/link";
import type { ArticleMeta } from "@/lib/articles";
import { formatDate } from "@/lib/format";
import { T } from "@/components/T";
import { ui } from "@/content/ui-copy";
import { formatDateIn } from "@/lib/i18n";

const coverColor = (a: ArticleMeta) =>
  a.series === "Fundamentos" ? "orange" : "blue";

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
                <span className="note-text"><T pt={a.cover ?? a.title} en={a.en ? a.en.cover ?? a.en.title : undefined} /></span>
              </div>
            </div>
            <div className="card-body">
              <span className="card-series">{a.series ?? a.category}</span>
              <span className="card-title"><T pt={a.title} en={a.en?.title} />{!a.en && <span className="lang-tag" data-l="en">{ui.ptOnly.en}</span>}</span>
              <span className="card-desc"><T pt={a.description} en={a.en?.description} /></span>
              <span className="card-meta"><T pt={formatDate(a.date)} en={formatDateIn(a.date, "en")} />, {a.en?.readingTime ?? a.readingTime} <T t={ui.minRead} /></span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
