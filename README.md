# iTravel

**Travel. Discover. Begin again.**

iTravel is a travel planning web app. Search hotels, flights, activities and package tours, read real travel stories, unlock member promo codes, and earn rewards points on bookings made through partner sites.

> Live at **[itravelmemoirs.com](https://itravelmemoirs.com)**

## Features

- **Photo protection**: personal photos can't be right-clicked, dragged or long-pressed to save, and carry a small watermark.
- **Luxe design**: deep forest green with touches of cream and champagne gold. A full-screen hero with a glass booking bar, the brand promise printed as a boarding pass (with figures counted from the site's own content), a destination gallery that moves on its own, a line of gold passport stamps (one per memoir) that runs across the page, and a footer styled as an airport departures board with split-flap letters. Motion is switched off for visitors who prefer reduced motion.
### Plan and book
- **Booking search** in the home page hero: Hotels, Flights, Activities and Package Tours. Flights support one-way, round-trip and multi-city (up to 5 legs) with date-order validation.
- **Compare partners**: after a search, travellers choose where to book (Kiwi.com for flights, Klook for hotels, Klook, KKday and Tiqets for activities and tours) through Travelpayouts affiliate links.
- **Plan your trip cards** on every memoir: things to do, hotels, an eSIM for that country (Airalo), airport transfers (GetTransfer) and car rental (EconomyBookings).
- **What it cost**: each memoir shows that country's real costs plus the shared flights, with totals worked out from the line items.
- **Popular destinations** as a tabbed, expanding gallery: one click fills the search.
- **Planned trips**: opening a partner while logged in saves the trip to My Trips automatically.

### Travel Memoirs
- Personal travel stories for 10 places at `/memoirs/:country`, each with a swipeable photo story, a quick guide, tips and partner links.
- The list page has area tabs (Asia, Middle East, Europe) and postcards with gold arrival stamps.
- Every story has a reading progress line, a trip ticket (cities, time needed, cost, photos), Beyond the Highlights drawn as a gold route, and a Next stop link to the following story.
- **Beyond the Highlights**: more places to visit, with photos and descriptions loaded live from Wikipedia's API (cached per visit, with credit), and a pop-up with tour links.

### Members
- **Accounts** with Supabase Auth: sign-up with email confirmation, log-in, and **forgot password** by emailed code or link (the reply is the same whether or not an email is registered).
- **Members-only promo codes**: codes live in Supabase and can be changed from the dashboard without a redeploy. Logged-out visitors only receive a teaser (discount and title) from a database function, never the codes. Expired codes hide themselves.
- **Rewards points**:
  - A **welcome bonus** for the first 34 members with a confirmed email, enforced in the database with an advisory lock so the limit can't be raced.
  - **Booking points**: each partner click by a member gets its own Sub ID. A scheduled Edge Function reads the Travelpayouts statistics API daily and adds pending points, then confirmed or cancelled points as partners update the booking.
  - **Redeeming**: 1,000 points become a ₱100 coupon. Members submit their booking and payout method, and coupons expire after 90 days with points returned automatically.
  - A **points history** and a public **Rewards terms** page.
- **My Trips**: create, edit and delete saved trips.
- **Invite friends**: every member gets a personal link. A friend who joins gets 200 points; the inviter earns ₱20 cash per friend, unlocked after 7 days once the friend comes back, and cashed out from ₱100 to GCash or Maya after the owner checks it. The top sharer of the month (10+ friends) wins ₱500.
- **Admin page** (`/admin`, owner only): approve and pay coupons, add and edit promo codes, see members, and give points by hand. It's loaded as a separate chunk, so visitors never download it.
- **My Account** pages with their own URLs (`/profile`, `/trips`, `/rewards`, `/account-settings`). Members-only pages ask logged-out visitors to log in, then return them to the same page.

## Tech stack

| Layer    | Tools                                                                 |
| -------- | --------------------------------------------------------------------- |
| Frontend | React 19, Vite, wouter (routing), plain CSS                           |
| Backend  | Supabase: Auth, Postgres with row-level security, SQL functions, Edge Functions (Deno), Cron |
| APIs     | Travelpayouts (affiliate links and statistics), Wikipedia REST API    |
| Hosting  | Netlify, custom domain                                                |
| Tooling  | ESLint, GitHub Codespaces                                             |

## How rewards stay safe

Points are money, so the browser is never trusted with them:

- Members can **read** only their own points, coupons and clicks. There are no insert or update policies on `points_ledger` or `redemptions`, so nobody can change points from the website.
- Every change goes through `security definer` SQL functions that check the rules: enough points, one open coupon at a time, a booking of at least ₱2,000, and valid payout details.
- Booking points are written only by `record_partner_booking`, which can be called by the server (`service_role`) and nobody else. A booking is never counted twice, because each one is stored with a unique `booking_ref`.
- The admin page is only a view. Every admin action is a database function that checks the `admins` table on the server, so editing the browser can't unlock it. Rejecting a coupon returns the member's points through the same trigger as a cancellation.
- The Travelpayouts API token and the cron secret are **Edge Function secrets**, never `VITE_` variables, so they never reach the browser.

## Getting started

### 1. Open the project

**Option A: GitHub Codespaces.** On the repo page, click **Code → Codespaces → Create codespace on main**, then run `npm install`.

**Option B: your own computer.**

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

Run the files in `supabase/sql/` in order, in the Supabase **SQL Editor**:

| File                               | What it creates                                        |
| ---------------------------------- | ------------------------------------------------------ |
| `01_trips.sql`                     | My Trips                                               |
| `02_points_and_welcome_bonus.sql`  | Points history and the welcome bonus                   |
| `03_promo_codes.sql`               | Members-only promo codes, with sample codes            |
| `04_redeeming.sql`                 | Coupons, payouts and automatic refunds                 |
| `05_booking_points.sql`            | Partner click tracking and booking points              |
| `06_admin.sql`                     | Admin page access (change the email on its last line)  |
| `07_more_partners.sql`             | Promo codes, coupons and points for the newer partners |
| `08_referrals.sql`                 | Invite links, invite cash-outs and the Top Sharer prize |

### 4. Booking points sync (optional)

1. Deploy `supabase/functions/sync-bookings` as an Edge Function.
2. Add the Edge Function secrets `TRAVELPAYOUTS_API_TOKEN` and `SYNC_SECRET`.
3. Create a daily Supabase Cron job that calls the function with the header `x-sync-secret: <your SYNC_SECRET>`.

### 5. Run

```bash
npm run dev       # start the dev server
npm run build     # production build into dist/
npm run preview   # preview the production build
npm run lint      # lint the codebase
```

## Project structure

```
src/
├── App.jsx                 # Routes only: which page shows at which URL
├── supabase.js             # Supabase client (reads env variables)
├── affiliate.js            # Partner links (Klook, KKday, Tiqets, Airalo, Kiwi.com and more)
├── partnerClicks.js        # Adds a Sub ID to partner links for booking points
├── context/
│   └── AuthContext.jsx     # Logged-in user, login/sign-up/reset window, welcome bonus
├── hooks/                  # Data and logic, one area per file
│   ├── useSearch.js        # Booking search and compare buttons
│   ├── useTrips.js         # My Trips
│   ├── useProfile.js       # Personal information
│   ├── useRewards.js       # Points balance and history
│   ├── useRedemptions.js   # Coupons and payouts
│   ├── usePromoCodes.js    # Members-only promo codes
│   ├── useIsAdmin.js       # Whether to show the admin page
│   └── useWikiSummary.js   # Place photos and descriptions from Wikipedia
├── Pages/                  # One file per URL
├── Components/             # UI pieces: Header, Footer, Booking, PromoCodes…
└── data/                   # Home page content and Travel Memoirs stories
supabase/
├── sql/                    # Database tables, policies and functions, in order
└── functions/sync-bookings # Daily Edge Function for booking points
public/memoirs/             # Travel Memoirs photos
public/_redirects           # Lets Netlify serve every URL (e.g. /trips) from index.html
```

## Security notes

- All user data access goes through Supabase with row-level security. The frontend only uses the public publishable key.
- iTravel never handles payments or card details. Bookings are completed and paid on partner sites.
- Payout details (a mobile number or email) are only asked for when redeeming and are visible only to the member and the site owner.
- Changing a password requires the current password, and password reset never reveals whether an email is registered.

## Roadmap

- Code-splitting to make the first page load faster
- Mark trips as "Booked" automatically from partner bookings
- Live hotel and flight prices
- Tests and CI

## Author

Built by [nincriz-spec](https://github.com/nincriz-spec).
