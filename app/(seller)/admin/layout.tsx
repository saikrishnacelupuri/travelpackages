import type { Metadata } from "next";
import { AccountBar } from "@/components/account-bar";

export const metadata: Metadata = { title: "Review packages", robots: { index: false } };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <><AccountBar />{children}</>;
}
