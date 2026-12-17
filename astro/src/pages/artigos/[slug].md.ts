import type { APIRoute, GetStaticPaths } from "astro";
import { publishedArticles, toAgentMarkdown, type Article } from "../../lib/articles";

// Raw Markdown for agents: /artigos/<slug>.md. Same text the "Copiar contexto" button copies.
export const getStaticPaths = (async () => {
  const articles = await publishedArticles();
  return articles.map((article) => ({ params: { slug: article.id }, props: { article } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<{ article: Article }> = ({ props, site, url }) =>
  new Response(toAgentMarkdown(props.article, site ?? url), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
