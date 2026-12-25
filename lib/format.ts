import { SITE } from "./site";

export const money = (n: number) =>
  new Intl.NumberFormat(SITE.locale, { style: "currency", currency: SITE.currency, maximumFractionDigits: 0 }).format(n);

export const nights = (n: number) => `${n} ${n === 1 ? "night" : "nights"}`;
export const duration = (t: { nights: number }) => `${nights(t.nights)}, ${t.nights + 1} days`;
