import { parseReel } from "./reels";
import { SCENES } from "./scenes";
import { REGIONS } from "./site";
import type { Errors, Seller, TripInput } from "./types";

// Server actions can be called with anything, so nothing here trusts its input's type.
const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");
const list = (value: unknown) => (Array.isArray(value) ? value.map(text).filter(Boolean) : []);

const MAX_REELS = 6;

export function checkTrip(raw: TripInput): { trip: TripInput; errors: Errors<TripInput> } {
  const errors: Errors<TripInput> = {};
  const input = (raw ?? {}) as Partial<Record<keyof TripInput, unknown>>;
  const nights = Number(input.nights);
  const days = Array.isArray(input.itinerary) ? input.itinerary : [];
  const trip: TripInput = {
    title: text(input.title), place: text(input.place), region: text(input.region),
    nights, price: Number(input.price), scene: text(input.scene) as TripInput["scene"],
    dates: text(input.dates), summary: text(input.summary), reels: list(input.reels),
    itinerary: days.map((day) => [text(day?.[0]), text(day?.[1])]),
    included: list(input.included), excluded: list(input.excluded),
  };

  const need = (key: "title" | "place" | "dates" | "summary", max: number, message: string) => {
    if (!trip[key]) errors[key] = message;
    else if (trip[key].length > max) errors[key] = `Keep this to ${max} characters or fewer`;
  };
  need("title", 40, "Enter a destination, such as Morocco");
  need("place", 80, "Enter the places visited, such as Marrakech, Agafay");
  need("dates", 80, "Say when it runs, such as April to October");
  need("summary", 160, "Describe the trip in a sentence or two");
  if (!REGIONS.includes(trip.region)) errors.region = "Choose a region";
  if (!Object.hasOwn(SCENES, trip.scene)) errors.scene = "Choose an illustration";
  if (!Number.isInteger(nights) || nights < 1 || nights > 30) errors.nights = "Enter between 1 and 30 nights";
  if (!Number.isInteger(trip.price) || trip.price < 1 || trip.price > 50000) errors.price = "Enter a whole number of pounds, up to 50,000";

  const badReel = trip.reels.find((link) => !parseReel(link));
  if (badReel) errors.reels = `"${badReel.slice(0, 60)}" isn't a reel link. In Instagram, use Share, then Copy link`;
  else if (trip.reels.length > MAX_REELS) errors.reels = `Add up to ${MAX_REELS} reels`;

  if (!errors.nights && trip.itinerary.length !== nights + 1) errors.itinerary = "Add a plan for every day";
  const emptyDay = trip.itinerary.findIndex(([title]) => !title);
  if (emptyDay >= 0) errors.itinerary = `Enter a heading for day ${emptyDay + 1}`;
  if (trip.itinerary.some(([title, detail]) => title.length > 80 || detail.length > 400)) errors.itinerary = "Keep headings to 80 characters and descriptions to 400";

  if (!trip.included.length) errors.included = "List at least one thing that's included";
  for (const key of ["included", "excluded"] as const) {
    if (trip[key].length > 20 || trip[key].some((x) => x.length > 100)) errors[key] = "Use up to 20 lines of 100 characters or fewer";
  }
  return { trip, errors };
}

export type ProfileInput = Seller & { ukBased: boolean };

export function checkProfile(raw: ProfileInput): { seller: Seller; errors: Errors<ProfileInput> } {
  const errors: Errors<ProfileInput> = {};
  const input = (raw ?? {}) as Partial<Record<keyof ProfileInput, unknown>>;
  const seller: Seller = {
    name: text(input.name), town: text(input.town),
    // Accept "name", "@name" or a pasted profile link.
    instagram: text(input.instagram).replace(/^(https?:\/\/)?(www\.)?instagram\.com\//i, "").replace(/^@/, "").replace(/[/?].*$/, "").toLowerCase(),
    // Stored the way wa.me links need it: country code, digits only.
    whatsapp: text(input.whatsapp).replace(/[\s()+-]/g, "").replace(/^0044/, "44").replace(/^440/, "44").replace(/^0/, "44"),
    email: text(input.email), atol: text(input.atol).replace(/^atol\s*/i, ""),
  };
  if (!seller.name || seller.name.length > 60) errors.name = "Enter your business name, up to 60 characters";
  if (!seller.town || seller.town.length > 60) errors.town = "Enter your UK town or city";
  if (!/^[a-z0-9._]{1,30}$/.test(seller.instagram)) errors.instagram = "Enter your Instagram username, such as @yourbusiness";
  if (seller.whatsapp && !/^447\d{9}$/.test(seller.whatsapp)) errors.whatsapp = "Enter a UK mobile number, such as 07700 900123";
  if (seller.email && (seller.email.length > 200 || !/^[^\s@?&]+@[^\s@?&]+\.[^\s@?&]+$/.test(seller.email))) errors.email = "Enter an email address, such as name@example.co.uk";
  if (seller.atol && !/^T?\d{4,5}$/i.test(seller.atol)) errors.atol = "Enter the number on your ATOL licence, such as 12345";
  if (input.ukBased !== true) errors.ukBased = "Only UK-based businesses can sell here";
  return { seller, errors };
}
