import { siteUrl } from "@/content/registry";
import { getArticleEnMarkdown, listArticles } from "@/lib/articles";

// Each article as plain Markdown at /context/<slug>.md: the "copy context" button points an agent here.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return listArticles().map((a) => ({ file: `${a.slug}.md` }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const slug = file.replace(/\.md$/, "");
  const a = listArticles().find((x) => x.slug === slug);
  if (!a) return new Response("Not found", { status: 404 });
  const title = a.en?.title ?? a.title;
  const description = a.en?.description ?? a.description;
  const body = getArticleEnMarkdown(slug);
  const md = `# ${title}\n\n> ${description}\n>\n> Source: ${siteUrl}/artigos/${slug}/ (CC BY-NC 4.0)\n\n${body.trim()}\n`;
  return new Response(md, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
