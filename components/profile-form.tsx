"use client";

import { useState, useTransition, type FormEvent } from "react";
import { Button } from "@/components/arc/button/button";
import { Input } from "@/components/arc/input/input";
import { saveProfile } from "@/lib/actions";
import type { Errors, Seller } from "@/lib/types";
import type { ProfileInput } from "@/lib/validate";

const FIELDS: { key: keyof Seller; label: string; description?: string; type?: string; autoComplete?: string }[] = [
  { key: "name", label: "Business name", autoComplete: "organization" },
  { key: "town", label: "UK town or city", autoComplete: "address-level2" },
  { key: "instagram", label: "Instagram username", description: "Enquiries open a chat with this account" },
  { key: "whatsapp", label: "WhatsApp number (optional)", description: "Shown to travellers as a way to reach you", type: "tel", autoComplete: "tel" },
  { key: "email", label: "Enquiry email (optional)", description: "Shown to travellers as a way to reach you", type: "email", autoComplete: "email" },
  { key: "atol", label: "ATOL number (optional)", description: "If you hold a licence for packages that include flights" },
];

export function ProfileForm({ seller }: { seller?: Seller }) {
  const [values, setValues] = useState<ProfileInput>({ name: "", town: "", instagram: "", whatsapp: "", email: "", atol: "", ...seller, ukBased: Boolean(seller) });
  const [errors, setErrors] = useState<Errors<ProfileInput>>({});
  const [message, setMessage] = useState("");
  const [busy, start] = useTransition();

  function set(change: Partial<ProfileInput>) {
    setValues((v) => ({ ...v, ...change }));
    setErrors((e) => Object.fromEntries(Object.entries(e).filter(([key]) => !(key in change))));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    start(async () => {
      const result = await saveProfile(values).catch(() => ({ ok: false as const, message: "Your details weren't saved. Check your connection and try again.", errors: undefined }));
      if (result.ok) return window.location.assign("/dashboard");
      setErrors(result.errors ?? {});
      setMessage(result.message ?? "Some details need fixing. See the messages above.");
    });
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      {FIELDS.map(({ key, ...field }) => <Input key={key} {...field} value={values[key]} error={errors[key]} onChange={(e) => set({ [key]: e.target.value })} />)}
      <div>
        <label className="checkbox"><input type="checkbox" checked={values.ukBased} onChange={(e) => set({ ukBased: e.target.checked })} /><span>My business is based in the UK</span></label>
        {errors.ukBased && <p className="error" role="alert">{errors.ukBased}</p>}
      </div>
      {message && <p className="error" role="alert">{message}</p>}
      <div className="actions"><Button type="submit" size="lg" loading={busy}>Save details</Button></div>
    </form>
  );
}
