# travelpackages

A marketplace where UK travel businesses list their packages with Instagram reels. Travellers browse, then message the seller on Instagram, WhatsApp or email. Built with Next.js, [Clerk](https://clerk.com), [Cloudflare D1](https://developers.cloudflare.com/d1/) and [Arc](https://github.com/kuratlielia/uiarc) components.

## Run it

```bash
npm install
npm run dev
```

Without the settings below, the site shows example packages and selling is off.

## Turn on selling

Selling is off for now: the site is deployed without a database, so it shows example packages.

To open it, create a D1 database, uncomment `d1_databases` in `wrangler.jsonc` with its ID, and run `npm run migrate`. Then add Clerk's secret key as below.

Clerk handles sign-in and Cloudflare D1 holds the packages. The site's public Clerk key is in `.env`.

- **On Cloudflare:** add `CLERK_SECRET_KEY` as a secret on the `travelpackages` Worker.
- **On your computer:** copy `.env.example` to `.env.local`, add the key there, then run `npm run migrate:local` once.

To make someone an admin, set their public metadata in the Clerk Dashboard to `{"role": "admin"}`. They can then approve packages at `/admin`.

## How it works

- Sellers sign up at `/sell`, add their business details, then their packages.
- A package is public only after an admin approves it. Editing it, or changing business details, sends it back for approval.
- Each seller has a page at `/sellers/their-instagram-name` to link from their bio.
- Instagram doesn't let a website fill in a DM, so the site copies the message for the traveller to paste. Enquiries aren't stored.
- Deleting a user in Clerk doesn't remove their packages. Take those down in `/admin`.

## Change the look and wording

The site name, intro and regions are in `lib/site.ts`. Colours and fonts are at the top of `app/globals.css`.

## Components

`components/arc/` holds the free, MIT-licensed Arc components this site uses, copied from the registry. The licence is in `components/arc/LICENSE`. To add another, copy its files from the Arc repository or use the shadcn CLI.

## Publish

The site runs on Cloudflare Workers through [OpenNext](https://opennext.js.org/cloudflare), set up in `wrangler.jsonc`. In Cloudflare, connect this repository to the `travelpackages` Worker with:

- Build command: `npm run build:cloudflare`
- Deploy command: `npm run deploy`

`npm run preview` runs the Cloudflare version on your computer.
