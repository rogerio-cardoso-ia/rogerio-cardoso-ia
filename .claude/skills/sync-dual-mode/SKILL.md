---
name: sync-dual-mode
description: Use when adding or changing content, tracks or articles on this site. Keeps the Human view and the Agent view (llms.txt, llms-full.txt, agent.json, schema.json) in sync from one source of truth.
---

# Sync Dual-Mode

The site has two views of the same content. Never edit one without the other: both come from the registry.

## Source of truth

- `site/src/lib/schemas.ts`: Zod schemas. Change the schema first when a field is new.
- `site/src/content/site-data.ts`: raw content (author, contexts, tracks, projects, results). `contexts` drives the home choice and the /engenharia and /negocio pages.
- `site/src/content/registry.ts`: validates `site-data.ts` with Zod at build time. Components import only from here.
- `site/src/content/articles/*.md`: articles. Files starting with `_` are templates and are not published.
- `site/src/lib/agent-context.ts`: builds every machine view (llms.txt, llms-full.txt, schema.json, agent card, JSON-LD).

## Article frontmatter (validated by `ArticleFrontmatterSchema`)

```yaml
---
title: "..."
description: "One sentence, written for a person and for an LLM."
date: "YYYY-MM-DD"
audience: ["engenharia", "negocio"]  # engenharia | negocio
tags: ["Engenharia", "IA"]
readingTime: 5
category: "Tecnologia"
series: "Fundamentos"           # optional
diagram: "my-topic.svg"         # optional, file in site/src/content/diagrams
summary: ["...", "...", "..."]  # exactly 3 lines, required when diagram is set
take: "..."                     # optional, the author's one-line opinion
---
```

## English version (required for new articles)

Next to `slug.md`, add `slug.en.md` with the same body in English and this frontmatter (validated by `ArticleTranslationSchema`): `title`, `description`, and when the Portuguese file has them, `cover`, `summary` (3 lines) and `take`. Optional `readingTime`. Date, audience, tags, diagram and interactive come from the Portuguese file. The site shows the version that matches the reader's phone language, with a PT/EN switch in the header. New tracks, stages or interface text need their English side in `src/content/ui-copy.ts`.

## Journey maps (/engenharia and /negocio)

Main tracks (`level: "experiente"`) list their topics as ordered `branches` in `site-data.ts`; each topic may have a `slug`. The registry derives the flat `topics` list for the agent views. A `slug` that does not match a published article fails the build. When you publish an article that is on a map, add its `slug` there.

## Visual-first articles (preferred for new articles)

Readers skim. When `diagram` is set, the page shows title, diagram, the 3 summary lines and the optional take; the full text is collapsed under "Quero o detalhe". `llms-full.txt` gets the summary plus the full text.

- One diagram per article, 5 to 7 blocks, vertical, `viewBox` 560 wide. Body text at least 18 units so it reads at 390px.
- Include `<title>` and `<desc>` in the SVG with the full idea in words (accessibility and indexing).
- Colors from `globals.css`: ink `#0f172a`, accent `#2563eb`, orange `#fb923c`, muted `#64748b`.
- The summary must stand alone: someone who reads only the 3 lines gets the idea.
- Do not repeat a "Resumo" section in the body.
- `take` is written by the author. Never invent it.

## Steps when content changes

1. Update the schema if needed, then the data or the Markdown file.
2. Run `npm run lint` and `npm run build` inside `site/`. A Zod error stops the build with the field name: fix the content, never loosen the schema to make it pass.
3. Check the Human view: the page, the home bento and the article index.
4. Check the Agent view: open `/?mode=agent`, and open `/llms.txt`, `/llms-full.txt` and `/.well-known/agent.json`.
5. Commit content and schema together, Conventional Commits (`feat(content): ...`).

## Rules

- Each `##` heading in an article becomes an index entry and a section in `llms-full.txt`. Keep headings short and literal.
- No employer, client or internal system names. Only engineering and business content: school or family topics live elsewhere. Results stay anonymized.
- The agent card describes static endpoints only. Do not claim an interactive agent that does not exist.
- UI components follow shadcn (own your code, in `site/src/components/ui`) and Magic UI style (`site/src/components/magicui`). Prefer adding through the MCP servers in `.mcp.json`, then adapt to the OKLCH tokens in `globals.css`.
