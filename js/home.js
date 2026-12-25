const form = document.getElementById("filters");
const grid = document.getElementById("grid");
const count = document.getElementById("count");
const fields = ["q", "region", "length", "budget", "sort"];

const LENGTHS = { short: (n) => n <= 4, medium: (n) => n === 5 || n === 6, long: (n) => n >= 7 };
const SORTS = { "price-low": (a, b) => a.price - b.price, "price-high": (a, b) => b.price - a.price, shortest: (a, b) => a.nights - b.nights };

for (const region of new Set(PACKAGES.map((p) => p.region))) form.region.add(new Option(region, region));
for (const n of SITE.budgets) form.budget.add(new Option(`Up to ${money(n)}`, n));

function card(p) {
  return `<li><a class="card" href="package.html?id=${encodeURIComponent(p.id)}">
    <div class="poster">${sceneMarkup(p)}</div>
    <h3>${esc(p.title)}</h3>
    <p class="place">${esc(p.place)}</p>
    <p class="summary">${esc(p.summary)}</p>
    <p class="meta"><span>${duration(p)}</span><span>From <strong>${money(p.price)}</strong> per person</span></p>
    <p class="dates">${esc(p.dates)}</p>
  </a></li>`;
}

function render() {
  const f = Object.fromEntries(new FormData(form));
  const q = f.q.trim().toLowerCase();
  const found = PACKAGES.filter((p) =>
    (!q || `${p.title} ${p.place} ${p.summary}`.toLowerCase().includes(q)) &&
    (!f.region || p.region === f.region) &&
    (!LENGTHS[f.length] || LENGTHS[f.length](p.nights)) &&
    (!f.budget || p.price <= Number(f.budget)));
  if (SORTS[f.sort]) found.sort(SORTS[f.sort]);

  grid.innerHTML = found.map(card).join("");
  document.getElementById("empty").hidden = found.length > 0;
  count.textContent = `${found.length} ${found.length === 1 ? "package" : "packages"}`;

  // Keep filters in the address so a filtered list can be shared and survives Back.
  const params = new URLSearchParams();
  for (const k of fields) if (f[k].trim()) params.set(k, f[k].trim());
  history.replaceState(null, "", params.size ? `?${params}` : location.pathname);
}

const saved = new URLSearchParams(location.search);
for (const k of fields) {
  if (!saved.has(k)) continue;
  form[k].value = saved.get(k);
  if (form[k].selectedIndex === -1) form[k].selectedIndex = 0;
}
form.addEventListener("input", render);
form.addEventListener("submit", (e) => { e.preventDefault(); render(); });
document.getElementById("clear").addEventListener("click", () => { form.reset(); render(); form.q.focus(); });

const more = document.getElementById("more");
more.addEventListener("click", () => {
  const open = form.classList.toggle("open");
  more.setAttribute("aria-expanded", open);
});
// Don't hide filters that arrived already set in a shared link.
if (["region", "length", "budget", "sort"].some((k) => form[k].value)) more.click();

document.getElementById("heading").textContent = SITE.heading;
document.getElementById("intro").textContent = SITE.intro;
document.title = `${SITE.name}: ${SITE.heading}`;
render();
