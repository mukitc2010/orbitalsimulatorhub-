-- Tighten profile visibility for the main-site accounts.
-- Runs after 001–003 (profiles table and the open "Profiles read" policy)
-- and after 004. Public readers see an opted-in adult handle only.
-- The birth year is not stored. Teens cannot be public.

alter table public.profiles
  add column if not exists public_profile boolean not null default false;

alter table public.profiles
  add column if not exists age_band text not null default 'teen';

alter table public.profiles drop constraint if exists profiles_age_band_check;
alter table public.profiles
  add constraint profiles_age_band_check check (age_band in ('teen', 'adult'));

update public.profiles
set display_name = null
where display_name ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$';

create or replace function public.keep_teen_profiles_private()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if new.age_band is distinct from 'adult' then
    new.public_profile := false;
  end if;
  if new.display_name ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' then
    new.display_name := null;
  end if;
  return new;
end;
$$;

drop trigger if exists profiles_keep_private on public.profiles;
create trigger profiles_keep_private
  before insert or update on public.profiles
  for each row execute function public.keep_teen_profiles_private();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  band text := case when new.raw_user_meta_data->>'age_band' = 'adult' then 'adult' else 'teen' end;
  handle text := nullif(new.raw_user_meta_data->>'username', '');
begin
  if handle is null or handle !~ '^[A-Za-z0-9_]{3,20}$' then
    handle := 'cadet_' || substr(replace(new.id::text, '-', ''), 1, 12);
  end if;
  insert into public.profiles (id, username, display_name, public_profile, age_band)
  values (new.id, handle, null, false, band)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop policy if exists "Profiles read" on public.profiles;
drop policy if exists profiles_select_own on public.profiles;
create policy profiles_select_own
  on public.profiles
  for select
  to authenticated
  using (id = auth.uid());

create or replace view public.public_handles
with (security_invoker = false) as
  select username as handle
  from public.profiles
  where public_profile = true
    and age_band = 'adult';

grant select on public.public_handles to anon, authenticated;
