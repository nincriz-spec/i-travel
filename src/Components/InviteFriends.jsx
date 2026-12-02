import { useEffect, useState } from "react";
import { supabase } from "../supabase";
import { inviteLink } from "../referral.js";

// "Invite friends" card on the Rewards page: the member's own link,
// share buttons, invite money (₱20 per friend) and cashing it out.

const TOP_SHARER_GOAL = 10;
const MIN_CASH_OUT = 100;

function InviteFriends() {
  const [code, setCode] = useState("");
  const [stats, setStats] = useState(null);
  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState("");
  const [payout, setPayout] = useState({ method: "gcash", details: "" });
  const [busy, setBusy] = useState(false);

  async function loadStats() {
    const { data } = await supabase.rpc("my_referral_stats");
    if (data) setStats(data);
  }

  useEffect(() => {
    let active = true;

    Promise.all([supabase.rpc("my_referral_code"), supabase.rpc("my_referral_stats")]).then(
      ([codeResult, statsResult]) => {
        if (!active) return;
        if (codeResult.error) {
          setMessage("Your invite link couldn't load. Please refresh the page.");
          return;
        }
        setCode(codeResult.data);
        setStats(statsResult.data);
      }
    );

    return () => {
      active = false;
    };
  }, []);

  async function cashOut(event) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    const { data, error } = await supabase.rpc("request_invite_payout", {
      p_method: payout.method,
      p_details: payout.details,
    });
    setBusy(false);
    if (error) {
      setMessage(error.message.replace(/^.*?exception:\s*/i, ""));
      return;
    }
    setMessage(`Done! We'll send ₱${data} to your ${payout.method === "maya" ? "Maya" : "GCash"} within 7 days.`);
    setPayout({ method: "gcash", details: "" });
    loadStats();
  }

  const link = code ? inviteLink(code) : "";
  const shareText = "Join me on iTravel Memoirs: real travel stories, members-only promo codes and rewards. You get 200 bonus points when you sign up with my link:";

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setMessage("Copy didn't work. Press and hold the link to copy it.");
    }
  }

  async function shareLink() {
    if (navigator.share) {
      try {
        await navigator.share({ title: "iTravel Memoirs", text: shareText, url: link });
      } catch {
        // The member closed the share sheet.
      }
    } else {
      copyLink();
    }
  }

  const thisMonth = stats?.this_month ?? 0;
  const toGo = Math.max(0, TOP_SHARER_GOAL - thisMonth);

  return (
    <div className="profile-rewards-summary invite-card">
      <p className="eyebrow">INVITE FRIENDS</p>
      <h3>Get ₱20 cash for every friend who joins</h3>
      <p>
        Share your link. When a friend signs up with it, they get 200 bonus points, and you get
        ₱20 once they&apos;ve been a member for 7 days and come back to iTravel. Cash out to
        GCash or Maya from ₱100.
      </p>

      {code && (
        <>
          <div className="invite-link">
            <input value={link} readOnly aria-label="Your invite link" onFocus={(e) => e.target.select()} />
            <button className="search-button" type="button" onClick={copyLink}>
              {copied ? "Copied ✓" : "Copy"}
            </button>
          </div>

          <div className="invite-share">
            <button type="button" className="account-link" onClick={shareLink}>
              Share…
            </button>
            <a
              className="account-link"
              href={`https://wa.me/?text=${encodeURIComponent(`${shareText} ${link}`)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
            <a
              className="account-link"
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(link)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
          </div>

          <div className="invite-stats">
            <div>
              <b>{thisMonth}</b>
              <span>friends this month</span>
            </div>
            <div>
              <b>{stats?.total ?? 0}</b>
              <span>friends in total</span>
            </div>
            <div>
              <b>₱{(stats?.paid ?? 0).toLocaleString()}</b>
              <span>cashed out</span>
            </div>
          </div>

          <div className="invite-money">
            <div>
              <b>₱{(stats?.ready ?? 0).toLocaleString()}</b>
              <span>ready to cash out</span>
            </div>
            <div>
              <b>₱{(stats?.unlocking ?? 0).toLocaleString()}</b>
              <span>unlocking (friends need 7 days and a return visit)</span>
            </div>
          </div>

          {stats?.open_request ? (
            <p className="invite-goal">
              💸 ₱{stats.open_request.amount} is on the way to your{" "}
              {stats.open_request.method === "maya" ? "Maya" : "GCash"}. We send it within 7 days.
            </p>
          ) : (stats?.ready ?? 0) >= MIN_CASH_OUT ? (
            <form className="coupon-form invite-cashout" onSubmit={cashOut}>
              <label className="field">
                <span>SEND TO</span>
                <select
                  value={payout.method}
                  onChange={(event) => setPayout({ ...payout, method: event.target.value })}
                >
                  <option value="gcash">GCash</option>
                  <option value="maya">Maya</option>
                </select>
              </label>
              <label className="field">
                <span>MOBILE NUMBER</span>
                <input
                  type="tel"
                  inputMode="tel"
                  placeholder="09XX XXX XXXX"
                  value={payout.details}
                  maxLength={40}
                  required
                  onChange={(event) => setPayout({ ...payout, details: event.target.value })}
                />
              </label>
              <div className="coupon-actions coupon-wide">
                <button className="search-button" type="submit" disabled={busy}>
                  Cash out ₱{stats.ready}
                </button>
              </div>
            </form>
          ) : (
            <p className="admin-empty">
              You can cash out from ₱{MIN_CASH_OUT} (5 friends).
            </p>
          )}

          <p className="invite-goal">
            🏆 <b>Top Sharer of the month wins ₱500 cash.</b>{" "}
            {toGo > 0
              ? `Invite ${toGo} more friend${toGo === 1 ? "" : "s"} this month to qualify.`
              : "You qualify this month. Keep sharing to stay on top!"}
          </p>
        </>
      )}

      {message && <p className="redeem-message">{message}</p>}
    </div>
  );
}

export default InviteFriends;
