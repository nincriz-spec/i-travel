import { Link } from "wouter";
import { memoirs, comingSoon } from "../data/memoirs.js";

// Home page section that leads to Travel Memoirs.
// Same card layout as "A little inspiration for your next escape":
// one card per country. Countries without a story yet show "Coming soon".
function MemoirsPromo() {
  const upcoming = comingSoon.slice(0, Math.max(0, 4 - memoirs.length));

  return (
    <section className="content-section memoirs-promo">
      <div className="section-heading">
        <div>
          <p className="eyebrow">TRAVEL MEMOIRS</p>
          <h2>Somewhere beautiful</h2>
          <p>Real trips, real photos and the little things I wish I had known.</p>
        </div>
      </div>

      <div className="destination-grid">
        {memoirs.map((memoir) => (
          <Link
            key={memoir.slug}
            href={`/memoirs/${memoir.slug}`}
            className="destination-card"
          >
            <img src={memoir.cover} alt={memoir.title} loading="lazy" />

            <div className="destination-card-content">
              <p className="eyebrow">{memoir.cities.join(" · ")}</p>
              <h3>{memoir.country}</h3>
              <p>{memoir.summary}</p>
              <span className="text-button">Read the story →</span>
            </div>
          </Link>
        ))}

        {upcoming.map((country) => (
          <article className="destination-card memoir-soon-card" key={country}>
            <div className="memoir-soon-image" aria-hidden="true">
              <span>{country}</span>
            </div>

            <div className="destination-card-content">
              <p className="eyebrow">COMING SOON</p>
              <h3>{country}</h3>
              <p>My story from {country} is on its way.</p>
            </div>
          </article>
        ))}
      </div>

      <Link href="/memoirs" className="memoirs-all-link">
        Read my travel memoirs →
      </Link>
    </section>
  );
}

export default MemoirsPromo;
