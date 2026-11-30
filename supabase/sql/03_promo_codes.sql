-- iTravel: members-only promo codes
-- Paste this whole file into Supabase > SQL Editor > New query, then click Run.
-- Afterwards, manage codes in Table Editor > promo_codes (no code changes needed).

create table if not exists public.promo_codes (
  id uuid primary key default gen_random_uuid(),
  partner text not null check (partner in ('klook', 'kkday')),
  partner_name text not null,
  code text not null,
  discount text not null,          -- short badge, e.g. '5% off'
  title text not null,             -- e.g. 'Hong Kong attractions'
  details text,                    -- what it covers
  conditions text,                 -- small print
  book_by date not null,           -- last day to book; the card hides after this
  book_url text,                   -- partner page for the Book button (wrapped in your affiliate link)
  reveal_link text,                -- optional ready-made Travelpayouts link; if set, the code is hidden
  sort_order integer not null default 100,
  created_at timestamptz not null default now()
);

-- Only you can change codes, from the Supabase dashboard.
alter table public.promo_codes enable row level security;

-- Members-only: logged-in members read the codes.
drop policy if exists "Members can read promo codes" on public.promo_codes;

create policy "Members can read promo codes"
  on public.promo_codes for select
  to authenticated
  using (true);

-- Teaser for logged-out visitors: everything except the code and links.
create or replace function public.promo_teasers()
returns table (
  id uuid,
  partner text,
  partner_name text,
  discount text,
  title text,
  details text,
  book_by date,
  sort_order integer
)
language sql
stable
security definer
set search_path = public
as $$
  select id, partner, partner_name, discount, title, details, book_by, sort_order
  from public.promo_codes
  where book_by >= current_date
  order by sort_order;
$$;

revoke all on function public.promo_teasers() from public;
grant execute on function public.promo_teasers() to anon, authenticated;

-- Starting codes (from KKday and the Klook Year-End Sales 2026 document).
insert into public.promo_codes
  (partner, partner_name, code, discount, title, details, conditions, book_by, book_url, sort_order)
values
  ('kkday', 'KKday', 'IANEWKK10', '10% off', 'Your first KKday booking',
   'Capped at US$5. No minimum spend.', 'New KKday users only. Travel by 31 Mar 2027.',
   '2026-12-31', 'https://www.kkday.com/en-sg', 10),
  ('klook', 'Klook', 'TNA2026JPKRWINTER15OFF', '15% off', 'Japan and Korea tours',
   'Eligible winter tours and activities in Japan and South Korea.', 'Selected tours only. Klook terms apply.',
   '2027-02-28', 'https://www.klook.com/deals', 20),
  ('klook', 'Klook', 'YEARENDHKMOATT5', '5% off', 'Hong Kong attractions',
   'Ocean Park, Ngong Ping 360 Cable Car and M+ Museum.', 'Selected attractions only. Klook terms apply.',
   '2026-12-31', 'https://www.klook.com/deals', 30),
  ('klook', 'Klook', 'YEARENDMEATT5', '5% off', 'Abu Dhabi theme parks',
   'Ferrari World, Yas Island, SeaWorld and Warner Bros. World.', 'Selected attractions only. Klook terms apply.',
   '2026-12-31', 'https://www.klook.com/deals', 40),
  ('klook', 'Klook', 'YEARENDJPATT5', '5% off', 'Japan attractions',
   'teamLab, SHIBUYA SKY, Harry Potter Studio Tour Tokyo and more.', 'Selected attractions only. Klook terms apply.',
   '2026-12-31', 'https://www.klook.com/deals', 50),
  ('klook', 'Klook', 'YEARENDSGATT5', '5% off', 'Singapore attractions',
   'Singapore Zoo, Bird Paradise, River Wonders and more.', 'Selected attractions only. Klook terms apply.',
   '2026-12-31', 'https://www.klook.com/deals', 60),
  ('klook', 'Klook', 'YEARENDMYATT5', '5% off', 'Sunway Lagoon, Malaysia',
   'Theme park and water park tickets.', 'Klook terms apply.',
   '2026-12-31', 'https://www.klook.com/deals', 70);
