"use client";

import { useState, useTransition, type FormEvent } from "react";
import { Button } from "@/components/arc/button/button";
import { Input } from "@/components/arc/input/input";
import { Select } from "@/components/arc/select/select";
import { Textarea } from "@/components/arc/textarea/textarea";
import { saveTrip } from "@/lib/actions";
import type { SceneName } from "@/lib/scenes";
import { REGIONS } from "@/lib/site";
import type { Errors, ManagedTrip, TripInput } from "@/lib/types";
import { checkTrip } from "@/lib/validate";
import { Scene } from "./scene";

const SCENE_LABELS: Record<SceneName, string> = { beach: "Beach", mountains: "Mountains", desert: "Desert", skyline: "City", terraces: "Countryside", backwaters: "Rivers" };
const REGION_OPTIONS = REGIONS.map((region) => ({ value: region, label: region }));

const lines = (text: string) => text.split("\n").map((line) => line.trim()).filter(Boolean);
const wholeNumber = (text: string) => (/^\d+$/.test(text.trim()) ? Number(text) : NaN);

export function TripForm({ trip }: { trip?: ManagedTrip }) {
  // Kept as typed text until saving, so nothing changes under the seller's cursor.
  const [values, setValues] = useState({
    title: trip?.title ?? "", place: trip?.place ?? "", region: trip?.region ?? "",
    nights: trip ? String(trip.nights) : "3", price: trip ? String(trip.price) : "",
    scene: trip?.scene ?? ("beach" as SceneName), dates: trip?.dates ?? "", summary: trip?.summary ?? "",
    reels: trip?.reels.join("\n") ?? "", included: trip?.included.join("\n") ?? "", excluded: trip?.excluded.join("\n") ?? "",
  });
  const [days, setDays] = useState<[string, string][]>(trip?.itinerary ?? []);
  const [errors, setErrors] = useState<Errors<TripInput>>({});
  const [message, setMessage] = useState("");
  const [busy, start] = useTransition();

  const nights = wholeNumber(values.nights);
  const dayCount = nights >= 1 && nights <= 30 ? nights + 1 : 0;
  const plan = Array.from({ length: dayCount }, (_, i) => days[i] ?? ["", ""]) as [string, string][];

  function set(change: Partial<typeof values>) {
    setValues((v) => ({ ...v, ...change }));
    setErrors((e) => Object.fromEntries(Object.entries(e).filter(([key]) => !(key in change))));
  }
  function setDay(index: number, part: 0 | 1, text: string) {
    // Days beyond a shortened trip are kept, in case the seller lengthens it again.
    setDays((all) => Array.from({ length: Math.max(all.length, index + 1) }, (_, i) => {
      const day = [...(all[i] ?? ["", ""])] as [string, string];
      if (i === index) day[part] = text;
      return day;
    }));
    setErrors(({ itinerary, ...rest }) => rest);
  }
  const field = (key: "title" | "place" | "dates" | "nights" | "price" | "summary" | "reels" | "included" | "excluded") => ({
    value: values[key], error: errors[key], onChange: (e: { target: { value: string } }) => set({ [key]: e.target.value }),
  });

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const input: TripInput = { ...values, nights, price: wholeNumber(values.price.replace(/[£,\s]/g, "")), reels: lines(values.reels), included: lines(values.included), excluded: lines(values.excluded), itinerary: plan };
    const fail = (found: Errors<TripInput>, text = "Some details need fixing. See the messages above.") => {
      setErrors(found);
      setMessage(text);
      setTimeout(() => form.querySelector<HTMLElement>('[aria-invalid="true"], [data-error]')?.scrollIntoView({ block: "center" }));
    };
    const { errors: found } = checkTrip(input);
    if (Object.keys(found).length) return fail(found);
    setMessage("");
    start(async () => {
      const result = await saveTrip(trip?.id ?? null, input).catch(() => ({ ok: false as const, message: "Your package wasn't saved. Check your connection and try again.", errors: undefined }));
      if (result.ok) return window.location.assign("/dashboard");
      fail(result.errors ?? {}, result.message);
    });
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="pair">
        <Input label="Destination" placeholder="Morocco" {...field("title")} />
        <div><Select label="Region" placeholder="Choose a region" options={REGION_OPTIONS} value={values.region} onValueChange={(region) => set({ region })} />{errors.region && <p className="error" data-error role="alert">{errors.region}</p>}</div>
      </div>
      <Input label="Places visited" placeholder="Marrakech, Atlas Mountains, Agafay" {...field("place")} />
      <Textarea label="Short description" rows={2} description="Up to 160 characters" {...field("summary")} />
      <div className="pair">
        <Input label="Price from, per person (£)" inputMode="numeric" {...field("price")} />
        <Input label="Nights" inputMode="numeric" {...field("nights")} />
      </div>
      <Input label="When it runs" placeholder="Private trip, any day of the year" {...field("dates")} />

      <Textarea label="Instagram reels (optional)" rows={3} description="Paste up to 6 links, one per line. In Instagram, use Share, then Copy link. Reels must be public with embedding allowed." {...field("reels")} />

      <fieldset>
        <legend>Illustration</legend>
        <div className="scene-options">
          {(Object.keys(SCENE_LABELS) as SceneName[]).map((name) => (
            <label key={name}><input type="radio" name="scene" checked={values.scene === name} onChange={() => set({ scene: name })} /><Scene name={name} /><span>{SCENE_LABELS[name]}</span></label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend>Day by day</legend>
        {errors.itinerary && <p className="error" data-error role="alert">{errors.itinerary}</p>}
        {plan.map(([title, detail], i) => (
          <div className="day-fields" key={i}>
            <Input label={`Day ${i + 1} heading`} value={title} onChange={(e) => setDay(i, 0, e.target.value)} />
            <Textarea label={`Day ${i + 1} details (optional)`} rows={2} value={detail} onChange={(e) => setDay(i, 1, e.target.value)} />
          </div>
        ))}
      </fieldset>

      <div className="pair">
        <Textarea label="Included" rows={5} description="One per line" {...field("included")} />
        <Textarea label="Not included (optional)" rows={5} description="One per line, such as flights" {...field("excluded")} />
      </div>
      {message && <p className="error" role="alert">{message}</p>}
      <div className="actions"><Button type="submit" size="lg" loading={busy}>Send for checking</Button></div>
    </form>
  );
}
