import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { SITE } from "@/lib/site";
import "@/components/arc/foundation.css";
import "./globals.css";

// Loaded from Fontshare rather than stored here, because this repository is public.
const FONT = "https://api.fontshare.com/v2/css?f[]=switzer@400,500,700&display=swap";

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title: { default: `${SITE.name}: ${SITE.heading}`, template: `%s | ${SITE.name}` },
  description: SITE.intro,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" data-arc-density="comfortable">
      <head>
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={FONT} precedence="default" />
      </head>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
