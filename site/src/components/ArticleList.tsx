import Link from "next/link";
import { type ArticleMeta, formatDate } from "@/lib/articles";
import { T } from "@/components/T";
import { formatDateIn } from "@/lib/i18n";

export function ArticleList({ articles, showCategory = true }: { articles: ArticleMeta[]; showCategory?: boolean }) {
  return (
    <div className="rows">
      {articles.map((a) => (
        <Link key={a.slug} href={`/artigos/${a.slug}/`} className="row article-row">
          {showCategory && <span className="row-stage">{a.series ?? a.category}</span>}
          <span className="row-body">
            <span className="article-row-title"><T pt={a.title} en={a.en?.title} /></span>
            <span className="muted"><T pt={a.description} en={a.en?.description} /></span>
          </span>
          <span className="article-row-meta"><T pt={formatDate(a.date)} en={formatDateIn(a.date, "en")} />, {a.readingTime} min</span>
        </Link>
      ))}
    </div>
  );
}
