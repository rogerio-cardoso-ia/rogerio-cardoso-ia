import { getArticle, listArticles } from "@/lib/articles";
import { brand } from "@/content/brand";
import { renderOgImage, ogSize } from "@/lib/og";

export const dynamic = "force-static";
export const dynamicParams = false;
export const alt = `${brand.name} article`;
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return listArticles().map((a) => ({ slug: a.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { meta } = getArticle(slug);
  return renderOgImage({
    kicker: meta.series ?? meta.tags.join(" · "),
    title: meta.en?.title ?? meta.title,
    footer: `${brand.name} · ${meta.en?.readingTime ?? meta.readingTime} min read`,
  });
}
