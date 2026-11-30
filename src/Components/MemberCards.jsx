// Two small cards at the bottom of the home page: My Trips and Rewards.
function MemberCards({ loggedInUser, openTrips, openRewards, openAccount }) {
  return (
    <section className="member-cards">
      <article className="member-card">
        <p className="eyebrow">MY TRIPS</p>
        <h3>Keep your plans together</h3>
        <p>Trips you compare here are saved for you, ready when you are.</p>
        <button className="search-button" type="button" onClick={openTrips}>
          View My Trips
        </button>
      </article>

      <article className="member-card">
        <p className="eyebrow">REWARDS</p>
        <h3>Earn points as you travel</h3>
        <p>Member points and rewards are coming soon.</p>
        {loggedInUser ? (
          <button className="search-button" type="button" onClick={openRewards}>
            View My Rewards
          </button>
        ) : (
          <button
            className="search-button"
            type="button"
            onClick={() => openAccount("Sign up")}
          >
            Join for free
          </button>
        )}
      </article>
    </section>
  );
}

export default MemberCards;
