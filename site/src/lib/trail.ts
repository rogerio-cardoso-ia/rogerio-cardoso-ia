// Builds the ordered steps of every persona at build time (server only).
// Order: the intros for the role (and goal), then the ecosystem from start to finish, filtered by audience;
// then split into core and advanced (content/trail.ts), core first.
import { siteUrl } from "@/content/registry";
import { advancedSlugs, trailIntros, trailKey, trailRoles, trailGoals } from "@/content/trail";
import { getEcosystem } from "@/lib/ecosystem";
import { type ArticleMeta, listArticles } from "@/lib/articles";

export type TrailStep = {
  slug: string;
  url: string;
  title: { pt: string; en?: string };
  cover?: string;
  readingTime: number;
  summary: { pt: string[]; en?: string[] };
  take: { pt?: string; en?: string };
  level: "core" | "advanced";
};

/** Persona key: "role:goal". */
export type Trails = Record<string, TrailStep[]>;

function toStep(a: ArticleMeta): TrailStep {
  return {
    slug: a.slug,
    url: `${siteUrl}/artigos/${a.slug}/`,
    title: { pt: a.title, en: a.en?.title },
    cover: a.cover,
    readingTime: a.readingTime,
    summary: { pt: a.summary ?? [a.description], en: a.en?.summary ?? (a.en ? [a.en.description] : undefined) },
    take: { pt: a.take, en: a.en?.take },
    level: advancedSlugs.includes(a.slug) ? "advanced" : "core",
  };
}

export function getTrails(): Trails {
  const published = new Map(listArticles().map((a) => [a.slug, a]));
  const eco = getEcosystem().stages.flatMap((s) => s.topics.flatMap((t) => (t.article ? [t.article] : [])));
  const trails: Trails = {};
  for (const role of trailRoles) {
    for (const goal of trailGoals) {
      const intro = trailIntros
        .filter((i) => i.role === role.id && (!i.goal || i.goal === goal.id))
        .flatMap((i) => i.slugs)
        .map((slug) => {
          const a = published.get(slug);
          if (!a) throw new Error(`Trail intro for ${role.id} links to a missing article: ${slug}`);
          return a;
        });
      const main = eco.filter((a) => role.audience === "todos" || a.audience.includes(role.audience));
      const seen = new Set<string>();
      const steps = [...intro, ...main].filter((a) => !seen.has(a.slug) && seen.add(a.slug)).map(toStep);
      // Core first, advanced after: the strict order then forces the core before any advanced step.
      trails[trailKey(role.id, goal.id)] = [...steps.filter((s) => s.level === "core"), ...steps.filter((s) => s.level === "advanced")];
    }
  }
  return trails;
}
