import { Link } from "wouter";
import { findMemoir } from "../data/memoirs.js";

// "Get inspired" band on the home page. It has no photos on purpose:
// the photos live on the Travel Memoirs page, so the home page stays
// about planning a trip.
const FEATURED = ["switzerland", "netherlands", "paris", "belgium"];

function MemoirsPromo() {
  const featured = FEATURED.map(findMemoir).filter(Boolean);

  return (
    <section className="inspire-band">
      <div className="inspire-band-inner">
        <p className="eyebrow">GET INSPIRED</p>
        <h2>Every journey has a story.</h2>
        <p>
          Explore destinations through personal stories, genuine recommendations, transparent
          travel costs, and insights gathered along the way.
        </p>

        <div className="inspire-places">
          {featured.map((memoir) => (
            <Link key={memoir.slug} href={`/memoirs/${memoir.slug}`} className="inspire-place">
              {memoir.country}
            </Link>
          ))}
        </div>

        <Link href="/memoirs" className="inspire-link">
          Journey Through the Pages →
        </Link>
      </div>
    </section>
  );
}

export default MemoirsPromo;
