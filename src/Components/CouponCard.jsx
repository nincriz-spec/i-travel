import { useState } from "react";
import { PARTNER_NAMES } from "../affiliate.js";

// One redeemed coupon on the Rewards page. While it's waiting, the member
// can send their booking and payout details, or cancel it.

const STATUS = {
  waiting: "Waiting for your booking",
  submitted: "Checking your booking",
  approved: "Approved · payout on the way",
  paid: "Paid",
  cancelled: "Cancelled · points returned",
  expired: "Expired · points returned",
};

const PAYOUT_LABELS = {
  gcash: "GCash",
  maya: "Maya",
  klook_gift_card: "Klook gift card",
};

function formatDate(isoDate) {
  return new Date(isoDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function CouponCard({ coupon, busy, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    partner: "klook",
    bookingRef: "",
    amount: "",
    method: "gcash",
    details: "",
  });

  const isWaiting = coupon.status === "waiting";
  const detailsLabel =
    form.method === "klook_gift_card" ? "EMAIL FOR THE GIFT CARD" : "MOBILE NUMBER";

  function update(field) {
    return (event) => setForm({ ...form, [field]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit(coupon.coupon, form);
  }

  return (
    <div className={`coupon-card coupon-${coupon.status}`}>
      <div className="coupon-top">
        <div>
          <p className="coupon-code">{coupon.coupon}</p>
          <p className="coupon-status">{STATUS[coupon.status]}</p>
        </div>
        <b>₱{coupon.peso_value}</b>
      </div>

      {coupon.status === "submitted" && (
        <p className="coupon-note">
          {PARTNER_NAMES[coupon.booking_partner]} booking{" "}
          {coupon.booking_ref} · payout by {PAYOUT_LABELS[coupon.payout_method]}
        </p>
      )}

      {isWaiting && (
        <>
          <p className="coupon-note">
            Use by {formatDate(coupon.expires_at)}. Book through iTravel first,
            then fill this in.
          </p>

          <form className="coupon-form" onSubmit={handleSubmit}>
            <label className="field">
              <span>BOOKED ON</span>
              <select value={form.partner} onChange={update("partner")}>
                {Object.entries(PARTNER_NAMES).map(([value, name]) => (
                  <option key={value} value={value}>
                    {name}
                  </option>
                ))}
              </select>
            </label>

            <label className="field">
              <span>BOOKING ID</span>
              <input
                value={form.bookingRef}
                onChange={update("bookingRef")}
                placeholder="From your confirmation email"
                maxLength={60}
                required
              />
            </label>

            <label className="field">
              <span>AMOUNT PAID (₱)</span>
              <input
                type="number"
                inputMode="decimal"
                min="2000"
                step="1"
                value={form.amount}
                onChange={update("amount")}
                placeholder="2000"
                required
              />
            </label>

            <label className="field">
              <span>SEND MY ₱100 BY</span>
              <select value={form.method} onChange={update("method")}>
                <option value="gcash">GCash</option>
                <option value="maya">Maya</option>
                <option value="klook_gift_card">Klook gift card (email)</option>
              </select>
            </label>

            <label className="field coupon-wide">
              <span>{detailsLabel}</span>
              <input
                type={form.method === "klook_gift_card" ? "email" : "tel"}
                value={form.details}
                onChange={update("details")}
                placeholder={
                  form.method === "klook_gift_card" ? "you@example.com" : "09XX XXX XXXX"
                }
                maxLength={120}
                required
              />
            </label>

            <div className="coupon-actions coupon-wide">
              <button className="search-button" type="submit" disabled={busy}>
                Send my booking
              </button>
              <button
                className="text-button coupon-cancel"
                type="button"
                disabled={busy}
                onClick={() => onCancel(coupon.coupon)}
              >
                Cancel coupon
              </button>
            </div>
          </form>
        </>
      )}
    </div>
  );
}

export default CouponCard;
