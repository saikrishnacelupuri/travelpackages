const pkg = PACKAGES.find((p) => p.id === new URLSearchParams(location.search).get("id"));
const main = document.getElementById("main");
const list = (items) => items.map((i) => `<li>${esc(i)}</li>`).join("");

if (!pkg) {
  document.title = `Package not found | ${SITE.name}`;
  main.innerHTML = `<div class="wrap missing"><h1>We couldn't find that package</h1>
    <p>It may have been renamed or withdrawn.</p><a class="button" href="index.html">See all packages</a></div>`;
} else {
  document.title = `${pkg.title}, ${duration(pkg)} | ${SITE.name}`;
  document.querySelector('meta[name="description"]').content = pkg.summary;
  main.innerHTML = `
    <div class="wrap detail">
      <article>
        <div class="head">
          <div class="banner">${sceneMarkup(pkg)}</div>
          <div>
            <a href="index.html">All packages</a>
            <h1>${esc(pkg.title)}</h1>
            <p class="place">${esc(pkg.place)}</p>
            <p class="lead">${esc(pkg.summary)}</p>
            ${/^https:\/\//.test(pkg.reel) ? `<p class="reel"><a href="${esc(pkg.reel)}" target="_blank" rel="noopener">Watch the reel on Instagram</a></p>` : ""}
          </div>
        </div>
        <h2>Day by day</h2>
        <ol class="days">${pkg.itinerary.map(([t, d], i) =>
          `<li><span class="day">Day ${i + 1}</span><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></li>`).join("")}</ol>
        <div class="lists">
          <section><h2>Included</h2><ul class="yes">${list(pkg.included)}</ul></section>
          <section><h2>Not included</h2><ul class="no">${list(pkg.excluded)}</ul></section>
        </div>
      </article>
      <aside id="enquire">
        <p class="price">From <strong>${money(pkg.price)}</strong> per person</p>
        <p>${duration(pkg)}</p>
        <p>${esc(pkg.dates)}</p>
        <form id="enquiry">
          <label>Your name<input name="name" autocomplete="name" required></label>
          <label>Phone number${igUser ? " (optional)" : ""}<input name="phone" type="tel" autocomplete="tel" ${igUser ? "" : "required"} pattern="[0-9+ \\(\\)\\-]{7,20}" title="Digits, spaces and + only"></label>
          <div class="pair">
            <label>Travel date<input name="date" type="date" required></label>
            <label>Travellers<input name="people" type="number" min="1" max="50" value="2" required></label>
          </div>
          <label>Anything else? (optional)<textarea name="note" rows="3"></textarea></label>
          <div id="send"></div>
          <p id="status" role="status"></p>
        </form>
        <div id="dm" hidden>
          <h2>Paste this into our chat</h2>
          <p id="copied" role="status"></p>
          <textarea id="message" rows="9" readonly aria-label="Your message"></textarea>
          <a class="button" target="_blank" rel="noopener">Open Instagram chat</a>
          <button class="button quiet" type="button" id="copy">Copy message again</button>
          <button class="link" type="button" id="edit">Change details</button>
        </div>
      </aside>
    </div>
    <a class="bar" href="#enquire"><span>From <strong>${money(pkg.price)}</strong> per person</span><span class="button">Enquire</span></a>`;

  const form = document.getElementById("enquiry");
  const today = new Date();
  form.date.min = [today.getFullYear(), today.getMonth() + 1, today.getDate()].map((n) => String(n).padStart(2, "0")).join("-");

  const send = document.getElementById("send");
  const channels = [
    igUser && ["instagram", "Message us on Instagram"],
    SITE.whatsapp && ["whatsapp", "Send on WhatsApp"],
    SITE.email && ["email", "Send by email"],
  ].filter(Boolean);
  send.innerHTML = channels.map(([v, label], i) => `<button class="button ${i ? "quiet" : ""}" value="${v}">${label}</button>`).join("") ||
    `<button class="button" disabled>Send enquiry</button>
    <p class="setup">Enquiries aren't switched on yet. Site owner: add your Instagram username in js/config.js.</p>`;

  // Instagram can't open a chat with text already typed, so copy the message
  // and let the visitor paste it. It stays on screen in case copying is blocked.
  const dm = document.getElementById("dm");
  const box = document.getElementById("message");
  const copy = async () => {
    let ok = true;
    try { await navigator.clipboard.writeText(box.value); }
    catch { box.select(); ok = document.execCommand("copy"); }
    document.getElementById("copied").textContent = ok
      ? "Message copied. Open the chat, paste it and press send."
      : "Select the message below and copy it, then paste it into the chat.";
  };
  dm.querySelector("a").href = `https://ig.me/m/${encodeURIComponent(igUser)}`;
  document.getElementById("copy").addEventListener("click", copy);
  document.getElementById("edit").addEventListener("click", () => { dm.hidden = true; form.hidden = false; form.name.focus(); });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(form));
    const when = new Date(`${f.date}T00:00`).toLocaleDateString(SITE.locale, { day: "numeric", month: "long", year: "numeric" });
    const text = [`Hi, I'd like to know more about the ${pkg.title} package (${duration(pkg)}).`, "",
      `Name: ${f.name}`, ...(f.phone.trim() ? [`Phone: ${f.phone.trim()}`] : []), `Travel date: ${when}`, `Travellers: ${f.people}`,
      ...(f.note.trim() ? [`Note: ${f.note.trim()}`] : [])].join("\n");
    const channel = e.submitter?.value || channels[0]?.[0];
    if (channel === "instagram") {
      box.value = text;
      form.hidden = true;
      dm.hidden = false;
      copy();
      dm.querySelector("a").focus({ preventScroll: true });
      document.getElementById("enquire").scrollIntoView({ block: "start" });
      return;
    }
    const viaEmail = channel === "email";
    if (viaEmail) {
      location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`${pkg.title} package enquiry`)}&body=${encodeURIComponent(text)}`;
    } else {
      window.open(`https://wa.me/${SITE.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    }
    document.getElementById("status").textContent = `Your message is ready in ${viaEmail ? "your email app" : "WhatsApp"}. Press send there to reach us.`;
  });
}
