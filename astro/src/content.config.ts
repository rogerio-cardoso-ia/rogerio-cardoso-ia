import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Articles are plain Markdown in src/content/artigos. The file name is the slug (outbox.md -> /artigos/outbox).
const artigos = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/artigos" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(["Tecnologia", "Arquitetura", "Produto", "Carreira", "IA"]),
    readingTimeMin: z.number(),
    roadmapStep: z.number().min(1).max(7).optional(),
    status: z.enum(["published", "coming-soon"]).default("published"),
    agentSummary: z.string().optional(), // Extra context used only by the "Copiar contexto" button
  }),
});

export const collections = { artigos };
