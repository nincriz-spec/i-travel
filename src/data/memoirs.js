// Travel Memoirs: my own trips, one entry per country.
// To add a country, copy the Malaysia entry, change the text, and put
// its photos in public/memoirs/<slug>/ (for example public/memoirs/vietnam/).

export const memoirs = [
  {
    slug: "malaysia",
    country: "Malaysia",
    title: "Walking above the clouds in Langkawi",
    summary:
      "A bridge in the sky in Langkawi, then cool flower hills in Cameron Highlands.",
    cover: "/memoirs/malaysia/sky-bridge-cover.jpg",
    intro:
      "Some places make you forget everything you carried with you. For me, it was a bridge hanging over the rainforest, with the sea stretching out to the horizon.",

    // Swipe slides: one photo and a short story for each moment.
    slides: [
      {
        image: "/memoirs/malaysia/sky-bridge-walk.jpg",
        place: "Langkawi Sky Bridge",
        caption:
          "The bridge curves around the mountain, so every few steps the view changes. I kept stopping just to breathe it in.",
      },
      {
        image: "/memoirs/malaysia/skycab-viewpoint.jpg",
        place: "SkyCab viewpoint",
        caption:
          "The cable car climbs straight up the mountain. At the top, the islands look like they were scattered across the sea by hand.",
      },
      {
        image: "/memoirs/malaysia/island-view.jpg",
        place: "Top of Gunung Mat Cincang",
        caption:
          "Up here the wind was cool even under the sun. Quiet, wide and endless. This is the feeling I travel for.",
      },
      {
        image: "/memoirs/malaysia/hobbitoon-well.jpg",
        place: "Hobbitoon Village, Cameron Highlands",
        caption:
          "Round doors, a little stone well and flowers pouring down the hill like a waterfall. It felt like stepping into a storybook.",
      },
      {
        image: "/memoirs/malaysia/hobbitoon-sign.jpg",
        place: "Hobbitoon Village, Cameron Highlands",
        caption:
          "Thatched roofs, mountains all around and air so fresh it felt like a different country. I could have stayed all day.",
      },
      {
        image: "/memoirs/malaysia/lavender-ice-cream.jpg",
        place: "Lavender garden, Cameron Highlands",
        caption:
          "A sea of purple and a lavender ice cream in my hand. Small, sweet moments like this are why I keep going.",
      },
    ],

    // Short practical guide.
    facts: [
      { label: "Sky Bridge", value: "Gunung Mat Cincang, Langkawi" },
      { label: "Bridge size", value: "125 m long, 660 m above sea level" },
      { label: "Getting up", value: "SkyCab cable car from Oriental Village" },
      { label: "Sky Bridge visit", value: "Half a day" },
      {
        label: "Hobbitoon Village",
        value: "About 30 minutes' drive from Cameron Highlands",
      },
      { label: "Cameron Highlands weather", value: "Cool all year, around 14–22°C" },
    ],
    tips: [
      "Go early on a weekday to avoid the queues.",
      "Check the weather first: the cable car stops in strong wind or rain.",
      "Bring a light jacket and hold on to your hat. It gets windy at the top.",
      "Walk to the end of the bridge and look back for the best photo.",
      "Pack a warm layer for Cameron Highlands. It stays cool all year.",
    ],

    // Places for the partner buttons (Klook, KKday).
    cities: ["Langkawi", "Cameron Highlands"],
  },
  {
    slug: "hong-kong",
    country: "Hong Kong",
    title: "A fairytale day in Hong Kong",
    summary: "Castle towers, cloudy skies and a day of feeling like a kid again.",
    cover: "/memoirs/hong-kong/disneyland-castle.jpg",
    intro:
      "Hong Kong is fast, bright and busy, but one day there felt like pure magic. I let myself be a kid again, and I did not want it to end.",

    slides: [
      {
        image: "/memoirs/hong-kong/disneyland-castle.jpg",
        place: "Hong Kong Disneyland",
        caption:
          "Even under grey clouds, the castle looked like it came out of a dream. I smiled the whole day without even trying.",
      },
    ],

    facts: [
      { label: "Disneyland", value: "Lantau Island" },
      {
        label: "Getting there",
        value: "MTR to Sunny Bay, then the Disneyland Resort line",
      },
      { label: "Time needed", value: "A full day" },
      { label: "Where I stayed", value: "Tsim Sha Tsui" },
    ],
    tips: [
      "Compare ticket prices online before you go. Partner sites often have deals.",
      "Go on a weekday if you can. Weekends and holidays are much busier.",
      "Bring a small umbrella. The weather can change quickly.",
      "Stay until evening. The castle looks magical when the lights come on.",
    ],

    cities: ["Hong Kong"],
    // Optional: search hotels in a specific area instead of the whole city.
    hotelAreas: { "Hong Kong": "Tsim Sha Tsui" },
  },
];

// Places I have been to and will write about next.
export const comingSoon = [
  "Macau",
  "Dubai",
  "Vietnam",
  "Belgium",
  "Netherlands",
  "Switzerland",
  "Paris",
];

export function findMemoir(slug) {
  return memoirs.find((memoir) => memoir.slug === slug);
}
