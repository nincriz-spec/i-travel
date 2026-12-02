import { Link, useLocation } from "wouter";
import useRewards, { PESO_PER_POINT } from "../hooks/useRewards.js";
import useRedemptions from "../hooks/useRedemptions.js";
import CouponCard from "../Components/CouponCard.jsx";
import InviteFriends from "../Components/InviteFriends.jsx";

const REDEEM_POINTS = 1000;

const STATUS_LABELS = {
  confirmed: "Added",
  pending: "Pending",
  cancelled: "Cancelled",
};

function formatDate(isoDate) {
  return new Date(isoDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function RewardsPointsPage() {
  const {
    entries,
    rewardsPoints,
    pendingPoints,
    rewardsLoading,
    message,
    reloadRewards,
  } = useRewards();
  const { coupons, busy, couponMessage, redeem, submitCoupon, cancelCoupon } =
    useRedemptions(reloadRewards);
  const [, navigate] = useLocation();

  const pesoValue = Math.floor(rewardsPoints * PESO_PER_POINT);
  const openCoupon = coupons.some((coupon) =>
    ["waiting", "submitted", "approved"].includes(coupon.status)
  );
  const canRedeem = rewardsPoints >= REDEEM_POINTS && !openCoupon;
  const pointsNeeded = Math.max(0, REDEEM_POINTS - rewardsPoints);

  return (
    <section className="welcome-section account-page">
      <p className="eyebrow">YOUR ACCOUNT</p>
      <h2>Rewards Points</h2>
      <p>Earn points when you book through iTravel.</p>

      <div className="account-form profile-form">
        <div className="profile-rewards-summary rewards-balance-card">
          <p className="eyebrow">YOUR BALANCE</p>
          <h3>
            {rewardsLoading
              ? "Loading..."
              : `${rewardsPoints.toLocaleString()} points`}
          </h3>
          {!rewardsLoading && (
            <p>
              Worth ₱{pesoValue.toLocaleString()}
              {pendingPoints > 0 &&
                ` · ${pendingPoints.toLocaleString()} points pending`}
            </p>
          )}

          {!rewardsLoading && (
            <>
              <button
                className="search-button redeem-button"
                type="button"
                disabled={!canRedeem || busy}
                onClick={redeem}
              >
                Redeem 1,000 points for ₱100
              </button>
              {!canRedeem && (
                <p className="redeem-hint">
                  {openCoupon
                    ? "You have a coupon in progress below."
                    : `Collect ${pointsNeeded.toLocaleString()} more points to redeem.`}
                </p>
              )}
            </>
          )}

          {couponMessage && (
            <p className="redeem-message" role="status">
              {couponMessage}
            </p>
          )}
        </div>

        {coupons.length > 0 && (
          <div className="profile-rewards-summary">
            <p className="eyebrow">YOUR COUPONS</p>
            {coupons.map((coupon) => (
              <CouponCard
                key={coupon.id}
                coupon={coupon}
                busy={busy}
                onSubmit={submitCoupon}
                onCancel={cancelCoupon}
              />
            ))}
          </div>
        )}

        <InviteFriends />

        <div className="profile-rewards-summary rewards-steps">
          <p className="eyebrow">HOW TO REDEEM</p>
          <ol>
            <li>Collect at least 1,000 points (worth ₱100).</li>
            <li>Tap <b>Redeem</b> to get your coupon.</li>
            <li>
              Book something for ₱2,000 or more with one of our partners
              (Klook, KKday, Tiqets, Airalo, GetTransfer or EconomyBookings),
              opening them from iTravel.
            </li>
            <li>Send us your booking ID and how you want to be paid.</li>
            <li>
              Once the partner confirms your booking, we send ₱100 to your
              GCash or Maya, or as a Klook gift card.
            </li>
          </ol>
          <p>
            <Link href="/rewards-terms">Read the full Rewards terms</Link>
          </p>
        </div>

        <div className="profile-rewards-summary rewards-steps">
          <p className="eyebrow">HOW TO EARN</p>
          <ol>
            <li>
              Log in, then open Klook, KKday, Tiqets, Airalo, GetTransfer or
              EconomyBookings from iTravel and book.
            </li>
            <li>Your points show as pending while the booking is checked.</li>
            <li>Once the partner confirms the booking, the points are added.</li>
            <li>Invite friends with your link: ₱20 cash for each friend who joins.</li>
          </ol>
        </div>

        <div className="profile-rewards-summary">
          <p className="eyebrow">HISTORY</p>
          {!rewardsLoading && entries.length === 0 && (
            <p>No points yet. Book your next trip through iTravel to start earning.</p>
          )}
          <ul className="points-history">
            {entries.map((entry) => (
              <li key={entry.id} className={`points-row points-${entry.status}`}>
                <div>
                  <strong>{entry.description}</strong>
                  <span>
                    {formatDate(entry.created_at)} ·{" "}
                    {entry.points < 0 && entry.status === "confirmed"
                      ? "Used"
                      : STATUS_LABELS[entry.status]}
                  </span>
                </div>
                <b>
                  {entry.points > 0 ? "+" : ""}
                  {entry.points.toLocaleString()}
                </b>
              </li>
            ))}
          </ul>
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
