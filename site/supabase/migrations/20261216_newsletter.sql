-- Newsletter signup for the home page. Same rules as the ranking: private schema, RLS deny-all,
-- the browser only calls the RPC below, rate limited per hashed IP (app.hit from 20261206).
-- Stores only the email and when it was added. Removal on request through /contribute/.

create table if not exists app.subscribers (
  email text primary key,
  created_at timestamptz not null default now()
);
alter table app.subscribers enable row level security;

create or replace function public.subscribe_newsletter(p_email text)
returns boolean language plpgsql security definer set search_path = '' as $$
declare
  v_email text := lower(trim(coalesce(p_email, '')));
begin
  perform app.hit('subscribe', 5, interval '1 hour');
  if length(v_email) > 254 or v_email !~ '^[^[:space:]@]{1,64}@[^[:space:]@]{1,190}\.[^[:space:]@]{2,}$' then
    raise exception 'invalid_email' using errcode = '22023';
  end if;
  -- Same answer whether the email is new or already there, so the RPC can't be used to test who subscribed.
  insert into app.subscribers (email) values (v_email) on conflict (email) do nothing;
  return true;
end $$;

revoke all on function public.subscribe_newsletter(text) from public;
grant execute on function public.subscribe_newsletter(text) to anon, authenticated;
