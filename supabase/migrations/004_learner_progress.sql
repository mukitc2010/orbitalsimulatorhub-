-- Main-site learner progress and daily leaderboard.
-- The browser uses the anon key only. Writes go through sync_learner_progress().
-- Public rows are display handles. There is no real-name column.
-- Apply in the Supabase SQL editor after 001–003 in supabase/migrations.
-- Requires VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY on the main site,
-- and VITE_DAILY_LEADERBOARD=true before the board is shown.
-- Accounts stay off unless VITE_ACCOUNTS_ENABLED=true (see 005).

create table if not exists public.learner_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  handle text,
  age_band text not null default 'teen' check (age_band in ('teen', 'adult')),
  public_profile boolean not null default false,
  current_streak integer not null default 0 check (current_streak >= 0),
  best_streak integer not null default 0 check (best_streak >= 0),
  points integer not null default 0 check (points >= 0),
  labs jsonb not null default '[]'::jsonb,
  badges jsonb not null default '[]'::jsonb,
  win_dates jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now(),
  constraint learner_handle_format check (handle is null or handle ~ '^[A-Za-z0-9_]{3,20}$')
);

create unique index if not exists learner_progress_handle_unique
  on public.learner_progress (handle)
  where handle is not null;

alter table public.learner_progress enable row level security;

drop policy if exists learner_progress_select_own on public.learner_progress;
create policy learner_progress_select_own
  on public.learner_progress
  for select
  to authenticated
  using (auth.uid() = user_id);

revoke all on table public.learner_progress from public, anon, authenticated;
grant select on table public.learner_progress to authenticated;

-- Owner-bypass view: anon can read handles of adults who opted in, and nothing else.
create or replace view public.daily_leaderboard
with (security_invoker = false) as
  select handle, current_streak, best_streak, points as solves
  from public.learner_progress
  where public_profile = true
    and age_band = 'adult'
    and handle is not null
  order by best_streak desc, current_streak desc, points desc;

grant select on public.daily_leaderboard to anon, authenticated;

create or replace function public.sync_learner_progress(payload jsonb)
returns public.learner_progress
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  raw_handle text := nullif(payload->>'handle', '');
  band text := case when payload->>'age_band' = 'adult' then 'adult' else 'teen' end;
  want_public boolean := coalesce((payload->>'public_profile')::boolean, false);
  incoming jsonb := coalesce(payload->'win_dates', '[]'::jsonb);
  labs jsonb := coalesce(payload->'labs', '[]'::jsonb);
  badges jsonb := coalesce(payload->'badges', '[]'::jsonb);
  points integer := least(100000, greatest(0, coalesce((payload->>'points')::int, 0)));
  dates date[] := '{}';
  d date;
  latest date;
  streak integer := 0;
  row public.learner_progress;
begin
  if uid is null then
    raise exception 'Sign in required';
  end if;
  if raw_handle is not null and raw_handle !~ '^[A-Za-z0-9_]{3,20}$' then
    raise exception 'Handle must be 3–20 letters, numbers, or underscores';
  end if;
  if band <> 'adult' then
    want_public := false;
  end if;

  for d in
    select distinct value::date
    from jsonb_array_elements_text(incoming) as value
    where value ~ '^\d{4}-\d{2}-\d{2}$'
      and value::date <= (timezone('utc', now()))::date + 1
      and value::date >= (timezone('utc', now()))::date - 400
    order by 1
  loop
    dates := array_append(dates, d);
  end loop;

  if cardinality(dates) > 0 then
    latest := dates[cardinality(dates)];
    d := latest;
    while d = any(dates) loop
      streak := streak + 1;
      d := d - 1;
      exit when streak > 400;
    end loop;
  end if;

  insert into public.learner_progress as lp (
    user_id, handle, age_band, public_profile, current_streak, best_streak,
    points, labs, badges, win_dates
  )
  values (
    uid, raw_handle, band, want_public, streak, streak,
    points, labs, badges, to_jsonb(dates)
  )
  on conflict (user_id) do update set
    handle = excluded.handle,
    age_band = excluded.age_band,
    public_profile = excluded.public_profile,
    current_streak = excluded.current_streak,
    best_streak = greatest(lp.best_streak, excluded.current_streak),
    points = excluded.points,
    labs = excluded.labs,
    badges = excluded.badges,
    win_dates = excluded.win_dates,
    updated_at = now()
  returning * into row;

  return row;
exception
  when unique_violation then
    raise exception 'That handle is taken';
end;
$$;

revoke all on function public.sync_learner_progress(jsonb) from public, anon;
grant execute on function public.sync_learner_progress(jsonb) to authenticated;
