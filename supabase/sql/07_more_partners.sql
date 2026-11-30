-- More partners for promo codes, coupons and booking points:
-- Tiqets, Airalo, GetTransfer and EconomyBookings (on top of Klook and KKday).
-- Paste into Supabase > SQL Editor > New query, then click Run. Safe to run again.

-- 1. Promo codes can be for any of these partners.
alter table public.promo_codes drop constraint if exists promo_codes_partner_check;
alter table public.promo_codes add constraint promo_codes_partner_check
  check (partner in ('klook', 'kkday', 'tiqets', 'airalo', 'gettransfer', 'economybookings'));

-- 2. Partner clicks (for booking points). "aviasales" stays for old clicks.
alter table public.partner_clicks drop constraint if exists partner_clicks_partner_check;
alter table public.partner_clicks add constraint partner_clicks_partner_check
  check (partner in ('klook', 'kkday', 'tiqets', 'airalo', 'gettransfer', 'economybookings', 'aviasales', 'other'));

-- 3. Coupons can be used with a booking on any of these partners.
alter table public.redemptions drop constraint if exists redemptions_booking_partner_check;
alter table public.redemptions add constraint redemptions_booking_partner_check
  check (booking_partner in ('klook', 'kkday', 'tiqets', 'airalo', 'gettransfer', 'economybookings'));

create or replace function public.submit_coupon(
  p_coupon text,
  p_partner text,
  p_booking_ref text,
  p_booking_amount numeric,
  p_payout_method text,
  p_payout_details text
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if p_partner not in ('klook', 'kkday', 'tiqets', 'airalo', 'gettransfer', 'economybookings') then
    raise exception 'Choose the partner you booked with.';
  end if;
  if coalesce(length(trim(p_booking_ref)), 0) < 4 or length(p_booking_ref) > 60 then
    raise exception 'Enter your booking ID.';
  end if;
  if p_booking_amount is null or p_booking_amount < 2000 then
    raise exception 'Your booking must be at least ₱2,000.';
  end if;
  if p_payout_method not in ('gcash', 'maya', 'klook_gift_card') then
    raise exception 'Choose how you want to receive your ₱100.';
  end if;
  if coalesce(length(trim(p_payout_details)), 0) < 5 or length(p_payout_details) > 120 then
    raise exception 'Enter your mobile number or email.';
  end if;

  update redemptions
    set status = 'submitted',
        booking_partner = p_partner,
        booking_ref = trim(p_booking_ref),
        booking_amount = p_booking_amount,
        payout_method = p_payout_method,
        payout_details = trim(p_payout_details)
    where coupon = p_coupon
      and user_id = auth.uid()
      and status = 'waiting'
      and expires_at >= now();

  if not found then
    raise exception 'This coupon can no longer be used.';
  end if;
end;
$$;

-- 4. Booking points for every partner. Confirmed points always use what
-- you actually earned; the rates below are only for the pending estimate.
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

  -- The lowest rate each partner pays, so estimates are never too high.
  base_rate := case p_partner
    when 'klook' then 0.05
    when 'kkday' then 0.03
    when 'tiqets' then 0.035
    when 'airalo' then 0.12
    when 'gettransfer' then 0.04
    when 'economybookings' then 0.03
    else 0
  end;
  label := case p_partner
    when 'klook' then 'Klook booking'
    when 'kkday' then 'KKday booking'
    when 'tiqets' then 'Tiqets booking'
    when 'airalo' then 'Airalo eSIM'
    when 'gettransfer' then 'GetTransfer booking'
    when 'economybookings' then 'Car rental booking'
    else 'Partner booking'
  end;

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
