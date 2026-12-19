# AGENTS.md

Rules for any AI agent working in this repository.

## Context

- Public repository: GitHub profile README (`README.md`) plus the personal website (`site/`).
- Everything in this repo is public. Treat every file, commit message and timestamp as visible to anyone.

## Hard rules

1. Never add employer names, internal system names, client names, internal domains, screenshots, logs or real data.
2. Never commit secrets. The deny-list lives only in the `PUBLIC_DENYLIST` secret and in `~/.config/public-denylist.txt`.
3. Site changes go straight to `main` when the owner asks for them in the session. Every push to `main` builds and deploys to production through Cloudflare Workers Builds (`npx wrangler deploy`).
4. Commits are authored by the owner only, with no AI co-author lines.
5. Code, file names, docs, commits and skill names in English. Everything the reader sees on the site (copy, articles, diagrams, simulations, skill cards) is in Brazilian Portuguese: the audience reads Portuguese. The agent skills themselves (`site/src/content/skills/*.md`) are in English and tell the agent to reply in the user's language; their Portuguese card text lives in `skillsCopy.summaries` in `home.ts`.
6. Never call the owner's study sites or projects a "caderno" (notebook) in any copy, label or title. Use "Estudos de ..." or "notas de estudo" instead.
7. The site is the owner's personal site. The home presents the owner, projects and personal AI tools (`site/src/content/about.ts`); the footer keeps name, education and public links (`site/src/content/owner.ts`). Never an employer, photo or contact data; contact goes through /contribute/. Private repos are listed as "Privado" with no link.

## Security

- Read `SECURITY.md` before changing headers, the backend or adding any third party host. Follow its checklist on every change.

## Site

- Next.js with static export (`output: 'export'`), deployed to Cloudflare Workers static assets from `site/` (see `site/wrangler.jsonc`).
- Copy lives in `site/src/content/`. Change content there, not inside components. Brand and backend config: `site/src/content/brand.ts`.
- No tracking, no cookies. The only backend is the Supabase RPC layer for the anonymous ranking and the suggestion box (`site/supabase/`): tables in a private schema with RLS deny-all, rate limit on every function. Schema changes go in `site/supabase/migrations/`.
- Every page must work at 390px, 768px and 1440px wide, with visible keyboard focus.

## Product shape

- Home (`/`) is the personal page: who the owner is, projects, AI tools the owner built, and the latest articles. Copy lives in `site/src/content/about.ts`.
- Reskill Trail (`/reskill/`) is one of the owner's projects. It opens with the entry chat (`TrailChat`): role, goal, nickname, then the reader lands on their own module at `/trilha/`. Below the chat: newsletter signup, agent skills (`site/src/content/skills/`, served raw at `/skills/<name>.md`), the latest articles with a "copy context" button (plain Markdown at `/context/<slug>.md`), the Lab and the roadmap. Its copy lives in `site/src/content/home.ts`.
- The module is strict: one step at a time, core steps first, advanced steps (`advancedSlugs` in `site/src/content/trail.ts`) only after the core.
- `/ranking/` shows the anonymous ranking by role; `/contribute/` is the suggestion box.

## Language

- The site has a dark theme (default) and a light theme (`html.light`, toggled in the header, saved in localStorage). Colors come from the theme variables at the end of `globals.css`; never hardcode a dark-only color in a component.
- Site copy is Brazilian Portuguese (`<html lang="pt-BR">`). Code, identifiers, comments and docs stay in English.
- Copy uses `{ pt, en }` pairs and `<T />`, which renders `pt`. The `en` side and the `slug.en.md` files are kept only as reference and are not shown.
- Articles are `slug.md` (Portuguese, full frontmatter). Diagrams, simulations (`content/interactives/`) and the ecosystem are in Portuguese. Skills in `content/skills/` are in English.

## Commands

```sh
cd site
npm ci
npm run dev     # local preview
npm run build   # static export to site/out
```

## Shared visual standard

This site and the other personal site (rogerio-cardoso-ia and productengineer) follow one standard. Change both together.

- Fonts: Inter Variable for text and headings, IBM Plex Mono for code and small labels. Headings semibold (600 to 650), never extrabold.
- Dark theme by default, light theme as an option.
- Footer: owner name, one-line bio ("Engenheiro de software há mais de uma década. Sempre estudando IA, e agora Product Engineering e Forward Deployed Engineering."), credentials with a graduation cap icon (Engenheiro de Computação; MBA em Engenharia de Software, USP/ESALQ; Curso avançado de IA, FIAP), then link tiles with the brand color icon. On phones LinkedIn and GitHub side by side and the third link full width; wider screens one row.
- Each site links to the other in the footer.
