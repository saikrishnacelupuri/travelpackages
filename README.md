# travelpackages

A link-in-bio website for travel businesses that sell through Instagram. Followers browse trips, read the day-by-day plan, and send their dates as an Instagram DM. Plain HTML, CSS and JavaScript, with nothing to install or build.

## View it

Open `index.html` in a browser.

## Set it up for a business

1. **Business details:** set the name, Instagram username and currency in `js/config.js`. WhatsApp and email are optional extras.
2. **Trips:** edit `js/packages.js`. The trips there are samples, so replace the prices and plans before going live.
3. **Photos and reels:** put a photo in `images/` and set `image: "images/your-photo.jpg"`, or paste a reel link into `reel`. Without a photo, the trip shows its illustration.

Each business gets its own copy of the site with its own `config.js` and `packages.js`.

## How Instagram enquiries work

Instagram doesn't let a website fill in a DM. The site writes the message, copies it, and opens the chat, where the visitor pastes it and presses send. Nothing is stored on the site.

To send someone a single trip, share its link, for example `package.html?id=morocco`.

## Publish

Upload the folder to any static host, such as GitHub Pages, Netlify or Cloudflare Pages, then put the address in the Instagram bio.
