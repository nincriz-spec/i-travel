import { useLocation } from "wouter";
import useRewards from "../hooks/useRewards.js";

function RewardsPointsPage() {
  const { rewardsPoints, rewardsLoading, message } = useRewards();
  const [, navigate] = useLocation();

  return (
    <section className="welcome-section account-page">
      <p className="eyebrow">YOUR ACCOUNT</p>
      <h2>Rewards Points</h2>
      <p>Earn points on your travels and enjoy exclusive member benefits.</p>

      <div className="account-form profile-form">
        <div className="profile-rewards-summary">
          <p className="eyebrow">YOUR BALANCE</p>
          <h3>
            {rewardsLoading
              ? "Loading..."
              : `${rewardsPoints.toLocaleString()} points`}
          </h3>
          <p>
            Points will be added to your account automatically after
            completed bookings.
          </p>
        </div>

        <div className="profile-rewards-summary">
          <p className="eyebrow">HOW TO EARN</p>
          <p>1. Book hotels, flights, activities and package tours.</p>
          <p>2. Complete your trip to receive your points.</p>
          <p>3. Redeem points for discounts on future bookings.</p>
        </div>

        <button className="login-link" type="button" onClick={() => navigate("/")}>
          Back to Home
        </button>
      </div>

      {message && (
        <p className="status-message" role="status">
          {message}
        </p>
      )}
    </section>
  );
}

export default RewardsPointsPage;
