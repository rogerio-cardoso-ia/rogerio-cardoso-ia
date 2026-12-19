# Security

This site is public, so it is built as a small reference for doing security right on a static site with a tiny backend. This file describes the architecture, the threat model and the controls. If you find a problem, use the suggestion box at /contribute/ and choose "contact". Please do not open a public issue for it.

## Architecture

```
Browser ──► Cloudflare Workers static assets (site/out, no server code)
   │
   └──► Supabase PostgREST /rest/v1/rpc/<fn>  (only for ranking, suggestions, newsletter)
             │
             └──► public.<fn>  SECURITY DEFINER, input checks, rate limit
                       │
                       └──► schema app (not exposed, RLS on, no policies)
```

- The site is a Next.js static export. There is no server runtime to attack: every page is a file.
- The only dynamic part is a set of Postgres functions called through the Supabase Data API.

## Threat model

| Asset | Threat | Control |
|---|---|---|
| Page integrity | XSS, injected third party scripts | CSP with `default-src 'self'`, no third party scripts, content is Markdown rendered at build time from this repo |
| Clickjacking | Site framed by another origin | `frame-ancestors 'none'` and `X-Frame-Options: DENY` |
| Transport | Downgrade, sniffing | HTTPS only, HSTS one year |
| Database | Direct table reads or writes with the public key | Tables live in schema `app`, which is not exposed. RLS is on with no policies (deny all). `anon` has no grants on the schema |
| Ranking | Editing someone else's entry | Each entry has a random secret; only its SHA-256 is stored and every change checks it |
| Ranking | Fake progress | Server caps progress by elapsed time and validates role, nickname and totals |
| Forms | Spam, flooding | Rate limit per action and per hashed IP, length and format checks in the database |
| Personal data | Leaks, keeping data forever | No accounts, no cookies, no tracking. IPs are only stored hashed in the rate limit table for one day. Ranking entries expire after 180 days, suggestions after one year |
| Secrets | Keys in the repo | Only the Supabase publishable key is in the code, by design. gitleaks and a private deny-list run on every push |
| Dependencies | Known vulnerable packages | `npm audit` fails CI on high severity, Dependabot opens weekly update PRs |

## Controls in code

- HTTP headers: `site/public/_headers`.
- Database functions, grants and RLS: `site/supabase/migrations/`.
- CI: `.github/workflows/site-ci.yml` (type check, audit, build) and `public-guard.yml` (secrets and deny-list).

## Known trade-offs

- `script-src` allows `'unsafe-inline'` because the static export ships inline bootstrap scripts. Everything else is locked to this origin, which limits what an injected script could reach.
- Supabase reports the public functions as "SECURITY DEFINER callable by anon". That is intended: they are the only door to the data, and each one validates input and rate limits.
- The rate limit uses the first `x-forwarded-for` value, as Supabase documents. It slows abuse down; it is not a hard guarantee.

## Checklist for every change

- [ ] No new third party script, font or image host. If one is truly needed, add it to the CSP explicitly.
- [ ] New data goes through a function in `public` with input checks and `app.hit(...)`, never through a table grant.
- [ ] New personal data has a retention rule.
- [ ] `site-ci` and `public-guard` are green.
