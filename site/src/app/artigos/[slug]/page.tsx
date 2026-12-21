import type { Metadata } from "next";
import { BackToContext } from "@/components/BackToContext";
import { ArticleToc } from "@/components/article/ArticleToc";
import { BffFlow } from "@/components/article/BffFlow";
import { PodFlow } from "@/components/article/PodFlow";
import { EventFlow } from "@/components/article/EventFlow";
import { DnsFlow } from "@/components/article/DnsFlow";
import { SecretFlow } from "@/components/article/SecretFlow";
import { SagaFlow } from "@/components/article/SagaFlow";
import { OutboxFlow } from "@/components/article/OutboxFlow";
import { StranglerFlow } from "@/components/article/StranglerFlow";
import { BianFlow } from "@/components/article/BianFlow";
import { CodeCopy } from "@/components/article/CodeCopy";
import { EcosystemTrail } from "@/components/article/EcosystemTrail";
import { TrailGate } from "@/components/trail/TrailGate";
import { getTrails } from "@/lib/trail";
import { formatDate, getArticle, getDiagram, listArticles, type TocItem } from "@/lib/articles";
import { formatDateIn, type Lang, pick } from "@/lib/i18n";
import { ui } from "@/content/ui-copy";

export const dynamicParams = false;

// Animated diagrams, keyed by the article's `interactive` frontmatter field.
const INTERACTIVES = { "bff-flow": BffFlow, "pod-flow": PodFlow, "event-flow": EventFlow, "dns-flow": DnsFlow, "secret-flow": SecretFlow, "saga-flow": SagaFlow, "outbox-flow": OutboxFlow, "strangler-flow": StranglerFlow, "bian-flow": BianFlow } as const;

export function generateStaticParams() {
  return listArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { meta } = getArticle(slug);
  const title = meta.title;
  const description = meta.description;
  return { title, description, openGraph: { type: "article", title, description } };
}

type Version = { title: string; description: string; summary?: string[]; take?: string; readingTime: number; html: string; toc: TocItem[] };

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { meta, html, toc } = getArticle(slug);
  // Visual-first articles: diagram, three takeaways, full text collapsed. Single centered column, no side index.
  const visual = Boolean((meta.diagram || meta.interactive) && meta.summary);
  const Interactive = meta.interactive ? INTERACTIVES[meta.interactive] : null;
  const figure = !visual ? null : Interactive ? (
    <figure className="diagram diagram-live"><Interactive /></figure>
  ) : (
    <figure className="diagram" dangerouslySetInnerHTML={{ __html: getDiagram(meta.diagram!) }} />
  );

  const pt: Version = { ...meta, html, toc };
  const date = { pt: formatDate(meta.date), en: formatDateIn(meta.date, "en") };
  const series = meta.series ?? meta.category;
  const trails = getTrails();

  // One article version. The diagram (shared by both languages) only renders in the first one shown.
  const body = (v: Version, lang: Lang, withFigure: boolean) => {
    const say = (t: { pt: string; en?: string }) => pick(t, lang);
    return (
      <>
        <p className="article-meta">{series}, {date[lang]}, {v.readingTime} {say(ui.minRead)}</p>
        <h1>{v.title}</h1>
        {visual ? (
          <>
            {withFigure && figure}
            <div className="takeaways">
              <p className="takeaways-label">{say(ui.inThirtySeconds)}</p>
              <ol>
                {v.summary!.map((line) => <li key={line}>{line}</li>)}
              </ol>
              {v.take && <p className="take"><strong>{say(ui.myTake)}</strong> {v.take}</p>}
            </div>
            <details className="more">
              <summary>{say(ui.wantDetail)} <span>({v.readingTime} min)</span></summary>
              <div className="prose" dangerouslySetInnerHTML={{ __html: v.html }} />
            </details>
          </>
        ) : (
          <>
            <p className="article-lead">{v.description}</p>
            <div className="lg:hidden"><ArticleToc items={v.toc} label={say(ui.inThisArticle)} /></div>
            <div className="prose" dangerouslySetInnerHTML={{ __html: v.html }} />
          </>
        )}
      </>
    );
  };

  return (
    <>
      <main className={`mx-auto grid max-w-[1180px] grid-cols-[minmax(0,1fr)] gap-10 px-4 pb-24 pt-10 sm:px-6 ${visual ? "" : "lg:grid-cols-[minmax(0,1fr)_240px]"}`}>
        <article className="article w-full min-w-0">
          <BackToContext />
          <TrailGate trails={trails} slug={slug} place="top" />
          {body(pt, "pt", true)}
          <TrailGate trails={trails} slug={slug} place="bottom" />
          <EcosystemTrail slug={slug} trails={trails} />
          <CodeCopy />
        </article>
        {!visual && (
          <aside className="hidden lg:block">
            <ArticleToc items={pt.toc} label={ui.inThisArticle.pt} />
          </aside>
        )}
      </main>
    </>
  );
}
