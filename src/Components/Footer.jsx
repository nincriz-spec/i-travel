// Shown in the "Contact Us" link. Put your public email here.
const CONTACT_EMAIL = "crixel33@gmail.com";

function Footer({ goHomeTop, openInfoPage }) {
  return (
    <footer className="footer">
      <div className="footer-simple">
        <button
          type="button"
          className="footer-brand footer-brand-link"
          onClick={goHomeTop}
          aria-label="ITRAVEL home"
        >
          <span className="brand-mark">I</span>TRAVEL
        </button>
        <p>Your next journey starts here.</p>

        <nav className="footer-links" aria-label="Footer">
          <button type="button" onClick={() => openInfoPage("about")}>
            About Us
          </button>
          <a href={`mailto:${CONTACT_EMAIL}`}>Contact Us</a>
        </nav>

        <small>© {new Date().getFullYear()} I TRAVEL. All rights reserved.</small>
      </div>
    </footer>
  );
}

export default Footer;