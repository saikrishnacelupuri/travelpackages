# travelpackages

A travel package listing site: filterable packages, a day-by-day page for each one, and an enquiry form that opens WhatsApp or email. Plain HTML, CSS and JavaScript, with nothing to install or build.

## View it

Open `index.html` in a browser.

## Make it yours

1. **Business details:** set your name, WhatsApp number and email in `js/config.js`. The enquiry form stays switched off until you add a number or an email.
2. **Packages:** edit `js/packages.js`. The packages there are samples, so replace the prices and itineraries before going live.
3. **Photos:** put a photo in `images/` and set `image: "images/your-photo.jpg"` on the package. Without one, the package shows its illustration.

## Publish

Upload the folder to any static host, such as GitHub Pages, Netlify or Cloudflare Pages.

Enquiries are not stored anywhere. The visitor sends the prepared message from their own WhatsApp or email.
