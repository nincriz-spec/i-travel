// What my trips really cost. Each memoir page shows only its own country's
// costs plus the flights. A group or item with "memoirs" only shows on those
// pages; one without it (like flights) shows on every stop of the trip.
// Amounts are what I paid. "extra: true" marks shopping and excess
// baggage, so the page can also show the cost without them.
// "book" adds a partner link for readers who want the same thing:
// Klook search (query), Airalo eSIM (esim) or Tiqets (tiqets).

export const tripCosts = [
  {
    id: "europe-dubai-2024",
    title: "Europe & Dubai 2024",
    currency: "SGD",
    note: "Solo trip, so every price is for one person.",
    memoirs: ["belgium", "netherlands", "paris", "switzerland", "dubai"],
    groups: [
      {
        icon: "✈️",
        label: "Flights",
        items: [
          { label: "Singapore → Dubai → Brussels, and Zurich → Dubai → Singapore", amount: 1301.1 },
          { label: "Paris → Zurich", amount: 182.3 },
        ],
      },
      {
        icon: "🛂",
        label: "Visas, insurance and eSIMs",
        items: [
          { label: "Schengen visa", amount: 120, memoirs: ["belgium", "netherlands", "paris", "switzerland"] },
          { label: "Dubai visa", amount: 136, memoirs: ["dubai"] },
          { label: "Travel insurance (whole trip)", amount: 127.35 },
          { label: "eSIM for Belgium", amount: 9.65, memoirs: ["belgium", "netherlands", "paris"] },
          { label: "eSIM for Switzerland", amount: 6.35, memoirs: ["switzerland"] },
        ],
        book: { label: "Get an eSIM on Airalo", esim: "belgium" },
      },
      {
        icon: "🚆",
        label: "Trains and passes",
        items: [
          { label: "Eurostar to Paris", amount: 58, memoirs: ["paris"] },
          { label: "Swiss Travel Pass", amount: 356, memoirs: ["switzerland"] },
        ],
        book: { label: "Swiss Travel Pass on Klook", query: "Swiss Travel Pass", memoirs: ["switzerland"] },
      },
      {
        icon: "🎟️",
        label: "Tickets booked ahead",
        memoirs: ["paris"],
        items: [
          { label: "Louvre Museum and Versailles", amount: 80 },
          { label: "Disneyland Paris", amount: 95 },
        ],
        book: { label: "Paris tickets on Tiqets", tiqets: "Paris" },
      },
      {
        icon: "🇧🇪",
        label: "Belgium and Amsterdam",
        memoirs: ["belgium", "netherlands"],
        stay: "Stayed with friends & family",
        items: [
          { label: "Local transport", amount: 69.37 },
          { label: "Food", amount: 26.7 },
          { label: "Public toilets", amount: 2.19 },
          { label: "Shopping and souvenirs", amount: 326.18, extra: true },
        ],
      },
      {
        icon: "🇫🇷",
        label: "Paris",
        memoirs: ["paris"],
        items: [
          { label: "Hotel", amount: 550.37 },
          { label: "Taxis and transport", amount: 194.14 },
          { label: "Food", amount: 145.73 },
          { label: "Shopping and souvenirs", amount: 194.42, extra: true },
          { label: "Excess baggage", amount: 87.03, extra: true },
        ],
        book: { label: "Paris hotels on Klook", query: "Paris", tab: "Hotels" },
      },
      {
        icon: "🇨🇭",
        label: "Switzerland",
        memoirs: ["switzerland"],
        items: [
          { label: "Hotel", amount: 550.37 },
          { label: "Taxis", amount: 58.59 },
          { label: "Food", amount: 85.75 },
          { label: "Lindt Home of Chocolate", amount: 25.46 },
          { label: "Shopping and souvenirs", amount: 118.45, extra: true },
          { label: "Excess baggage", amount: 174.24, extra: true },
        ],
        book: { label: "Swiss hotels on Klook", query: "Switzerland", tab: "Hotels" },
      },
      {
        icon: "🇦🇪",
        label: "Dubai",
        memoirs: ["dubai"],
        stay: "Stayed with friends & family",
        items: [
          { label: "Local transport", amount: 18.48 },
          { label: "Food", amount: 116.99 },
          { label: "Laundry", amount: 103 },
          { label: "Wi-Fi on board", amount: 6.76 },
          { label: "Shopping and souvenirs", amount: 647.91, extra: true },
        ],
        book: { label: "Dubai tours on Klook", query: "Dubai" },
      },
    ],
  },
  {
    id: "hong-kong-macau",
    title: "Hong Kong & Macau",
    currency: "SGD",
    note: "These are the prices I paid.",
    memoirs: ["hong-kong", "macau"],
    groups: [
      {
        icon: "✈️",
        label: "Flights",
        items: [{ label: "Flights to Hong Kong", amount: 450 }],
      },
      {
        icon: "🇭🇰",
        label: "Hong Kong",
        memoirs: ["hong-kong"],
        items: [
          { label: "Hotel", amount: 268 },
          { label: "Attraction tickets", amount: 150 },
          { label: "Trains and taxis", amount: 100 },
          { label: "Food", amount: 100 },
        ],
        book: { label: "Hong Kong tickets on Klook", query: "Hong Kong" },
      },
      {
        icon: "🇲🇴",
        label: "Macau",
        memoirs: ["macau"],
        items: [
          { label: "Ferry", amount: 35 },
          { label: "Food, transport and other spending", amount: 100 },
        ],
        book: { label: "Macau ferry on Klook", query: "Macau ferry" },
      },
    ],
  },
  {
    id: "vietnam",
    title: "Sapa & Hanoi",
    currency: "SGD",
    note: "These are the prices I paid.",
    memoirs: ["vietnam"],
    groups: [
      {
        icon: "✈️",
        label: "Flights",
        items: [{ label: "Flights to Hanoi", amount: 250 }],
      },
      {
        icon: "🚌",
        label: "Getting around",
        items: [
          { label: "Bus from Hanoi to Sapa", amount: 45 },
          { label: "Local transport", amount: 70 },
        ],
        book: { label: "Hanoi to Sapa bus on Klook", query: "Hanoi Sapa bus" },
      },
      {
        icon: "🇻🇳",
        label: "Sapa and Hanoi",
        memoirs: ["vietnam"],
        items: [
          { label: "Hotel", amount: 106 },
          { label: "Activities", amount: 114 },
          { label: "Food", amount: 100 },
        ],
        book: { label: "Sapa tours on Klook", query: "Sapa" },
      },
    ],
  },
];

export function findTripCost(memoirSlug) {
  return tripCosts.find((trip) => trip.memoirs.includes(memoirSlug));
}

export function sumAmounts(items) {
  return items.reduce((total, item) => total + item.amount, 0);
}

// Only one memoir's costs: groups and items for that page, plus shared ones
// (like flights).
export function costsFor(trip, memoirSlug) {
  const showsHere = (part) => !part.memoirs || part.memoirs.includes(memoirSlug);
  return trip.groups
    .filter(showsHere)
    .map((group) => ({ ...group, items: group.items.filter(showsHere) }))
    .filter((group) => group.items.length > 0);
}

export function formatMoney(amount, currency) {
  return `${currency} ${amount.toLocaleString("en-SG", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
