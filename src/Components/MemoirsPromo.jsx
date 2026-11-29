import { Link } from "wouter";
import { homeFeatured, findMemoir } from "../data/memoirs.js";

// Home page section that leads to Travel Memoirs.
// Same card layout as "A little inspiration for your next escape".
// The places come from homeFeatured in src/data/memoirs.js.
function MemoirsPromo() {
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
        {homeFeatured.map(({ slug, name }) => {
          const memoir = findMemoir(slug);

          if (memoir) {
            return (
              <Link
                key={slug}
                href={`/memoirs/${slug}`}
                className="destination-card"
              >
                <img src={memoir.cover} alt={memoir.title} loading="lazy" />

                <div className="destination-card-content">
                  <p className="eyebrow">
                    {memoir.region || memoir.cities.join(" · ")}
                  </p>
                  <h3>{memoir.country}</h3>
                  <p>{memoir.summary}</p>
                  <span className="text-button">Read the story →</span>
                </div>
              </Link>
            );
          }

          return (
            <article className="destination-card memoir-soon-card" key={slug}>
              <div className="memoir-soon-image" aria-hidden="true">
                <span>{name}</span>
              </div>

              <div className="destination-card-content">
                <p className="eyebrow">COMING SOON</p>
                <h3>{name}</h3>
                <p>My story from {name} is on its way.</p>
              </div>
            </article>
          );
        })}
      </div>

      <Link href="/memoirs" className="memoirs-all-link">
        Read my travel memoirs →
      </Link>
    </section>
  );
}

export default MemoirsPromo;
