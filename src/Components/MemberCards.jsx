import { useEffect, useState } from "react";
import { supabase } from "../supabase";

// "For members" at the bottom of the home page: My Trips and Rewards.
function MemberCards({ loggedInUser, openTrips, openRewards, openAccount }) {
  // How many of the 34 welcome bonuses are still available.
  const [spotsLeft, setSpotsLeft] = useState(null);

  useEffect(() => {
    supabase
      .rpc("welcome_bonus_left")
      .then(({ data, error }) => {
        if (!error && typeof data === "number") setSpotsLeft(data);
      })
      .catch(() => {});
  }, []);

  const rewardsText =
    spotsLeft > 0
      ? `Our first 34 members get 1,000 welcome points (₱100). Only ${spotsLeft} ${spotsLeft === 1 ? "spot" : "spots"} left!`
      : "Earn points when you book through iTravel. 1,000 points = ₱100.";

  return (
    <section className="member-section">
      <div className="member-heading reveal">
        <p className="eyebrow">FOR MEMBERS</p>
        <h2>
          More than a trip,
          <br />a journey that rewards you.
        </h2>
      </div>

      <div className="member-cards">
        <article className="member-card reveal">
          <p className="eyebrow">MY TRIPS</p>
          <h3>Keep your plans together</h3>
          <p>Trips you compare here are saved for you, ready when you are.</p>
          <button className="search-button" type="button" onClick={openTrips}>
            View My Trips
          </button>
        </article>

        <article className="member-card reveal">
          <p className="eyebrow">REWARDS</p>
          <h3>Earn points as you travel</h3>
          <p>{rewardsText}</p>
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
      </div>
    </section>
  );
}

export default MemberCards;
