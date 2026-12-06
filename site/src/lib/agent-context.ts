// Machine-readable projections of the site, built from the same registry as the human pages.
// Used by the Agent view and by the routes /llms.txt, /llms-full.txt and /.well-known/agent.json.
// Server-only: reads articles from disk at build time.
import { z } from "zod";
import { author, contact, credentials, devTracks, ecosystemPage, siteUrl } from "@/content/registry";
import { type ArticleMeta, getArticleMarkdown, listArticles } from "@/lib/articles";
import { getEcosystem } from "@/lib/ecosystem";
import { Audience, AuthorSchema, TrackSchema } from "@/lib/schemas";

export type AgentContext = {
  llmsTxt: string;
  schemaJson: string;
  agentCardJson: string;
  jsonLd: string;
};

const articleUrl = (a: ArticleMeta) => `${siteUrl}/artigos/${a.slug}/`;
const audienceLabel: Record<string, string> = { engenharia: "engenharia", negocio: "negócio" };
const levelLabel: Record<string, string> = { experiente: "quem já tem experiência", comecando: "quem está começando" };

/* ---------- llms.txt (https://llmstxt.org) ---------- */

export function buildLlmsTxt(): string {
  const articles = listArticles("all");
  const main = articles;
  const eco = getEcosystem();
  const line = (a: ArticleMeta) =>
    `- [${a.title}](${articleUrl(a)}): ${a.description} (${a.readingTime} min; público: ${a.audience.map((x) => audienceLabel[x]).join(" e ")}; tags: ${a.tags.join(", ")})`;

  return [
    `# ${author.name}`,
    "",
    `> ${author.summary}`,
    "",
    `- Papel: ${author.role}`,
    `- Experiência: ${author.experience}`,
    `- Formação: ${author.education.join("; ")}`,
    `- Local: ${author.location}`,
    "- Idioma do conteúdo: português do Brasil",
    `- Versão completa com o texto dos artigos: ${siteUrl}/llms-full.txt`,
    `- Cartão para agentes: ${siteUrl}/.well-known/agent.json`,
    "",
    "## Trilhas",
    "",
    `O site começa com uma escolha: [engenharia](${siteUrl}/engenharia/) ou [negócio](${siteUrl}/negocio/). Cada página reúne a jornada passo a passo, os artigos daquele público e o ecossistema.`,
    "",
    ...devTracks.map((t) => `- [${t.title}](${siteUrl}/${t.audience}/): ${t.text} (público: ${audienceLabel[t.audience]}; para ${levelLabel[t.level]})`),
    "",
    `## Ecossistema: ${eco.title}`,
    "",
    `${eco.text} Página: ${siteUrl}/ecossistema/ (inclui a simulação de um clique em Finalizar compra).`,
    "",
    ...eco.stages.map((s, i) => `${i + 1}. ${s.title} (${s.question}): ${s.topics.map((t) => (t.article ? `[${t.title}](${articleUrl(t.article)})` : `${t.title} (em breve)`)).join("; ")}`),
    "",
    `### ${ecosystemPage.before.title}`,
    "",
    ...ecosystemPage.before.rows.map((r) => `- ${r.piece}. Antes: ${r.before}. Agora: ${r.now}.`),
    `- ${ecosystemPage.before.unchanged}`,
    "",
    "## Artigos",
    "",
    ...main.map(line),
    "",
    "## Contato",
    "",
    `- [GitHub](${contact.github}): código e projetos`,
    `- [LinkedIn](${contact.linkedin}): novidades e contato profissional`,
    "",
    "## Optional",
    "",
    `- [Minha trilha](${siteUrl}/trilha/): trilha guiada por persona (dev com estrada, PM ou começando), em ordem fixa: do problema ao produto rodando. Cada passo só abre depois do anterior; progresso salvo só no navegador do leitor`,
    `- [Laboratório](${siteUrl}/laboratorio/): projetos experimentais e o estágio de cada um`,
    "",
  ].join("\n");
}

