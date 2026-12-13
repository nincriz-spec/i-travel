import { Link } from "wouter";
import { findTripCost } from "../data/tripCosts.js";
import { findMemoir } from "../data/memoirs.js";
import { buildKlookLink, buildEsimLink, buildTiqetsLink } from "../affiliate.js";

// "What it cost": this country's real costs, plus the trip's flights.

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

// Only this page's costs: groups and items for this memoir, plus shared ones.
function costsFor(trip, slug) {
  const showsHere = (part) => !part.memoirs || part.memoirs.includes(slug);
  return trip.groups
    .filter(showsHere)
    .map((group) => ({ ...group, items: group.items.filter(showsHere) }))
    .filter((group) => group.items.length > 0);
}

function TripCost({ memoir }) {
  const trip = findTripCost(memoir.slug);
  if (!trip) return null;

  const groups = costsFor(trip, memoir.slug);
  const items = groups.flatMap((group) => group.items);
  const total = sum(items);
  const withoutExtras = sum(items.filter((item) => !item.extra));
  const wholeTrip = sum(trip.groups.flatMap((group) => group.items));
  const multiStop = trip.memoirs.length > 1;
  const otherStops = trip.memoirs
    .filter((slug) => slug !== memoir.slug)
    .map(findMemoir)
    .filter(Boolean);

  return (
    <section className="trip-cost">
      <p className="eyebrow">WHAT IT COST</p>
      <h2>What {memoir.country} cost me</h2>
      <p className="trip-cost-intro">
        {multiStop && `${memoir.country} was part of my ${trip.title} trip, so the flights are shared. `}
        {trip.note} Prices in {trip.currency}.
      </p>

      <div className={`trip-cost-totals${withoutExtras < total ? "" : " trip-cost-single"}`}>
        <div>
          <b>{money(total, trip.currency)}</b>
          <span>Everything I spent{multiStop ? `, including the flights` : ""}</span>
        </div>
        {withoutExtras < total && (
          <div className="trip-cost-main">
            <b>{money(withoutExtras, trip.currency)}</b>
            <span>Without shopping and excess baggage</span>
          </div>
        )}
      </div>

      <div className="trip-cost-groups">
        {groups.map((group) => {
          const here = Boolean(group.memoirs);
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

              {group.book && (!group.book.memoirs || group.book.memoirs.includes(memoir.slug)) && (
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

      {multiStop && (
        <p className="trip-cost-stops">
          The whole {trip.title} trip cost {money(wholeTrip, trip.currency)}. Other stops:{" "}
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
