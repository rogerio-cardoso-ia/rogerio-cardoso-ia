# Backend (Supabase)

The site is static. The only dynamic parts, the anonymous ranking and the suggestion box, call
Postgres functions (RPC) on a free Supabase project (`reskill-trail`, region sa-east-1).

- Tables live in the private `app` schema with RLS on and no policies: the REST API cannot read or write them.
- The browser only calls `join_ranking`, `update_ranking`, `leave_ranking`, `leaderboard`, `ranking_position` and `send_suggestion`.
- The publishable key in `src/content/brand.ts` is public by design and reaches only those functions.
- Every function has a rate limit per hashed IP (the raw IP is never stored), see `app.hit`.

## Data (LGPD)

| Data | Why | Kept | Who sees it | How to delete |
|---|---|---|---|---|
| Nickname, role, steps done/total | Ranking by role | Until 180 days with no progress | Anyone (nickname and progress only) | "Leave the ranking" on /ranking/ |
| Suggestion text, optional contact | Ideas, volunteering, contact | 1 year | Maintainers only (Supabase dashboard) | Ask through /contribute/ |
| Hashed IP + counter | Rate limit | 1 day | Nobody | Automatic |

Progress is self-reported (no login), so the ranking is for motivation, not proof. Progress can grow by at most
one step per minute since the last update.

Read the suggestions: Supabase dashboard > SQL editor > `select * from app.suggestions order by created_at desc;`
