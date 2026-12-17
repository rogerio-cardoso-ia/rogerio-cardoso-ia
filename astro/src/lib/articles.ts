import { getCollection, type CollectionEntry } from "astro:content";

export type Article = CollectionEntry<"artigos">;

/** Published articles, sorted by roadmap step and then title. */
export async function publishedArticles(): Promise<Article[]> {
  const all = await getCollection("artigos", ({ data }) => data.status === "published");
  return all.sort((a, b) => (a.data.roadmapStep ?? 99) - (b.data.roadmapStep ?? 99) || a.data.title.localeCompare(b.data.title, "pt-BR"));
}

/**
 * The raw Markdown an agent receives, served at /artigos/<slug>.md and copied by "Copiar contexto":
 * title, description, the optional agent summary, the source URL, then the article body.
 */
export function toAgentMarkdown(article: Article, site: URL): string {
  const { title, description, agentSummary } = article.data;
  const url = new URL(`/artigos/${article.id}`, site).href;
  const lines = [`# ${title}`, "", `> ${description}`, ">", `> Fonte: ${url}`];
  if (agentSummary) lines.push("", "## Resumo para agentes", "", agentSummary);
  lines.push("", (article.body ?? "").trim(), "");
  return lines.join("\n");
}
