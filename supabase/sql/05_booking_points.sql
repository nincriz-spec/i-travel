-- iTravel rewards, step 2: booking points.
-- Paste into Supabase > SQL Editor > New query, then click Run. Run once.

-- One row each time a logged-in member opens a partner from iTravel.
-- The id is the Sub ID added to the partner link, so Travelpayouts can
-- tell us which member made a booking.
create table if not exists public.partner_clicks (
  id text primary key check (id ~ '^it[a-z0-9]{8,16}$'),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  partner text not null check (partner in ('klook', 'kkday', 'aviasales', 'other')),
  page text,
  created_at timestamptz not null default now()
);

alter table public.partner_clicks enable row level security;

create policy "Members save their own clicks"
  on public.partner_clicks for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "Members read their own clicks"
  on public.partner_clicks for select
  to authenticated
  using (auth.uid() = user_id);

-- Called by the daily sync (server only) for each partner booking.
-- Adds or updates the member's points for that booking:
--   processing -> pending points (estimated from the price)
--   paid       -> confirmed points (from what you actually earned)
--   canceled   -> points cancelled
-- Members get about 20% of your commission. 1 point = ₱0.10.
create or replace function public.record_partner_booking(
  p_sub_id text,
  p_action_id text,
  p_partner text,
  p_state text,
  p_price_eur numeric,
  p_profit_eur numeric
)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  member uuid;
  eur_to_php constant numeric := 60;      -- kept a little low on purpose
  member_share constant numeric := 0.20;  -- 20% of your commission
  points_per_peso constant numeric := 10;
  base_rate numeric;
  new_points integer;
  new_status text;
  label text;
begin
  select user_id into member from partner_clicks where id = p_sub_id;
  if member is null then
    return 'no member';
  end if;

  base_rate := case p_partner when 'klook' then 0.05 when 'kkday' then 0.03 else 0 end;
  label := case p_partner when 'klook' then 'Klook booking' when 'kkday' then 'KKday booking' else 'Partner booking' end;

  new_status := case lower(p_state)
    when 'paid' then 'confirmed'
    when 'processing' then 'pending'
    when 'canceled' then 'cancelled'
    when 'cancelled' then 'cancelled'
    else 'pending'
  end;

  if new_status = 'confirmed' and coalesce(p_profit_eur, 0) > 0 then
    new_points := floor(p_profit_eur * eur_to_php * member_share * points_per_peso);
  else
    new_points := floor(coalesce(p_price_eur, 0) * eur_to_php * base_rate * member_share * points_per_peso);
  end if;

  if new_points <= 0 and new_status <> 'cancelled' then
    return 'no points';
  end if;

  insert into points_ledger (user_id, kind, points, status, description, booking_ref)
  values (member, 'booking', greatest(new_points, 0), new_status, label, 'tp:' || p_action_id)
  on conflict (booking_ref) do update
    set points = case when excluded.status = 'cancelled' then points_ledger.points else excluded.points end,
        status = excluded.status;

  return new_status;
end;
$$;

revoke all on function public.record_partner_booking(text, text, text, text, numeric, numeric) from public, anon, authenticated;
grant execute on function public.record_partner_booking(text, text, text, text, numeric, numeric) to service_role;
