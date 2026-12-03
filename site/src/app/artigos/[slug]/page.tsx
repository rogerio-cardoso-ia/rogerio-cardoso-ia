import type { Metadata } from "next";
import Link from "next/link";
import { ArticleToc } from "@/components/article/ArticleToc";
import { BffFlow } from "@/components/article/BffFlow";
import { PodFlow } from "@/components/article/PodFlow";
import { EventFlow } from "@/components/article/EventFlow";
import { DnsFlow } from "@/components/article/DnsFlow";
import { SecretFlow } from "@/components/article/SecretFlow";
import { CodeCopy } from "@/components/article/CodeCopy";
import { EcosystemTrail } from "@/components/article/EcosystemTrail";
import { DEV_CATEGORY, formatDate, getArticle, getDiagram, listArticles } from "@/lib/articles";

export const dynamicParams = false;

// Animated diagrams, keyed by the article's `interactive` frontmatter field.
const INTERACTIVES = { "bff-flow": BffFlow, "pod-flow": PodFlow, "event-flow": EventFlow, "dns-flow": DnsFlow, "secret-flow": SecretFlow } as const;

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
  // Visual-first articles: diagram, three takeaways, full text collapsed. Single centered column, no side index.
  const visual = Boolean((meta.diagram || meta.interactive) && meta.summary);
  const Interactive = meta.interactive ? INTERACTIVES[meta.interactive] : null;
  return (
    <>
      <main className={`mx-auto grid max-w-[1180px] grid-cols-[minmax(0,1fr)] gap-10 px-4 pb-24 pt-10 sm:px-6 ${visual ? "" : "lg:grid-cols-[minmax(0,1fr)_240px]"}`}>
        <article className="article w-full min-w-0">
          {meta.category === DEV_CATEGORY ? (
            <Link className="back" href="/tecnologia/">Voltar para as trilhas</Link>
          ) : (
            <Link className="back" href="/artigos/">Todos os artigos</Link>
          )}
          <p className="article-meta">{meta.series ?? meta.category}, {formatDate(meta.date)}, {meta.readingTime} min de leitura</p>
          <h1>{meta.title}</h1>
          {visual ? (
            <>
              {Interactive ? (
                <figure className="diagram diagram-live"><Interactive /></figure>
              ) : (
                <figure className="diagram" dangerouslySetInnerHTML={{ __html: getDiagram(meta.diagram!) }} />
              )}
              <div className="takeaways">
                <p className="takeaways-label">Em 30 segundos</p>
                <ol>
                  {meta.summary!.map((line) => <li key={line}>{line}</li>)}
                </ol>
                {meta.take && <p className="take"><strong>Meu pitaco:</strong> {meta.take}</p>}
              </div>
              <details className="more">
                <summary>Quero o detalhe <span>({meta.readingTime} min)</span></summary>
                <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
              </details>
            </>
          ) : (
            <>
              <p className="article-lead">{meta.description}</p>
              <div className="lg:hidden"><ArticleToc items={toc} /></div>
              <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
            </>
          )}
          <EcosystemTrail slug={slug} />
          <CodeCopy />
        </article>
        {!visual && <aside className="hidden lg:block"><ArticleToc items={toc} /></aside>}
      </main>
    </>
  );
}
