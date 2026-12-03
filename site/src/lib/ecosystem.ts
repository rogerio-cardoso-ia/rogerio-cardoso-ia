// Resolves the ecosystem (site-data.ts) against the published articles. Server-only, build time.
// A slug that does not match a published article fails the build.
import { ecosystem } from "@/content/registry";
import { type ArticleMeta, listArticles } from "@/lib/articles";

export type EcosystemStage = { title: string; text: string; articles: ArticleMeta[] };

export function getEcosystem(): { title: string; text: string; stages: EcosystemStage[] } {
  const published = new Map(listArticles().map((a) => [a.slug, a]));
  const stages = ecosystem.stages.map((s) => ({
    title: s.title,
    text: s.text,
    articles: s.slugs.map((slug) => {
      const a = published.get(slug);
      if (!a) throw new Error(`Ecosystem stage "${s.title}" links to a missing article: ${slug}`);
      return a;
    }),
  }));
  return { title: ecosystem.title, text: ecosystem.text, stages };
}

/** Where an article sits in the ecosystem, with the previous and next stop. Null when it is not part of it. */
export function getEcosystemPosition(slug: string) {
  const eco = getEcosystem();
  const path = eco.stages.flatMap((s, stage) => s.articles.map((a) => ({ article: a, stage })));
  const i = path.findIndex((p) => p.article.slug === slug);
  if (i < 0) return null;
  return {
    ...eco,
    stage: path[i].stage,
    step: i + 1,
    total: path.length,
    prev: path[i - 1] ? { article: path[i - 1].article, stage: eco.stages[path[i - 1].stage].title } : null,
    next: path[i + 1] ? { article: path[i + 1].article, stage: eco.stages[path[i + 1].stage].title } : null,
  };
}
