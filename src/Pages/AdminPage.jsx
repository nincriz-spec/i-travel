import { useCallback, useEffect, useState } from "react";
import { supabase } from "../supabase";
import useIsAdmin from "../hooks/useIsAdmin.js";
import { PARTNER_NAMES } from "../affiliate.js";
import NotFoundPage from "./NotFoundPage.jsx";

// Admin page (/admin): coupons to pay, promo codes, members and points.
// Only accounts in the Supabase "admins" table can load any of this:
// every function below checks that on the server.

const TABS = [
  { id: "coupons", label: "Coupons" },
  { id: "promos", label: "Promo codes" },
  { id: "members", label: "Members" },
  { id: "points", label: "Give points" },
  { id: "sharers", label: "Invites" },
];

const COUPON_STATUS = {
  waiting: "Waiting for booking",
  submitted: "To check",
  approved: "To pay",
  paid: "Paid",
  cancelled: "Rejected / cancelled",
  expired: "Expired",
};

const PAYOUT_LABELS = {
  gcash: "GCash",
  maya: "Maya",
  klook_gift_card: "Klook gift card",
};

const EMPTY_PROMO = {
  partner: "klook",
  code: "",
  discount: "",
  title: "",
  details: "",
  conditions: "",
  book_by: "",
  book_url: "",
  reveal_link: "",
  sort_order: 100,
};

function cleanError(error) {
  return (error?.message || "Something went wrong.").replace(/^.*?exception:\s*/i, "");
}

