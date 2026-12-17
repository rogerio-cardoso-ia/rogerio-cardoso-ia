# Reskill Trail (Astro base)

Base of the Reskill Trail rebuild: Astro 7 with `@astrojs/cloudflare`, Tailwind CSS v4 and plain Markdown articles. Reader-facing copy is Brazilian Portuguese; code and docs are in English.

## Run

```sh
npm ci
npm run dev      # local preview at http://localhost:4321
npm run check    # astro check (TypeScript strictest)
npm run build    # output in .cloudflare/output
npm run deploy   # build and deploy with the cf CLI
```

## Layout

- `src/content/artigos/*.md`: articles, validated by the Zod schema in `src/content.config.ts`. The file name is the slug.
- `src/pages/artigos/[slug].astro`: HTML page for people.
- `src/pages/artigos/[slug].md.ts`: raw Markdown for agents at `/artigos/<slug>.md`, the same text the "Copiar contexto" button copies.
- `src/pages/llms.txt.ts`: `/llms.txt` index with every published article and its `.md` URL.
- `src/lib/nav.ts`: the two menu blocks (sidebar on desktop, `<dialog>` drawer on mobile).
- `cloudflare.config.ts`: Worker name and compatibility settings. Sessions and image transforms are off, so the Worker needs no KV or Images binding.

Every page is prerendered. Set `SITE_URL` at build time to the public domain used in agent URLs.
