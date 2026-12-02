-- Invite friends:
--   * ₱20 cash for each friend who joins with your link, confirms their email,
--     and is still active 7 days later (logged in again at least a day after joining).
--   * Cash out from ₱100 (5 friends) to GCash or Maya; the owner approves it.
--   * The friend gets 200 points (₱20), used like other points.
--   * Top Sharer of the month (at least 10 friends) wins ₱500 cash.
-- Paste into Supabase > SQL Editor > New query, then click Run. Safe to run again.
-- Requires 02, 04 and 06 to have run first.

-- The friend's gift is a new kind of points.
alter table public.points_ledger drop constraint if exists points_ledger_kind_check;
alter table public.points_ledger add constraint points_ledger_kind_check
  check (kind in ('welcome', 'booking', 'redeem', 'adjust', 'referral', 'referral_gift'));

-- An earlier version gave the inviter points instead of cash: remove those.
delete from public.points_ledger where kind = 'referral';

-- Each member's personal invite code, like CRIZ7K.
create table if not exists public.referral_codes (
  user_id uuid primary key references auth.users(id) on delete cascade,
  code text not null unique,
  created_at timestamptz not null default now()
);

-- Cash-out requests for invite money.
create table if not exists public.invite_payouts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  amount integer not null check (amount >= 100),
  friends integer not null,
  payout_method text not null check (payout_method in ('gcash', 'maya')),
  payout_details text not null,
  status text not null default 'submitted' check (status in ('submitted', 'paid', 'rejected')),
  admin_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Who invited whom. A friend can only ever be invited once.
