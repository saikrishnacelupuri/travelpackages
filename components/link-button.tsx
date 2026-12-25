import type { ComponentProps } from "react";
import Link from "next/link";
import styles from "@/components/arc/button/button.module.css";

/** Arc's Button renders a <button>. This gives links the same look. */
export function LinkButton({ className, ...props }: ComponentProps<typeof Link>) {
  return <Link {...props} className={[styles.button, styles.primary, styles.lg, "link-button", className].filter(Boolean).join(" ")} />;
}
