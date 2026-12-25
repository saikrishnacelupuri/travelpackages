# travelpackages

A link-in-bio website for travel businesses that sell through Instagram. Followers browse trips, read the day-by-day plan, and send their dates as an Instagram DM. Built with Next.js and [Arc](https://github.com/kuratlielia/uiarc) components.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Set it up for a business

1. **Business details:** set the name, Instagram username and currency in `lib/site.ts`. WhatsApp and email are optional extras. Enquiries stay off until you add at least one of the three.
2. **Trips:** edit `lib/packages.ts`. The trips there are samples, so replace the prices and plans before going live.
3. **Photos and reels:** put a photo in `public/images/` and set `image: "/images/your-photo.jpg"`. Without a photo, the trip shows its illustration. Paste Instagram links into `reels` to play them on the trip page and home page. The account and reel must be public, with embedding allowed in Instagram's settings.
4. **Colours and fonts:** change the settings at the top of `app/globals.css`.

## How Instagram enquiries work

Instagram doesn't let a website fill in a DM. The site writes the message, copies it, and opens the chat, where the visitor pastes it and presses send. Nothing is stored on the site.

Each trip has its own link, such as `/trips/morocco`, with a preview image for chats.

## Components

`components/arc/` holds the free, MIT-licensed Arc components this site uses, copied from the registry. The licence is in `components/arc/LICENSE`. To add another, copy its files from the Arc repository or use the shadcn CLI.

## Publish

Vercel builds a preview for every branch and publishes `main`.
