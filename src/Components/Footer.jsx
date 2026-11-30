import { Link } from "wouter";
import useGoHome from "../hooks/useGoHome.js";

// Shown in the "Contact Us" link. Put your public email here.
const CONTACT_EMAIL = "crixel33@gmail.com";

function Footer() {
  const goHome = useGoHome();

  return (
    <footer className="footer">
      <div className="footer-simple">
        <button
          type="button"
          className="footer-brand footer-brand-link"
          onClick={() => goHome()}
          aria-label="ITRAVEL home"
        >
          <span className="brand-mark">I</span>TRAVEL
        </button>
        <p>Your next journey starts here.</p>

        <nav className="footer-links" aria-label="Footer">
          <Link href="/about">About Us</Link>
          <Link href="/rewards-terms">Rewards terms</Link>
          <a href={`mailto:${CONTACT_EMAIL}`}>Contact Us</a>
        </nav>

        <small>© {new Date().getFullYear()} I TRAVEL. All rights reserved.</small>
      </div>
    </footer>
  );
}

export default Footer;
