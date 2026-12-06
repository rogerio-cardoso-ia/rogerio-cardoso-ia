// Zod schemas for every content entity. The registry validates all data at build time,
// so a broken article or a missing field fails the build instead of shipping.
import { z } from "zod";

export const Audience = z.enum(["engenharia", "negocio"]);
export type Audience = z.infer<typeof Audience>;

export const Stage = z.enum(["prototype", "testing", "live"]);
export type Stage = z.infer<typeof Stage>;

export const LinkSchema = z.object({ href: z.string().min(1), label: z.string().min(1) });

export const AuthorSchema = z.object({
  name: z.string().min(1),
  shortName: z.string().min(1),
  role: z.string().min(1),
  location: z.string().min(1),
  experience: z.string().min(1),
  education: z.array(z.string().min(1)).min(1),
  summary: z.string().min(20),
});

export const ContactSchema = z.object({
  whatsapp: z.union([z.url(), z.literal("")]),
  email: z.union([z.string().startsWith("mailto:"), z.literal("")]),
  github: z.url(),
  linkedin: z.url(),
});

export const Level = z.enum(["experiente", "comecando"]);
export type Level = z.infer<typeof Level>;

// A topic in a journey map. With slug it links to a published article; without it, it is shown as "em breve".
export const MapTopicSchema = z.object({ title: z.string().min(1), slug: z.string().regex(/^[a-z0-9-]+$/).optional() });
export const MapBranchSchema = z.object({ title: z.string().min(1), topics: z.array(MapTopicSchema).min(1) });

export const TrackSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  audience: Audience,
  level: Level,
  title: z.string().min(1),
  text: z.string().min(1),
  topics: z.array(z.string().min(1)).min(1),
  // Ordered branches of the journey mind map (main tracks). topics is derived from them in the registry.
  branches: z.array(MapBranchSchema).min(2).optional(),
});
export type Track = z.infer<typeof TrackSchema>;

// The ecosystem: the product cycle, from the problem to the product running and back.
// Each stage answers one question and lists its topics in reading order; a topic with slug links to a published article,
// without slug it shows as "em breve".
export const EcosystemStageSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  question: z.string().min(1),
  topics: z.array(MapTopicSchema).min(1),
});
export const EcosystemSchema = z.object({
  title: z.string().min(1),
  text: z.string().min(1),
  stages: z.array(EcosystemStageSchema).min(2),
}).refine((e) => {
  const all = e.stages.flatMap((s) => s.topics.flatMap((t) => (t.slug ? [t.slug] : [])));
  return new Set(all).size === all.length;
}, { message: "an article can appear only once in the ecosystem", path: ["stages"] });
export type Ecosystem = z.infer<typeof EcosystemSchema>;

export const ContextSchema = z.object({
  label: z.string().min(1),
  kicker: z.string().min(1),
  title: z.string().min(1),
  text: z.string().min(1),
  topics: z.array(z.string().min(1)).min(1),
});

export const ProjectSchema = z.object({
  stage: Stage,
  title: z.string().min(1),
  text: z.string().min(1),
  link: LinkSchema.optional(),
});

export const StatSchema = z.object({ value: z.string().min(1), label: z.string().min(1) });

export const ResultSchema = z.object({ who: z.string().min(1), result: z.string().min(1), note: z.string().min(1) });

export const TimelineItemSchema = z.object({ year: z.string().min(1), text: z.string().min(1) });

export const ArticleFrontmatterSchema = z.object({
  title: z.string().min(5),
  description: z.string().min(20),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "date must be YYYY-MM-DD"),
  audience: z.array(Audience).min(1),
  tags: z.array(z.string().min(1)).min(1),
  readingTime: z.number().int().positive(),
  category: z.string().min(1),
  series: z.string().optional(),
  cover: z.string().optional(),
  // Visual-first format: a diagram file in src/content/diagrams, three takeaway lines and an optional one-line take.
  // When diagram is set, the full text is collapsed under "Quero o detalhe".
  diagram: z.string().regex(/^[a-z0-9-]+\.svg$/, "diagram must be a file name like my-topic.svg").optional(),
  summary: z.array(z.string().min(10)).length(3, "summary must have exactly 3 lines").optional(),
  take: z.string().min(10).optional(),
  // Animated diagram rendered by a client component (mapped in src/app/artigos/[slug]/page.tsx). Same visual-first layout as diagram.
  interactive: z.enum(["bff-flow", "pod-flow", "event-flow", "dns-flow", "secret-flow", "saga-flow", "outbox-flow", "strangler-flow"]).optional(),
}).refine((a) => !(a.diagram || a.interactive) || a.summary, { message: "an article with a diagram needs a summary", path: ["summary"] });
export type ArticleFrontmatter = z.infer<typeof ArticleFrontmatterSchema>;

// English version of an article: slug.en.md next to slug.md. Only the text fields; date, audience,
// diagram and the rest come from the Portuguese file.
export const ArticleTranslationSchema = z.object({
  title: z.string().min(5),
  description: z.string().min(20),
  cover: z.string().optional(),
  summary: z.array(z.string().min(10)).length(3, "summary must have exactly 3 lines").optional(),
  take: z.string().min(10).optional(),
  readingTime: z.number().int().positive().optional(),
});
export type ArticleTranslation = z.infer<typeof ArticleTranslationSchema>;

export const SiteDataSchema = z.object({
  siteUrl: z.url(),
  author: AuthorSchema,
  contact: ContactSchema,
  photo: z.string(),
  credentials: z.array(z.string().min(1)).min(1),
  timeline: z.array(TimelineItemSchema).min(1),
  tracks: z.array(TrackSchema).min(1),
  ecosystem: EcosystemSchema,
  contexts: z.object({ engenharia: ContextSchema, negocio: ContextSchema }),
  projects: z.array(ProjectSchema),
  techStats: z.array(StatSchema),
  techResults: z.array(ResultSchema),
});
export type SiteData = z.infer<typeof SiteDataSchema>;
