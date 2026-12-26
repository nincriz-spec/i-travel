import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { findMemoir } from "../data/memoirs.js";
import {
  buildKlookLink,
  buildKkdayLink,
  buildTiqetsLink,
  buildEsimLink,
  buildKkdayEsimLink,
  partnerHomeLinks,
} from "../affiliate.js";
import NotFoundPage from "./NotFoundPage.jsx";
import BeyondHighlights from "../Components/BeyondHighlights.jsx";
import TripCost from "../Components/TripCost.jsx";
import TripTicket from "../Components/TripTicket.jsx";
import NextStop from "../Components/NextStop.jsx";
import ReadingLine from "../Components/ReadingLine.jsx";
import LineIcon from "../Components/LineIcon.jsx";

const SLIDE_MS = 5000;

// /memoirs/:slug, for example /memoirs/malaysia
function MemoirPage({ params }) {
  const memoir = findMemoir(params.slug);
  const slider = useRef(null);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const slideCount = memoir?.slides.length || 0;

  // A new story (for example from "Next stop") starts at its first photo.
  useEffect(() => {
    slider.current?.scrollTo({ left: 0 });
    setCurrent(0);
  }, [params.slug]);

  // Slide to the next photo every few seconds while the slider is on
  // screen. It pauses while someone points at it, touches it or uses its
  // buttons, and stays still for visitors who prefer reduced motion.
  useEffect(() => {
    const box = slider.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!box || paused || slideCount < 2 || reduceMotion) return;

    let onScreen = false;
    const watcher = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
    });
    watcher.observe(box);

    const timer = setInterval(() => {
      if (!onScreen || document.hidden) return;
      const next = (Math.round(box.scrollLeft / box.clientWidth) + 1) % slideCount;
      box.scrollTo({ left: next * box.clientWidth, behavior: "smooth" });
    }, SLIDE_MS);

    return () => {
      clearInterval(timer);
      watcher.disconnect();
    };
  }, [paused, slideCount, params.slug]);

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

  // Partner cards. Klook and Tiqets search the whole country;
  // KKday and hotels use the main place.
  const mainPlace = cities?.[0] || memoir.country;
  const hotelPlace = memoir.hotelAreas?.[mainPlace] || mainPlace;

  const partners = [
    {
      title: "Things to do",
      icon: "ticket",
      text: `Tours, tickets and day trips in ${memoir.country}.`,
      links: [
        { partner: "Klook", url: buildKlookLink(memoir.country, "Activities") },
        { partner: "KKday", url: buildKkdayLink(mainPlace) },
        { partner: "Tiqets", url: buildTiqetsLink(memoir.country) },
      ],
    },
    {
      title: "Hotels",
      icon: "hotel",
      text: `Places to stay in ${memoir.country}.`,
      links: [{ partner: "Klook", url: buildKlookLink(hotelPlace, "Hotels") }],
    },
    {
      title: "Stay connected",
      icon: "signal",
      text: "An eSIM gives you data the moment you land, with no SIM shop queue.",
      links: [
        { partner: "Airalo eSIM", url: buildEsimLink(memoir.slug) },
        { partner: "KKday eSIM", url: buildKkdayEsimLink(memoir.country) },
      ],
    },
    {
      title: "Getting around",
      icon: "car",
      text: "A driver waiting at arrivals, or a car for day trips.",
      links: [
        { partner: "Airport transfer", url: partnerHomeLinks.gettransfer },
        { partner: "Car rental", url: partnerHomeLinks.economybookings },
      ],
    },
  ];

  return (
    <article className="memoir-page">
      <ReadingLine />

      {/* Cover: on computers the whole photo sits in a frame beside the
          title, over a blurred copy of it; on phones it fills the screen. */}
      <header className="memoir-hero">
        <img className="memoir-hero-backdrop" src={memoir.cover} alt="" aria-hidden="true" />

        <div className="memoir-hero-inner">
          <div className="memoir-hero-content">
            <Link href="/memoirs" className="memoir-back">
              ← Travel Memoirs
            </Link>
            <p className="eyebrow">{memoir.region || memoir.country}</p>
            <h1>{memoir.title}</h1>
            {cities?.length > 0 && <p className="memoir-hero-cities">{cities.join(" · ")}</p>}
          </div>

          <div className="memoir-hero-photo">
            <img
              src={memoir.cover}
              alt={memoir.title}
              style={{ objectPosition: memoir.coverPosition }}
            />
          </div>
        </div>
      </header>

      <TripTicket memoir={memoir} />

      <p className="memoir-intro">{memoir.intro}</p>

      <section
        className="memoir-slides"
        aria-label="Photo story"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
      >
        <div className="memoir-slider" ref={slider} onScroll={handleScroll}>
          {slides.map((slide, index) => (
            <figure className="memoir-slide" key={slide.image}>
              {/* Soft, blurred copy of the photo behind the postcard */}
              <img className="memoir-slide-backdrop" src={slide.image} alt="" aria-hidden="true" loading="lazy" />

              <div className={`memoir-polaroid${slide.wide ? " memoir-polaroid-wide" : ""}`}>
                <img src={slide.image} alt={slide.place} loading="lazy" />
                <span>{slide.place}</span>
              </div>

              <figcaption>
                <p className="memoir-slide-count">
                  <b>{String(index + 1).padStart(2, "0")}</b>
                  <span>/ {String(slides.length).padStart(2, "0")}</span>
                </p>
                <p className="eyebrow">{slide.place}</p>
                <p className="memoir-slide-caption">{slide.caption}</p>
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

            <p className="memoir-slide-counter" aria-hidden="true">
              {current + 1} / {slides.length}
            </p>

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

      <TripCost memoir={memoir} />

      <BeyondHighlights memoir={memoir} />

      <section className="memoir-plan">
        <p className="eyebrow">PLAN YOUR OWN TRIP</p>
        <h2>Your turn to go</h2>

        <div className="memoir-plan-grid">
          {partners.map((group) => (
            <div className="memoir-plan-card" key={group.title}>
              <span className="memoir-plan-icon">
                <LineIcon name={group.icon} />
              </span>
              <h3>{group.title}</h3>
              <p>{group.text}</p>

              <div className="compare-buttons">
                {group.links.map((link) => (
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
      </section>

      <NextStop memoir={memoir} />
    </article>
  );
}

export default MemoirPage;
