# AGENTS.md

Rules for any AI agent working in this repository.

## Context

- Public repository: GitHub profile README (`README.md`) plus the personal website (`site/`).
- Everything in this repo is public. Treat every file, commit message and timestamp as visible to anyone.

## Hard rules

1. Never add employer names, internal system names, client names, internal domains, screenshots, logs or real data.
2. Never commit secrets. The deny-list lives only in the `PUBLIC_DENYLIST` secret and in `~/.config/public-denylist.txt`.
3. Site changes go straight to `main` when the owner asks for them in the session. Deploy happens only after the owner reviews.
4. Commits are authored by the owner only, with no AI co-author lines.
5. Code, file names and docs in English. User-facing copy on the site in English and Brazilian Portuguese (see Languages below).

## Site

- Next.js with static export (`output: 'export'`), deployed to Cloudflare Workers static assets from `site/` (see `site/wrangler.jsonc`).
- Copy lives in `site/src/content/`. Change content there, not inside components.
- No backend, no tracking, no cookies.
- Every page must work at 390px, 768px and 1440px wide, with visible keyboard focus.

## Languages

- The site shows English or Brazilian Portuguese. On the first visit it follows the phone or browser language (Portuguese for `pt-*`, English otherwise); the PT/EN switch in the header changes it and the choice is kept in localStorage.
- Static export, so both languages ship in the HTML: wrap copy in `<T pt="..." en="..." />` (`site/src/components/T.tsx`) and CSS shows the active one. Use `useLang()` + `pick()` only for attributes such as `aria-label`.
- Interface copy and the English overlay for contexts, tracks and the ecosystem live in `site/src/content/ui-copy.ts`.
- Every new article ships in both languages: `slug.md` (pt-BR, full frontmatter) and `slug.en.md` (English: title, description, optional cover, summary, take, readingTime). Older articles without `.en.md` stay Portuguese only and show a note in English mode.
- The agent views (`/llms.txt` and friends) stay in Portuguese for now.

## Commands

```sh
cd site
npm ci
npm run dev     # local preview
npm run build   # static export to site/out
```

## Dual mode (human and agent)

- One source of truth: `site/src/content/registry.ts` (validated with Zod from `site/src/lib/schemas.ts`) plus `site/src/content/articles/*.md`.
- Machine views generated at build time: `/llms.txt`, `/llms-full.txt`, `/.well-known/agent.json`, and the Agent view (`?mode=agent`, linked as "Versão para IAs" in the footer).
- When content changes, follow `.claude/skills/sync-dual-mode/SKILL.md`.
- MCP servers for UI components: `.mcp.json` (shadcn and Magic UI). Components are owned in `site/src/components/ui` and `site/src/components/magicui`.
