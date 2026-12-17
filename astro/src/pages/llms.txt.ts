import type { APIRoute } from "astro";
import { publishedArticles } from "../lib/articles";

// llms.txt (https://llmstxt.org): an index for AI agents with every article and its raw Markdown URL.
export const GET: APIRoute = async ({ site, url }) => {
  const base = site ?? url;
  const articles = await publishedArticles();
  const lines = [
    "# Reskill Trail",
    "",
    "> Trilha aberta de reskilling em arquitetura de sistemas, modernização de legado e IA aplicada. Conteúdo em português do Brasil.",
    "",
    "Cada artigo tem uma versão em Markdown puro, pronta para usar como contexto.",
    "",
    "## Artigos",
    "",
    ...articles.map((a) => `- [${a.data.title}](${new URL(`/artigos/${a.id}.md`, base).href}): ${a.data.description}`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