export function buildLlmsFullTxt(): string {
  const articles = listArticles("all");
  const parts = articles.map((a) =>
    [
      `## ${a.title}`,
      "",
      `URL: ${articleUrl(a)}`,
      `Data: ${a.date} | Leitura: ${a.readingTime} min | Público: ${a.audience.join(", ")} | Tags: ${a.tags.join(", ")}`,
      "",
      `> ${a.description}`,
      "",
      ...(a.summary ? ["Em 30 segundos:", ...a.summary.map((l, i) => `${i + 1}. ${l}`), ...(a.take ? [`Opinião do autor: ${a.take}`] : []), ""] : []),
      getArticleMarkdown(a.slug).trim(),
      "",
    ].join("\n"),
  );
  return [buildLlmsTxt(), "---", "", "# Artigos completos", "", ...parts].join("\n");
}

/* ---------- schema.json: validated data + its JSON Schema ---------- */

const ArticleSummarySchema = z.object({
  slug: z.string(),
  title: z.string(),
  description: z.string(),
  url: z.url(),
  date: z.string(),
  audience: z.array(Audience),
  tags: z.array(z.string()),
  readingTime: z.number().int(),
});

export const PublicDataSchema = z.object({
  author: AuthorSchema,
  tracks: z.array(TrackSchema),
  articles: z.array(ArticleSummarySchema),
});

function buildPublicData() {
  return PublicDataSchema.parse({
    author,
    tracks: devTracks,
    articles: listArticles("all").map((a) => ({
      slug: a.slug,
      title: a.title,
      description: a.description,
      url: articleUrl(a),
      date: a.date,
      audience: a.audience,
      tags: a.tags,
      readingTime: a.readingTime,
    })),
  });
}

/* ---------- /.well-known/agent.json ---------- */

export function buildAgentCard() {
  return {
    name: author.name,
    description: author.summary,
    url: siteUrl,
    version: "1.0.0",
    provider: { name: author.name, url: contact.linkedin },
    kind: "static-content-site",
    note: "Este site não expõe um agente interativo. Os endpoints abaixo são conteúdo estático para leitura por agentes.",
    languages: ["pt-BR"],
    topics: ["arquitetura de software", "sistemas distribuídos", "engenharia de IA", "produto digital", "carreira em tecnologia"],
    audiences: Object.values(audienceLabel),
    endpoints: [
      { name: "llms.txt", url: `${siteUrl}/llms.txt`, contentType: "text/plain; charset=utf-8", description: "Índice do site para LLMs" },
      { name: "llms-full.txt", url: `${siteUrl}/llms-full.txt`, contentType: "text/plain; charset=utf-8", description: "Índice com o texto completo dos artigos" },
      { name: "agent.json", url: `${siteUrl}/.well-known/agent.json`, contentType: "application/json", description: "Este cartão" },
    ],
    contact: { github: contact.github, linkedin: contact.linkedin },
  };
}

/* ---------- schema.org JSON-LD for <head> ---------- */

function buildJsonLd(): string {
  const articles = listArticles("all");
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Person",
    name: author.name,
    jobTitle: author.role,
    description: author.summary,
    url: siteUrl,
    address: { "@type": "PostalAddress", addressLocality: "São Paulo", addressCountry: "BR" },
    hasCredential: credentials.map((c) => ({ "@type": "EducationalOccupationalCredential", name: c })),
    sameAs: [contact.github, contact.linkedin],
    subjectOf: articles.map((a) => ({ "@type": "Article", headline: a.title, url: articleUrl(a), datePublished: a.date, inLanguage: "pt-BR" })),
  });
}

export function getAgentContext(): AgentContext {
  return {
    llmsTxt: buildLlmsTxt(),
    schemaJson: JSON.stringify({ jsonSchema: z.toJSONSchema(PublicDataSchema), data: buildPublicData() }, null, 2),
    agentCardJson: JSON.stringify(buildAgentCard(), null, 2),
    jsonLd: buildJsonLd(),
  };
}