create table if not exists public.referrals (
  id uuid primary key default gen_random_uuid(),
  inviter_id uuid not null references auth.users(id) on delete cascade,
  friend_id uuid not null unique references auth.users(id) on delete cascade,
  month text not null,              -- like 2026-12 (Philippine time)
  rewarded boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.referrals add column if not exists friend_seen_at timestamptz;
alter table public.referrals add column if not exists payout_id uuid references public.invite_payouts(id) on delete set null;

create index if not exists referrals_inviter_month on public.referrals (inviter_id, month);

-- Top sharer prizes you've paid, one per month.
create table if not exists public.sharer_prizes (
  month text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  amount integer not null default 500,
  note text,
  paid_at timestamptz not null default now()
);

-- Nobody can read or change these tables directly from the website;
-- everything goes through the functions below.
alter table public.referral_codes enable row level security;
alter table public.referrals enable row level security;
alter table public.invite_payouts enable row level security;
alter table public.sharer_prizes enable row level security;

create or replace function public.current_month()
returns text
language sql
stable
as $$
  select to_char(now() at time zone 'Asia/Manila', 'YYYY-MM');
$$;

-- A friend's ₱20 unlocks once they joined 7+ days ago and came back
-- at least a day after joining.
create or replace function public.referral_unlocked(r public.referrals)
returns boolean
language sql
stable
as $$
  select r.rewarded
    and r.created_at <= now() - interval '7 days'
    and r.friend_seen_at >= r.created_at + interval '1 day';
$$;

-- Returns the member's invite code, making one the first time.
create or replace function public.my_referral_code()
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  found_code text;
  alphabet constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  attempt integer := 0;
begin
  if uid is null then
    raise exception 'Log in first.';
  end if;

  select code into found_code from referral_codes where user_id = uid;
  if found_code is not null then
    return found_code;
  end if;

  loop
    attempt := attempt + 1;
    found_code := '';
    for i in 1..6 loop
      found_code := found_code || substr(alphabet, 1 + floor(random() * length(alphabet))::int, 1);
    end loop;
    begin
      insert into referral_codes (user_id, code) values (uid, found_code);
      return found_code;
    exception when unique_violation then
      if attempt > 10 then
        raise;
      end if;
    end;
  end loop;
end;
$$;

-- Called on every visit by a logged-in member. For an invited friend it
-- notes that they came back; for a new member with an invite code it
-- records the invite. Returns 'rewarded', 'counted' (over the monthly
-- limit), or the reason nothing happened.
create or replace function public.claim_referral(p_code text)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  friend auth.users%rowtype;
  inviter uuid;
  this_month text := current_month();
  rewarded_this_month integer;
  max_per_month constant integer := 20;
begin
  if uid is null then
    return 'not logged in';
  end if;

  -- Already invited: just note the visit (this is what unlocks the ₱20).
  update referrals set friend_seen_at = now() where friend_id = uid;
  if found then
    return 'already invited';
  end if;

  select * into friend from auth.users where id = uid;
  if friend.email_confirmed_at is null then
    return 'email not confirmed';
  end if;
  -- Only brand-new members can use an invite link.
  if friend.created_at < now() - interval '7 days' then
    return 'not a new member';
  end if;

  -- The code from the invite link, or the one saved at sign-up
  -- (if the friend confirmed their email on another device).
  p_code := coalesce(nullif(trim(p_code), ''), friend.raw_user_meta_data ->> 'referred_by');
  if p_code is null then
    return 'no code';
  end if;

  select user_id into inviter from referral_codes where code = upper(trim(p_code));
  if inviter is null then
    return 'unknown code';
  end if;
  if inviter = uid then
    return 'own code';
  end if;

  -- One at a time per inviter, so the monthly limit can't be raced.
  perform pg_advisory_xact_lock(834002, hashtext(inviter::text));

  if exists (select 1 from referrals where friend_id = uid) then
    return 'already invited';
  end if;

  select count(*) into rewarded_this_month
    from referrals where inviter_id = inviter and month = this_month and rewarded;

  insert into referrals (inviter_id, friend_id, month, rewarded, friend_seen_at)
    values (inviter, uid, this_month, rewarded_this_month < max_per_month, now());

  -- The friend's gift.
  insert into points_ledger (user_id, kind, points, status, description)
    values (uid, 'referral_gift', 200, 'confirmed', 'Joined with a friend''s invite');

  return case when rewarded_this_month < max_per_month then 'rewarded' else 'counted' end;
end;
$$;

-- The member's invite numbers and money for the Rewards page.
create or replace function public.my_referral_stats()
returns json
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    return null;
  end if;
  return json_build_object(
    'this_month', (select count(*) from referrals where inviter_id = uid and month = current_month()),
    'total', (select count(*) from referrals where inviter_id = uid),
    'ready', 20 * (select count(*) from referrals r
                   where r.inviter_id = uid and r.payout_id is null and referral_unlocked(r)),
    'unlocking', 20 * (select count(*) from referrals r
                       where r.inviter_id = uid and r.payout_id is null and r.rewarded
                         and not referral_unlocked(r)),
    'paid', (select coalesce(sum(amount), 0) from invite_payouts
             where user_id = uid and status = 'paid'),
    'open_request', (select json_build_object('amount', amount, 'method', payout_method, 'created_at', created_at)
                     from invite_payouts where user_id = uid and status = 'submitted' limit 1)
  );
end;
$$;

-- Ask for the unlocked invite money (₱100 or more).
create or replace function public.request_invite_payout(p_method text, p_details text)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  ready_ids uuid[];
  new_payout uuid;
  total integer;
begin
  if uid is null then
    raise exception 'Log in first.';
  end if;
  if p_method not in ('gcash', 'maya') then
    raise exception 'Choose GCash or Maya.';
  end if;
  if coalesce(length(trim(p_details)), 0) < 10 or length(p_details) > 40 then
    raise exception 'Enter your GCash or Maya mobile number.';
  end if;

  perform pg_advisory_xact_lock(834003, hashtext(uid::text));

  if exists (select 1 from invite_payouts where user_id = uid and status = 'submitted') then
    raise exception 'You already have a cash-out on the way.';
  end if;

  select array_agg(r.id) into ready_ids
    from referrals r
    where r.inviter_id = uid and r.payout_id is null and referral_unlocked(r);

  total := 20 * coalesce(array_length(ready_ids, 1), 0);
  if total < 100 then
    raise exception 'You can cash out from ₱100 (5 friends).';
  end if;

  insert into invite_payouts (user_id, amount, friends, payout_method, payout_details)
    values (uid, total, array_length(ready_ids, 1), p_method, trim(p_details))
    returning id into new_payout;

  update referrals set payout_id = new_payout where id = any (ready_ids);

  return total;
end;
$$;

-- Admin: cash-out requests, with the friends' emails to check they're real.
create or replace function public.admin_invite_payouts()
returns table (
  id uuid,
  email text,
  amount integer,
  payout_method text,
  payout_details text,
  status text,
  admin_note text,
  created_at timestamptz,
  friend_emails text
)
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  perform require_admin();
  return query
    select p.id, u.email::text, p.amount, p.payout_method, p.payout_details, p.status,
      p.admin_note, p.created_at,
      (select string_agg(f.email, ', ' order by f.email)
         from referrals r join auth.users f on f.id = r.friend_id
         where r.payout_id = p.id)
    from invite_payouts p
    join auth.users u on u.id = p.user_id
    order by (p.status = 'submitted') desc, p.created_at desc
    limit 100;
end;
$$;

-- Admin: mark a cash-out as paid, or reject it (for example fake friends).
-- Rejected friends no longer count for money.
create or replace function public.admin_update_invite_payout(p_id uuid, p_status text, p_note text default null)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  perform require_admin();

  if p_status not in ('paid', 'rejected') then
    raise exception 'Choose paid or rejected.';
  end if;
  if p_status = 'rejected' and coalesce(length(trim(p_note)), 0) < 3 then
    raise exception 'Write a short reason (the member sees it).';
  end if;

  update invite_payouts
    set status = p_status, admin_note = nullif(trim(p_note), ''), updated_at = now()
    where id = p_id and status = 'submitted';
  if not found then
    raise exception 'This cash-out was already handled.';
  end if;

  if p_status = 'rejected' then
    update referrals set rewarded = false where payout_id = p_id;
  end if;
end;
$$;

-- Admin: the month's top sharers, with how many friends came back.
create or replace function public.admin_top_sharers(p_month text)
returns table (
  email text,
  friends bigint,
  friends_who_logged_in_again bigint,
  qualifies boolean,
  prize_paid boolean
)
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  perform require_admin();
  return query
    select u.email::text,
      count(*),
      count(*) filter (where r.friend_seen_at >= r.created_at + interval '1 day'),
      count(*) >= 10,
      exists (select 1 from sharer_prizes p where p.month = p_month and p.user_id = r.inviter_id)
    from referrals r
    join auth.users u on u.id = r.inviter_id
    where r.month = p_month and r.rewarded
    group by r.inviter_id, u.email
    order by count(*) desc
    limit 20;
end;
$$;

-- Admin: record that you paid this month's ₱500 prize.
create or replace function public.admin_pay_top_sharer(p_month text, p_email text, p_note text default null)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  winner uuid;
begin
  perform require_admin();

  select id into winner from auth.users where lower(email) = lower(trim(p_email));
  if winner is null then
    raise exception 'No member with that email.';
  end if;
  if (select count(*) from referrals where inviter_id = winner and month = p_month and rewarded) < 10 then
    raise exception 'They need at least 10 friends that month to win.';
  end if;

  insert into sharer_prizes (month, user_id, note) values (p_month, winner, p_note);
exception when unique_violation then
  raise exception 'The prize for % was already paid.', p_month;
end;
$$;

-- Admin overview, now with invite cash-outs to send.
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
    'payouts_to_send', (select count(*) from redemptions where status = 'approved')
                       + (select count(*) from invite_payouts where status = 'submitted'),
    'paid_total', (select coalesce(sum(peso_value), 0) from redemptions where status = 'paid')
                  + (select coalesce(sum(amount), 0) from invite_payouts where status = 'paid')
                  + (select coalesce(sum(amount), 0) from sharer_prizes),
    'partner_clicks_30d', (select count(*) from partner_clicks where created_at > now() - interval '30 days')
  );
end;
$$;

revoke all on function public.referral_unlocked(public.referrals) from public;
revoke all on function public.my_referral_code() from public;
revoke all on function public.claim_referral(text) from public;
revoke all on function public.my_referral_stats() from public;
revoke all on function public.request_invite_payout(text, text) from public;
revoke all on function public.admin_invite_payouts() from public;
revoke all on function public.admin_update_invite_payout(uuid, text, text) from public;
revoke all on function public.admin_top_sharers(text) from public;
revoke all on function public.admin_pay_top_sharer(text, text, text) from public;
grant execute on function public.my_referral_code() to authenticated;
grant execute on function public.claim_referral(text) to authenticated;
grant execute on function public.my_referral_stats() to authenticated;
grant execute on function public.request_invite_payout(text, text) to authenticated;
grant execute on function public.admin_invite_payouts() to authenticated;
grant execute on function public.admin_update_invite_payout(uuid, text, text) to authenticated;
grant execute on function public.admin_top_sharers(text) to authenticated;
grant execute on function public.admin_pay_top_sharer(text, text, text) to authenticated;
