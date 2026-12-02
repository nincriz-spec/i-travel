import { useLocation } from "wouter";

// "Rewards terms" page, linked from the Rewards page and the footer.
// Edit the text below to change the rules shown to members.

const SECTIONS = [
  {
    heading: "Earning points",
    body: [
      "You earn points when you are logged in to iTravel, open one of our partners (Klook, KKday, Tiqets, Airalo, GetTransfer or EconomyBookings) from iTravel, and complete a booking. Flights on Kiwi.com don't earn points.",
      "Points show as pending until the partner confirms the booking. Each partner confirms at its own pace: Klook when the booking is completed, KKday and most others after your trip, which can take up to two months.",
      "Bookings that are cancelled or refunded don't earn points. If points were already added, they are removed.",
      "Some products don't earn points, for example items the partner doesn't pay us for. If in doubt, ask us before you book.",
    ],
  },
  {
    heading: "Welcome bonus",
    body: [
      "Our first 34 members with a confirmed email get 1,000 welcome points, once per person.",
      "Welcome points can only be used together with a qualifying booking, as described below. They can't be exchanged for cash on their own.",
    ],
  },
  {
    heading: "Inviting friends",
    body: [
      "Share your invite link from the Rewards page. Your friend gets 200 points (₱20) when they sign up with it within 7 days and confirm their email.",
      "You get ₱20 cash for each friend, unlocked once they have been a member for 7 days and have come back to iTravel at least a day after joining.",
      "You can cash out from ₱100 (5 friends) to GCash or Maya. We check each request and send the money within 7 days. One cash-out can be in progress at a time.",
      "Each friend can only be invited once, you can't invite yourself, and up to 20 friends a month earn you money. Fake, duplicate or self-made accounts don't count, and a cash-out with them can be rejected.",
      "Top Sharer of the month: the member who invites the most friends in a calendar month (Philippine time), with at least 10, wins ₱500 cash, sent to GCash or Maya within 30 days after the month ends.",
    ],
  },
  {
    heading: "Redeeming points",
    body: [
      "1,000 points can be redeemed for a ₱100 coupon. You can have one coupon in progress at a time.",
      "To use a coupon, book something worth ₱2,000 or more with one of our partners above, opening the partner from iTravel, then send us your booking ID on the Rewards page.",
      "Each coupon can be used for one booking. Coupons expire 90 days after you redeem them. If a coupon is cancelled or expires unused, your points are returned.",
      "We send ₱100 to your GCash or Maya, or as a Klook gift card by email, within 30 days after the partner confirms your booking.",
      "If the booking is cancelled or can't be confirmed, the coupon is cancelled and your points are returned.",
    ],
  },
  {
    heading: "Your details",
    body: [
      "We only ask for your mobile number or email when you redeem, and only use it to send your payout. Only you and iTravel can see it.",
    ],
  },
  {
    heading: "Fair use and changes",
    body: [
      "Points have no cash value except as described here and can't be transferred to another account.",
      "We may cancel points or coupons gained through fake accounts, fake bookings or other misuse.",
      "We may change or end the rewards program. If we do, we'll give members notice, and coupons already in progress will still be honoured.",
      "Questions? Contact us using the Contact Us link at the bottom of every page.",
    ],
  },
];

function RewardsTermsPage() {
  const [, navigate] = useLocation();

  return (
    <section className="welcome-section account-page info-page">
      <p className="eyebrow">ITRAVEL REWARDS</p>
      <h2>Rewards terms</h2>
      <p>How points, coupons and payouts work.</p>

      <div className="info-content">
        {SECTIONS.map((section) => (
          <div className="info-section" key={section.heading}>
            <h3>{section.heading}</h3>
            {section.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        ))}
      </div>

      <button className="login-link" type="button" onClick={() => navigate("/")}>
        Back to Home
      </button>
    </section>
  );
}

export default RewardsTermsPage;
