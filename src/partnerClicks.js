import { supabase } from "./supabase";

// Booking points: when a logged-in member opens a partner (any Travelpayouts
// link on the site), we give that click its own Sub ID and save it in the
// Supabase "partner_clicks" table. Travelpayouts reports bookings with the
// Sub ID, so the daily sync knows which member to give points to.

const SUB_ID_PARAM = "sub_id";
const PARTNER_LINKS = 'a[href^="https://tp.media/r"]';
// Travelpayouts campaign number -> partner name (the daily sync checks these).
const CAMPAIGNS = {
  137: "klook",
  633: "kkday",
  89: "tiqets",
  541: "airalo",
  147: "gettransfer",
  10: "economybookings",
};

// "it" + 10 random letters/numbers, for example "it4k9x2m7qpa".
function newSubId() {
  const bytes = crypto.getRandomValues(new Uint8Array(10));
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  return "it" + Array.from(bytes, (b) => chars[b % chars.length]).join("");
}

function handleClick(event) {
  if (event.button > 1) return;

  const link = event.target.closest?.(PARTNER_LINKS);
  if (!link) return;

  // Always start from the original link, so each click gets a fresh Sub ID.
  const baseHref = link.dataset.baseHref || link.href;
  link.dataset.baseHref = baseHref;

  const url = new URL(baseHref);
  const subId = newSubId();
  url.searchParams.set(SUB_ID_PARAM, subId);
  link.href = url.toString();

  const partner = CAMPAIGNS[url.searchParams.get("campaign_id")] || "other";

  supabase
    .from("partner_clicks")
    .insert({ id: subId, partner, page: window.location.pathname })
    .then(({ error }) => {
      if (error) console.error("Unable to save partner click:", error);
    });
}

// Start tracking while a member is logged in. Returns a function that stops
// it and puts every link back to normal (used when they log out).
export function startPartnerClickTracking() {
  document.addEventListener("click", handleClick, true);
  document.addEventListener("auxclick", handleClick, true);

  return () => {
    document.removeEventListener("click", handleClick, true);
    document.removeEventListener("auxclick", handleClick, true);

    document.querySelectorAll("a[data-base-href]").forEach((link) => {
      link.href = link.dataset.baseHref;
      delete link.dataset.baseHref;
    });
  };
}
