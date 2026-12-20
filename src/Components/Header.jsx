import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "../context/AuthContext.jsx";
import useGoHome from "../hooks/useGoHome.js";
import useIsAdmin from "../hooks/useIsAdmin.js";
import Logo from "./Logo.jsx";

// Top bar: links on the left, the iTravel wordmark in the centre and the
// account on the right. On the home page it starts transparent over the
// hero photo and turns charcoal once you scroll. Phones get a full-screen menu.
function Header() {
  const { user: loggedInUser, openAccount, logout } = useAuth();
  const [location, navigate] = useLocation();
  const goHome = useGoHome();
  const [menuOpen, setMenuOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isAdmin } = useIsAdmin();

  const onHome = location === "/";

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // Close the phone menu when the page changes, and stop the page
  // scrolling behind it while it's open.
  useEffect(() => {
    setNavOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.classList.toggle("nav-locked", navOpen);
    return () => document.body.classList.remove("nav-locked");
  }, [navOpen]);

  // Close the menus, then do what the clicked option asks.
  function choose(action) {
    setMenuOpen(false);
    setNavOpen(false);
    action();
  }

  const headerClass = [
    "navbar",
    onHome ? "navbar-home" : "",
    onHome && !scrolled && !navOpen ? "navbar-clear" : "",
    navOpen ? "navbar-menu-open" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const mainLinks = (
    <>
      <button type="button" onClick={() => choose(() => navigate("/memoirs"))}>
        Travel Memoirs
      </button>
      <button type="button" onClick={() => choose(() => goHome("explore"))}>
        Explore
      </button>
      <button type="button" onClick={() => choose(() => goHome("deals-rewards"))}>
        Deals &amp; Rewards
      </button>
    </>
  );

  return (
    <header className={headerClass}>
      <nav className="nav-links" aria-label="Main">
        {mainLinks}
      </nav>

      <a
        className="brand"
        href="#home"
        onClick={(event) => {
          event.preventDefault();
          choose(() => goHome());
        }}
        aria-label="iTravel home"
      >
        <Logo />
      </a>

      <div className="nav-actions">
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
              onClick={() => choose(() => openAccount("Log in"))}
            >
              Log in
            </button>

            <button
              className="signup-button"
              type="button"
              onClick={() => choose(() => openAccount("Sign up"))}
            >
              Join free
            </button>
          </>
        )}

        <button
          className="nav-toggle"
          type="button"
          aria-expanded={navOpen}
          aria-label={navOpen ? "Close menu" : "Open menu"}
          onClick={() => setNavOpen(!navOpen)}
        >
          <span />
          <span />
        </button>
      </div>

      {navOpen && (
        <div className="nav-sheet">
          <nav className="nav-sheet-links" aria-label="Menu">
            {mainLinks}
          </nav>
          <p className="nav-sheet-note">Travel · Discover · Begin again</p>
        </div>
      )}
    </header>
  );
}

export default Header;
