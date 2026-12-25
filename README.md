# travelpackages

A marketplace where UK travel businesses list their packages with Instagram reels. Travellers browse, then message the seller on Instagram, WhatsApp or email. Built with Next.js, [Clerk](https://clerk.com), [Supabase](https://supabase.com) and [Arc](https://github.com/kuratlielia/uiarc) components.

## Run it

```bash
npm install
npm run dev
```

Without the settings below, the site shows example packages and selling is off.

## Turn on selling

Copy `.env.example` to `.env.local` and fill it in, or add the same variables in Vercel:

- `DATABASE_URL`: in Supabase, open Connect and copy the **Transaction pooler** address, with your database password filled in. Vercel can't reach the direct address. `npm run build` creates the tables in a private `marketplace` schema; for local work run `npm run migrate` with the variable set. `POSTGRES_URL` works too.
- `DATABASE_CA_CERT` (optional): the certificate from Supabase's database settings. Connections are always encrypted; this also checks the server's identity.
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY`: from the Clerk Dashboard.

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

Vercel builds a preview for every branch and publishes `main`.
