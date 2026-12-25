const esc = (v) => String(v).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const money = (n) => new Intl.NumberFormat(SITE.locale, { style: "currency", currency: SITE.currency, maximumFractionDigits: 0 }).format(n);
const duration = (p) => `${p.nights} nights, ${p.nights + 1} days`;

// Accept "name", "@name" or a pasted profile link.
const igUser = SITE.instagram.trim().replace(/^(https?:\/\/)?(www\.)?instagram\.com\//i, "").replace(/^@/, "").replace(/[/?].*$/, "");

document.querySelectorAll("[data-site-name]").forEach((el) => (el.textContent = SITE.name));
document.querySelectorAll("[data-instagram]").forEach((el) => {
  if (!igUser) return;
  el.href = `https://www.instagram.com/${encodeURIComponent(igUser)}/`;
  el.textContent = `@${igUser}`;
  el.hidden = false;
});
