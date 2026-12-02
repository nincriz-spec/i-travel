import { Link } from "wouter";
import { findTripCost } from "../data/tripCosts.js";
import { findMemoir } from "../data/memoirs.js";
import { buildKlookLink, buildEsimLink, buildTiqetsLink } from "../affiliate.js";

// "What it cost": the real budget of the trip this memoir was part of.
// The stop you're reading about opens first and is marked "You're here".

function sum(items) {
  return items.reduce((total, item) => total + item.amount, 0);
}

function money(amount, currency) {
  return `${currency} ${amount.toLocaleString("en-SG", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function bookLink(book) {
  if (book.esim) return buildEsimLink(book.esim);
  if (book.tiqets) return buildTiqetsLink(book.tiqets);
  return buildKlookLink(book.query, book.tab);
}

function TripCost({ memoir }) {
  const trip = findTripCost(memoir.slug);
  if (!trip) return null;

  const allItems = trip.groups.flatMap((group) => group.items);
  const total = sum(allItems);
  const withoutExtras = sum(allItems.filter((item) => !item.extra));
  const otherStops = trip.memoirs
    .filter((slug) => slug !== memoir.slug)
    .map(findMemoir)
    .filter(Boolean);

  return (
    <section className="trip-cost">
      <p className="eyebrow">WHAT IT COST</p>
      <h2>My {trip.title} trip budget</h2>
      <p className="trip-cost-intro">
        {trip.memoirs.length > 1 && `${memoir.country} was one stop of this trip. `}
        {trip.note} Prices in {trip.currency}.
      </p>

      <div className={`trip-cost-totals${withoutExtras < total ? "" : " trip-cost-single"}`}>
        <div>
          <b>{money(total, trip.currency)}</b>
          <span>Everything I spent</span>
        </div>
        {withoutExtras < total && (
          <div className="trip-cost-main">
            <b>{money(withoutExtras, trip.currency)}</b>
            <span>The trip itself, without shopping and excess baggage</span>
          </div>
        )}
      </div>

      <div className="trip-cost-groups">
        {trip.groups.map((group) => {
          const here = group.memoirs?.includes(memoir.slug);
          return (
            <details
              key={group.label}
              className={`trip-cost-group${here ? " trip-cost-here" : ""}`}
              open={here}
            >
              <summary>
                <span className="trip-cost-icon" aria-hidden="true">
                  {group.icon}
                </span>
                <span className="trip-cost-label">
                  {group.label}
                  {here && <em>You&apos;re here</em>}
                </span>
                <b>{money(sum(group.items), trip.currency)}</b>
              </summary>

              <ul>
                {group.stay && <li className="trip-cost-stay">🏡 {group.stay}</li>}
                {group.items.map((item) => (
                  <li key={item.label} className={item.extra ? "trip-cost-extra" : ""}>
                    <span>{item.label}</span>
                    <span>{money(item.amount, trip.currency)}</span>
                  </li>
                ))}
              </ul>

              {group.book && (
                <a
                  className="trip-cost-book"
                  href={bookLink(group.book)}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                >
                  {group.book.label} ↗
                </a>
              )}
            </details>
          );
        })}
      </div>

      {otherStops.length > 0 && (
        <p className="trip-cost-stops">
          Other stops on this trip:{" "}
          {otherStops.map((stop, index) => (
            <span key={stop.slug}>
              {index > 0 && " · "}
              <Link href={`/memoirs/${stop.slug}`}>{stop.country}</Link>
            </span>
          ))}
        </p>
      )}
    </section>
  );
}

export default TripCost;
