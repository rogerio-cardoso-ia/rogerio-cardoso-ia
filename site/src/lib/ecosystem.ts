// Resolves the ecosystem (site-data.ts) against the published articles. Server-only, build time.
// A slug that does not match a published article fails the build.
import { ecosystem } from "@/content/registry";
import { type ArticleMeta, listArticles } from "@/lib/articles";

export type EcosystemTopic = { title: string; article: ArticleMeta | null };
export type EcosystemStage = { id: string; title: string; question: string; topics: EcosystemTopic[] };

export function getEcosystem(): { title: string; text: string; stages: EcosystemStage[] } {
  const published = new Map(listArticles().map((a) => [a.slug, a]));
  const stages = ecosystem.stages.map((s) => ({
    id: s.id,
    title: s.title,
    question: s.question,
    topics: s.topics.map((t) => {
      if (!t.slug) return { title: t.title, article: null };
      const a = published.get(t.slug);
      if (!a) throw new Error(`Ecosystem stage "${s.title}" links to a missing article: ${t.slug}`);
      return { title: a.en?.title ?? a.title, article: a };
    }),
  }));
  return { title: ecosystem.title, text: ecosystem.text, stages };
}

/** Where an article sits in the ecosystem, with the previous and next published stop. Null when it is not part of it. */
export function getEcosystemPosition(slug: string) {
  const eco = getEcosystem();
  const path = eco.stages.flatMap((s, stage) => s.topics.flatMap((t) => (t.article ? [{ article: t.article, stage }] : [])));
  const i = path.findIndex((p) => p.article.slug === slug);
  if (i < 0) return null;
  const stop = (j: number) => (path[j] ? { article: path[j].article, stage: eco.stages[path[j].stage].title } : null);
  return { ...eco, stage: path[i].stage, step: i + 1, total: path.length, prev: stop(i - 1), next: stop(i + 1) };
}
