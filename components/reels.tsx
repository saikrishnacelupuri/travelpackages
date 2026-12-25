"use client";

import { useEffect, useRef, useState } from "react";
import type { Reel } from "@/lib/reels";

export function Reels({ title, items }: { title: string; items: (Reel & { label: string })[] }) {
  if (!items.length) return null;
  return (
    <section className="reels">
      <h2>{title}</h2>
      <ul>{items.map((reel) => <li key={reel.code}><ReelEmbed embed={reel.embed} label={reel.label} /></li>)}</ul>
    </section>
  );
}

function ReelEmbed({ embed, label }: { embed: string; label: string }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(640);
  const [ready, setReady] = useState(false);

  // Instagram's embed page reports how tall it is, so nothing is cut off.
  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (event.origin !== "https://www.instagram.com" || event.source !== frame.current?.contentWindow) return;
      try {
        const data = typeof event.data === "string" ? JSON.parse(event.data) : event.data;
        const next = Number(data?.details?.height);
        if (data?.type === "MEASURE" && next > 200 && next < 1500) setHeight(next);
      } catch { /* not a message for us */ }
    }
    window.addEventListener("message", onMessage);
    // Load the reel only once we're listening, or its height report can be missed.
    setReady(true);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return <iframe ref={frame} src={ready ? embed : undefined} title={label} height={height} loading="lazy" allow="autoplay; encrypted-media; picture-in-picture; clipboard-write" allowFullScreen />;
}
