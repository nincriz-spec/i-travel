import { Link } from "wouter";
import { memoirs, comingSoon } from "../data/memoirs.js";

// /memoirs: a grid of the countries I have written about.
function MemoirsPage() {
  return (
    <section className="content-section memoirs-page">
      <div className="section-heading">
        <div>
          <p className="eyebrow">TRAVEL MEMOIRS</p>
          <h2>Somewhere beautiful</h2>
          <p>
            Places that made me feel alive again, with tips for when it is
            your turn to go.
          </p>
        </div>
      </div>

      <div className="memoir-grid">
        {memoirs.map((memoir) => (
          <Link
            key={memoir.slug}
            href={`/memoirs/${memoir.slug}`}
            className="memoir-card"
          >
            <img src={memoir.cover} alt={memoir.title} loading="lazy" />

            <div className="memoir-card-content">
              <p className="eyebrow">{memoir.country}</p>
              <h3>{memoir.title}</h3>
              <p>{memoir.summary}</p>
              <span className="text-button">Read the story →</span>
            </div>
          </Link>
        ))}
      </div>

      {comingSoon.length > 0 && (
        <p className="memoir-coming-soon">
          <span>Coming soon:</span> {comingSoon.join(" · ")}
        </p>
      )}
    </section>
  );
}

export default MemoirsPage;
