import { useEffect, useState } from "react";

// "Your Next Escape Awaits": a tabbed gallery. The chosen destination opens
// wide; "Search stays" puts it into the search box at the top. It moves on
// to the next destination every few seconds, and pauses while someone is
// pointing at it or has chosen one.
const STEP_MS = 4500;
function Destination({ destinations, setDestination, setActiveTab, setSearchMessage }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }
    const timer = setInterval(() => {
      setActive((current) => (current + 1) % destinations.length);
    }, STEP_MS);
    return () => clearInterval(timer);
  }, [paused, destinations.length]);

  function search(place) {
    setDestination(place.name);
    setActiveTab("Hotels");
    setSearchMessage("");
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return (
    <section className="escape-section" id="explore">
      <div className="escape-heading reveal">
        <p className="eyebrow">POPULAR DESTINATIONS</p>
        <h2>Your Next Escape Awaits.</h2>
      </div>

      <div className="escape-tabs reveal" role="tablist" aria-label="Destinations">
        {destinations.map((place, index) => (
          <button
            key={place.name}
            type="button"
            role="tab"
            aria-selected={active === index}
            className={active === index ? "active" : ""}
            onClick={() => {
              setActive(index);
              setPaused(true);
            }}
          >
            {place.name}
          </button>
        ))}
      </div>

      <div
        className="escape-gallery reveal"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
      >
        {destinations.map((place, index) => (
          <article
            key={place.name}
            className={`escape-panel${active === index ? " active" : ""}`}
            onClick={() => {
              setActive(index);
              setPaused(true);
            }}
            onMouseEnter={() => setActive(index)}
          >
            <img src={place.image} alt={place.name} loading="lazy" />
            {active === index && !paused && (
              <span className="escape-progress" style={{ animationDuration: `${STEP_MS}ms` }} />
            )}
            <div className="escape-panel-text">
              <p className="eyebrow">{place.country}</p>
              <h3>{place.name}</h3>
              <p>{place.vibe}</p>
              <button
                type="button"
                className="escape-link"
                onClick={(event) => {
                  event.stopPropagation();
                  search(place);
                }}
                tabIndex={active === index ? 0 : -1}
              >
                Search stays →
              </button>
            </div>
            <span className="escape-panel-name" aria-hidden="true">
              {place.name}
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Destination;
