---
name: sync-dual-mode
description: Use when adding or changing content, tracks or articles on this site. Keeps the Human view and the Agent view (llms.txt, llms-full.txt, agent.json, schema.json) in sync from one source of truth.
---

# Sync Dual-Mode

The site has two views of the same content. Never edit one without the other: both come from the registry.

## Source of truth

- `site/src/lib/schemas.ts`: Zod schemas. Change the schema first when a field is new.
- `site/src/content/site-data.ts`: raw content (author, tracks, projects, results).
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
---
```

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
