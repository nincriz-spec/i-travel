#!/bin/bash
# ITRAVEL: remove Country & Currency.
set -e

cat > src/App.jsx <<'ITRAVEL_EOF'
import { useEffect } from "react";
import { Route, Switch, useLocation } from "wouter";
import "./App.css";
import { AuthProvider } from "./context/AuthContext.jsx";
import Header from "./Components/Header.jsx";
import Footer from "./Components/Footer.jsx";
import ProtectedRoute from "./Components/ProtectedRoute.jsx";
import Home from "./Pages/Home.jsx";
import MyTripsPage from "./Pages/MyTripsPage.jsx";
import ProfilePage from "./Pages/ProfilePage.jsx";
import AccountSettingsPage from "./Pages/AccountSettingsPage.jsx";
import RewardsPointsPage from "./Pages/RewardsPointsPage.jsx";
import InfoPage from "./Pages/InfoPage.jsx";
import NotFoundPage from "./Pages/NotFoundPage.jsx";

// Start every new page at the top.
function ScrollToTop() {
  const [location] = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return null;
}

function App() {
  return (
    <AuthProvider>
      <div className="website">
        <ScrollToTop />
        <Header />

        <main>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/about" component={InfoPage} />

            <Route path="/trips">
              <ProtectedRoute><MyTripsPage /></ProtectedRoute>
            </Route>
            <Route path="/rewards">
              <ProtectedRoute><RewardsPointsPage /></ProtectedRoute>
            </Route>
            <Route path="/profile">
              <ProtectedRoute><ProfilePage /></ProtectedRoute>
            </Route>
            <Route path="/account-settings">
              <ProtectedRoute><AccountSettingsPage /></ProtectedRoute>
            </Route>

            <Route component={NotFoundPage} />
          </Switch>
        </main>

        <Footer />
      </div>
    </AuthProvider>
  );
}

export default App;
ITRAVEL_EOF
echo "  wrote src/App.jsx"

cat > src/Components/Header.jsx <<'ITRAVEL_EOF'
import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "../context/AuthContext.jsx";
import useGoHome from "../hooks/useGoHome.js";

// Top bar: logo, Explore, Deals & Rewards, and the account menu.
function Header() {
  const { user: loggedInUser, openAccount, logout } = useAuth();
  const [, navigate] = useLocation();
  const goHome = useGoHome();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the menu, then do what the clicked option asks.
  function choose(action) {
    setMenuOpen(false);
    action();
  }

  return (
    <header className="navbar">
      <a
        className="brand"
        href="#home"
        onClick={(event) => {
          event.preventDefault();
          goHome();
        }}
      >
        <span className="brand-name">
          <span className="brand-mark">I</span>TRAVEL
        </span>
        <span className="brand-tagline">TRAVEL. DISCOVER. BEGIN AGAIN.</span>
      </a>

      <nav className="nav-actions">
        <button className="login-link" type="button" onClick={() => goHome("explore")}>
          Explore
        </button>

        <button
          className="login-link"
          type="button"
          onClick={() => goHome("deals-rewards")}
        >
          Deals &amp; Rewards
        </button>

        {loggedInUser ? (
          <div className="profile-dropdown">
            <button
              className="profile-dropdown-button"
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-label="Open account menu"
            >
              <span className="profile-avatar">
                {loggedInUser.name.charAt(0).toUpperCase()}
              </span>
              <span className="profile-button-name">{loggedInUser.name}</span>
              <span aria-hidden="true">⌄</span>
            </button>

            {menuOpen && (
              <>
                <button
                  type="button"
                  className="dropdown-dismiss"
                  aria-label="Close account menu"
                  onClick={() => setMenuOpen(false)}
                />

                <div className="profile-dropdown-menu">
                  <div className="profile-dropdown-heading">
                    <strong>{loggedInUser.name}</strong>
                    <span>{loggedInUser.email}</span>
                  </div>

                  <button type="button" onClick={() => choose(() => navigate("/profile"))}>
                    Personal Information
                  </button>

                  <button type="button" onClick={() => choose(() => navigate("/trips"))}>
                    My Trips
                  </button>

                  <button type="button" onClick={() => choose(() => navigate("/rewards"))}>
                    Rewards Points
                  </button>

                  <button
                    type="button"
                    onClick={() => choose(() => navigate("/account-settings"))}
                  >
                    Account Settings
                  </button>

                  <button
                    className="dropdown-logout"
                    type="button"
                    onClick={() => choose(logout)}
                  >
                    Log out
                  </button>
                </div>
              </>
            )}
          </div>
        ) : (
          <>
            <button
              className="login-link"
              type="button"
              onClick={() => openAccount("Log in")}
            >
              Log in
            </button>

            <button
              className="signup-button"
              type="button"
              onClick={() => openAccount("Sign up")}
            >
              Sign up
            </button>
          </>
        )}
      </nav>
    </header>
  );
}

