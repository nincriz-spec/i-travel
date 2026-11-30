-- My Trips: each member manages only their own trips.
create table if not exists public.trips (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  destination text not null,
  start_date  date,
  end_date    date,
  notes       text default '',
  created_at  timestamptz not null default now()
);

alter table public.trips enable row level security;

create policy "Users manage their own trips"
  on public.trips
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
