export const SITE = {
  name: "Travel Packages",
  heading: "Holidays from UK travel sellers",
  intro: "Browse packages, watch the reels, then message the seller directly.",
  currency: "GBP",
  locale: "en-GB",
  // Steps in the budget filter, per person
  budgets: [250, 500, 750, 1000],
};

export const REGIONS = ["UK and Ireland", "Europe", "Africa", "Middle East", "Asia", "North America", "South America", "Caribbean", "Oceania"];

export const instagramUrl = (handle: string) => `https://www.instagram.com/${encodeURIComponent(handle)}/`;
