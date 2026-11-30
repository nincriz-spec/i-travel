import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "../context/AuthContext.jsx";
import useGoHome from "../hooks/useGoHome.js";
import useIsAdmin from "../hooks/useIsAdmin.js";

// Top bar: logo, Explore, Deals & Rewards, and the account menu.
function Header() {
  const { user: loggedInUser, openAccount, logout } = useAuth();
  const [, navigate] = useLocation();
  const goHome = useGoHome();
  const [menuOpen, setMenuOpen] = useState(false);
  const { isAdmin } = useIsAdmin();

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
        <button
          className="login-link"
          type="button"
          onClick={() => navigate("/memoirs")}
        >
          Travel Memoirs
        </button>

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

                  {isAdmin && (
                    <button type="button" onClick={() => choose(() => navigate("/admin"))}>
                      Admin
                    </button>
                  )}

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
