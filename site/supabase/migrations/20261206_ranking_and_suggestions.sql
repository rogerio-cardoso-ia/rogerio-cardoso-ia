-- Applied to the reskill-trail project on 2026-12-06. Kept here as the source of truth for the backend.
-- Anonymous role ranking and suggestion box for the static site.
-- Tables live in a private schema the REST API does not expose. The browser only calls the RPCs below.
create extension if not exists pgcrypto with schema extensions;

create schema if not exists app;
revoke all on schema app from public, anon, authenticated;

create table app.players (
  id uuid primary key default gen_random_uuid(),
  secret_hash text not null,
  nickname text not null,
  role text not null,
  done int not null default 0,
  total int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index players_role_rank on app.players (role, done desc, updated_at);

create table app.suggestions (
  id bigserial primary key,
  kind text not null,
  message text not null,
  contact text,
  created_at timestamptz not null default now()
);

create table app.rate_hits (
  key text not null,
  window_start timestamptz not null,
  hits int not null default 0,
  primary key (key, window_start)
);

alter table app.players enable row level security;
alter table app.suggestions enable row level security;
alter table app.rate_hits enable row level security;

-- Fixed-window counter keyed by a hash of the caller IP (the raw IP is never stored).
create or replace function app.hit(p_action text, p_limit int, p_window interval)
returns void language plpgsql security definer set search_path = '' as $$
declare
  v_ip text := coalesce(split_part((current_setting('request.headers', true)::json ->> 'x-forwarded-for'), ',', 1), 'none');
  v_key text := p_action || ':' || encode(extensions.digest(v_ip, 'sha256'), 'hex');
  v_start timestamptz := to_timestamp(floor(extract(epoch from now()) / extract(epoch from p_window)) * extract(epoch from p_window));
  v_hits int;
begin
  delete from app.rate_hits where window_start < now() - interval '1 day';
  insert into app.rate_hits as r (key, window_start, hits) values (v_key, v_start, 1)
    on conflict (key, window_start) do update set hits = r.hits + 1
    returning hits into v_hits;
  if v_hits > p_limit then
    raise exception 'rate_limited' using errcode = 'P0429';
  end if;
end $$;

create or replace function app.valid_role(p_role text) returns boolean language sql immutable set search_path = '' as $$
  select p_role in ('dev','qa','techlead','coordenador','gerente-sistemas','pm','gerente-produtos','agil','comecando')
$$;

create or replace function app.check_input(p_nickname text, p_role text, p_done int, p_total int)
returns void language plpgsql immutable set search_path = '' as $$
begin
  if p_nickname is null or p_nickname !~ '^[A-Za-z0-9][A-Za-z0-9 _-]{2,23}$' then raise exception 'invalid_nickname' using errcode = '22023'; end if;
  if not app.valid_role(p_role) then raise exception 'invalid_role' using errcode = '22023'; end if;
  if p_total is null or p_total < 1 or p_total > 80 or p_done is null or p_done < 0 or p_done > p_total then
    raise exception 'invalid_progress' using errcode = '22023';
  end if;
end $$;

-- Join: returns the player id and a secret kept only in the reader's browser.
create or replace function public.join_ranking(p_nickname text, p_role text, p_done int, p_total int)
returns json language plpgsql security definer set search_path = '' as $$
declare
  v_secret text := encode(extensions.gen_random_bytes(24), 'hex');
  v_id uuid;
begin
  perform app.hit('join', 5, interval '1 hour');
  perform app.check_input(p_nickname, p_role, p_done, p_total);
  -- Retention: players with no activity for 180 days are removed.
  delete from app.players where updated_at < now() - interval '180 days';
  insert into app.players (secret_hash, nickname, role, done, total)
    values (encode(extensions.digest(v_secret, 'sha256'), 'hex'), trim(p_nickname), p_role, p_done, p_total)
    returning id into v_id;
  return json_build_object('id', v_id, 'secret', v_secret);
end $$;

-- Update: progress can grow by at most one step per elapsed minute since the last update.
create or replace function public.update_ranking(p_id uuid, p_secret text, p_nickname text, p_role text, p_done int, p_total int)
returns boolean language plpgsql security definer set search_path = '' as $$
declare
  v app.players%rowtype;
  v_allowed int;
begin
  perform app.hit('update', 30, interval '1 minute');
  perform app.check_input(p_nickname, p_role, p_done, p_total);
  select * into v from app.players where id = p_id and secret_hash = encode(extensions.digest(coalesce(p_secret, ''), 'sha256'), 'hex');
  if not found then return false; end if;
  v_allowed := case when v.role = p_role then v.done + greatest(1, floor(extract(epoch from now() - v.updated_at) / 60)::int) else p_total end;
  update app.players
    set nickname = trim(p_nickname), role = p_role, total = p_total, done = least(p_done, v_allowed), updated_at = now()
    where id = p_id;
  return true;
end $$;

create or replace function public.leave_ranking(p_id uuid, p_secret text)
returns boolean language plpgsql security definer set search_path = '' as $$
begin
  perform app.hit('leave', 10, interval '1 hour');
  delete from app.players where id = p_id and secret_hash = encode(extensions.digest(coalesce(p_secret, ''), 'sha256'), 'hex');
  return found;
end $$;

-- Public board: top 50 for one role. Only nickname and progress, never the id.
create or replace function public.leaderboard(p_role text)
returns table (nickname text, done int, total int, pct int)
language plpgsql security definer set search_path = '' as $$
begin
  perform app.hit('board', 60, interval '1 minute');
  if not app.valid_role(p_role) then raise exception 'invalid_role' using errcode = '22023'; end if;
  return query
    select p.nickname, p.done, p.total, (100 * p.done / p.total)::int
    from app.players p
    where p.role = p_role and p.updated_at > now() - interval '180 days'
    order by (p.done::float / p.total) desc, p.done desc, p.updated_at asc
    limit 50;
end $$;

create or replace function public.ranking_position(p_id uuid, p_role text)
returns int language plpgsql security definer set search_path = '' as $$
declare v app.players%rowtype; v_pos int;
begin
  perform app.hit('board', 60, interval '1 minute');
  select * into v from app.players where id = p_id and role = p_role;
  if not found then return null; end if;
  select count(*) + 1 into v_pos from app.players p
    where p.role = p_role and p.updated_at > now() - interval '180 days'
      and ((p.done::float / p.total) > (v.done::float / v.total)
        or ((p.done::float / p.total) = (v.done::float / v.total) and p.done > v.done)
        or ((p.done::float / p.total) = (v.done::float / v.total) and p.done = v.done and p.updated_at < v.updated_at));
  return v_pos;
end $$;

create or replace function public.send_suggestion(p_kind text, p_message text, p_contact text)
returns boolean language plpgsql security definer set search_path = '' as $$
begin
  perform app.hit('suggest', 5, interval '1 hour');
  if p_kind not in ('idea', 'volunteer', 'contact') then raise exception 'invalid_kind' using errcode = '22023'; end if;
  if p_message is null or length(trim(p_message)) < 10 or length(p_message) > 1000 then raise exception 'invalid_message' using errcode = '22023'; end if;
  if p_contact is not null and length(p_contact) > 120 then raise exception 'invalid_contact' using errcode = '22023'; end if;
  -- Retention: suggestions are kept for one year.
  delete from app.suggestions where created_at < now() - interval '1 year';
  insert into app.suggestions (kind, message, contact) values (p_kind, trim(p_message), nullif(trim(p_contact), ''));
  return true;
end $$;

revoke all on all functions in schema app from public, anon, authenticated;
revoke all on function public.join_ranking, public.update_ranking, public.leave_ranking, public.leaderboard, public.ranking_position, public.send_suggestion from public;
grant execute on function public.join_ranking, public.update_ranking, public.leave_ranking, public.leaderboard, public.ranking_position, public.send_suggestion to anon, authenticated;
