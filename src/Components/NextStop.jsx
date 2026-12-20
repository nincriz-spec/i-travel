import { Link } from "wouter";
import { memoirs } from "../data/memoirs.js";

// "Next stop": a boarding-pass style link to the next story,
// so readers can keep travelling through the memoirs.
function NextStop({ memoir }) {
  const index = memoirs.findIndex((item) => item.slug === memoir.slug);
  const next = memoirs[(index + 1) % memoirs.length];
  if (!next || next.slug === memoir.slug) return null;

  const number = String(memoirs.indexOf(next) + 1).padStart(2, "0");

  return (
    <section className="next-stop-section">
      <Link href={`/memoirs/${next.slug}`} className="next-stop reveal">
        <span className="next-stop-photo">
          <img
            src={next.cover}
            alt=""
            loading="lazy"
            style={next.coverPosition ? { objectPosition: next.coverPosition } : undefined}
          />
        </span>

        <span className="next-stop-body">
          <span className="next-stop-label">NEXT STOP · STORY NO. {number}</span>
          <span className="next-stop-country">{next.country}</span>
          <span className="next-stop-title">{next.title}</span>
        </span>

        <span className="next-stop-stub" aria-hidden="true">
          ✈
        </span>
      </Link>
    </section>
  );
}

export default NextStop;
