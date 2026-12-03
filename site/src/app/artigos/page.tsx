import type { Metadata } from "next";
import { listArticles } from "@/lib/articles";
import { ArticleFilter } from "@/components/ArticleFilter";
import { T } from "@/components/T";
import { ui } from "@/content/ui-copy";

export const metadata: Metadata = {
  title: "Artigos",
  description: "Leituras rápidas sobre engenharia e negócio para quem tem estrada: arquitetura, legado, produto e IA.",
};

export default function Articles() {
  const articles = listArticles("all");
  return (
    <>
      <main className="wrap section">
        <div className="stack intro">
          <h1 style={{ fontSize: "clamp(38px, 4.7vw, 60px)" }}><T t={ui.articles} /></h1>
          <p className="lead"><T t={ui.articlesLead} /></p>
        </div>
        <ArticleFilter articles={articles} />
      </main>
    </>
  );
}