export default Header;
ITRAVEL_EOF
echo "  wrote src/Components/Header.jsx"

cat > src/context/AuthContext.jsx <<'ITRAVEL_EOF'
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useLocation } from "wouter";
import { supabase } from "../supabase";
import AccountModal from "../Components/AccountModal.jsx";

// Shares the logged-in user with every page and component, so nothing
// has to pass it down as props. Also owns the login / sign-up window.
// Use it anywhere with:  const { user, openAccount } = useAuth();

const AuthContext = createContext(null);

function formatUser(user) {
  if (!user) return null;

  return {
    id: user.id,
    email: user.email,
    name:
      user.user_metadata?.full_name ||
      user.email?.split("@")[0] ||
      "Traveler",
  };
}

export function AuthProvider({ children }) {
  const [, navigate] = useLocation();

  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);

  // Short message shown on the home page (for example after logging out).
  const [flashMessage, setFlashMessage] = useState("");
  const flashTimer = useRef(null);

  // Login / sign-up window
  const [accountType, setAccountType] = useState("");
  const [accountName, setAccountName] = useState("");
  const [accountEmail, setAccountEmail] = useState("");
  const [accountPassword, setAccountPassword] = useState("");
  const [accountLoading, setAccountLoading] = useState(false);
  const [authMessage, setAuthMessage] = useState("");
  const [nextPath, setNextPath] = useState("");

  // Check the current Supabase login session and follow any changes.
  useEffect(() => {
    let mounted = true;

    async function checkLogin() {
      const { data, error } = await supabase.auth.getSession();

      if (error) {
        console.error("Unable to check login session:", error);
      }

      if (mounted) {
        setUser(formatUser(data?.session?.user));
        setAuthReady(true);
      }
    }

    checkLogin();

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) {
        setUser(formatUser(session?.user));
      }
    });

    return () => {
      mounted = false;
      data.subscription.unsubscribe();
    };
  }, []);

  // Show a message on the home page for a few seconds.
  function showFlash(text) {
    clearTimeout(flashTimer.current);
    setFlashMessage(text);
    flashTimer.current = setTimeout(() => setFlashMessage(""), 8000);
  }

  // Update the name in the header after the profile is saved.
  function refreshUser(supabaseUser) {
    setUser(formatUser(supabaseUser));
  }

  // Open the login or sign-up window.
  // path is the page to open after logging in (for example "/trips").
  function openAccount(type, path = "") {
    setAuthMessage("");
    setAccountName("");
    setAccountEmail("");
    setAccountPassword("");
    setNextPath(path);
    setAccountType(type);
  }

  // Go to a members-only page, or ask the visitor to log in first.
  function openProtected(path) {
    if (user) {
      navigate(path);
    } else {
      openAccount("Log in", path);
    }
  }

  function closeAccount() {
    if (accountLoading) return;

    setAccountType("");
    setAuthMessage("");
    setNextPath("");
  }

  async function handleAccount(event) {
    event.preventDefault();

    if (accountLoading) return;

    setAccountLoading(true);
    setAuthMessage("");

    try {
      const email = accountEmail.trim();
      let result;

      if (accountType === "Sign up") {
        result = await supabase.auth.signUp({
          email,
          password: accountPassword,
          options: {
            data: {
              full_name: accountName.trim(),
              contact_number: "",
              address: "",
            },
          },
        });
      } else {
        result = await supabase.auth.signInWithPassword({
          email,
          password: accountPassword,
        });
      }

      if (result.error) {
        setAuthMessage(result.error.message);
        return;
      }

      // With email confirmation on, Supabase returns a user with no
      // identities (and no error) when the email is already registered.
      if (
        accountType === "Sign up" &&
        result.data.user?.identities?.length === 0
      ) {
        setAuthMessage(
          "This email is already registered. Please log in instead."
        );
        return;
      }

      if (accountType === "Sign up" && !result.data.session) {
        setAccountType("");
        setNextPath("");
        showFlash(
          "Your account has been created. Please check your email to confirm your account before logging in."
        );
        return;
      }

      setUser(formatUser(result.data.user));
      setAccountType("");
      setAccountName("");
      setAccountEmail("");
      setAccountPassword("");
      setNextPath("");

      // Take the user to the page they originally wanted.
      if (nextPath) {
        navigate(nextPath);
      }
    } catch (error) {
      console.error("Account request failed:", error);
      setAuthMessage("Unable to connect to Supabase. Please try again.");
    } finally {
      setAccountLoading(false);
    }
  }

  async function logout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      showFlash(error.message);
      return;
    }

    setUser(null);
    navigate("/");
    showFlash("You have logged out successfully.");
  }

  // Checks the current password first, then saves the new one.
  // Returns { success, message } for the Account Settings page to show.
  async function changePassword(currentPassword, newPassword) {
    try {
      const { error: checkError } = await supabase.auth.signInWithPassword({
        email: user.email,
        password: currentPassword,
      });

      if (checkError) {
        return {
          success: false,
          message: "Your current password is incorrect.",
        };
      }

      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) {
        return { success: false, message: error.message };
      }

      return { success: true, message: "Your password has been updated." };
    } catch (error) {
      console.error("Password update failed:", error);
      return {
        success: false,
        message: "Unable to update your password. Please try again.",
      };
    }
  }

  const value = {
    user,
    authReady,
    flashMessage,
    refreshUser,
    openAccount,
    openProtected,
    logout,
    changePassword,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}

      <AccountModal
        accountType={accountType}
        closeAccount={closeAccount}
        handleAccount={handleAccount}
        accountName={accountName}
        setAccountName={setAccountName}
        accountEmail={accountEmail}
        setAccountEmail={setAccountEmail}
        accountPassword={accountPassword}
        setAccountPassword={setAccountPassword}
        accountLoading={accountLoading}
        authMessage={authMessage}
      />
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext);
}
ITRAVEL_EOF
echo "  wrote src/context/AuthContext.jsx"

