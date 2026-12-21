import { Link } from "wouter";
import { memoirs } from "../data/memoirs.js";

// "Every journey has a story": every memoir as a gold passport stamp,
// running past in one line. Each stamp floats and rocks, a gold light
// sweeps across them, and every third one "lands" like a real stamp.
// Each stamp opens its story. No personal photos here on purpose: those
// live on the Travel Memoirs pages.
const TILTS = [-8, 6, -3, 10, -12, 4, -6, 9, -10, 3];
const SHORT = { "United Arab Emirates": "UAE" };

// The small line under the name: the region, or the first city, unless
// it would just repeat the name.
function stampDetail(memoir) {
  const detail = memoir.region ? SHORT[memoir.region] || memoir.region : memoir.cities?.[0];
  return detail && detail !== memoir.country ? detail.toUpperCase() : "";
}

const COPIES = [0, 1];

function MemoirsPromo() {
  return (
    <section className="inspire-band">
      <div className="inspire-band-inner reveal">
        <p className="eyebrow">GET INSPIRED</p>
        <h2>Every journey has a story.</h2>
        <p>
          Personal stories, genuine recommendations and real travel costs. Pick a stamp to open
          the story.
        </p>

        {/* One line of stamps running past. It is printed twice so the loop
            has no gap; the copy is hidden from screen readers and the
            keyboard. Hovering pauses it. */}
        <div className="stamp-belt">
          <div className="stamp-track">
            {COPIES.map((copy) =>
              memoirs.map((memoir, index) => (
                <Link
                  key={`${copy}-${memoir.slug}`}
                  href={`/memoirs/${memoir.slug}`}
                  className={`stamp${index % 3 === 0 ? " stamp-press" : ""}${copy ? " stamp-copy" : ""}`}
                  style={{
                    "--tilt": `${TILTS[index % TILTS.length]}deg`,
                    // Negative delays so the stamps move out of step
                    "--float-delay": `${-index * 0.45}s`,
                    "--sheen-delay": `${-index * 0.7}s`,
                    "--press-delay": `${-index * 1.9}s`,
                  }}
                  aria-hidden={copy ? "true" : undefined}
                  tabIndex={copy ? -1 : undefined}
                >
                  <span className="stamp-top">ARRIVAL</span>
                  <span className="stamp-name">{memoir.country}</span>
                  <span className="stamp-detail">{stampDetail(memoir) || "✦"}</span>
                </Link>
              ))
            )}
          </div>
        </div>

        <Link href="/memoirs" className="inspire-link">
          Journey Through the Pages →
        </Link>
      </div>
    </section>
  );
}

export default MemoirsPromo;
