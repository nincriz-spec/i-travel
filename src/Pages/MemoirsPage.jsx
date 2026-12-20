import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { memoirs, comingSoon } from "../data/memoirs.js";
import { tripCosts } from "../data/tripCosts.js";

// /memoirs: a postcard for every country I have written about,
// each with a gold arrival stamp, and tabs to filter by area.
// Every few seconds two postcards glide across and swap places.
const AREAS = ["All", ...new Set(memoirs.map((memoir) => memoir.area).filter(Boolean))];
const photoCount = memoirs.reduce((total, memoir) => total + memoir.slides.length, 0);
const SWAP_MS = 4500;
const GLIDE_MS = 900;

// Two different random positions out of `count`.
function twoPlaces(count) {
  const first = Math.floor(Math.random() * count);
  const second = (first + 1 + Math.floor(Math.random() * (count - 1))) % count;
  return [first, second];
}

function MemoirsPage() {
  const [area, setArea] = useState("All");
  const [order, setOrder] = useState(memoirs);
  const [paused, setPaused] = useState(false);
  const cards = useRef(new Map());
  const before = useRef(null);
  const shown = area === "All" ? order : order.filter((memoir) => memoir.area === area);
  const shownCount = shown.length;

  // Remember where every card is, then swap two of the cards on screen.
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || shownCount < 2 || reduceMotion) return;

    const timer = setInterval(() => {
      if (document.hidden) return;
      before.current = new Map(
        [...cards.current].map(([slug, card]) => [slug, card.getBoundingClientRect()])
      );
      setOrder((current) => {
        const visible = current.filter((memoir) => area === "All" || memoir.area === area);
        const [a, b] = twoPlaces(visible.length).map((place) => current.indexOf(visible[place]));
        const next = [...current];
        [next[a], next[b]] = [next[b], next[a]];
        return next;
      });
    }, SWAP_MS);

    return () => clearInterval(timer);
  }, [paused, shownCount, area]);

  // After a swap, start each moved card at its old spot and let it glide
  // to the new one.
  useLayoutEffect(() => {
    const old = before.current;
    before.current = null;
    if (!old) return;

    cards.current.forEach((card, slug) => {
      const from = old.get(slug);
      if (!from) return;
      const to = card.getBoundingClientRect();
      const dx = from.left - to.left;
      const dy = from.top - to.top;
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
      // Moving cards glide above the others
      card.style.zIndex = "5";
      const glide = card.animate([{ translate: `${dx}px ${dy}px` }, { translate: "0 0" }], {
        duration: GLIDE_MS,
        easing: "cubic-bezier(0.5, 0, 0.2, 1)",
      });
      glide.onfinish = glide.oncancel = () => {
        card.style.zIndex = "";
      };
    });
  }, [order]);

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
          <p className="memoirs-tally">
            {memoirs.length} countries · {photoCount} photographs · {tripCosts.length} trip budgets
          </p>
        </div>
      </div>

      <div className="memoir-areas" role="group" aria-label="Filter by area">
        {AREAS.map((name) => (
          <button
            key={name}
            type="button"
            className={name === area ? "active" : ""}
            aria-pressed={name === area}
            onClick={() => setArea(name)}
          >
            {name}
          </button>
        ))}
      </div>

      <div
        className="postcard-list memoir-postcards"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        {shown.map((memoir) => (
          <Link
            key={memoir.slug}
            href={`/memoirs/${memoir.slug}`}
            className="postcard"
            ref={(card) => {
              if (card) cards.current.set(memoir.slug, card);
              else cards.current.delete(memoir.slug);
            }}
          >
            <span className="postcard-photo">
              <img
                src={memoir.cover}
                alt={memoir.title}
                loading="lazy"
                style={memoir.coverPosition ? { objectPosition: memoir.coverPosition } : undefined}
              />
            </span>

            <span className="memoir-postmark" aria-hidden="true">
              <small>ARRIVAL</small>
              <b>{memoir.country}</b>
            </span>

            <span className="memoir-story-number">
              STORY NO. {String(memoirs.indexOf(memoir) + 1).padStart(2, "0")}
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
