import { Link } from "wouter";
import { memoirs, comingSoon } from "../data/memoirs.js";

// /memoirs: postcards of the countries I have written about
// (same style as "Your Next Escape Awaits" on the home page).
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

      <div className="postcard-list memoir-postcards">
        {memoirs.map((memoir) => (
          <Link key={memoir.slug} href={`/memoirs/${memoir.slug}`} className="postcard">
            <span className="postcard-photo">
              <img
                src={memoir.cover}
                alt={memoir.title}
                loading="lazy"
                style={memoir.coverPosition ? { objectPosition: memoir.coverPosition } : undefined}
              />
              <span className="postcard-stamp">{memoir.country}</span>
            </span>

            <span className="postcard-name">{memoir.title}</span>
            <span className="postcard-vibe">{memoir.summary}</span>
            <span className="postcard-cta">Read the story →</span>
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
