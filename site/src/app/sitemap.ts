import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/registry";
import { listArticles } from "@/lib/articles";

// Generated at build time. Lists every public human page and every article.
export const dynamic = "force-static";

const staticPages = ["/", "/trilha/", "/engenharia/", "/negocio/", "/artigos/", "/tecnologia/", "/ecossistema/", "/laboratorio/", "/projetos/assistente-de-pedidos/"];

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = listArticles();
  const latest = articles[0]?.date;
  return [
    ...staticPages.map((p) => ({ url: `${siteUrl}${p}`, lastModified: latest })),
    ...articles.map((a) => ({ url: `${siteUrl}/artigos/${a.slug}/`, lastModified: a.date })),
  ];
}
