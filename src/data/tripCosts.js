// What my trips really cost, shown on the memoir pages of each stop.
// Amounts are what I paid, per person. "extra: true" marks shopping and
// excess baggage, so the page can also show the trip cost without them.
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
          { label: "Schengen visa", amount: 120 },
          { label: "Dubai visa", amount: 136 },
          { label: "Travel insurance", amount: 127.35 },
          { label: "eSIM for Belgium", amount: 9.65 },
          { label: "eSIM for Switzerland", amount: 6.35 },
        ],
        book: { label: "Get an eSIM on Airalo", esim: "belgium" },
      },
      {
        icon: "🚆",
        label: "Trains and passes",
        items: [
          { label: "Eurostar to Paris", amount: 58 },
          { label: "Swiss Travel Pass", amount: 356 },
        ],
        book: { label: "Swiss Travel Pass on Klook", query: "Swiss Travel Pass" },
      },
      {
        icon: "🎟️",
        label: "Tickets booked ahead",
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
];

export function findTripCost(memoirSlug) {
  return tripCosts.find((trip) => trip.memoirs.includes(memoirSlug));
}
