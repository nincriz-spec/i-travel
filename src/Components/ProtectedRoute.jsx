import { useLocation } from "wouter";
import { useAuth } from "../context/AuthContext.jsx";

// Wrap members-only pages. Logged-out visitors see a short
// "please log in" message instead, and return here after logging in.
function ProtectedRoute({ children }) {
  const { user, authReady, openAccount } = useAuth();
  const [location] = useLocation();

  // Still checking the saved login session.
  if (!authReady) return null;

  if (!user) {
    return (
      <section className="welcome-section account-page">
        <p className="eyebrow">MEMBERS ONLY</p>
        <h2>Please log in</h2>
        <p>Log in to your ITRAVEL account to see this page.</p>

        <button
          className="search-button"
          type="button"
          onClick={() => openAccount("Log in", location)}
        >
          Log in
        </button>
      </section>
    );
  }

  return children;
}

export default ProtectedRoute;
