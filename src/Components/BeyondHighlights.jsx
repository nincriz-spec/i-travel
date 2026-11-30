import { useEffect, useState } from "react";
import { useWikiSummary, wikiPageUrl } from "../hooks/useWikiSummary.js";
import { buildKlookLink, buildKkdayLink } from "../affiliate.js";

// "Beyond the Highlights": more places to visit, each with a small photo.
// Clicking a place opens a window with a bigger photo, a short description
// and links to find tours.
function SpotCard({ spot, onOpen }) {
  const summary = useWikiSummary(spot.wiki);

  return (
    <li>
      <button type="button" className="memoir-spot" onClick={() => onOpen(spot)}>
        <span className="memoir-spot-photo">
          {summary?.thumb ? (
            <img src={summary.thumb} alt={spot.name} loading="lazy" />
          ) : (
            <span className="memoir-spot-icon" aria-hidden="true">
              {spot.icon || "📍"}
            </span>
          )}
        </span>

        <span className="memoir-spot-body">
          <span className="memoir-spot-name">{spot.name}</span>
          <span className="memoir-spot-note">{spot.note}</span>
          <span className="memoir-spot-more">See this place →</span>
        </span>
      </button>
    </li>
  );
}

function SpotModal({ spot, onClose }) {
  const summary = useWikiSummary(spot.wiki);

  // Close with the Escape key.
  useEffect(() => {
    function handleKey(event) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const searchName = spot.name.split(",")[0];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <section
        className="spot-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="spot-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="modal-close"
          type="button"
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>

        <div className="spot-modal-photo">
          {summary?.photo ? (
            <img src={summary.photo} alt={spot.name} />
          ) : (
            <span className="memoir-spot-icon" aria-hidden="true">
              {spot.icon || "📍"}
            </span>
          )}
        </div>

        <div className="spot-modal-content">
          <p className="eyebrow">BEYOND THE HIGHLIGHTS</p>
          <h2 id="spot-title">{spot.name}</h2>
          <p className="spot-modal-note">{spot.note}</p>

          {summary?.text && <p className="spot-modal-text">{summary.text}</p>}

          <div className="compare-buttons">
            <a
              className="compare-button"
              href={buildKlookLink(searchName, "Activities")}
              target="_blank"
              rel="noopener noreferrer sponsored"
            >
              <span>Tours on Klook</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a
              className="compare-button"
              href={buildKkdayLink(searchName)}
              target="_blank"
              rel="noopener noreferrer sponsored"
            >
              <span>Tours on KKday</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          {spot.wiki && (
            <p className="spot-modal-credit">
              Photo and description from{" "}
              <a
                href={summary?.page || wikiPageUrl(spot.wiki)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Wikipedia
              </a>
              .
            </p>
          )}
        </div>
      </section>
    </div>
  );
}

function BeyondHighlights({ memoir }) {
  const [openSpot, setOpenSpot] = useState(null);

  if (!memoir.spots?.length) return null;

  return (
    <section className="memoir-spots">
      <p className="eyebrow">MORE TO EXPLORE</p>
      <h2>Beyond the Highlights</h2>
      <p className="memoir-spots-intro">
        More favourites worth squeezing into your {memoir.country} trip. Tap a
        place to see it.
      </p>

      <ul className="memoir-spots-grid">
        {memoir.spots.map((spot) => (
          <SpotCard key={spot.name} spot={spot} onOpen={setOpenSpot} />
        ))}
      </ul>

      {openSpot && <SpotModal spot={openSpot} onClose={() => setOpenSpot(null)} />}
    </section>
  );
}

export default BeyondHighlights;
