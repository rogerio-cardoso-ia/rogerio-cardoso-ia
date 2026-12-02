# site

Personal website. Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion, exported as a static site
and hosted on Cloudflare Workers static assets.

## Run locally

```sh
npm ci
npm run dev        # development server
npm run preview    # production build served by wrangler, like in Cloudflare
```

## Deploy (Cloudflare Workers Builds)

1. Cloudflare dashboard > Workers & Pages > Create > Import a repository.
2. Root directory: `site`
3. Build command: `npm run build`
4. Deploy command: `npx wrangler deploy`
5. Add your custom domain in the Worker settings.

Manual deploy from your machine: `npm run deploy` (asks you to log in to Cloudflare the first time).

## Edit content

- Site copy and data: `src/content/site.ts`
- Articles: `src/content/articles/*.md` (copy `_modelo.md` to start a new one)
- `/llms.txt` and the Agent mode are generated from the same data, no extra step.
