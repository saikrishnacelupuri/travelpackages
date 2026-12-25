// SAMPLE packages. Replace the prices, itineraries and inclusions with your own.
//
// id      used in the page link: package.html?id=kerala (unique, no spaces)
// region  "India" or "International" (drives the filter)
// price   per person, a plain number
// scene   built-in illustration: backwaters, mountains, desert, beach, terraces, skyline
// image   optional photo that replaces the illustration, e.g. "images/kerala.jpg"
const PACKAGES = [
  {
    id: "kerala", title: "Kerala", place: "Kochi, Munnar, Alleppey", region: "India",
    nights: 5, price: 24500, scene: "backwaters", image: "",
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
    id: "ladakh", title: "Ladakh", place: "Leh, Nubra, Pangong", region: "India",
    nights: 6, price: 32900, scene: "mountains", image: "",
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
  {
    id: "rajasthan", title: "Rajasthan", place: "Jaipur, Jodhpur, Jaisalmer", region: "India",
    nights: 7, price: 36800, scene: "desert", image: "",
    summary: "Three fort cities, ending with a night under canvas in the Thar desert.",
    itinerary: [
      ["Arrive in Jaipur", "Pickup and an evening in the bazaars of the old city."],
      ["Jaipur", "Amber Fort, City Palace and Hawa Mahal."],
      ["Drive to Jodhpur", "Stop at Pushkar lake on the way."],
      ["Jodhpur", "Mehrangarh Fort and the blue lanes below it."],
      ["Drive to Jaisalmer", "Reach the golden city in time for sunset at Gadisar lake."],
      ["Jaisalmer", "The living fort and the merchants' havelis."],
      ["Sam sand dunes", "Afternoon camel ride, folk music and a night in a desert camp."],
      ["Departure", "Transfer to Jaisalmer airport or railway station."],
    ],
    included: ["6 hotel nights and 1 desert camp night", "Daily breakfast, dinner at the camp", "Private car and driver", "Camel ride"],
    excluded: ["Flights and trains", "Monument tickets", "Guide fees"],
  },
  {
    id: "goa", title: "Goa", place: "Candolim, Panjim, Palolem", region: "India",
    nights: 3, price: 13900, scene: "beach", image: "",
    summary: "A long weekend split between beach time and the old Portuguese quarter.",
    itinerary: [
      ["Arrive in Goa", "Transfer to Candolim, with the evening free on the beach."],
      ["Old Goa and Panjim", "Basilica of Bom Jesus, then the painted houses of Fontainhas."],
      ["South Goa", "Day trip to Palolem, with time to swim and kayak."],
      ["Departure", "Breakfast and airport transfer."],
    ],
    included: ["3 hotel nights near the beach", "Daily breakfast", "Two sightseeing days by car", "Airport transfers"],
    excluded: ["Flights", "Water sports", "Lunch and dinner"],
  },
  {
    id: "bali", title: "Bali", place: "Ubud, Kintamani, Seminyak", region: "International",
    nights: 6, price: 58500, scene: "terraces", image: "",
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
    id: "dubai", title: "Dubai", place: "Downtown, Marina, Abu Dhabi", region: "International",
    nights: 4, price: 64900, scene: "skyline", image: "",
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
];
