// Zod schemas for every content entity. The registry validates all data at build time,
// so a broken article or a missing field fails the build instead of shipping.
import { z } from "zod";

export const Audience = z.enum(["dev", "pm", "familia"]);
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

export const TrackSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  audience: Audience,
  level: Level,
  title: z.string().min(1),
  text: z.string().min(1),
  topics: z.array(z.string().min(1)).min(1),
});

export const BentoTrackSchema = z.object({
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
});
export type ArticleFrontmatter = z.infer<typeof ArticleFrontmatterSchema>;

export const SiteDataSchema = z.object({
  siteUrl: z.url(),
  author: AuthorSchema,
  contact: ContactSchema,
  photo: z.string(),
  credentials: z.array(z.string().min(1)).min(1),
  timeline: z.array(TimelineItemSchema).min(1),
  tracks: z.array(TrackSchema).min(1),
  bentoTracks: z.object({ devs: BentoTrackSchema, product: BentoTrackSchema }),
  projects: z.array(ProjectSchema),
  techStats: z.array(StatSchema),
  techResults: z.array(ResultSchema),
  writingNote: z.string().min(1),
});
export type SiteData = z.infer<typeof SiteDataSchema>;
