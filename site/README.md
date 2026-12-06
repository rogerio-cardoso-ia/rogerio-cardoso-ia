# site

Reskill Trail: a free, anonymous study trail. Next.js (App Router) + TypeScript + Tailwind CSS, exported as a static site
and hosted on Cloudflare Workers static assets. The ranking and the suggestion box use Supabase RPCs (see `supabase/`).

## Run locally

```sh
npm ci
npm run dev        # development server
npm run preview    # production build served by wrangler, like in Cloudflare
```

## Deploy (Cloudflare Workers Builds)

1. Root directory: `site`
2. Build command: `npm run build`
3. Deploy command: `npx wrangler deploy`

## Edit content

- Brand and backend config: `src/content/brand.ts`
- Trail roles, chat questions, core vs advanced: `src/content/trail.ts`
- Ecosystem (the trail order): `src/content/site-data.ts`
- Interface copy: `src/content/ui-copy.ts`
- Articles: `src/content/articles/*.md` plus `*.en.md` (copy `_modelo.md` to start a new one)
