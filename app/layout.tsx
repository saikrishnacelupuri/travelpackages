import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { SITE } from "@/lib/site";
import "@/components/arc/foundation.css";
import "./globals.css";

const josefin = localFont({ src: "./fonts/josefin-sans.woff2", variable: "--font-josefin", weight: "100 700" });
const figtree = localFont({ src: "./fonts/figtree.woff2", variable: "--font-figtree", weight: "300 900" });

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title: { default: `${SITE.name}: ${SITE.heading}`, template: `%s | ${SITE.name}` },
  description: SITE.intro,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" data-arc-density="comfortable" className={`${josefin.variable} ${figtree.variable}`}>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
