
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-simple">
        <span className="footer-brand">I TRAVEL</span>
        <p>Your next journey starts here.</p>
        <small>
          © {new Date().getFullYear()} I TRAVEL. All rights reserved.
        </small>
      </div>
    </footer>
  );
}

export default Footer;
