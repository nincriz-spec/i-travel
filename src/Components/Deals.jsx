function Deals({
  deals,
  selectDeal,
  loggedInUser,
  openAccount,
}) {
  return (
    <section
      className="content-section deals-section"
      id="deals-rewards"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">A LITTLE SOMETHING FOR YOUR JOURNEY</p>
          <h2>Discover your next great escape</h2>
          <p>
            Explore travel inspiration and offers for your next
            adventure.
          </p>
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

      <section className="rewards-banner">
        <div className="rewards-content">
          <p className="eyebrow">THE I TRAVEL REWARDS CLUB</p>
          <h2>Travel more. Earn more. Experience more.</h2>
          <p>
            Make every eligible journey count. Discover how to collect
            points, unlock member benefits and redeem rewards for your
            future adventures.
          </p>

          {loggedInUser ? (
            <div className="rewards-balance">
              <span>YOUR REWARDS BALANCE</span>
              <strong>0 points</strong>
              <small>
                Your rewards balance will appear here when the rewards
                program is connected.
              </small>
            </div>
          ) : (
            <button
              className="hero-button"
              type="button"
              onClick={() => openAccount("Sign up")}
            >
              Join I TRAVEL Rewards
            </button>
          )}

          <p className="rewards-note">
            Points, earning rules and redemption options will be
            activated when the rewards system is connected.
          </p>
        </div>
      </section>
    </section>
  );
}

export default Deals;