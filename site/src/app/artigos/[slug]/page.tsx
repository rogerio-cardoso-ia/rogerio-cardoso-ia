import type { Metadata } from "next";
import Link from "next/link";
import { writingNote } from "@/content/registry";
import { ArticleToc } from "@/components/article/ArticleToc";
import { CodeCopy } from "@/components/article/CodeCopy";
import { DEV_CATEGORY, formatDate, getArticle, listArticles } from "@/lib/articles";

export const dynamicParams = false;

export function generateStaticParams() {
  return listArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { meta } = getArticle(slug);
  return { title: meta.title, description: meta.description, openGraph: { type: "article", title: meta.title, description: meta.description } };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { meta, html, toc } = getArticle(slug);
  return (
    <>
      <main className="mx-auto grid max-w-[1180px] grid-cols-[minmax(0,1fr)] gap-10 px-4 pb-24 pt-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_240px]">
        <article className="article w-full min-w-0">
          {meta.category === DEV_CATEGORY ? (
            <Link className="back" href="/tecnologia/">Voltar para as trilhas</Link>
          ) : (
            <Link className="back" href="/artigos/">Todos os artigos</Link>
          )}
          <p className="article-meta">{meta.series ?? meta.category}, {formatDate(meta.date)}, {meta.readingTime} min de leitura</p>
          <h1>{meta.title}</h1>
          <p className="article-lead">{meta.description}</p>
          <div className="lg:hidden"><ArticleToc items={toc} /></div>
          <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
          <CodeCopy />
          <aside className="writing-note">
            <p><strong>Como este texto foi escrito.</strong> {writingNote}</p>
            <p>
              Texto de Rogério Cardoso de Oliveira, sob licença{" "}
              <a href="https://creativecommons.org/licenses/by-nc/4.0/deed.pt_BR">CC BY-NC 4.0</a>: pode compartilhar
              citando a fonte, sem uso comercial.
            </p>
          </aside>
        </article>
        <aside className="hidden lg:block"><ArticleToc items={toc} /></aside>
      </main>
    </>
  );
}
