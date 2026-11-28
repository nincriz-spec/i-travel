# iTravel

**Travel. Discover. Begin again.**

iTravel is a travel planning web app. Search hotels, flights, activities and package tours, explore destinations, and keep your own list of saved trips, all behind a secure account.

> Status: in active development. Booking search validates input but is not yet connected to live inventory.

## Features

- **Accounts**: email and password sign-up and log-in with Supabase Auth, including email confirmation and session handling.
- **Booking search**: tabs for Hotels, Flights, Activities and Package Tours. Flights support one-way, round-trip and multi-city (up to 5 legs) with date-order validation.
- **My Trips**: create, edit and delete saved trips (destination, dates, notes). Stored in Postgres and protected by row-level security, so each user only ever sees their own trips.
- **My Account**: every account menu item opens its own page:
  - **Personal Information**: name, contact number and address.
  - **Payment Methods**: preferred payment type (no card details are stored).
  - **Country & Currency**: preferred country and currency.
  - **Account Settings**: change password, with the current password checked first.
  - **Rewards Points**: read-only points balance, protected by row-level security.
- **Explore & Deals**: featured destinations and deal sections that jump straight into the matching search tab.

## Tech stack

| Layer    | Tools                                        |
| -------- | -------------------------------------------- |
| Frontend | React 19, Vite, plain CSS                    |
| Backend  | Supabase (Auth + Postgres with RLS)          |
| Tooling  | ESLint, GitHub Codespaces                    |

## Getting started

### 1. Open the project

**Option A: GitHub Codespaces (no setup needed)**

On the repo page, click **Code → Codespaces → Create codespace on main**, then run:

```bash
npm install
```

**Option B: Run it on your own computer**

```bash
git clone https://github.com/nincriz-spec/i-travel.git
cd i-travel
npm install
```

### 2. Environment variables

Copy `.env.example` to `.env` and fill in the values from your Supabase project (**Project Settings → API**):

| Variable                        | Description                          |
| ------------------------------- | ------------------------------------ |
| `VITE_SUPABASE_URL`             | Your Supabase project URL            |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Your Supabase publishable (anon) key |

`.env` is git-ignored. Never commit real keys, and never put the Supabase **service role** key in a `VITE_` variable, because those are bundled into the browser.

### 3. Database

Run the following in the Supabase **SQL Editor**.

**Saved trips**: create a `trips` table in Supabase with row-level security turned on:

```sql
create table public.trips (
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
```

**Rewards points**: users can read their own balance but can never change it. Points are meant to be added only from the server side.

```sql
create table public.rewards (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  points     integer not null default 0 check (points >= 0),
  updated_at timestamptz not null default now()
);

alter table public.rewards enable row level security;

create policy "Users can view their own rewards"
  on public.rewards
  for select
  using (auth.uid() = user_id);
```

### 4. Run

```bash
npm run dev       # start the dev server
npm run build     # production build into dist/
npm run preview   # preview the production build
npm run lint      # lint the codebase
```

## Project structure

```
src/
├── App.jsx           # App state, auth, routing between views, Supabase calls
├── supabase.js       # Supabase client (reads env variables)
├── Pages/            # Full-page views: Home, Profile, Payment Methods,
│                     # Country & Currency, Account Settings, Rewards Points
├── Components/       # UI sections: Hero, Booking, Deals, MyTrips, AccountModal…
└── assets/           # Images
```

## Security notes

- All user data access goes through Supabase with row-level security. The frontend only uses the public publishable key.
- iTravel never stores card numbers. The profile keeps only a payment method *label*.
- Rewards points live in their own table rather than in user profile data, which users can edit themselves.
- Changing a password requires the current password.

## Roadmap

- Connect live hotel and flight search
- Client-side routing (shareable URLs per page)
- Earning and redeeming rewards points on completed bookings
- Password reset by email
- Tests and CI

## Author

Built by [nincriz-spec](https://github.com/nincriz-spec).