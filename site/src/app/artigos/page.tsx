import type { Metadata } from "next";
import { listArticles } from "@/lib/articles";
import { ArticleCards } from "@/components/ArticleCards";

export const metadata: Metadata = {
  title: "Artigos",
  description: "Leituras rápidas sobre estudo, aprendizagem e inteligência artificial, para pais e alunos.",
};

export default function Articles() {
  const articles = listArticles("all");
  return (
    <>
      <main className="wrap section">
        <div className="stack intro">
          <h1 style={{ fontSize: "clamp(38px, 4.7vw, 60px)" }}>Artigos</h1>
          <p className="lead">Textos de 3 minutos sobre estudo, carreira e tecnologia.</p>
        </div>
        <ArticleCards articles={articles} />
      </main>
    </>
  );
}
