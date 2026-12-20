// Travel Memoirs: my own trips, one entry per country.
// To add a country, copy the Malaysia entry, change the text, and put
// its photos in public/memoirs/<slug>/ (for example public/memoirs/vietnam/).
// `area` is the filter tab on the Travel Memoirs page (Asia, Middle East, Europe).
// Add `wide: true` to a slide whose photo is landscape, so it isn't cropped.

export const memoirs = [
  {
    slug: "malaysia",
    area: "Asia",
    country: "Malaysia",
    title: "From city towers to cloud bridges in Malaysia",
    summary:
      "City lights in Kuala Lumpur, old red streets in Melaka, a bridge in the sky in Langkawi and cool flower hills in Cameron Highlands.",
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
      {
        image: "/memoirs/malaysia/batu-caves.jpg",
        place: "Batu Caves, Selangor",
        caption:
          "Rainbow steps climbing up to a cave, with a giant golden statue standing guard. Every colour looked brighter here.",
      },
      {
        image: "/memoirs/malaysia/petronas-twin-towers.jpg",
        place: "Petronas Twin Towers, Kuala Lumpur",
        caption:
          "Silver towers glowing at night and a lot of laughing. Kuala Lumpur after dark is pure energy.",
      },
      {
        image: "/memoirs/malaysia/putrajaya.jpg",
        place: "Putrajaya",
        caption:
          "Giant colourful letters, green domes and wide open squares. A calm, rainy morning outside the big city.",
      },
      {
        image: "/memoirs/malaysia/melaka-red-square.jpg",
        place: "Dutch Square, Melaka",
        caption:
          "Old red buildings, yellow flowers and a big I LOVE MELAKA sign. The evening light made everything glow.",
      },
      {
        image: "/memoirs/malaysia/genting-skytropolis.jpg",
        place: "Genting Highlands",
        caption:
          "Cotton candy bigger than my face, in a theme park full of lights up in the mountains. I felt like a kid again.",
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
      { label: "Batu Caves", value: "272 colourful steps up to the cave temple" },
      { label: "Petronas Twin Towers", value: "452 m tall, in the heart of Kuala Lumpur" },
      { label: "Day trips from Kuala Lumpur", value: "Putrajaya, Batu Caves and Genting Highlands" },
      { label: "Melaka", value: "About 2 hours by bus from Kuala Lumpur (UNESCO old town)" },
    ],
    tips: [
      "Go early on a weekday to avoid the queues.",
      "Check the weather first: the cable car stops in strong wind or rain.",
      "Bring a light jacket and hold on to your hat. It gets windy at the top.",
      "Walk to the end of the bridge and look back for the best photo.",
      "Pack a warm layer for Cameron Highlands. It stays cool all year.",
      "Cover your shoulders and knees at Batu Caves, and keep snacks away from the monkeys.",
      "See the Twin Towers at night from KLCC Park, when they are fully lit.",
    ],

    // More places worth visiting (shown under My tips).
    spots: [
      {
        name: "Pantai Cenang, Langkawi",
        wiki: "Pantai Cenang",
        icon: "🏖️",
        note: "Langkawi's best-known beach, with soft sand and lovely sunsets.",
      },
      {
        name: "George Town, Penang",
        wiki: "George Town, Penang",
        icon: "🎨",
        note: "A UNESCO old town full of street art and famous hawker food.",
      },
      {
        name: "Petaling Street, Kuala Lumpur",
        wiki: "Petaling Street",
        icon: "🛍️",
        note: "Chinatown's busy market street for snacks and souvenirs.",
      },
      {
        name: "Tea plantations, Cameron Highlands",
        wiki: "Cameron Highlands",
        icon: "🍵",
        note: "Rolling green tea fields with a café and a view.",
      },
    ],

    // Places for the partner buttons (Klook, KKday).
    cities: ["Kuala Lumpur", "Melaka", "Langkawi", "Cameron Highlands"],
  },
  {
    slug: "hong-kong",
    area: "Asia",
    country: "Hong Kong",
    title: "Fairytales and city lights in Hong Kong",
    summary: "A castle, a mountain view, a giant ark and a skyline that glows at night.",
    cover: "/memoirs/hong-kong/disneyland-castle.jpg",
    intro:
      "Hong Kong is fast, bright and busy, but it also has quiet views and little bits of magic. I let myself be a kid again, and I did not want it to end.",

    slides: [
      {
        image: "/memoirs/hong-kong/disneyland-castle.jpg",
        place: "Hong Kong Disneyland",
        caption:
          "Even under grey clouds, the castle looked like it came out of a dream. I smiled the whole day without even trying.",
      },
      {
        image: "/memoirs/hong-kong/disneyland-ice-cream.jpg",
        place: "Main Street, Hong Kong Disneyland",
        caption:
          "A cold, sweet treat on a hot, sticky day, with the castle waiting at the end of the street.",
      },
      {
        image: "/memoirs/hong-kong/victoria-peak.jpg",
        place: "Victoria Peak",
        caption:
          "Wind in my hair, green hills below and the sea all the way to the islands. Worth the ride up.",
      },
      {
        image: "/memoirs/hong-kong/noahs-ark-ma-wan.jpg",
        place: "Noah's Ark, Ma Wan",
        caption:
          "Walking beside a giant wooden ark, with the big bridge right behind it. Such a fun surprise.",
      },
      {
        image: "/memoirs/hong-kong/victoria-harbour-night.jpg",
        place: "Victoria Harbour from Tsim Sha Tsui",
        caption:
          "The skyline lit up in every colour, reflected in the water. Just a short walk from where I stayed.",
      },
      {
        image: "/memoirs/hong-kong/evening-fountain.jpg",
        place: "An evening by the fountain",
        caption:
          "Warm lights, dancing water and a slow end to a busy day. This is how I like to finish a trip.",
      },
    ],

    facts: [
      { label: "Disneyland", value: "Lantau Island" },
      {
        label: "Getting there",
        value: "MTR to Sunny Bay, then the Disneyland Resort line",
      },
      { label: "Victoria Peak", value: "Take the Peak Tram up for the best views" },
      { label: "Best skyline view", value: "Tsim Sha Tsui waterfront, after dark" },
      { label: "Where I stayed", value: "Tsim Sha Tsui" },
      { label: "Time needed", value: "Three to four days" },
    ],
    tips: [
      "Compare ticket prices online before you go. Partner sites often have deals.",
      "Go to Disneyland on a weekday if you can. Weekends and holidays are much busier.",
      "Visit Victoria Peak on a clear day. Clouds can hide the view.",
      "Walk the Tsim Sha Tsui waterfront at night to see the skyline glow.",
      "Bring a small umbrella. The weather can change quickly.",
    ],

    // More places worth visiting (shown under My tips).
    spots: [
      {
        name: "Tian Tan Buddha, Lantau",
        wiki: "Tian Tan Buddha",
        icon: "🛕",
        note: "A giant bronze Buddha, reached by the Ngong Ping 360 cable car.",
      },
      {
        name: "Star Ferry",
        wiki: "Star Ferry",
        icon: "⛴️",
        note: "A cheap, classic boat ride across Victoria Harbour.",
      },
      {
        name: "Temple Street Night Market",
        wiki: "Temple Street, Hong Kong",
        icon: "🏮",
        note: "Street food, fortune tellers and bargains after dark.",
      },
      {
        name: "Ocean Park",
        wiki: "Ocean Park Hong Kong",
        icon: "🎢",
        note: "A theme park with rides, pandas and sea views.",
      },
    ],

    cities: ["Hong Kong"],
    // Optional: search hotels in a specific area instead of the whole city.
    hotelAreas: { "Hong Kong": "Tsim Sha Tsui" },
  },
  {
    slug: "macau",
    area: "Asia",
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
          "A red phone booth, Gothic towers and a London bus in the background. For a moment I really felt like I was in London.",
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

    // More places worth visiting (shown under My tips).
    spots: [
      {
        name: "Senado Square",
        wiki: "Senado Square",
        icon: "🏛️",
        note: "Wavy Portuguese tiles and pastel buildings, a short walk from St. Paul's.",
      },
      {
        name: "Taipa Village",
        wiki: "Taipa",
        icon: "🥧",
        note: "Old colourful houses and a food street famous for egg tarts.",
      },
      {
        name: "Macau Tower",
        wiki: "Macau Tower",
        icon: "🗼",
        note: "City views from the top, and the bungee jump if you dare.",
      },
      {
        name: "A-Ma Temple",
        wiki: "A-Ma Temple",
        icon: "🛕",
        note: "One of the oldest temples in Macau, by the harbour.",
      },
    ],

    cities: ["Macau"],
  },
  {
    slug: "dubai",
    area: "Middle East",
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
        image: "/memoirs/dubai/blume-breakfast-marina.jpg",
        wide: true,
        place: "Breakfast at Blume, Dubai Marina",
        caption:
          "A wooden tower of Turkish breakfast: warm simit, cheeses, honey and endless tea, with the yachts of the marina right outside.",
      },
      {
        image: "/memoirs/dubai/palm-jumeirah-boardwalk.jpg",
        place: "Palm Jumeirah boardwalk",
        caption:
          "Sea on one side, palm trees on the other and a strong breeze. I could have walked here forever.",
      },
      {
        image: "/memoirs/dubai/palm-boardwalk-blue-sky.jpg",
        place: "Palm Jumeirah, under blue skies",
        caption:
          "Not a single cloud, palm trees swaying in the wind and the pink boardwalk stretching along the sea.",
      },
      {
        image: "/memoirs/dubai/desert-safari-camp.jpg",
        place: "Desert safari camp",
        caption:
          "Scarves on, VIP passes around our necks, and the camp gate glowing gold behind us.",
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

    // More places worth visiting (shown under My tips).
    spots: [
      {
        name: "Dubai Marina",
        wiki: "Dubai Marina",
        icon: "🌇",
        note: "A waterfront walk among skyscrapers, best in the evening.",
      },
      {
        name: "Al Fahidi and Dubai Creek",
        wiki: "Al Fahidi Historical Neighbourhood",
        icon: "⛵",
        note: "Old Dubai's lanes, plus a short abra boat ride across the creek.",
      },
      {
        name: "Gold and Spice Souks",
        wiki: "Deira, Dubai",
        icon: "🪙",
        note: "Traditional markets in Deira, full of colour and smells.",
      },
      {
        name: "Museum of the Future",
        wiki: "Museum of the Future",
        icon: "🔭",
        note: "A striking building with exhibits about life in the years ahead.",
      },
    ],

    cities: ["Dubai"],
  },
  {
    slug: "abu-dhabi",
    area: "Middle East",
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

    // More places worth visiting (shown under My tips).
    spots: [
      {
        name: "Louvre Abu Dhabi",
        wiki: "Louvre Abu Dhabi",
        icon: "🖼️",
        note: "Art from around the world under a huge lace-like dome.",
      },
      {
        name: "Qasr Al Watan",
        wiki: "Qasr Al Watan",
        icon: "🏰",
        note: "A grand presidential palace that welcomes visitors.",
      },
      {
        name: "Corniche",
        wiki: "Abu Dhabi",
        icon: "🏖️",
        note: "A long seaside promenade with beaches and city views.",
      },
      {
        name: "Yas Waterworld",
        wiki: "Yas Waterworld",
        icon: "🌊",
        note: "A water park next to Ferrari World on Yas Island.",
      },
    ],

    cities: ["Abu Dhabi"],
  },
  {
    slug: "switzerland",
    area: "Europe",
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
        image: "/memoirs/switzerland/bern-aare-river.jpg",
        place: "River Aare, Bern",
        caption:
          "A turquoise river under stone bridges, and the cathedral tower rising over Bern's old town.",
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

    // More places worth visiting (shown under My tips).
    spots: [
      {
        name: "Jungfraujoch",
        wiki: "Jungfraujoch",
        icon: "🏔️",
        note: "A train ride up to snow and glaciers, called the Top of Europe.",
      },
      {
        name: "Harder Kulm, Interlaken",
        wiki: "Harder Kulm",
        icon: "🚠",
        note: "A funicular up to a viewpoint over two lakes.",
      },
      {
        name: "Mount Pilatus, Lucerne",
        wiki: "Pilatus (mountain)",
        icon: "🚞",
        note: "Cable cars and one of the steepest cogwheel railways in the world.",
      },
      {
        name: "Zermatt",
        wiki: "Zermatt",
        icon: "⛰️",
        note: "A car-free mountain village below the Matterhorn.",
      },
    ],

    cities: ["Lucerne", "Interlaken", "Zurich"],
  },
  {
    slug: "paris",
    area: "Europe",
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

    // More places worth visiting (shown under My tips).
    spots: [
      {
        name: "Seine river cruise",
        wiki: "Seine",
        icon: "🚢",
        note: "See the city's landmarks from the water, lovely at sunset.",
      },
      {
        name: "Musée d'Orsay",
        wiki: "Musée d'Orsay",
        icon: "🖼️",
        note: "Impressionist paintings inside an old railway station.",
      },
      {
        name: "Notre-Dame Cathedral",
        wiki: "Notre-Dame de Paris",
        icon: "⛪",
        note: "The famous Gothic cathedral on the Île de la Cité.",
      },
      {
        name: "Le Marais",
        wiki: "Le Marais",
        icon: "☕",
        note: "Old streets, small shops, cafés and pretty squares.",
      },
    ],

    cities: ["Paris"],
  },
  {
    slug: "netherlands",
    area: "Europe",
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

    // More places worth visiting (shown under My tips).
    spots: [
      {
        name: "Zaanse Schans",
        wiki: "Zaanse Schans",
        icon: "🏡",
        note: "Working windmills and wooden houses, right next to Zaandam.",
      },
      {
        name: "Keukenhof",
        wiki: "Keukenhof",
        icon: "🌷",
        note: "Millions of tulips in bloom, open in spring only.",
      },
      {
        name: "Rijksmuseum, Amsterdam",
        wiki: "Rijksmuseum",
        icon: "🖼️",
        note: "Dutch masterpieces, including Rembrandt's Night Watch.",
      },
      {
        name: "Giethoorn",
        wiki: "Giethoorn",
        icon: "🛶",
        note: "A quiet village where canals and footpaths replace roads.",
      },
    ],

    cities: ["Amsterdam", "Zaandam"],
  },
  {
    slug: "belgium",
    area: "Europe",
    country: "Belgium",
    title: "Waffles, flowers and old squares in Belgium",
    summary: "Four cities in one small country: Brussels, Antwerp, Ghent and Leuven.",
    cover: "/memoirs/belgium/leuven-garden.jpg",
    coverPosition: "center 62%",
    intro:
      "Belgium surprised me. In a few days I went from a giant silver atom to a palace of a train station, with warm waffles in between.",

    slides: [
      {
        image: "/memoirs/belgium/atomium.jpg",
        place: "Atomium, Brussels",
        caption:
          "Giant silver balls shining under the clouds. It looks like something from the future, but it is older than I thought.",
      },
      {
        image: "/memoirs/belgium/brussels-waffle.jpg",
        place: "Gaufre de Bruxelles, Brussels",
        caption:
          "Flowers, flags and the smell of fresh waffles. You cannot visit Belgium without stopping here.",
      },
      {
        image: "/memoirs/belgium/manneken-pis.jpg",
        place: "Manneken Pis, Brussels",
        caption:
          "So small, but so famous. He was wearing the red Belgium football kit the day I visited.",
      },
      {
        image: "/memoirs/belgium/antwerp-central-station.jpg",
        place: "Antwerp Central Station",
        caption:
          "Marble stairs, a glass dome and a golden clock. The most beautiful train station I have ever seen.",
      },
      {
        image: "/memoirs/belgium/antwerp-grote-markt.jpg",
        place: "Grote Markt, Antwerp",
        caption:
          "A grand city hall full of flags and the Brabo fountain in the middle. Antwerp has big-city energy.",
      },
      {
        image: "/memoirs/belgium/ghent-graslei.jpg",
        place: "Graslei, Ghent",
        caption:
          "Colourful old houses lined up along the water, with boats waiting to take you around. My favourite city in Belgium.",
      },
      {
        image: "/memoirs/belgium/ghent-old-post-office.jpg",
        place: "Old Post Office, Ghent",
        caption:
          "The old post office on Korenmarkt looks more like a palace. Matching caps, a sea of bicycles and a sky that couldn't decide.",
      },
      {
        image: "/memoirs/belgium/leuven-town-hall.jpg",
        place: "Town Hall, Leuven",
        caption:
          "Hundreds of stone statues looking down at me. I could not stop smiling.",
      },
      {
        image: "/memoirs/belgium/leuven-library.jpg",
        place: "University Library, Leuven",
        caption:
          "Suitcase in hand, one last stop before moving on. A beautiful library tower to say goodbye.",
      },
      {
        image: "/memoirs/belgium/leuven-garden.jpg",
        place: "A quiet garden",
        caption:
          "Tall trees, soft paths and fresh air. A slow walk after busy city days.",
      },
    ],

    facts: [
      { label: "Atomium", value: "102 m tall, built for Expo 58" },
      { label: "Cities in this story", value: "Brussels, Antwerp, Ghent, Leuven" },
      { label: "Getting around", value: "Trains link all four cities" },
      { label: "Time needed", value: "Four to five days" },
    ],
    tips: [
      "Stay in Brussels and take day trips by train to Antwerp, Ghent and Leuven.",
      "Try a waffle from a proper shop, not a street cart.",
      "Take a short boat ride in Ghent to see the old houses from the water.",
      "Bring an umbrella. Sun and rain can come in the same hour.",
    ],

    // More places worth visiting (shown under My tips).
    spots: [
      {
        name: "Grand-Place, Brussels",
        wiki: "Grand-Place",
        icon: "🏛️",
        note: "A golden square of guild houses, one of Europe's most beautiful.",
      },
      {
        name: "Bruges",
        wiki: "Bruges",
        icon: "🛶",
        note: "A fairytale medieval town of canals and cobbled streets.",
      },
      {
        name: "Gravensteen, Ghent",
        wiki: "Gravensteen",
        icon: "🏰",
        note: "A real medieval castle in the middle of the city.",
      },
      {
        name: "Cathedral of Our Lady, Antwerp",
        wiki: "Cathedral of Our Lady (Antwerp)",
        icon: "⛪",
        note: "A tall Gothic cathedral with paintings by Rubens.",
      },
    ],

    cities: ["Brussels", "Antwerp", "Ghent"],
  },
  {
    slug: "vietnam",
    area: "Asia",
    country: "Vietnam",
    title: "Clouds, mountains and train tracks in Vietnam",
    summary: "Misty mountain views in Sapa, the top of Fansipan and a glowing night on Hanoi's Train Street.",
    cover: "/memoirs/vietnam/moana-sky-piano.jpg",
    coverPosition: "center 45%",
    intro:
      "Vietnam felt like two worlds. Up in Sapa, everything was cool, quiet and wrapped in clouds. Down in Hanoi, the streets were warm, loud and full of light.",

    slides: [
      {
        image: "/memoirs/vietnam/i-love-sapa.jpg",
        place: "Sapa",
        caption:
          "Thick fog, cold air and a big red heart. Sapa welcomed me with clouds instead of views, and I loved it anyway.",
      },
      {
        image: "/memoirs/vietnam/moana-sky-piano.jpg",
        place: "Moana Sapa",
        caption:
          "A white piano in the middle of a pool, floating above the valley. It felt like playing music in the sky.",
      },
      {
        image: "/memoirs/vietnam/moana-bali-gate.jpg",
        place: "Gate of Heaven, Moana Sapa",
        caption:
          "Two tall stone gates and nothing but clouds in between. Arms up, big smiles, good company.",
      },
      {
        image: "/memoirs/vietnam/fansipan-summit.jpg",
        place: "Fansipan summit",
        caption:
          "The roof of Indochina. Blue sky above, clouds below and a shiny marker telling me I made it.",
      },
      {
        image: "/memoirs/vietnam/rong-may-rainbow-stairs.jpg",
        place: "Rong May Glass Bridge, near Sapa",
        caption:
          "Rainbow steps going down to a glass platform over the mountains. My legs were shaking a little.",
      },
      {
        image: "/memoirs/vietnam/cat-cat-village.jpg",
        place: "Cat Cat Village, Sapa",
        caption:
          "Dressed up in traditional clothes, with wooden houses glowing by the river. A night full of laughter.",
      },
      {
        image: "/memoirs/vietnam/sapa-sun-plaza.jpg",
        place: "Sun Plaza, Sapa town",
        caption:
          "Golden lights and big clocks in the evening chill. Sapa town looks like a little piece of Europe.",
      },
      {
        image: "/memoirs/vietnam/hanoi-train-street.jpg",
        place: "Train Street, Hanoi",
        caption:
          "Fairy lights, tiny cafés and real train tracks right between the houses. Hanoi at night is pure energy.",
      },
    ],

    facts: [
      { label: "Fansipan", value: "3,143 m, the highest peak in Indochina" },
      { label: "Getting up Fansipan", value: "Cable car from Sapa town" },
      { label: "Hanoi to Sapa", value: "About 5–6 hours by bus" },
      { label: "Sapa weather", value: "Cool and often foggy, cold in winter" },
      { label: "Time needed", value: "Five to seven days" },
    ],
    tips: [
      "Bring warm layers for Sapa. It can be cold and foggy even when Hanoi is warm.",
      "Go up Fansipan early in the morning for the best chance of clear skies.",
      "Book a sleeper bus or limousine van from Hanoi to Sapa ahead of time.",
      "On Train Street, sit at a café and follow the staff when a train is coming.",
    ],

    // More places worth visiting (shown under My tips).
    spots: [
      {
        name: "Ha Long Bay",
        wiki: "Ha Long Bay",
        icon: "⛵",
        note: "A boat cruise among thousands of limestone islands.",
      },
      {
        name: "Hoan Kiem Lake and Old Quarter, Hanoi",
        wiki: "Hoan Kiem Lake",
        icon: "🍜",
        note: "A calm lake beside busy streets full of food and shops.",
      },
      {
        name: "Muong Hoa Valley, Sapa",
        wiki: "Sa Pa",
        icon: "🌾",
        note: "Rice terraces and small villages, great for a guided walk.",
      },
      {
        name: "Trang An, Ninh Binh",
        wiki: "Tràng An",
        icon: "🛶",
        note: "A rowing boat trip through caves and rice fields.",
      },
    ],

    cities: ["Sapa", "Hanoi"],
  },
];

// Places I have been to and will write about next.
export const comingSoon = [];

// The 4 places shown in "Somewhere beautiful" on the home page, in order.
// A place without a story yet shows as "Coming soon".
export function findMemoir(slug) {
  return memoirs.find((memoir) => memoir.slug === slug);
}
