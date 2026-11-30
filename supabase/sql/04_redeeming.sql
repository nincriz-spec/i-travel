-- iTravel rewards, redeeming: coupons and payouts.
-- Paste into Supabase > SQL Editor > New query, then click Run. Run once.
-- Requires the points_ledger table (rewards.sql) to exist first.

create table if not exists public.redemptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  coupon text not null unique,
  points integer not null,
  peso_value integer not null,
  -- waiting   = coupon issued, member hasn't sent their booking yet
  -- submitted = member sent booking + payout details, you need to check
  -- approved  = you checked the booking, payout to send
  -- paid      = you sent the money
  -- cancelled / expired = points are returned automatically
  status text not null default 'waiting'
    check (status in ('waiting', 'submitted', 'approved', 'paid', 'cancelled', 'expired')),
  booking_partner text check (booking_partner in ('klook', 'kkday')),
  booking_ref text,
  booking_amount numeric,
  payout_method text check (payout_method in ('gcash', 'maya', 'klook_gift_card')),
  payout_details text,
  admin_note text,
  expires_at timestamptz not null default now() + interval '90 days',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.redemptions enable row level security;

-- Members can read only their own coupons. All changes go through the
-- functions below, so nobody can approve or edit a coupon themselves.
create policy "Members read their own coupons"
  on public.redemptions for select
  to authenticated
  using (auth.uid() = user_id);

-- When a coupon is cancelled or expires, give the points back.
create or replace function public.refund_redemption_points()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  new.updated_at := now();
  if new.status in ('cancelled', 'expired') and old.status not in ('cancelled', 'expired') then
    update points_ledger
      set status = 'cancelled'
      where booking_ref = 'redeem:' || new.coupon;
  end if;
  return new;
end;
$$;

drop trigger if exists redemptions_refund on public.redemptions;
create trigger redemptions_refund
  before update on public.redemptions
  for each row execute function public.refund_redemption_points();

-- Mark the member's unused coupons older than 90 days as expired.
create or replace function public.expire_my_coupons()
returns void
language sql
security definer
set search_path = public
as $$
  update redemptions
    set status = 'expired'
    where user_id = auth.uid()
      and status = 'waiting'
      and expires_at < now();
$$;

-- Turn 1,000 points into a ₱100 coupon.
create or replace function public.redeem_points()
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  balance integer;
  new_coupon text;
begin
  if uid is null then
    raise exception 'Please log in first.';
  end if;

  perform expire_my_coupons();

  -- One open coupon at a time.
  if exists (
    select 1 from redemptions
    where user_id = uid and status in ('waiting', 'submitted', 'approved')
  ) then
    raise exception 'You already have a coupon in progress. Use it or cancel it first.';
  end if;

  -- Lock this member's points while we check the balance.
  perform pg_advisory_xact_lock(hashtext(uid::text));

  select coalesce(sum(points), 0) into balance
    from points_ledger
    where user_id = uid and status = 'confirmed';

  if balance < 1000 then
    raise exception 'You need at least 1,000 points to redeem.';
  end if;

  loop
    new_coupon := 'ITRAVEL-' || upper(substr(md5(gen_random_uuid()::text), 1, 6));
    exit when not exists (select 1 from redemptions where coupon = new_coupon);
  end loop;

  insert into redemptions (user_id, coupon, points, peso_value)
    values (uid, new_coupon, 1000, 100);

  insert into points_ledger (user_id, kind, points, status, description, booking_ref)
    values (uid, 'redeem', -1000, 'confirmed', 'Redeemed for coupon ' || new_coupon, 'redeem:' || new_coupon);

  return new_coupon;
end;
$$;

-- Member sends their booking and payout details for a coupon.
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
  if p_partner not in ('klook', 'kkday') then
    raise exception 'Choose Klook or KKday.';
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

-- Member cancels an unused coupon (points come back).
create or replace function public.cancel_coupon(p_coupon text)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  update redemptions
    set status = 'cancelled'
    where coupon = p_coupon
      and user_id = auth.uid()
      and status = 'waiting';

  if not found then
    raise exception 'This coupon can no longer be cancelled.';
  end if;
end;
$$;

revoke all on function public.expire_my_coupons() from public;
revoke all on function public.redeem_points() from public;
revoke all on function public.submit_coupon(text, text, text, numeric, text, text) from public;
revoke all on function public.cancel_coupon(text) from public;
grant execute on function public.expire_my_coupons() to authenticated;
grant execute on function public.redeem_points() to authenticated;
grant execute on function public.submit_coupon(text, text, text, numeric, text, text) to authenticated;
grant execute on function public.cancel_coupon(text) to authenticated;
