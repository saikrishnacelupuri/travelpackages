import { LinkButton } from "@/components/link-button";

export default function NotFound() {
  return (
    <div className="wrap missing">
      <h1>We couldn&apos;t find that page</h1>
      <p>The trip may have been renamed or withdrawn.</p>
      <LinkButton href="/">See all trips</LinkButton>
    </div>
  );
}
