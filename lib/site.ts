// Everything that changes from one business to the next. Edit this file first.
export const SITE = {
  name: "Travel Packages",
  heading: "Holidays planned day by day",
  intro: "Pick a trip, read the full plan, then message us your dates.",

  // Instagram username without the @. Enquiries open a DM to this account.
  instagram: "",
  // Optional extras. WhatsApp: country code then number, digits only, e.g. "447700900123"
  whatsapp: "",
  email: "",

  currency: "GBP",
  locale: "en-GB",
  // Steps in the budget filter, per person
  budgets: [250, 500, 750],
};

// Accept "name", "@name" or a pasted profile link.
export const igUser = SITE.instagram.trim()
  .replace(/^(https?:\/\/)?(www\.)?instagram\.com\//i, "")
  .replace(/^@/, "")
  .replace(/[/?].*$/, "");
