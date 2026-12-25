import type { Metadata } from "next";
import { AccountBar } from "@/components/account-bar";

export const metadata: Metadata = { title: "Your packages", robots: { index: false } };

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <><AccountBar />{children}</>;
}
