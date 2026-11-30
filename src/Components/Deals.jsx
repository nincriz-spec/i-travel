// Deal cards: each one switches the search tab and scrolls up to the search box.
function Deals({ deals, selectDeal }) {
  return (
    <section className="content-section deals-section" id="deals-rewards">
      <div className="section-heading">
        <div>
          <p className="eyebrow">TRAVEL DEALS</p>
          <h2>Find a good deal</h2>
          <p>Hotels, flights and experiences from trusted travel partners.</p>
        </div>
      </div>

      <div className="deals-grid">
        {deals.map((deal) => (
          <article className="deal-card" key={deal.category}>
            <img src={deal.image} alt={deal.title} loading="lazy" />

            <div className="deal-card-content">
              <p className="eyebrow">{deal.category}</p>
              <h3>{deal.title}</h3>
              <p>{deal.description}</p>

              <button
                type="button"
                className="text-button"
                onClick={() => selectDeal(deal.tab)}
              >
                {deal.button} →
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Deals;
