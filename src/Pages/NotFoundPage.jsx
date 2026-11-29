import { useLocation } from "wouter";

function NotFoundPage() {
  const [, navigate] = useLocation();

  return (
    <section className="welcome-section account-page">
      <p className="eyebrow">PAGE NOT FOUND</p>
      <h2>This page took a different route</h2>
      <p>The page you are looking for does not exist.</p>

      <button
        className="search-button"
        type="button"
        onClick={() => navigate("/")}
      >
        Back to Home
      </button>
    </section>
  );
}

export default NotFoundPage;
