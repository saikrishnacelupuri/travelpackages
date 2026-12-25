import { ClerkProvider } from "@clerk/nextjs";
import { SELLING_OPEN } from "@/lib/selling";

export const dynamic = "force-dynamic";

const appearance = {
  variables: { colorPrimary: "#12606c", colorForeground: "#18323a", colorDanger: "#b93526", fontFamily: "Switzer, system-ui, sans-serif", borderRadius: "0.625rem" },
};

/** Clerk loads on seller pages only, so browsing stays light. */
export default function SellerLayout({ children }: { children: React.ReactNode }) {
  if (!SELLING_OPEN) return children;
  return <ClerkProvider appearance={appearance} signInUrl="/sign-in" signUpUrl="/sell" signInFallbackRedirectUrl="/dashboard" signUpFallbackRedirectUrl="/dashboard" afterSignOutUrl="/">{children}</ClerkProvider>;
}
