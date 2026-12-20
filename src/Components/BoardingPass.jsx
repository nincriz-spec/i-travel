import { memoirs } from "../data/memoirs.js";
import { tripCosts } from "../data/tripCosts.js";

// "The iTravel way", printed as a boarding pass. The numbers are counted
// from the site's own content, so they stay true as it grows.
const FIELDS = [
  { label: "Destinations", value: memoirs.length },
  {
    label: "Photographs",
    value: memoirs.reduce((total, memoir) => total + (memoir.slides?.length || 0), 0),
  },
  { label: "Trip budgets", value: tripCosts.length },
];

function BoardingPass() {
  return (
    <section className="pass-section">
      <p className="eyebrow">THE ITRAVEL WAY</p>

      <article className="pass reveal" aria-label="The iTravel way">
        <div className="pass-main">
          <div className="pass-top">
            <span>BOARDING PASS · ITRAVEL</span>
            <span>CLASS · REAL JOURNEYS</span>
          </div>

          <div className="pass-route">
            <div>
              <span className="pass-label">FROM</span>
              <strong>Wherever you are</strong>
            </div>
            <span className="pass-plane" aria-hidden="true">
              <span />✈<span />
            </span>
            <div>
              <span className="pass-label">TO</span>
              <strong className="pass-to">Your next chapter</strong>
            </div>
          </div>

          <p className="pass-promise">
            Honest travel costs, personal stories and trusted partners, so planning your next
            escape feels as good as the trip itself.
          </p>

          <dl className="pass-fields">
            {FIELDS.map((field) => (
              <div key={field.label}>
                <dt>{field.label}</dt>
                <dd>{String(field.value).padStart(2, "0")}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="pass-stub">
          <div>
            <span className="pass-label">PASSENGER</span>
            <strong>You</strong>
          </div>
          <div>
            <span className="pass-label">SEAT</span>
            <strong>Window</strong>
          </div>
          <div>
            <span className="pass-label">GATE</span>
            <strong>Always open</strong>
          </div>
          <span className="pass-barcode" aria-hidden="true" />
        </div>
      </article>
    </section>
  );
}

export default BoardingPass;
