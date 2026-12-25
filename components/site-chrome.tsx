import Link from "next/link";
import { SITE, igUser } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="top">
      <div className="wrap">
        <Link className="brand" href="/">{SITE.name}</Link>
        {igUser && <a href={`https://www.instagram.com/${encodeURIComponent(igUser)}/`}>@{igUser}</a>}
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="foot">
      <div className="wrap">
        <span>{SITE.name}</span>
        <span>Prices are starting prices and are confirmed when you book.</span>
      </div>
    </footer>
  );
}