function formatDate(isoDate) {
  if (!isoDate) return "—";
  return new Date(isoDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function Stat({ label, value, highlight }) {
  return (
    <div className={`admin-stat${highlight ? " admin-stat-alert" : ""}`}>
      <b>{value ?? "…"}</b>
      <span>{label}</span>
    </div>
  );
}

/* ---------- Coupons ---------- */

function AdminCoupon({ coupon, onChange, busy }) {
  const [note, setNote] = useState("");
  const open = coupon.status === "submitted" || coupon.status === "approved";

  function change(status) {
    if (status === "cancelled" && !note.trim()) {
      window.alert("Write a short reason first, so the member knows why.");
      return;
    }
    onChange(coupon.coupon, status, note);
  }

  return (
    <div className={`coupon-card coupon-${coupon.status} admin-coupon`}>
      <div className="coupon-top">
        <div>
          <p className="coupon-code">{coupon.coupon}</p>
          <p className="coupon-status">{COUPON_STATUS[coupon.status]}</p>
        </div>
        <b>₱{coupon.peso_value}</b>
      </div>

      <dl className="admin-details">
        <dt>Member</dt>
        <dd>{coupon.email}</dd>
        {coupon.booking_ref && (
          <>
            <dt>Booking</dt>
            <dd>
              {PARTNER_NAMES[coupon.booking_partner]} ·{" "}
              <code>{coupon.booking_ref}</code> · ₱
              {Number(coupon.booking_amount).toLocaleString()}
            </dd>
            <dt>Pay to</dt>
            <dd>
              {PAYOUT_LABELS[coupon.payout_method]} · <code>{coupon.payout_details}</code>
            </dd>
          </>
        )}
        <dt>Updated</dt>
        <dd>{formatDate(coupon.updated_at)}</dd>
        {coupon.admin_note && (
          <>
            <dt>Note</dt>
            <dd>{coupon.admin_note}</dd>
          </>
        )}
      </dl>

      {open && (
        <div className="admin-coupon-actions">
          <input
            type="text"
            placeholder="Note (needed to reject)"
            value={note}
            maxLength={200}
            onChange={(event) => setNote(event.target.value)}
          />
          {coupon.status === "submitted" && (
            <button
              className="search-button"
              type="button"
              disabled={busy}
              onClick={() => change("approved")}
            >
              Booking OK
            </button>
          )}
          <button
            className="search-button"
            type="button"
            disabled={busy}
            onClick={() => change("paid")}
          >
            Mark paid
          </button>
          <button
            className="coupon-cancel"
            type="button"
            disabled={busy}
            onClick={() => change("cancelled")}
          >
            Reject
          </button>
        </div>
      )}
    </div>
  );
}

function CouponsTab({ onDone }) {
  const [coupons, setCoupons] = useState(null);
  const [showClosed, setShowClosed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    const { data, error } = await supabase.rpc("admin_coupons");
    if (error) setMessage(cleanError(error));
    setCoupons(data || []);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function change(code, status, note) {
    setBusy(true);
    setMessage("");
    const { error } = await supabase.rpc("admin_update_coupon", {
      p_coupon: code,
      p_status: status,
      p_note: note || null,
    });
    setBusy(false);
    if (error) {
      setMessage(cleanError(error));
      return;
    }
    const done = {
      approved: `${code} approved. Send the ₱100, then click Mark paid.`,
      paid: `${code} marked as paid. 🎉`,
      cancelled: `${code} rejected. The member's points were returned.`,
    };
    setMessage(done[status]);
    load();
    onDone();
  }

  if (!coupons) return <p className="admin-empty">Loading coupons…</p>;

  const open = coupons.filter((c) => ["submitted", "approved"].includes(c.status));
  const rest = coupons.filter((c) => !["submitted", "approved"].includes(c.status));

  return (
    <div>
      {message && <p className="redeem-message">{message}</p>}

      {open.length === 0 ? (
        <p className="admin-empty">Nothing to check or pay right now. 🎉</p>
      ) : (
        open.map((coupon) => (
          <AdminCoupon key={coupon.coupon} coupon={coupon} onChange={change} busy={busy} />
        ))
      )}

      {rest.length > 0 && (
        <>
          <button
            className="account-link admin-toggle"
            type="button"
            onClick={() => setShowClosed(!showClosed)}
          >
            {showClosed ? "Hide" : "Show"} other coupons ({rest.length})
          </button>
          {showClosed &&
            rest.map((coupon) => (
              <AdminCoupon key={coupon.coupon} coupon={coupon} onChange={change} busy={busy} />
            ))}
        </>
      )}
    </div>
  );
}

/* ---------- Promo codes ---------- */

function PromoForm({ initial, onSave, onCancel, busy }) {
  const [form, setForm] = useState({ ...EMPTY_PROMO, ...initial });

  function update(field) {
    return (event) => setForm({ ...form, [field]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSave(form);
  }

  return (
    <form className="coupon-form admin-promo-form" onSubmit={handleSubmit}>
      <label className="field">
        <span>PARTNER</span>
        <select value={form.partner} onChange={update("partner")}>
          {Object.entries(PARTNER_NAMES).map(([value, name]) => (
            <option key={value} value={value}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>CODE</span>
        <input value={form.code} onChange={update("code")} required maxLength={60} />
      </label>
      <label className="field">
        <span>DISCOUNT BADGE</span>
        <input
          value={form.discount}
          onChange={update("discount")}
          placeholder="5% off"
          required
          maxLength={30}
        />
      </label>
      <label className="field">
        <span>BOOK BY</span>
        <input type="date" value={form.book_by} onChange={update("book_by")} required />
      </label>
      <label className="field coupon-wide">
        <span>TITLE</span>
        <input
          value={form.title}
          onChange={update("title")}
          placeholder="Hong Kong attractions"
          required
          maxLength={80}
        />
      </label>
      <label className="field coupon-wide">
        <span>DETAILS</span>
        <input value={form.details || ""} onChange={update("details")} maxLength={200} />
      </label>
      <label className="field coupon-wide">
        <span>CONDITIONS (SMALL PRINT)</span>
        <input value={form.conditions || ""} onChange={update("conditions")} maxLength={200} />
      </label>
      <label className="field coupon-wide">
        <span>PARTNER PAGE FOR THE BOOK BUTTON</span>
        <input
          type="url"
          value={form.book_url || ""}
          onChange={update("book_url")}
          placeholder="https://www.klook.com/deals"
        />
      </label>
      <label className="field coupon-wide">
        <span>REVEAL LINK (ONLY FOR KLOOK FLASH CODES, HIDES THE CODE)</span>
        <input
          type="url"
          value={form.reveal_link || ""}
          onChange={update("reveal_link")}
          placeholder="Leave empty for normal codes"
        />
      </label>
      <label className="field">
        <span>ORDER (SMALLER = FIRST)</span>
        <input type="number" value={form.sort_order} onChange={update("sort_order")} />
      </label>
      <div className="coupon-actions coupon-wide">
        <button className="search-button" type="submit" disabled={busy}>
          {form.id ? "Save changes" : "Add code"}
        </button>
        <button className="coupon-cancel" type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

function PromosTab() {
  const [codes, setCodes] = useState(null);
  const [editing, setEditing] = useState(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from("promo_codes")
      .select("*")
      .order("sort_order")
      .order("book_by");
    if (error) setMessage(cleanError(error));
    setCodes(data || []);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function save(form) {
    setBusy(true);
    setMessage("");
    const row = {
      partner: form.partner,
      partner_name: PARTNER_NAMES[form.partner],
      code: form.code.trim(),
      discount: form.discount.trim(),
      title: form.title.trim(),
      details: form.details?.trim() || null,
      conditions: form.conditions?.trim() || null,
      book_by: form.book_by,
      book_url: form.book_url?.trim() || null,
      reveal_link: form.reveal_link?.trim() || null,
      sort_order: Number(form.sort_order) || 100,
    };
    const { error } = form.id
      ? await supabase.from("promo_codes").update(row).eq("id", form.id)
      : await supabase.from("promo_codes").insert(row);
    setBusy(false);
    if (error) {
      setMessage(cleanError(error));
      return;
    }
    setMessage(form.id ? "Code updated. It's live now." : "Code added. It's live now.");
    setEditing(null);
    load();
  }

  async function remove(code) {
    if (!window.confirm(`Delete ${code.code}? Members won't see it any more.`)) return;
    const { error } = await supabase.from("promo_codes").delete().eq("id", code.id);
    setMessage(error ? cleanError(error) : `${code.code} deleted.`);
    load();
  }

  if (!codes) return <p className="admin-empty">Loading codes…</p>;

  const today = new Date().toISOString().slice(0, 10);

  return (
    <div>
      {message && <p className="redeem-message">{message}</p>}

      {editing ? (
        <PromoForm
          initial={editing}
          busy={busy}
          onSave={save}
          onCancel={() => setEditing(null)}
        />
      ) : (
        <button
          className="search-button admin-add"
          type="button"
          onClick={() => setEditing({})}
        >
          + Add a promo code
        </button>
      )}

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Deal</th>
              <th>Book by</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {codes.map((code) => (
              <tr key={code.id} className={code.book_by < today ? "admin-expired" : ""}>
                <td>
                  <code>{code.code}</code>
                  <small>{code.partner_name}</small>
                </td>
                <td>
                  <b>{code.discount}</b> {code.title}
                </td>
                <td>
                  {formatDate(code.book_by)}
                  {code.book_by < today && <small>Expired · hidden</small>}
                </td>
                <td className="admin-row-actions">
                  <button className="account-link" type="button" onClick={() => setEditing(code)}>
                    Edit
                  </button>
                  <button className="coupon-cancel" type="button" onClick={() => remove(code)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ---------- Members ---------- */

function MembersTab({ onGivePoints }) {
  const [members, setMembers] = useState(null);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    supabase.rpc("admin_members").then(({ data, error }) => {
      if (error) setMessage(cleanError(error));
      setMembers(data || []);
    });
  }, []);

  if (!members) return <p className="admin-empty">Loading members…</p>;

  const shown = members.filter((m) => m.email?.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      {message && <p className="redeem-message">{message}</p>}
      <label className="field admin-search">
        <span>SEARCH BY EMAIL</span>
        <input value={search} onChange={(event) => setSearch(event.target.value)} />
      </label>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Email</th>
              <th>Joined</th>
              <th>Last login</th>
              <th>Points</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {shown.map((member) => (
              <tr key={member.user_id}>
                <td>
                  {member.email}
                  {!member.confirmed && <small>Email not confirmed</small>}
                </td>
                <td>{formatDate(member.joined_at)}</td>
                <td>{formatDate(member.last_sign_in)}</td>
                <td>{Number(member.points).toLocaleString()}</td>
                <td className="admin-row-actions">
                  <button
                    className="account-link"
                    type="button"
                    onClick={() => onGivePoints(member.email)}
                  >
                    Points
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="admin-empty">
        Showing {shown.length} of {members.length} newest members.
      </p>
    </div>
  );
}

/* ---------- Give points ---------- */

function PointsTab({ email: startEmail, onDone }) {
  const [form, setForm] = useState({ email: startEmail || "", points: "", reason: "" });
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  function update(field) {
    return (event) => setForm({ ...form, [field]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const points = parseInt(form.points, 10);
    const action = points < 0 ? `Take ${Math.abs(points)} points from` : `Give ${points} points to`;
    if (!window.confirm(`${action} ${form.email}?`)) return;

    setBusy(true);
    setMessage("");
    const { error } = await supabase.rpc("admin_adjust_points", {
      p_email: form.email,
      p_points: points,
      p_reason: form.reason,
    });
    setBusy(false);
    if (error) {
      setMessage(cleanError(error));
      return;
    }
    setMessage(`Done. ${form.email} can see it in their points history.`);
    setForm({ email: "", points: "", reason: "" });
    onDone();
  }

  return (
    <form className="coupon-form" onSubmit={handleSubmit}>
      <p className="admin-empty coupon-wide">
        Use this for a booking the daily sync missed, or to fix a mistake. Use a minus number
        (for example -500) to take points away.
      </p>
      <label className="field coupon-wide">
        <span>MEMBER EMAIL</span>
        <input type="email" value={form.email} onChange={update("email")} required />
      </label>
      <label className="field">
        <span>POINTS</span>
        <input
          type="number"
          value={form.points}
          onChange={update("points")}
          placeholder="500"
          required
        />
      </label>
      <label className="field">
        <span>REASON (THE MEMBER SEES THIS)</span>
        <input
          value={form.reason}
          onChange={update("reason")}
          placeholder="Klook booking KL-12345"
          required
          maxLength={120}
        />
      </label>
      <div className="coupon-actions coupon-wide">
        <button className="search-button" type="submit" disabled={busy}>
          Save points
        </button>
      </div>
      {message && <p className="redeem-message coupon-wide">{message}</p>}
    </form>
  );
}

/* ---------- Invites: cash-outs and top sharers ---------- */

function InvitePayouts({ onDone }) {
  const [rows, setRows] = useState(null);
  const [notes, setNotes] = useState({});
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [showDone, setShowDone] = useState(false);

  const load = useCallback(async () => {
    const { data, error } = await supabase.rpc("admin_invite_payouts");
    if (error) setMessage(cleanError(error));
    setRows(data || []);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function update(row, status) {
    const note = notes[row.id] || "";
    if (status === "rejected" && !note.trim()) {
      window.alert("Write a short reason first, so the member knows why.");
      return;
    }
    if (status === "paid" && !window.confirm(`Did you send ₱${row.amount} to ${row.payout_details}?`)) {
      return;
    }
    setBusy(true);
    const { error } = await supabase.rpc("admin_update_invite_payout", {
      p_id: row.id,
      p_status: status,
      p_note: note || null,
    });
    setBusy(false);
    setMessage(
      error
        ? cleanError(error)
        : status === "paid"
          ? `₱${row.amount} to ${row.email} marked as paid. 🎉`
          : `Cash-out for ${row.email} rejected. Those friends no longer count.`
    );
    load();
    onDone();
  }

  if (!rows) return <p className="admin-empty">Loading cash-outs…</p>;

  const open = rows.filter((row) => row.status === "submitted");
  const done = rows.filter((row) => row.status !== "submitted");

  function card(row) {
    return (
      <div key={row.id} className={`coupon-card admin-coupon coupon-${row.status === "submitted" ? "approved" : row.status === "paid" ? "paid" : "cancelled"}`}>
        <div className="coupon-top">
          <div>
            <p className="coupon-code">Invite cash-out</p>
            <p className="coupon-status">
              {row.status === "submitted" ? "To pay" : row.status === "paid" ? "Paid" : "Rejected"}
            </p>
          </div>
          <b>₱{row.amount}</b>
        </div>
        <dl className="admin-details">
          <dt>Member</dt>
          <dd>{row.email}</dd>
          <dt>Pay to</dt>
          <dd>
            {row.payout_method === "maya" ? "Maya" : "GCash"} · <code>{row.payout_details}</code>
          </dd>
          <dt>Friends</dt>
          <dd>{row.friend_emails || "—"}</dd>
          <dt>Asked</dt>
          <dd>{formatDate(row.created_at)}</dd>
          {row.admin_note && (
            <>
              <dt>Note</dt>
              <dd>{row.admin_note}</dd>
            </>
          )}
        </dl>
        {row.status === "submitted" && (
          <div className="admin-coupon-actions">
            <input
              type="text"
              placeholder="Note (needed to reject)"
              value={notes[row.id] || ""}
              maxLength={200}
              onChange={(event) => setNotes({ ...notes, [row.id]: event.target.value })}
            />
            <button className="search-button" type="button" disabled={busy} onClick={() => update(row, "paid")}>
              Mark paid
            </button>
            <button className="coupon-cancel" type="button" disabled={busy} onClick={() => update(row, "rejected")}>
              Reject
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="admin-section">
      <h3>Invite cash-outs</h3>
      <p className="admin-empty">
        Check the friends look real (not similar emails made by the same person), send the money,
        then click Mark paid.
      </p>
      {message && <p className="redeem-message">{message}</p>}
      {open.length === 0 ? <p className="admin-empty">No cash-outs to send. 🎉</p> : open.map(card)}
      {done.length > 0 && (
        <>
          <button className="account-link admin-toggle" type="button" onClick={() => setShowDone(!showDone)}>
            {showDone ? "Hide" : "Show"} past cash-outs ({done.length})
          </button>
          {showDone && done.map(card)}
        </>
      )}
    </div>
  );
}

/* ---------- Top sharers ---------- */

function monthKey(offset) {
  const now = new Date();
  const date = new Date(now.getFullYear(), now.getMonth() + offset, 1);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function monthLabel(key) {
  const [year, month] = key.split("-").map(Number);
  return new Date(year, month - 1, 1).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
  });
}

function SharersTab() {
  const [month, setMonth] = useState(monthKey(-1));
  const [rows, setRows] = useState(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    setRows(null);
    const { data, error } = await supabase.rpc("admin_top_sharers", { p_month: month });
    if (error) setMessage(cleanError(error));
    setRows(data || []);
  }, [month]);

  useEffect(() => {
    load();
  }, [load]);

  async function pay(email) {
    const note = window.prompt(
      `Record the ₱500 Top Sharer prize for ${monthLabel(month)} to ${email}?\n\nSend the money first, then type the GCash/Maya reference (optional):`,
      ""
    );
    if (note === null) return;

    setBusy(true);
    const { error } = await supabase.rpc("admin_pay_top_sharer", {
      p_month: month,
      p_email: email,
      p_note: note || null,
    });
    setBusy(false);
    setMessage(error ? cleanError(error) : `Prize recorded for ${email}. 🏆`);
    load();
  }

  const paidAlready = rows?.some((row) => row.prize_paid);

  return (
    <div className="admin-section">
      <h3>Top Sharer of the month (₱500)</h3>
      <div className="admin-month">
        {[-1, 0].map((offset) => {
          const key = monthKey(offset);
          return (
            <button
              key={key}
              type="button"
              className={month === key ? "active" : ""}
              onClick={() => setMonth(key)}
            >
              {monthLabel(key)}
              {offset === 0 && " (so far)"}
            </button>
          );
        })}
      </div>

      <p className="admin-empty">
        A winner needs at least 10 friends in the month. Before paying, check the friends look
        real: many friends who never logged in again can mean fake accounts.
      </p>

      {message && <p className="redeem-message">{message}</p>}

      {!rows ? (
        <p className="admin-empty">Loading…</p>
      ) : rows.length === 0 ? (
        <p className="admin-empty">No invites in {monthLabel(month)} yet.</p>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Member</th>
                <th>Friends</th>
                <th>Came back</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={row.email}>
                  <td>
                    {index === 0 && row.qualifies ? "🏆 " : ""}
                    {row.email}
                    {!row.qualifies && <small>Needs 10 to qualify</small>}
                  </td>
                  <td>{row.friends}</td>
                  <td>{row.friends_who_logged_in_again}</td>
                  <td className="admin-row-actions">
                    {row.prize_paid ? (
                      <b>Paid ✓</b>
                    ) : (
                      row.qualifies &&
                      !paidAlready &&
                      month !== monthKey(0) && (
                        <button
                          className="search-button"
                          type="button"
                          disabled={busy}
                          onClick={() => pay(row.email)}
                        >
                          Record ₱500
                        </button>
                      )
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

/* ---------- Page ---------- */

function AdminPage() {
  const { isAdmin, adminChecked } = useIsAdmin();
  const [tab, setTab] = useState("coupons");
  const [overview, setOverview] = useState(null);
  const [pointsEmail, setPointsEmail] = useState("");

  const loadOverview = useCallback(async () => {
    const { data } = await supabase.rpc("admin_overview");
    if (data) setOverview(data);
  }, []);

  useEffect(() => {
    if (isAdmin) loadOverview();
  }, [isAdmin, loadOverview]);

  if (!adminChecked) return null;
  if (!isAdmin) return <NotFoundPage />;

  const o = overview || {};

  return (
    <section className="welcome-section account-page admin-page">
      <p className="eyebrow">ADMIN</p>
      <h2>iTravel Admin</h2>
      <p>Only you can see this page.</p>

      <div className="admin-stats">
        <Stat label="Coupons to check" value={o.coupons_to_check} highlight={o.coupons_to_check > 0} />
        <Stat label="Payouts to send" value={o.payouts_to_send} highlight={o.payouts_to_send > 0} />
        <Stat label="Members" value={o.members} />
        <Stat label="New this week" value={o.new_this_week} />
        <Stat label="Welcome spots left" value={o.welcome_left} />
        <Stat label="Partner clicks (30 days)" value={o.partner_clicks_30d} />
        <Stat
          label="Paid out so far"
          value={o.paid_total === undefined ? undefined : `₱${o.paid_total}`}
        />
      </div>

      <div className="admin-tabs" role="tablist">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            className={tab === item.id ? "active" : ""}
            onClick={() => setTab(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="admin-panel">
        {tab === "coupons" && <CouponsTab onDone={loadOverview} />}
        {tab === "promos" && <PromosTab />}
        {tab === "members" && (
          <MembersTab
            onGivePoints={(email) => {
              setPointsEmail(email);
              setTab("points");
            }}
          />
        )}
        {tab === "sharers" && (
          <>
            <InvitePayouts onDone={loadOverview} />
            <SharersTab />
          </>
        )}
        {tab === "points" && (
          <PointsTab key={pointsEmail} email={pointsEmail} onDone={loadOverview} />
        )}
      </div>
    </section>
  );
}

export default AdminPage;
