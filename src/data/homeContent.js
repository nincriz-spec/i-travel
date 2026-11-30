// Content shown on the home page: search tabs, popular destinations and deals.

export const bookingTypes = ["Hotels", "Flights", "Activities", "Package Tours"];

// Popular destinations (postcards): clicking one fills in the search box.
// Photos are from Unsplash, which allows free use.
export const destinations = [
  {
    name: "Kyoto",
    country: "Japan",
    vibe: "Temples, tea houses and autumn leaves",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Bali",
    country: "Indonesia",
    vibe: "Beaches, rice terraces and sunsets",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Seoul",
    country: "South Korea",
    vibe: "Palaces, street food and K-culture",
    image:
      "https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Paris",
    country: "France",
    vibe: "Cafés, art and timeless charm",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=700&q=80",
  },
];

export const deals = [
  {
    category: "HOTEL DEALS",
    title: "Stay somewhere beautiful",
    description: "Explore accommodation options for your next getaway.",
    image:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=85",
    button: "Explore stays",
    tab: "Hotels",
  },
  {
    category: "FLIGHT DEALS",
    title: "Let the journey begin",
    description: "Start planning your next adventure around the world.",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=85",
    button: "Explore flights",
    tab: "Flights",
  },
  {
    category: "EXPERIENCES",
    title: "Make every moment count",
    description: "Find inspiration for memorable activities and experiences.",
    image:
      "https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=900&q=85",
    button: "Discover experiences",
    tab: "Activities",
  },
];
