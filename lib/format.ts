import { SITE } from "./site";

export const money = (n: number) =>
  new Intl.NumberFormat(SITE.locale, { style: "currency", currency: SITE.currency, maximumFractionDigits: 0 }).format(n);

export const duration = (t: { nights: number }) => `${t.nights} nights, ${t.nights + 1} days`;
