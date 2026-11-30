-- iTravel admin page: only accounts in the "admins" table can use it.
-- Paste into Supabase > SQL Editor > New query, then click Run. Run once.
-- Requires 02, 03 and 04 to have run first.

-- Who is an admin. Nobody can read or change this table from the website;
-- you add yourself once with the line at the bottom of this file.
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from admins where user_id = auth.uid());
$$;

-- Stops the function if the caller isn't an admin.
create or replace function public.require_admin()
returns void
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if not is_admin() then
    raise exception 'Admins only.';
  end if;
end;
$$;

-- Numbers for the top of the admin page.
create or replace function public.admin_overview()
returns json
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  perform require_admin();
  return json_build_object(
    'members', (select count(*) from auth.users),
    'confirmed_members', (select count(*) from auth.users where email_confirmed_at is not null),
    'new_this_week', (select count(*) from auth.users where created_at > now() - interval '7 days'),
    'welcome_left', greatest(0, 34 - (select count(*) from points_ledger where kind = 'welcome')),
    'coupons_to_check', (select count(*) from redemptions where status = 'submitted'),
    'payouts_to_send', (select count(*) from redemptions where status = 'approved'),
    'paid_total', (select coalesce(sum(peso_value), 0) from redemptions where status = 'paid'),
    'partner_clicks_30d', (select count(*) from partner_clicks where created_at > now() - interval '30 days')
  );
end;
$$;

-- Newest members with their points.
create or replace function public.admin_members()
returns table (
  user_id uuid,
  email text,
  joined_at timestamptz,
  confirmed boolean,
  last_sign_in timestamptz,
  points bigint
)
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  perform require_admin();
  return query
    select u.id, u.email::text, u.created_at, u.email_confirmed_at is not null, u.last_sign_in_at,
      coalesce((select sum(l.points) from points_ledger l
                where l.user_id = u.id and l.status = 'confirmed'), 0)
    from auth.users u
    order by u.created_at desc
    limit 200;
end;
$$;

-- Coupons with the member's email, open ones first.
create or replace function public.admin_coupons()
returns table (
  coupon text,
  email text,
  status text,
  peso_value integer,
  booking_partner text,
  booking_ref text,
  booking_amount numeric,
  payout_method text,
  payout_details text,
  admin_note text,
  created_at timestamptz,
  updated_at timestamptz
)
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  perform require_admin();
  return query
    select r.coupon, u.email::text, r.status, r.peso_value, r.booking_partner, r.booking_ref,
      r.booking_amount, r.payout_method, r.payout_details, r.admin_note, r.created_at, r.updated_at
    from redemptions r
    join auth.users u on u.id = r.user_id
    order by
      case r.status when 'submitted' then 0 when 'approved' then 1 when 'waiting' then 2 else 3 end,
      r.updated_at desc
    limit 200;
end;
$$;

-- Move a coupon along: submitted -> approved -> paid, or reject it.
-- Rejecting sets it to "cancelled", which gives the member's points back.
create or replace function public.admin_update_coupon(p_coupon text, p_status text, p_note text default null)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  current_status text;
begin
  perform require_admin();

  select status into current_status from redemptions where coupon = p_coupon for update;
  if current_status is null then
    raise exception 'Coupon not found.';
  end if;

  if not (
    (current_status = 'submitted' and p_status in ('approved', 'paid', 'cancelled')) or
    (current_status = 'approved' and p_status in ('paid', 'cancelled'))
  ) then
    raise exception 'A % coupon can''t be changed to %.', current_status, p_status;
  end if;

  update redemptions
    set status = p_status,
        admin_note = coalesce(nullif(trim(p_note), ''), admin_note)
    where coupon = p_coupon;
end;
$$;

-- Give or take away points by hand, for example for a booking the daily sync missed.
create or replace function public.admin_adjust_points(p_email text, p_points integer, p_reason text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  member uuid;
begin
  perform require_admin();

  if p_points is null or p_points = 0 or abs(p_points) > 100000 then
    raise exception 'Enter points between -100,000 and 100,000.';
  end if;
  if coalesce(length(trim(p_reason)), 0) < 3 then
    raise exception 'Write a short reason (the member sees it).';
  end if;

  select id into member from auth.users where lower(email) = lower(trim(p_email));
  if member is null then
    raise exception 'No member with that email.';
  end if;

  insert into points_ledger (user_id, kind, points, status, description)
    values (member, 'adjust', p_points, 'confirmed', left(trim(p_reason), 120));
end;
$$;

-- Admins can add, edit and delete promo codes from the website.
drop policy if exists "Admins add promo codes" on public.promo_codes;
drop policy if exists "Admins edit promo codes" on public.promo_codes;
drop policy if exists "Admins delete promo codes" on public.promo_codes;

create policy "Admins add promo codes"
  on public.promo_codes for insert to authenticated
  with check (public.is_admin());

create policy "Admins edit promo codes"
  on public.promo_codes for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "Admins delete promo codes"
  on public.promo_codes for delete to authenticated
  using (public.is_admin());

revoke all on function public.is_admin() from public;
revoke all on function public.require_admin() from public;
revoke all on function public.admin_overview() from public;
revoke all on function public.admin_members() from public;
revoke all on function public.admin_coupons() from public;
revoke all on function public.admin_update_coupon(text, text, text) from public;
revoke all on function public.admin_adjust_points(text, integer, text) from public;
grant execute on function public.is_admin() to authenticated;
grant execute on function public.admin_overview() to authenticated;
grant execute on function public.admin_members() to authenticated;
grant execute on function public.admin_coupons() to authenticated;
grant execute on function public.admin_update_coupon(text, text, text) to authenticated;
grant execute on function public.admin_adjust_points(text, integer, text) to authenticated;

-- Make yourself the admin: change the email to the one you log in with.
insert into public.admins (user_id)
  select id from auth.users where lower(email) = lower('YOUR_LOGIN_EMAIL@example.com')
  on conflict do nothing;
