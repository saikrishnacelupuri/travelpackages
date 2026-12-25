"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/arc/button/button";
import { Input } from "@/components/arc/input/input";
import { reviewTrip } from "@/lib/actions";

export function ReviewActions({ id, title, version, live }: { id: string; title: string; version: string; live: boolean }) {
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [busy, start] = useTransition();
  const decide = (decision: "live" | "rejected") => start(async () => {
    const result = await reviewTrip(id, decision, note, version).catch(() => ({ ok: false as const, message: "That wasn't saved. Try again." }));
    setError(result.ok ? "" : result.message ?? "");
  });
  return (
    <>
      <Input label={`What ${title} needs changed`} value={note} error={error} onChange={(e) => setNote(e.target.value)} />
      <div className="actions">
        {!live && <Button disabled={busy} onClick={() => decide("live")}>Approve</Button>}
        <Button variant="secondary" disabled={busy} onClick={() => decide("rejected")}>{live ? "Take down" : "Send back"}</Button>
      </div>
    </>
  );
}
