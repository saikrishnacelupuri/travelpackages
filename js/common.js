const esc = (v) => String(v).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const money = (n) => new Intl.NumberFormat(SITE.locale, { style: "currency", currency: SITE.currency, maximumFractionDigits: 0 }).format(n);
const duration = (p) => `${p.nights} nights, ${p.nights + 1} days`;

document.querySelectorAll("[data-site-name]").forEach((el) => (el.textContent = SITE.name));
