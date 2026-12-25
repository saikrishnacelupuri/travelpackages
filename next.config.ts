import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const config: NextConfig = { poweredByHeader: false };

export default config;

// Gives `npm run dev` a local copy of the Cloudflare database.
if (process.env.NODE_ENV === "development") void initOpenNextCloudflareForDev();
