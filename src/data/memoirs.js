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
  {
    slug: "macau",
    country: "Macau",
    title: "Old stones and bright lights in Macau",
    summary: "Centuries-old ruins in the morning, Paris and London by the afternoon.",
    cover: "/memoirs/macau/ruins-of-st-pauls.jpg",
    intro:
      "Macau surprised me. In one day I walked up old stone steps from the 1600s and ended up under an Eiffel Tower, all without leaving the city.",

    slides: [
      {
        image: "/memoirs/macau/ruins-of-st-pauls.jpg",
        place: "Ruins of St. Paul's",
        caption:
          "Only the front wall is left, but it still stands so proud. I sat on the steps for a while, just looking up and feeling small in a good way.",
      },
      {
        image: "/memoirs/macau/the-londoner.jpg",
        place: "The Londoner Macao",
        caption:
          "Golden towers, black lamp posts and grey skies. For a moment I really forgot I was in Asia.",
      },
      {
        image: "/memoirs/macau/parisian-eiffel-tower.jpg",
        place: "The Parisian Macao",
        caption:
          "An Eiffel Tower in Macau! I could not stop smiling. It felt like a little preview of Paris.",
      },
      {
        image: "/memoirs/macau/londoner-phone-booth.jpg",
        place: "The Londoner Macao",
        caption:
          "A red phone booth, a pretend call home and a big laugh. The silly photos are always my favourites.",
      },
    ],

    facts: [
      {
        label: "Ruins of St. Paul's",
        value: "Part of the Historic Centre of Macau (UNESCO)",
      },
      { label: "Built", value: "1602–1640, burned down in 1835" },
      {
        label: "Cotai Strip",
        value: "The Parisian and The Londoner, side by side",
      },
      { label: "Eiffel Tower", value: "A half-scale copy of the one in Paris" },
      { label: "Time needed", value: "One to two days" },
    ],
    tips: [
      "Visit the Ruins of St. Paul's early in the morning, before the crowds.",
      "Wear comfortable shoes. There are lots of steps and old streets to walk.",
      "Go to the Cotai Strip in the afternoon and stay for the evening lights.",
      "Bring an umbrella for both sun and sudden rain.",
    ],

    cities: ["Macau"],
  },
  {
    slug: "dubai",
    country: "Dubai",
    region: "United Arab Emirates",
    title: "Big dreams and golden sand in Dubai",
    summary: "The tallest tower in the world by day, desert dunes by sunset.",
    cover: "/memoirs/dubai/burj-khalifa-downtown.jpg",
    intro:
      "Dubai is a city that makes you look up. Glass towers, palm-lined walks and then, just outside the city, nothing but soft golden desert.",

    slides: [
      {
        image: "/memoirs/dubai/burj-khalifa-downtown.jpg",
        place: "Downtown Dubai",
        caption:
          "Standing under the Burj Khalifa, I had to lean back just to see the top. It made all my worries feel very small.",
      },
      {
        image: "/memoirs/dubai/i-love-dubai.jpg",
        place: "Dubai Mall waterfront",
        caption:
          "The sun was shining right behind the tower. A classic photo, and I loved every second of it.",
      },
      {
        image: "/memoirs/dubai/dubai-frame.jpg",
        place: "Dubai Frame",
        caption:
          "A giant golden picture frame with old Dubai on one side and new Dubai on the other.",
      },
      {
        image: "/memoirs/dubai/palm-jumeirah-boardwalk.jpg",
        place: "Palm Jumeirah boardwalk",
        caption:
          "Sea on one side, palm trees on the other and a strong breeze. I could have walked here forever.",
      },
      {
        image: "/memoirs/dubai/desert-quad-bike.jpg",
        place: "Desert safari",
        caption:
          "Riding a quad bike over the dunes. I was nervous for one minute and laughing for the rest.",
      },
      {
        image: "/memoirs/dubai/desert-camel.jpg",
        place: "Desert camp at night",
        caption:
          "Saying hello to a very calm camel under the night sky. The desert felt peaceful and wild at the same time.",
      },
    ],

    facts: [
      { label: "Burj Khalifa", value: "The world's tallest building, 828 m" },
      { label: "Dubai Frame", value: "Views of old and new Dubai from 150 m up" },
      { label: "Palm Jumeirah", value: "One of the largest man-made islands" },
      { label: "Desert safari", value: "Usually an afternoon to evening trip" },
      { label: "Time needed", value: "Four to five days" },
    ],
    tips: [
      "Book the desert safari with pick-up from your hotel. It saves a lot of hassle.",
      "Visit outdoor places early in the morning or late afternoon to avoid the heat.",
      "Bring a scarf for the desert to keep sand out of your face.",
      "Check the latest travel advice for the region before you book.",
    ],

    cities: ["Dubai"],
  },
  {
    slug: "abu-dhabi",
    country: "Abu Dhabi",
    region: "United Arab Emirates",
    title: "Quiet white marble in Abu Dhabi",
    summary: "A mosque that took my breath away, then a day of speed on Yas Island.",
    cover: "/memoirs/abu-dhabi/sheikh-zayed-grand-mosque.jpg",
    intro:
      "Abu Dhabi felt calmer than Dubai. White domes, soft evening light and a silence that stayed with me long after I left.",

    slides: [
      {
        image: "/memoirs/abu-dhabi/sheikh-zayed-grand-mosque.jpg",
        place: "Sheikh Zayed Grand Mosque",
        caption:
          "The marble shines like water and the domes glow at sunset. It is one of the most peaceful places I have ever been.",
      },
      {
        image: "/memoirs/abu-dhabi/ferrari-world.jpg",
        place: "Ferrari World, Yas Island",
        caption:
          "From quiet to full speed. Red everywhere, loud engines and a big smile on my face.",
      },
    ],

    facts: [
      { label: "Grand Mosque", value: "Open to visitors of all faiths" },
      { label: "Dress code", value: "Long, loose clothes; women cover their hair" },
      { label: "Ferrari World", value: "Yas Island" },
      { label: "Time needed", value: "One to two days" },
    ],
    tips: [
      "Visit the Grand Mosque in the late afternoon and stay for the sunset light.",
      "Check the mosque's visiting hours online before you go. They change on Fridays and holidays.",
      "Abu Dhabi is an easy day trip from Dubai by bus, taxi or tour.",
      "Book Ferrari World tickets online. Partner sites often have deals.",
    ],

    cities: ["Abu Dhabi"],
  },
  {
    slug: "switzerland",
    country: "Switzerland",
    title: "Turquoise lakes and waterfalls in Switzerland",
    summary: "Wooden bridges, quiet lakes and mountains hiding in the clouds.",
    cover: "/memoirs/switzerland/iseltwald-lake-brienz.jpg",
    intro:
      "Switzerland was grey and cloudy most days, and I did not mind at all. The lakes were so blue they almost glowed, and every window felt like a postcard.",

    slides: [
      {
        image: "/memoirs/switzerland/lucerne-chapel-bridge.jpg",
        place: "Chapel Bridge, Lucerne",
        caption:
          "An old wooden bridge covered in flowers, with the stone water tower right beside it. Lucerne felt like a fairytale town.",
      },
      {
        image: "/memoirs/switzerland/lake-lungern-train.jpg",
        place: "Lake Lungern, from the train",
        caption:
          "Taken through the train window between Lucerne and Interlaken. Green hills, little wooden houses and water that looked unreal.",
      },
      {
        image: "/memoirs/switzerland/iseltwald-pier.jpg",
        place: "Iseltwald, Lake Brienz",
        caption:
          "Red flowers on the railing and turquoise water all around. I stood here for a long time, just breathing.",
      },
      {
        image: "/memoirs/switzerland/lauterbrunnen-staubbach-falls.jpg",
        place: "Lauterbrunnen",
        caption:
          "A waterfall dropping straight off the cliff behind the village. I could hear it before I could see it.",
      },
      {
        image: "/memoirs/switzerland/grindelwald.jpg",
        place: "Grindelwald",
        caption:
          "The mountain was hiding in the clouds that day, but even half-hidden it was huge. Rainy, cold and still beautiful.",
      },
      {
        image: "/memoirs/switzerland/zurich-lakefront.jpg",
        place: "Lake Zurich",
        caption:
          "A windy walk along the lake, with sailboats and a swan swimming by. A calm ending to the trip.",
      },
    ],

    facts: [
      { label: "Chapel Bridge", value: "A covered wooden bridge from the 14th century" },
      { label: "Staubbach Falls", value: "About 300 m high, in Lauterbrunnen" },
      { label: "Lucerne to Interlaken", value: "About 1 hour 50 minutes by train" },
      { label: "Iseltwald", value: "A small village on Lake Brienz" },
      { label: "Time needed", value: "Five to seven days" },
    ],
    tips: [
      "Take the Luzern–Interlaken Express and sit by the window. The lake views are amazing.",
      "Look at the Swiss Travel Pass if you will take many trains, boats and buses.",
      "Bring a warm, waterproof jacket. Mountain weather changes fast, even in summer.",
      "Base yourself in Interlaken for easy day trips to Lauterbrunnen, Grindelwald and Iseltwald.",
    ],

    cities: ["Lucerne", "Interlaken", "Zurich"],
  },
  {
    slug: "paris",
    country: "Paris",
    region: "France",
    title: "Golden lights and pink houses in Paris",
    summary: "The Eiffel Tower at night, palaces, cafés and the hills of Montmartre.",
    cover: "/memoirs/paris/eiffel-tower-night.jpg",
    intro:
      "I had dreamed of Paris for years. When I finally saw the Eiffel Tower light up at night, I just stood there and let it sink in.",

    slides: [
      {
        image: "/memoirs/paris/eiffel-tower-night.jpg",
        place: "Eiffel Tower from Trocadéro",
        caption:
          "Golden lights, a cool breeze and a crowd that went quiet when the tower started to sparkle. A dream come true.",
      },
      {
        image: "/memoirs/paris/louvre-pyramid.jpg",
        place: "The Louvre",
        caption:
          "The glass pyramid under a moody grey sky. Old palace walls on one side and modern glass on the other.",
      },
      {
        image: "/memoirs/paris/arc-de-triomphe.jpg",
        place: "Arc de Triomphe",
        caption:
          "Standing in the middle of the cobblestones with the arch behind me. Paris traffic, Paris style.",
      },
      {
        image: "/memoirs/paris/versailles-gate.jpg",
        place: "Palace of Versailles",
        caption:
          "The golden gate shines even on a cloudy day. Inside, every ceiling is a painting.",
      },
      {
        image: "/memoirs/paris/montmartre-maison-rose.jpg",
        place: "La Maison Rose, Montmartre",
        caption:
          "A little pink house with green shutters on a quiet hill street. The cutest corner of Paris.",
      },
      {
        image: "/memoirs/paris/sacre-coeur.jpg",
        place: "Sacré-Cœur, Montmartre",
        caption:
          "Colourful steps leading up to a white church on top of the hill. Worth every step of the climb.",
      },
      {
        image: "/memoirs/paris/disneyland-paris.jpg",
        place: "Disneyland Paris",
        caption:
          "A full day of feeling like a kid again, just outside the city.",
      },
    ],

    facts: [
      { label: "Eiffel Tower view", value: "Trocadéro, across the river" },
      { label: "Versailles", value: "About 30–35 min on the RER C" },
      { label: "Disneyland Paris", value: "About 40 min on the RER A" },
      { label: "Montmartre", value: "A hill in the north of Paris" },
      { label: "Time needed", value: "Four to six days" },
    ],
    tips: [
      "Watch the Eiffel Tower sparkle at night from Trocadéro.",
      "Book Louvre and Versailles tickets online, ahead of time.",
      "Wear comfortable shoes. Paris is best explored on foot, and there are lots of cobblestones.",
      "Keep your bag closed and in front of you in busy places and on the metro.",
    ],

    cities: ["Paris"],
  },
  {
    slug: "netherlands",
    country: "Netherlands",
    title: "Bikes, canals and blue houses in the Netherlands",
    summary: "Rainy canal walks in Amsterdam and colourful wooden houses in Zaandam.",
    cover: "/memoirs/netherlands/amsterdam-canal-bikes.jpg",
    // Optional: which part of the cover photo to show (default "center 30%").
    coverPosition: "center 55%",
    intro:
      "The Netherlands was grey, windy and full of life. Bikes everywhere, flowers on every bridge and little surprises around every corner.",

    slides: [
      {
        image: "/memoirs/netherlands/amsterdam-canal-bikes.jpg",
        place: "Amsterdam canals",
        caption:
          "Dark clouds, wet bricks and bikes on every railing. Even on a rainy day, the canals felt magical.",
      },
      {
        image: "/memoirs/netherlands/zaandam-blue-houses.jpg",
        place: "Zaandam",
        caption:
          "Blue wooden houses with white trim, right next to a hotel made of stacked green houses. I could not stop smiling here.",
      },
      {
        image: "/memoirs/netherlands/dam-square-pigeons.jpg",
        place: "Dam Square, Amsterdam",
        caption:
          "Making new friends in the busiest square in the city. The pigeons were very brave.",
      },
      {
        image: "/memoirs/netherlands/amsterdam-tram-bijenkorf.jpg",
        place: "Damrak, Amsterdam",
        caption:
          "Blue and white trams gliding past grand old buildings. The city has its own rhythm.",
      },
      {
        image: "/memoirs/netherlands/ripleys-amsterdam.jpg",
        place: "Ripley's Believe It or Not!, Amsterdam",
        caption:
          "Standing next to the tallest man in history. A fun, silly stop on a rainy afternoon.",
      },
    ],

    facts: [
      { label: "Zaandam", value: "About 12 minutes by train from Amsterdam Centraal" },
      { label: "Inntel Hotel Zaandam", value: "A façade of about 70 stacked Zaan houses" },
      { label: "Getting around", value: "Trams, trains and bikes" },
      { label: "Time needed", value: "Three to four days" },
    ],
    tips: [
      "Bring a raincoat or umbrella. The weather changes quickly.",
      "Watch out for bikes. Never walk in the red bike lanes.",
      "Take the short train ride to Zaandam for colourful houses and fewer crowds.",
      "Ride the trams to get around the city centre easily.",
    ],

    cities: ["Amsterdam", "Zaandam"],
  },
];

// Places I have been to and will write about next.
export const comingSoon = [
  "Vietnam",
  "Belgium",
];

// The 4 places shown in "Somewhere beautiful" on the home page, in order.
// A place without a story yet shows as "Coming soon".
export const homeFeatured = [
  { slug: "switzerland", name: "Switzerland" },
  { slug: "paris", name: "Paris" },
  { slug: "netherlands", name: "Netherlands" },
  { slug: "belgium", name: "Belgium" },
];

export function findMemoir(slug) {
  return memoirs.find((memoir) => memoir.slug === slug);
}
