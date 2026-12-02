import Link from "next/link";
import { type ArticleMeta, formatDate } from "@/lib/articles";

export function ArticleList({ articles, showCategory = true }: { articles: ArticleMeta[]; showCategory?: boolean }) {
  return (
    <div className="rows">
      {articles.map((a) => (
        <Link key={a.slug} href={`/artigos/${a.slug}/`} className="row article-row">
          {showCategory && <span className="row-stage">{a.series ?? a.category}</span>}
          <span className="row-body">
            <span className="article-row-title">{a.title}</span>
            <span className="muted">{a.description}</span>
          </span>
          <span className="article-row-meta">{formatDate(a.date)}, {a.readingTime} min</span>
        </Link>
      ))}
    </div>
  );
}
