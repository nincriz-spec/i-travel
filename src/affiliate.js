// Travelpayouts affiliate links.
// These IDs are public: they appear in every partner link and are safe in code.

const TRAVELPAYOUTS = {
  marker: "813337", // your Travelpayouts partner ID
  trs: "608121", // your ITRAVEL project ID
};

// Each partner has its own program number (p) and campaign number.
const PROGRAMS = {
  aviasales: { p: "4114", campaign: "100" }, // flights
  klook: { p: "4110", campaign: "137" }, // hotels, activities, tours
  kkday: { p: "9074", campaign: "633" }, // activities, tours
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

// "2026-12-01" -> "0112" (day + month, the format Aviasales expects)
function toDayMonth(isoDate) {
  const [, month, day] = isoDate.split("-");
  return `${day}${month}`;
}

// Turn a typed city ("Manila", "Tokyo" or "MNL") into its IATA code.
async function findCityCode(cityName) {
  const typed = cityName.trim();

  if (/^[A-Za-z]{3}$/.test(typed)) {
    return typed.toUpperCase();
  }

  const url =
    "https://autocomplete.travelpayouts.com/places2?locale=en" +
    "&types[]=city&types[]=airport&term=" +
    encodeURIComponent(typed);

  const response = await fetch(url);
  if (!response.ok) throw new Error("City lookup failed");

  const places = await response.json();
  const place = places.find((item) => item.type === "city") || places[0];

  if (!place?.code) throw new Error(`No airport found for ${typed}`);

  return place.type === "airport" && place.city_code
    ? place.city_code
    : place.code;
}

// Build the Aviasales search link for a one-way or round-trip flight.
// Falls back to the Aviasales home page if a city can't be found.
export async function buildFlightLink({
  origin,
  destination,
  departDate,
  returnDate,
  travelers,
}) {
  try {
    const [from, to] = await Promise.all([
      findCityCode(origin),
      findCityCode(destination),
    ]);

    const adults = Math.max(1, Math.min(9, Number.parseInt(travelers, 10) || 1));
    const route =
      from +
      toDayMonth(departDate) +
      to +
      (returnDate ? toDayMonth(returnDate) : "") +
      adults;

    return affiliateLink("aviasales", `https://www.aviasales.com/search/${route}`);
  } catch (error) {
    console.warn("Flight link fallback:", error);
    return affiliateLink("aviasales", "https://www.aviasales.com/");
  }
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

// The partner buttons shown after a search, one per partner.
// Returns a list like [{ partner: "Klook", url: "https://tp.media/..." }].
export async function getCompareLinks({
  searchType,
  origin,
  destination,
  checkIn,
  checkOut,
  flightType,
  travelers,
}) {
  if (searchType === "Flights") {
    const url =
      flightType === "multiCity"
        ? affiliateLink("aviasales", "https://www.aviasales.com/")
        : await buildFlightLink({
            origin,
            destination,
            departDate: checkIn,
            returnDate: flightType === "roundTrip" ? checkOut : "",
            travelers,
          });

    return [{ partner: "Aviasales", url }];
  }

  if (searchType === "Hotels") {
    return [{ partner: "Klook", url: buildKlookLink(destination, "Hotels") }];
  }

  // Activities and Package Tours
  return [
    { partner: "Klook", url: buildKlookLink(destination, searchType) },
    { partner: "KKday", url: buildKkdayLink(destination) },
  ];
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