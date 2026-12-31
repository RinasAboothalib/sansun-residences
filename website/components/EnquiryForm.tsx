"use client";

import { useEffect, useRef, useState } from "react";

const TYPES = ["East", "Center", "West", "Ground East", "Ground West", "Not sure yet"];
const TOPICS: Record<string, string> = { pricing: "I would like pricing details.", viewing: "I would like to request a private viewing.", appointment: "I would like to schedule an appointment." };
const field = "mt-2 w-full border border-shell/30 bg-transparent px-4 py-3 text-shell outline-offset-2 placeholder:text-shell/40 focus-visible:outline-2 focus-visible:outline-gold aria-[invalid=true]:border-red-400";

function F({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="text-[12px] tracking-[.16em] text-shell/70 uppercase">{label}</label>
      {children}
      {error && <p id={`${id}-err`} className="mt-1 text-sm text-red-300">{error}</p>}
    </div>
  );
}

export default function EnquiryForm() {
  const [topic, setTopic] = useState("");
  const note = useRef<HTMLTextAreaElement>(null);
  // ?topic=pricing|viewing|appointment (from the site's buttons) pre-fills the message
  useEffect(() => {
    const t = new URLSearchParams(location.search).get("topic") ?? "";
    setTopic(t);
    if (note.current && TOPICS[t] && !note.current.value) note.current.value = TOPICS[t];
  }, []);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [msg, setMsg] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const err: Record<string, string> = {};
    if (!d.name.trim()) err.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(d.email)) err.email = "Please enter a valid email address.";
    if (d.phone.replace(/\D/g, "").length < 7) err.phone = "Please enter a valid phone number.";
    if (!d.country.trim()) err.country = "Please enter your country.";
    if (!d.message.trim()) err.message = "Please write a short message.";
    setErrors(err);
    if (Object.keys(err).length) { e.currentTarget.querySelector<HTMLElement>("#" + Object.keys(err)[0])?.focus(); return; }
    setState("sending");
    try {
      const r = await fetch("/api/enquiry", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(d) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error);
      setState("sent");
    } catch (x) {
      setMsg(x instanceof Error && x.message ? x.message : "Something went wrong. Please try again.");
      setState("error");
    }
  }

  if (state === "sent") return <p role="status" className="display text-3xl">Thank you. <span className="curve">We will be in touch</span> shortly.</p>;

  const p = (id: string) => ({ id, name: id, className: field, "aria-invalid": !!errors[id] || undefined, "aria-describedby": errors[id] ? `${id}-err` : undefined });
  return (
    <form onSubmit={submit} noValidate className="grid gap-6 text-left sm:grid-cols-2">
      <input type="hidden" name="topic" value={topic} />
      <F id="name" error={errors.name} label="Full name"><input {...p("name")} autoComplete="name" required /></F>
      <F id="email" error={errors.email} label="Email"><input {...p("email")} type="email" autoComplete="email" required /></F>
      <F id="phone" error={errors.phone} label="Phone"><input {...p("phone")} type="tel" autoComplete="tel" required /></F>
      <F id="country" error={errors.country} label="Country"><input {...p("country")} autoComplete="country-name" required /></F>
      <F id="residence" error={errors.residence} label="Interested residence"><select {...p("residence")} defaultValue="Not sure yet">{TYPES.map((t) => <option key={t} className="text-black">{t}</option>)}</select></F>
      <F id="contact" error={errors.contact} label="Preferred contact"><select {...p("contact")} defaultValue="Email">{["Email", "Phone", "WhatsApp"].map((t) => <option key={t} className="text-black">{t}</option>)}</select></F>
      <div className="sm:col-span-2"><F id="message" error={errors.message} label="Message"><textarea {...p("message")} ref={note} rows={5} required /></F></div>
      <div className="flex flex-wrap items-center gap-6 sm:col-span-2">
        <button type="submit" disabled={state === "sending"} className="cursor-pointer rounded-full bg-shell px-8 py-3 text-night transition-colors hover:bg-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold disabled:opacity-60">{state === "sending" ? "Sending…" : "Send enquiry"}</button>
        {state === "error" && <p role="alert" className="text-sm text-red-300">{msg}</p>}
      </div>
    </form>
  );
}
