// Articles are Markdown files in src/content/articles with a frontmatter block.
// Frontmatter is validated with Zod (see schemas.ts). Read at build time only.
import fs from "node:fs";
import path from "node:path";
import { Marked, type Tokens } from "marked";
import { type Audience, ArticleFrontmatterSchema, type ArticleFrontmatter } from "@/lib/schemas";

const dir = path.join(process.cwd(), "src/content/articles");
const diagramDir = path.join(process.cwd(), "src/content/diagrams");

// Inline SVG (not <img>): text stays crisp on phones, selectable and indexable.
export function getDiagram(file: string): string {
  return fs.readFileSync(path.join(diagramDir, file), "utf8").replace(/<\?xml[^>]*>\s*/, "");
}

export type ArticleMeta = ArticleFrontmatter & { slug: string };
export type TocItem = { id: string; text: string };

// Category used for posts aimed at devs and PMs. Everything else is for families and students.
export const DEV_CATEGORY = "Tecnologia";

function parseValue(raw: string): unknown {
  const v = raw.trim();
  if (v.startsWith("[")) return JSON.parse(v);
  if (/^\d+$/.test(v)) return Number(v);
  return v.replace(/^"|"$/g, "");
}

function parse(file: string): { meta: ArticleMeta; body: string } {
  const raw = fs.readFileSync(path.join(dir, file), "utf8");
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`Missing frontmatter in ${file}`);
  const fields: Record<string, unknown> = {};
  for (const line of match[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) fields[line.slice(0, i).trim()] = parseValue(line.slice(i + 1));
  }
  const result = ArticleFrontmatterSchema.safeParse(fields);
  if (!result.success) {
    throw new Error(`Invalid frontmatter in ${file}: ${result.error.issues.map((e) => `${e.path.join(".")}: ${e.message}`).join("; ")}`);
  }
  return { meta: { ...result.data, slug: file.replace(/\.md$/, "") }, body: match[2] };
}

const files = () => fs.readdirSync(dir).filter((f) => f.endsWith(".md") && !f.startsWith("_"));

export function listArticles(filter: "all" | "people" | "devs" = "all"): ArticleMeta[] {
  return files()
    .map((f) => parse(f).meta)
    .filter((a) => filter === "all" || (filter === "devs") === (a.category === DEV_CATEGORY))
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

export function listByAudience(audience: Audience): ArticleMeta[] {
  return listArticles("all").filter((a) => a.audience.includes(audience));
}

export function listSeries(series: string): ArticleMeta[] {
  return listArticles("all").filter((a) => a.series === series);
}

export function getArticleMarkdown(slug: string): string {
  return parse(`${slug}.md`).body;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const escapeHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function getArticle(slug: string): { meta: ArticleMeta; html: string; toc: TocItem[] } {
  const { meta, body } = parse(`${slug}.md`);
  const toc: TocItem[] = [];
  const marked = new Marked({
    renderer: {
      heading(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, { tokens, depth, text }: Tokens.Heading) {
        const id = slugify(text);
        if (depth === 2) toc.push({ id, text });
        return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
      },
      code({ text, lang }: Tokens.Code) {
        const language = lang ? ` data-lang="${escapeHtml(lang)}"` : "";
        return `<div class="code-block"><pre${language}><code>${escapeHtml(text)}</code></pre></div>\n`;
      },
    },
  });
  const html = marked.parse(body, { async: false }) as string;
  return { meta, html, toc };
}

export { formatDate } from "@/lib/format";
