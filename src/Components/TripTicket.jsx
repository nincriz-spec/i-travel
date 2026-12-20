import { findTripCost, costsFor, sumAmounts, formatMoney } from "../data/tripCosts.js";

// The trip at a glance, printed like a ticket under the cover photo.
function TripTicket({ memoir }) {
  const timeNeeded = memoir.facts?.find((fact) => fact.label === "Time needed")?.value;
  const trip = findTripCost(memoir.slug);
  const spent = trip
    ? sumAmounts(costsFor(trip, memoir.slug).flatMap((group) => group.items))
    : null;

  const fields = [
    memoir.cities?.length > 0 && { label: "Cities", value: memoir.cities.join(" · ") },
    timeNeeded && { label: "Time needed", value: timeNeeded },
    spent !== null && {
      label: "What it cost me",
      value: <a href="#trip-cost">{formatMoney(spent, trip.currency)}</a>,
    },
    { label: "Photos", value: memoir.slides.length },
  ].filter(Boolean);

  return (
    <dl className="trip-ticket">
      {fields.map((field) => (
        <div key={field.label}>
          <dt>{field.label}</dt>
          <dd>{field.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default TripTicket;
