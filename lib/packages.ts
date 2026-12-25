import type { SceneName } from "./scenes";

export interface Trip {
  id: string;
  title: string;
  place: string;
  region: string;
  nights: number;
  price: number;
  scene: SceneName;
  image: string;
  reels: string[];
  dates: string;
  summary: string;
  itinerary: [title: string, detail: string][];
  included: string[];
  excluded: string[];
}

// SAMPLE packages. Replace the prices, itineraries and inclusions with your own.
//
// id      used in the page link: /trips/kerala (unique, no spaces)
// region  any name you like; the region filter is built from these
// price   starting price per person, a plain number (shown as "From")
// dates   when it runs, e.g. "Private trip, any day of the year"
// reels   Instagram reel links that play on the trip page and home page,
//         e.g. ["https://www.instagram.com/reel/ABC123/", "https://www.instagram.com/reel/DEF456/"]
// scene   built-in illustration: backwaters, mountains, desert, beach, terraces, skyline
// image   optional photo that replaces the illustration, e.g. "/images/kerala.jpg" (put the file in public/images)
export const PACKAGES: Trip[] = [
  {
    id: "morocco", title: "Morocco", place: "Marrakech, Atlas Mountains, Agafay", region: "Africa",
    nights: 3, price: 229, scene: "desert", image: "", reels: [], dates: "Private trip, any day of the year",
    summary: "Marrakech's souks, a day in the Atlas and a night in the Agafay desert.",
    itinerary: [
      ["Arrive in Marrakech", "Airport pickup, then dinner near Jemaa el-Fnaa square."],
      ["Marrakech", "Bahia Palace, the souks and the Koutoubia gardens with a local guide."],
      ["Atlas and Agafay", "Morning in the Ourika valley, then a camel ride and a night in a desert camp."],
      ["Departure", "Breakfast at camp and transfer to Marrakech airport."],
    ],
    included: ["2 riad nights and 1 desert camp night", "Breakfast and dinner", "Private car and driver", "Airport transfers"],
    excluded: ["Flights", "Travel insurance", "Lunch"],
  },
  {
    id: "algarve", title: "Algarve", place: "Lagos, Benagil, Faro", region: "Europe",
    nights: 4, price: 319, scene: "beach", image: "", reels: [], dates: "Private trip, April to October",
    summary: "Golden cliffs, sea caves and long lunches on Portugal's south coast.",
    itinerary: [
      ["Arrive in Faro", "Airport pickup and transfer to Lagos."],
      ["Lagos", "Ponta da Piedade cliffs, then the afternoon on Dona Ana beach."],
      ["Benagil", "Boat trip along the sea caves and a stop in Carvoeiro."],
      ["Sagres", "Drive to the cape at the south-west tip of Europe for sunset."],
      ["Departure", "A walk around Faro old town, then airport transfer."],
    ],
    included: ["4 hotel nights", "Daily breakfast", "Benagil boat trip", "Private car for day trips"],
    excluded: ["Flights", "Travel insurance", "Lunch and dinner"],
  },
  {
    id: "kerala", title: "Kerala", place: "Kochi, Munnar, Alleppey", region: "Asia",
    nights: 5, price: 389, scene: "backwaters", image: "", reels: [], dates: "Private trip, any day of the year",
    summary: "Tea hills first, then a night on a houseboat drifting through the backwaters.",
    itinerary: [
      ["Arrive in Kochi", "Airport pickup and an evening walk past the fishing nets at Fort Kochi."],
      ["Drive to Munnar", "Climb through spice country, stopping at Cheeyappara falls."],
      ["Munnar tea hills", "Tea estate visit, Mattupetty dam and Echo Point."],
      ["Down to Alleppey", "Scenic drive to the coast, with the evening free by the beach."],
      ["Houseboat", "Board at noon and cruise the canals. All meals are cooked on board."],
      ["Departure", "Breakfast on the water, then transfer to Kochi airport."],
    ],
    included: ["4 hotel nights and 1 houseboat night", "Daily breakfast, all meals on the houseboat", "Private car and driver", "Airport transfers"],
    excluded: ["Flights", "Entry tickets", "Lunch and dinner on land"],
  },
  {
    id: "dubai", title: "Dubai", place: "Downtown, Marina, Abu Dhabi", region: "Middle East",
    nights: 4, price: 549, scene: "skyline", image: "", reels: [], dates: "Private trip, any day of the year",
    summary: "The skyline, the old souks, a desert evening and a day in Abu Dhabi.",
    itinerary: [
      ["Arrive in Dubai", "Transfer to your hotel and an evening dhow cruise."],
      ["City day", "Old souks by abra, then Burj Khalifa and the fountain show."],
      ["Desert safari", "Free morning, then dunes and a barbecue dinner at camp."],
      ["Abu Dhabi", "Sheikh Zayed Grand Mosque and the Corniche."],
      ["Departure", "Last shopping stop and airport transfer."],
    ],
    included: ["4 hotel nights", "Daily breakfast, 2 dinners", "Burj Khalifa ticket", "Desert safari and Abu Dhabi tour"],
    excluded: ["Flights", "Visa fees", "Tourism tax paid at the hotel"],
  },
  {
    id: "bali", title: "Bali", place: "Ubud, Kintamani, Seminyak", region: "Asia",
    nights: 6, price: 479, scene: "terraces", image: "", reels: [], dates: "Private trip, any day of the year",
    summary: "Rice terraces and temples around Ubud, then slow days by the sea.",
    itinerary: [
      ["Arrive in Bali", "Airport pickup and drive to Ubud."],
      ["Ubud", "Tegallalang rice terraces, the monkey forest and the art market."],
      ["Kintamani", "Mount Batur views and the spring temple at Tirta Empul."],
      ["To Seminyak", "Stop at Tanah Lot temple for sunset."],
      ["Nusa Penida", "Full-day boat trip to Kelingking and Crystal Bay."],
      ["Free day", "Beach, spa or a surf lesson."],
      ["Departure", "Transfer to Denpasar airport."],
    ],
    included: ["3 nights in Ubud and 3 in Seminyak", "Daily breakfast", "Nusa Penida boat trip", "Private car for sightseeing"],
    excluded: ["Flights", "Visa on arrival", "Travel insurance"],
  },
  {
    id: "ladakh", title: "Ladakh", place: "Leh, Nubra, Pangong", region: "Asia",
    nights: 6, price: 449, scene: "mountains", image: "", reels: [], dates: "Private trip, June to September",
    summary: "High passes, cold desert dunes and a lake that changes colour through the day.",
    itinerary: [
      ["Arrive in Leh", "A full rest day to adjust to the altitude."],
      ["Around Leh", "Shanti Stupa, Leh Palace and the old market at an easy pace."],
      ["Sham Valley", "The Indus and Zanskar confluence, and Alchi monastery."],
      ["Over Khardung La to Nubra", "Cross the pass and reach the dunes at Hunder by afternoon."],
      ["Nubra to Pangong", "Follow the Shyok river to a lakeside camp."],
      ["Back to Leh", "Sunrise at the lake, then return over Chang La."],
      ["Departure", "Morning transfer to Leh airport."],
    ],
    included: ["4 hotel nights and 2 camp nights", "Breakfast and dinner", "Private car and driver", "Inner line permits"],
    excluded: ["Flights", "Lunch", "Camel and bike rides"],
  },
];