cat > src/hooks/useProfile.js <<'ITRAVEL_EOF'
import { useEffect, useState } from "react";
import { supabase } from "../supabase";
import { useAuth } from "../context/AuthContext.jsx";

// Personal Information: name, contact number and address.
// Details are stored in the Supabase user's metadata.

function useProfile() {
  const { refreshUser } = useAuth();

  const [profileName, setProfileName] = useState("");
  const [profileEmail, setProfileEmail] = useState("");
  const [profilePhone, setProfilePhone] = useState("");
  const [profileAddress, setProfileAddress] = useState("");
  const [profileLoading, setProfileLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Load the latest details when the page opens.
  useEffect(() => {
    let active = true;

    async function loadProfile() {
      const { data, error } = await supabase.auth.getUser();

      if (!active) return;

      if (error) {
        setMessage(error.message);
        return;
      }

      const details = data.user.user_metadata || {};

      setProfileName(details.full_name || "");
      setProfileEmail(data.user.email || "");
      setProfilePhone(details.contact_number || "");
      setProfileAddress(details.address || "");
    }

    loadProfile();

    return () => {
      active = false;
    };
  }, []);

  async function saveProfile(event) {
    event.preventDefault();

    if (profileLoading) return;

    setProfileLoading(true);
    setMessage("");

    try {
      const { data, error } = await supabase.auth.updateUser({
        data: {
          full_name: profileName.trim(),
          contact_number: profilePhone.trim(),
          address: profileAddress.trim(),
        },
      });

      if (error) {
        setMessage(error.message);
        return;
      }

      refreshUser(data.user);
      setMessage("Your profile has been updated.");
    } catch (error) {
      console.error("Profile update failed:", error);
      setMessage("Unable to update your profile. Please try again.");
    } finally {
      setProfileLoading(false);
    }
  }

  return {
    profileName,
    setProfileName,
    profileEmail,
    profilePhone,
    setProfilePhone,
    profileAddress,
    setProfileAddress,
    profileLoading,
    saveProfile,
    message,
  };
}

export default useProfile;
ITRAVEL_EOF
echo "  wrote src/hooks/useProfile.js"

cat > src/Pages/InfoPage.jsx <<'ITRAVEL_EOF'
import { useLocation } from "wouter";

// "About Us" page, linked from the footer.
// Edit the text below to change what the page says.

const ABOUT = {
  eyebrow: "ABOUT US",
  title: "About ITRAVEL",
  intro: "Travel. Discover. Begin again.",
  sections: [
    {
      heading: "What we do",
      body: [
        "ITRAVEL helps you find places to stay, flights, activities and tours, and keep all your travel plans in one place.",
        "When you search, we connect you with trusted travel partners where you can compare options and complete your booking.",
      ],
    },
    {
      heading: "Your travel journal",
      body: [
        "Create a free account to save trips and keep track of your travel plans.",
      ],
    },
  ],
};

function InfoPage() {
  const [, navigate] = useLocation();

  return (
    <section className="welcome-section account-page info-page">
      <p className="eyebrow">{ABOUT.eyebrow}</p>
      <h2>{ABOUT.title}</h2>
      <p>{ABOUT.intro}</p>

      <div className="info-content">
        {ABOUT.sections.map((section) => (
          <div className="info-section" key={section.heading}>
            <h3>{section.heading}</h3>
            {section.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        ))}
      </div>

      <button className="login-link" type="button" onClick={() => navigate("/")}>
        Back to Home
      </button>
    </section>
  );
}

export default InfoPage;
ITRAVEL_EOF
echo "  wrote src/Pages/InfoPage.jsx"

cat > README.md <<'ITRAVEL_EOF'
# iTravel

**Travel. Discover. Begin again.**

iTravel is a travel planning web app. Search hotels, flights, activities and package tours, explore destinations, and keep your own list of saved trips, all behind a secure account.

> Status: in active development. Live at [i-travel-8api.netlify.app](https://i-travel-8api.netlify.app).

## Features

- **Accounts**: email and password sign-up and log-in with Supabase Auth, including email confirmation and session handling.
- **Booking search**: tabs for Hotels, Flights, Activities and Package Tours. Flights support one-way, round-trip and multi-city (up to 5 legs) with date-order validation.
- **Compare partners**: after a search, travellers choose where to book (Aviasales for flights, Klook for hotels, Klook and KKday for activities and tours) through Travelpayouts affiliate links. Flight links arrive with the route, dates and passengers already filled in.
- **Planned trips**: opening a partner while logged in saves the trip to My Trips automatically.
- **My Trips**: create, edit and delete saved trips (destination, dates, notes). Stored in Postgres and protected by row-level security, so each user only ever sees their own trips.
- **My Account**: every account menu item has its own URL (`/profile`, `/trips`, `/rewards`, `/account-settings`). Members-only pages ask logged-out visitors to log in, then return them to the same page:
  - **Personal Information**: name, contact number and address.
  - **Account Settings**: change password, with the current password checked first.
  - **Rewards Points**: read-only points balance, protected by row-level security.
- **Explore & Deals**: featured destinations and deal sections that jump straight into the matching search tab.

## Tech stack

| Layer    | Tools                                        |
| -------- | -------------------------------------------- |
| Frontend | React 19, Vite, wouter (routing), plain CSS  |
| Backend  | Supabase (Auth + Postgres with RLS)          |
| Hosting  | Netlify                                      |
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
├── App.jsx                 # Routes only: which page shows at which URL
├── supabase.js             # Supabase client (reads env variables)
├── affiliate.js            # Partner links (Aviasales, Klook, KKday)
├── context/
│   └── AuthContext.jsx     # Logged-in user, login/sign-up window, log out
├── hooks/                  # Data and logic, one area per file
│   ├── useSearch.js        # Booking search and compare buttons
│   ├── useTrips.js         # My Trips
│   ├── useProfile.js       # Personal information
│   ├── useRewards.js       # Rewards points
│   └── useGoHome.js        # Back to home / scroll to a section
├── Pages/                  # One file per URL
├── Components/             # UI pieces: Header, Footer, Booking, Deals…
└── data/homeContent.js     # Destinations and deals shown on the home page
public/_redirects           # Lets Netlify serve every URL (e.g. /trips) from index.html
```

## Security notes

- All user data access goes through Supabase with row-level security. The frontend only uses the public publishable key.
- iTravel never handles payments or card details. Bookings are completed and paid on partner sites.
- Rewards points live in their own table rather than in user profile data, which users can edit themselves.
- Changing a password requires the current password.

## Roadmap

- Connect live hotel and flight search
- Travel Memoirs: personal travel guides at `/memoirs/:country`
- Earning and redeeming rewards points on completed bookings
- Password reset by email
- Tests and CI

## Author

Built by [nincriz-spec](https://github.com/nincriz-spec).
ITRAVEL_EOF
echo "  wrote README.md"

rm -f src/Pages/CountryCurrencyPage.jsx
echo "  removed src/Pages/CountryCurrencyPage.jsx"
echo "Done. Now run: npm run dev"