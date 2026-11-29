function Deals({
  deals,
  selectDeal,
  loggedInUser,
  openAccount,
  openRewards,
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
            <button
              className="hero-button"
              type="button"
              onClick={openRewards}
            >
              VIEW MY REWARDS
            </button>
          ) : (
            <button
              className="hero-button"
              type="button"
              onClick={() => openAccount("Sign up")}
            >
              JOIN NOW
            </button>
          )}

          <p className="rewards-note">
             Member points and rewards are coming soon.
          </p>
        </div>
      </section>
    </section>
  );
}

export default Deals;