import { useState } from "react";
import usePromoCodes from "../hooks/usePromoCodes.js";
import { affiliateLink } from "../affiliate.js";
import { useAuth } from "../context/AuthContext.jsx";

// Promo codes from the Supabase "promo_codes" table. Members only:
// logged-out visitors see the discount, with a button to join for free.
// Hidden completely when there are no active codes.

const PARTNER_HOME = {
  klook: "https://www.klook.com/deals",
  kkday: "https://www.kkday.com/en-sg",
  tiqets: "https://www.tiqets.com/",
  airalo: "https://www.airalo.com/",
  gettransfer: "https://gettransfer.com/",
  economybookings: "https://www.economybookings.com/",
};

const FIRST_SHOWN = 3;

function formatDate(isoDate) {
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function PromoCard({ promo, locked, onUnlock }) {
  const [copied, setCopied] = useState(false);
  const bookLink = locked
    ? ""
    : affiliateLink(promo.partner, promo.book_url || PARTNER_HOME[promo.partner]);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(promo.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <article className="promo-card">
      <div className="promo-card-top">
        <span className="promo-partner">{promo.partner_name}</span>
        <span className="promo-discount">{promo.discount}</span>
      </div>

      <h3>{promo.title}</h3>
      {promo.details && <p className="promo-details">{promo.details}</p>}

      {locked ? (
        <button type="button" className="promo-code promo-locked" onClick={onUnlock}>
          <span>🔒 Members only</span>
          <span className="promo-copy">Unlock</span>
        </button>
      ) : promo.reveal_link ? (
        // Some partners ask that the code is only shown after clicking
        // their special link, so the booking is tracked.
        <a
          className="promo-code promo-reveal"
          href={promo.reveal_link}
          target="_blank"
          rel="noopener noreferrer sponsored"
        >
          <span>Get the code</span>
          <span className="promo-copy">↗</span>
        </a>
      ) : (
        <button
          type="button"
          className="promo-code"
          onClick={copyCode}
          aria-label={`Copy promo code ${promo.code}`}
        >
          <span>{promo.code}</span>
          <span className="promo-copy">{copied ? "Copied ✓" : "Copy"}</span>
        </button>
      )}

      <p className="promo-conditions">
        {promo.conditions} Book by {formatDate(promo.book_by)}.
      </p>

      {locked ? (
        <button type="button" className="search-button promo-book" onClick={onUnlock}>
          Join free to unlock
        </button>
      ) : (
        <a
          className="search-button promo-book"
          href={bookLink}
          target="_blank"
          rel="noopener noreferrer sponsored"
        >
          Book on {promo.partner_name} ↗
        </a>
      )}
    </article>
  );
}

function PromoCodes() {
  const { user, openAccount } = useAuth();
  const promos = usePromoCodes(user?.id);
  const locked = !user;
  const [showAll, setShowAll] = useState(false);

  if (!promos.length) return null;

  const shown = showAll ? promos : promos.slice(0, FIRST_SHOWN);

  return (
    <section className="content-section promo-section" id="promo-codes">
      <div className="section-heading">
        <div>
          <p className="eyebrow">PROMO CODES</p>
          <h2>Save on your next booking</h2>
          <p>
            {locked
              ? "Exclusive codes for iTravel members. Join for free to unlock them."
              : "Copy a code, then book through the button so the discount applies at checkout."}
          </p>
        </div>
      </div>

      <div className="promo-grid">
        {shown.map((promo) => (
          <PromoCard
            key={promo.id || promo.title}
            promo={promo}
            locked={locked}
            onUnlock={() => openAccount("Sign up")}
          />
        ))}
      </div>

      {promos.length > FIRST_SHOWN && (
        <div className="promo-more">
          <button
            type="button"
            className="text-button"
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? "Show fewer codes ↑" : `Show all ${promos.length} codes ↓`}
          </button>
        </div>
      )}
    </section>
  );
}

export default PromoCodes;
