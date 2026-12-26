// Travelpayouts affiliate links.
// These IDs are public: they appear in every partner link and are safe in code.

const TRAVELPAYOUTS = {
  marker: "813337", // your Travelpayouts partner ID
  trs: "608121", // your ITRAVEL project ID
};

// Kiwi.com only offers a ready-made link (no search deep links),
// so it opens Kiwi's home page and the traveller enters the route there.
const KIWI_LINK = "https://kiwi.tpo.lu/LoWbSI1y";

// Each partner has its own program number (p) and campaign number.
const PROGRAMS = {
  klook: { p: "4110", campaign: "137" }, // hotels, activities, tours
  kkday: { p: "9074", campaign: "633" }, // activities, tours
  tiqets: { p: "2074", campaign: "89" }, // museum and attraction tickets
  airalo: { p: "8310", campaign: "541" }, // travel eSIMs
  gettransfer: { p: "4439", campaign: "147" }, // airport transfers
  economybookings: { p: "2018", campaign: "10" }, // car rental
};

// How each partner is written on the site (promo codes, coupons, admin).
export const PARTNER_NAMES = {
  klook: "Klook",
  kkday: "KKday",
  tiqets: "Tiqets",
  airalo: "Airalo",
  gettransfer: "GetTransfer",
  economybookings: "EconomyBookings",
};

// Wrap any partner page in a Travelpayouts link so the booking is credited to you.
export function affiliateLink(program, destinationUrl) {
  const params = new URLSearchParams({
    campaign_id: PROGRAMS[program].campaign,
    marker: TRAVELPAYOUTS.marker,
    p: PROGRAMS[program].p,
    trs: TRAVELPAYOUTS.trs,
    u: destinationUrl,
  });

  return `https://tp.media/r?${params.toString()}`;
}

// Klook search results for a destination.
// Hotels open Klook's hotel tab; activities and tours open "All" results.
const KLOOK_TABS = {
  Hotels: "54",
};

export function buildKlookLink(destination, searchType) {
  const params = new URLSearchParams({
    query: destination.trim(),
    search_scope: "main_search",
  });

  if (KLOOK_TABS[searchType]) {
    params.set("sort", "most_relevant");
    params.set("tab_key", KLOOK_TABS[searchType]);
  }

  return affiliateLink(
    "klook",
    `https://www.klook.com/search/result/?${params.toString()}`
  );
}

// KKday activity and tour results for a destination.
export function buildKkdayLink(destination) {
  const keyword = encodeURIComponent(destination.trim().toLowerCase());

  return affiliateLink(
    "kkday",
    `https://www.kkday.com/en-sg/product/productlist/${keyword}`
  );
}

// KKday eSIM results for a country, for example "vietnam esim".
export function buildKkdayEsimLink(country) {
  return buildKkdayLink(`${country} esim`);
}

// The partner buttons shown after a search, one per partner.
// Returns a list like [{ partner: "Klook", url: "https://tp.media/..." }].
export function getCompareLinks({ searchType, destination }) {
  if (searchType === "Flights") {
    return [{ partner: "Kiwi.com", url: KIWI_LINK, hint: "Enter your route there" }];
  }

  if (searchType === "Hotels") {
    return [{ partner: "Klook", url: buildKlookLink(destination, "Hotels") }];
  }

  // Activities and Package Tours (Tiqets only sells attraction tickets)
  const links = [
    { partner: "Klook", url: buildKlookLink(destination, searchType) },
    { partner: "KKday", url: buildKkdayLink(destination) },
  ];

  if (searchType === "Activities") {
    links.push({ partner: "Tiqets", url: buildTiqetsLink(destination) });
  }

  return links;
}

// Open a partner page in a new tab. The tab is opened straight away
// (before any lookup) so the browser doesn't block it as a pop-up.
export function openPartnerTab(getLink) {
  const tab = window.open("", "_blank");

  Promise.resolve(getLink()).then((link) => {
    if (tab) {
      tab.opener = null;
      tab.location.href = link;
    } else {
      window.location.href = link;
    }
  });
}

// Tiqets: museum and attraction tickets for a city or country.
export function buildTiqetsLink(place) {
  const query = encodeURIComponent(place.trim());
  return affiliateLink("tiqets", `https://www.tiqets.com/en/search?q=${query}`);
}

// Airalo eSIM pages are named after the country, like airalo.com/france-esim.
const ESIM_COUNTRIES = {
  macau: "macao",
  paris: "france",
  dubai: "united-arab-emirates",
  "abu-dhabi": "united-arab-emirates",
};

export function buildEsimLink(memoirSlug) {
  const country = ESIM_COUNTRIES[memoirSlug] || memoirSlug;
  return affiliateLink("airalo", `https://www.airalo.com/${country}-esim`);
}

// Partners whose links open their home page.
export const partnerHomeLinks = {
  gettransfer: affiliateLink("gettransfer", "https://gettransfer.com/"),
  economybookings: affiliateLink("economybookings", "https://www.economybookings.com/"),
};
