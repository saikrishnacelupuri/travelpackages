"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { BottomSheet } from "@/components/arc/bottom-sheet/bottom-sheet";
import { Button } from "@/components/arc/button/button";
import { CopyButton } from "@/components/arc/copy-button/copy-button";
import { DatePicker } from "@/components/arc/date-picker/date-picker";
import { Input } from "@/components/arc/input/input";
import { writeClipboard } from "@/components/arc/lib/use-copy-feedback";
import { NumberField } from "@/components/arc/number-field/number-field";
import { Textarea } from "@/components/arc/textarea/textarea";
import { duration, money } from "@/lib/format";
import { SITE } from "@/lib/site";
import type { Seller, Trip } from "@/lib/types";
import { LinkButton } from "./link-button";
import { SellerDetails } from "./seller-details";

type Channel = "instagram" | "whatsapp" | "email";
type Values = { name: string; phone: string; date?: Date; people: number; note: string };
type Errors = Partial<Record<"name" | "phone" | "date", string>>;

const channelsFor = (seller: Seller | null) => (seller ? [
  ["instagram", "Message on Instagram", seller.instagram],
  ["whatsapp", "Send on WhatsApp", seller.whatsapp],
  ["email", "Send by email", seller.email],
] as [Channel, string, string][] : []).filter(([, , address]) => address);

const DATE_FORMAT: Intl.DateTimeFormatOptions = { day: "numeric", month: "long", year: "numeric" };

function check(v: Values): Errors {
  const errors: Errors = {};
  if (!v.name.trim()) errors.name = "Enter your name";
  const phone = v.phone.trim();
  if (phone && !/^[0-9+ ()-]{7,20}$/.test(phone)) errors.phone = "Enter a phone number, such as 07700 900123";
  if (!v.date) errors.date = "Choose a travel date";
  return errors;
}

function compose(trip: Trip, v: Values) {
  return [
    `Hi, I'd like to know more about the ${trip.title} trip (${duration(trip)}).`,
    "",
    `Name: ${v.name.trim()}`,
    v.phone.trim() && `Phone: ${v.phone.trim()}`,
    `Travel date: ${v.date!.toLocaleDateString(SITE.locale, DATE_FORMAT)}`,
    `Travellers: ${v.people}`,
    v.note.trim() && `Note: ${v.note.trim()}`,
  ].filter((line, i) => line || i === 1).join("\n");
}

export function Enquiry({ trip }: { trip: Trip }) {
  const { seller } = trip;
  const channels = channelsFor(seller);
  // Held here so closing the sheet never loses what someone typed.
  const [values, setValues] = useState<Values>({ name: "", phone: "", people: 2, note: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [sheet, setSheet] = useState(false);

  // The sheet is for small screens; close it if the window grows past them.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 901px)");
    const close = () => wide.matches && setSheet(false);
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  function set(change: Partial<Values>) {
    setValues((v) => ({ ...v, ...change }));
    setErrors((e) => Object.fromEntries(Object.entries(e).filter(([key]) => !(key in change))));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const button = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const channel = (button?.value || channels[0]?.[0]) as Channel | undefined;
    if (!channel || !seller) return;

    const found = check(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return form.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();

    const text = compose(trip, values);
    if (channel === "instagram") {
      // Instagram can't open a chat with text already typed, so copy the message for the visitor to paste.
      const ok = await writeClipboard(text).then(() => true, () => false);
      setCopied(ok);
      setMessage(text);
      return;
    }
    if (channel === "email") {
      window.location.href = `mailto:${seller.email}?subject=${encodeURIComponent(`${trip.title} trip enquiry`)}&body=${encodeURIComponent(text)}`;
    } else {
      window.open(`https://wa.me/${seller.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    }
    setStatus(`Your message is ready in ${channel === "email" ? "your email app" : "WhatsApp"}. Press send there to reach the seller.`);
  }

  const body = message
    ? <PasteStep handle={seller!.instagram} message={message} copied={copied} onEdit={() => setMessage("")} />
    : (
      <form className="enquiry" onSubmit={submit} noValidate>
        <Input label="Your name" data-field="name" autoComplete="name" value={values.name} error={errors.name} onChange={(e) => set({ name: e.target.value })} />
        <Input label="Phone number (optional)" data-field="phone" type="tel" autoComplete="tel" value={values.phone} error={errors.phone} onChange={(e) => set({ phone: e.target.value })} />
        <div>
          <DatePicker label="Travel date" data-field="date" locale={SITE.locale} minDate={new Date()} value={values.date} onChange={(date) => set({ date })} aria-invalid={errors.date ? true : undefined} />
          {errors.date && <p className="error" role="alert">{errors.date}</p>}
        </div>
        <NumberField label="Travellers" min={1} max={50} value={values.people} onValueChange={(people) => set({ people })} locale={SITE.locale} />
        <Textarea label="Anything else? (optional)" rows={3} value={values.note} onChange={(e) => set({ note: e.target.value })} />
        <div className="send">
          {channels.map(([channel, label], i) => <Button key={channel} type="submit" value={channel} size="lg" variant={i ? "secondary" : "primary"}>{label}</Button>)}
          {!channels.length && <>
            <Button type="submit" size="lg" disabled>Send enquiry</Button>
            <p className="note">This is an example package, so it can&apos;t take enquiries.</p>
          </>}
          <p className="note" role="status">{status}</p>
        </div>
      </form>
    );

  const price = <>From <strong>{money(trip.price)}</strong> per person</>;
  return (
    <>
      <aside className="panel">
        <p className="price">{price}</p>
        <p>{duration(trip)}</p>
        <p>{trip.dates}</p>
        {seller && <SellerDetails seller={seller} />}
        {!sheet && body}
      </aside>
      <div className="bar">
        <span>{price}</span>
        <BottomSheet open={sheet} onOpenChange={setSheet} detents={[0.92]} title={`${trip.title} enquiry`} description={`${duration(trip)}. ${trip.dates}.`} trigger={<Button size="lg">Enquire</Button>}>
          {body}
        </BottomSheet>
      </div>
    </>
  );
}

function PasteStep({ handle, message, copied, onEdit }: { handle: string; message: string; copied: boolean; onEdit: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []);
  return (
    <div className="enquiry">
      <h2 ref={heading} tabIndex={-1}>Paste this into the chat</h2>
      <p role="status">{copied ? "Message copied. Open the chat, paste it and press send." : "Select the message below and copy it, then paste it into the chat."}</p>
      <Textarea label="Your message" rows={8} readOnly value={message} />
      <LinkButton href={`https://ig.me/m/${encodeURIComponent(handle)}`} target="_blank" rel="noopener">Open Instagram chat</LinkButton>
      <div className="paste-actions">
        <CopyButton value={message} label="Copy again" />
        <Button variant="ghost" size="sm" onClick={onEdit}>Change details</Button>
      </div>
    </div>
  );
}
