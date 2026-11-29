import { useRef, useState } from "react";
import { Link } from "wouter";
import { findMemoir } from "../data/memoirs.js";
import { buildKlookLink, buildKkdayLink } from "../affiliate.js";
import NotFoundPage from "./NotFoundPage.jsx";

// /memoirs/:slug, for example /memoirs/malaysia
function MemoirPage({ params }) {
  const memoir = findMemoir(params.slug);
  const slider = useRef(null);
  const [current, setCurrent] = useState(0);

  if (!memoir) return <NotFoundPage />;

  const { slides, cities } = memoir;

  // Scroll the slider to a slide (buttons and dots).
  function goToSlide(index) {
    const next = (index + slides.length) % slides.length;
    slider.current?.scrollTo({
      left: next * slider.current.clientWidth,
      behavior: "smooth",
    });
  }

  // Keep the dots in sync when the user swipes.
  function handleScroll() {
    const box = slider.current;
    if (box) setCurrent(Math.round(box.scrollLeft / box.clientWidth));
  }

  // Partner buttons: one box per place in the story.
  const partners = cities.map((city) => ({
    heading: city,
    rows: [
      {
        label: "Things to do",
        links: [
          { partner: "Klook", url: buildKlookLink(city, "Activities") },
          { partner: "KKday", url: buildKkdayLink(city) },
        ],
      },
      {
        label: "Hotels",
        links: [
          {
            partner: "Klook",
            url: buildKlookLink(memoir.hotelAreas?.[city] || city, "Hotels"),
          },
        ],
      },
    ],
  }));

  return (
    <article className="memoir-page">
      <header className="memoir-hero">
        <img
          src={memoir.cover}
          alt={memoir.title}
          style={{ objectPosition: memoir.coverPosition }}
        />
        <div className="memoir-hero-overlay" />

        <div className="memoir-hero-content">
          <Link href="/memoirs" className="memoir-back">
            ← Travel Memoirs
          </Link>
          <p className="eyebrow">{memoir.region || memoir.country}</p>
          <h1>{memoir.title}</h1>
        </div>
      </header>

      <p className="memoir-intro">{memoir.intro}</p>

      <section className="memoir-slides" aria-label="Photo story">
        <div className="memoir-slider" ref={slider} onScroll={handleScroll}>
          {slides.map((slide) => (
            <figure className="memoir-slide" key={slide.image}>
              <img src={slide.image} alt={slide.place} loading="lazy" />
              <figcaption>
                <p className="eyebrow">{slide.place}</p>
                <p>{slide.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        {slides.length > 1 && (
          <div className="memoir-slider-controls">
            <button
              type="button"
              aria-label="Previous photo"
              onClick={() => goToSlide(current - 1)}
            >
              ←
            </button>

            <div className="memoir-dots">
              {slides.map((slide, index) => (
                <button
                  key={slide.image}
                  type="button"
                  className={index === current ? "active" : ""}
                  aria-label={`Photo ${index + 1}`}
                  onClick={() => goToSlide(index)}
                />
              ))}
            </div>

            <button
              type="button"
              aria-label="Next photo"
              onClick={() => goToSlide(current + 1)}
            >
              →
            </button>
          </div>
        )}
      </section>

      <section className="memoir-guide">
        <div>
          <p className="eyebrow">QUICK GUIDE</p>
          <h2>Good to know</h2>

          <dl className="memoir-facts">
            {memoir.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <p className="eyebrow">MY TIPS</p>
          <h2>Before you go</h2>

          <ul className="memoir-tips">
            {memoir.tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="memoir-plan">
        <p className="eyebrow">PLAN YOUR OWN TRIP</p>
        <h2>Your turn to go</h2>

        <div className="memoir-plan-grid">
          {partners.map((group) => (
            <div className="compare-panel" key={group.heading}>
              <p className="compare-heading">{group.heading}</p>

              {group.rows.map((row) => (
                <div className="memoir-plan-row" key={row.label}>
                  <span className="memoir-plan-label">{row.label}:</span>

                  <div className="compare-buttons">
                    {row.links.map((link) => (
                      <a
                        key={link.partner}
                        className="compare-button"
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer sponsored"
                      >
                        <span>{link.partner}</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}

export default MemoirPage;
