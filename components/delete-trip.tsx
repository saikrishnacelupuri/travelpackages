"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/arc/button/button";
import { deleteTrip } from "@/lib/actions";

export function DeleteTrip({ id, title }: { id: string; title: string }) {
  const [busy, start] = useTransition();
  const [error, setError] = useState("");
  function remove() {
    if (!window.confirm(`Delete ${title}? This can't be undone.`)) return;
    start(async () => {
      const result = await deleteTrip(id).catch(() => ({ ok: false as const, message: "It wasn't deleted. Check your connection and try again." }));
      setError(result.ok ? "" : result.message ?? "");
    });
  }
  return <><Button variant="ghost" size="sm" loading={busy} aria-label={`Delete ${title}`} onClick={remove}>Delete</Button>{error && <span className="error" role="alert">{error}</span>}</>;
}
