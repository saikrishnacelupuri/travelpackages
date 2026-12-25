import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { SITE } from "@/lib/site";
import "@/components/arc/foundation.css";
import "./globals.css";

// Loaded from Fontshare rather than stored here, because this repository is public.
// One stylesheet per font: a combined request can come back with a font missing.
const FONTS = ["tanker@400", "supreme@400,500,700"].map((font) => `https://api.fontshare.com/v2/css?f[]=${font}&display=swap`);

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
        {FONTS.map((href) => <link key={href} rel="stylesheet" href={href} precedence="default" />)}
      </head>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
