-- iTravel rewards points, step 1: points history + welcome bonus.
-- Paste into Supabase > SQL Editor > New query, then click Run. Run once.

-- Every change to a member's points is one row (welcome bonus, booking, redeem).
create table if not exists public.points_ledger (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null check (kind in ('welcome', 'booking', 'redeem', 'adjust')),
  points integer not null,
  status text not null default 'confirmed'
    check (status in ('pending', 'confirmed', 'cancelled')),
  description text not null,
  booking_ref text unique,          -- partner booking ID, so a booking is never counted twice
  created_at timestamptz not null default now()
);

alter table public.points_ledger enable row level security;

-- Members can only READ their own points. There are no insert/update
-- policies, so nobody can give themselves points from the website.
create policy "Members read their own points"
  on public.points_ledger for select
  to authenticated
  using (auth.uid() = user_id);

-- One welcome bonus per member.
create unique index if not exists points_one_welcome_bonus
  on public.points_ledger (user_id) where kind = 'welcome';

-- Gives 1,000 points to the first 34 members with a confirmed email.
-- Runs on the server, so the limit of 34 can't be bypassed.
create or replace function public.claim_welcome_bonus()
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  given integer;
begin
  if uid is null then
    return 0;
  end if;

  if not exists (
    select 1 from auth.users where id = uid and email_confirmed_at is not null
  ) then
    return 0;
  end if;

  if exists (select 1 from points_ledger where user_id = uid and kind = 'welcome') then
    return 0;
  end if;

  -- Only one claim at a time, so two people can't both take the 34th spot.
  perform pg_advisory_xact_lock(834001);

  select count(*) into given from points_ledger where kind = 'welcome';
  if given >= 34 then
    return 0;
  end if;

  insert into points_ledger (user_id, kind, points, status, description)
  values (uid, 'welcome', 1000, 'confirmed', 'Welcome bonus for our first 34 members')
  on conflict do nothing;

  return 1000;
end;
$$;

revoke all on function public.claim_welcome_bonus() from public;
grant execute on function public.claim_welcome_bonus() to authenticated;

-- How many welcome bonuses are left (shown on the home page).
create or replace function public.welcome_bonus_left()
returns integer
language sql
stable
security definer
set search_path = public
as $$
  select greatest(0, 34 - count(*)::integer)
  from points_ledger
  where kind = 'welcome';
$$;

revoke all on function public.welcome_bonus_left() from public;
grant execute on function public.welcome_bonus_left() to anon, authenticated;
