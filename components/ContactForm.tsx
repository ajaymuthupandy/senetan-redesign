"use client";

import { useState, type FormEvent } from "react";
import { contact } from "@/lib/data";
import { buttonClass } from "./BookButton";

const field =
  "w-full rounded-2xl border border-sand bg-cream px-5 py-3 text-forest placeholder:text-forest/70 focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/30";
const label = "mb-1.5 block text-sm font-medium text-forest/80";

type Status = { kind: "idle" | "sending" | "sent" } | { kind: "fallback"; mailto: string; whatsapp: string } | { kind: "error"; text: string };

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus({ kind: "sending" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        form.reset();
        setStatus({ kind: "sent" });
        return;
      }
      if (res.status === 400) {
        const { error } = await res.json();
        setStatus({ kind: "error", text: error });
        return;
      }
    } catch {
      // Network failure: fall through to the manual options below.
    }

    // The site could not send it, so hand the visitor ready-made email and WhatsApp messages.
    const dates = data.arrival ? `\nDates: ${data.arrival}${data.departure ? ` to ${data.departure}` : ""}` : "";
    const guests = data.guests ? `\nGuests: ${data.guests}` : "";
    const text = `${data.message}${dates}${guests}\n\n${data.name}\n${data.email}`;
    setStatus({
      kind: "fallback",
      mailto: `mailto:${contact.email}?subject=${encodeURIComponent(`Enquiry from ${data.name}`)}&body=${encodeURIComponent(text)}`,
      whatsapp: `${contact.whatsappHref}?text=${encodeURIComponent(text)}`,
    });
  }

  if (status.kind === "sent") {
    return (
      <div className="flex h-full flex-col justify-center gap-3" role="status">
        <h2 className="h3">Thank you</h2>
        <p className="text-body text-forest/80">
          Your message is on its way. We usually reply within a day. For anything urgent, message us on WhatsApp.
        </p>
        <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className={buttonClass("dark", "self-start")}>
          Chat on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex h-full flex-col gap-4">
      <h2 className="h3">Send us a message</h2>
      <p className="-mt-2 text-forest/75">Tell us your dates and who is travelling, and we will get back to you.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={label}>Name *</label>
          <input id="cf-name" name="name" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="cf-email" className={label}>Email *</label>
          <input id="cf-email" name="email" type="email" required autoComplete="email" className={field} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="cf-arrival" className={label}>Arrival</label>
          <input id="cf-arrival" name="arrival" type="date" className={field} />
        </div>
        <div>
          <label htmlFor="cf-departure" className={label}>Departure</label>
          <input id="cf-departure" name="departure" type="date" className={field} />
        </div>
        <div className="col-span-2 sm:col-span-1">
          <label htmlFor="cf-guests" className={label}>Guests</label>
          <select id="cf-guests" name="guests" defaultValue="2 adults" className={field}>
            <option>1 adult</option>
            <option>2 adults</option>
            <option>2 adults + children</option>
            <option>3–4 guests</option>
          </select>
        </div>
      </div>
      <div className="flex flex-1 flex-col">
        <label htmlFor="cf-message" className={label}>Message *</label>
        <textarea id="cf-message" name="message" required rows={4} className={`${field} min-h-28 flex-1 resize-none`} />
      </div>

      {status.kind === "error" && (
        <p role="alert" className="text-sm text-terracotta-dark">{status.text}</p>
      )}
      {status.kind === "fallback" && (
        <div role="alert" className="rounded-2xl bg-cream p-4 text-forest/85">
          We couldn&apos;t send this from the website just now. Your message is ready to go by email or WhatsApp:
          <div className="mt-3 flex flex-wrap gap-3">
            <a href={status.mailto} className={buttonClass("dark")}>Send by email</a>
            <a href={status.whatsapp} target="_blank" rel="noopener noreferrer" className={buttonClass("dark")}>
              Send on WhatsApp
            </a>
          </div>
        </div>
      )}

      <div className="pt-1">
        <button type="submit" disabled={status.kind === "sending"} className={buttonClass("solid", "disabled:opacity-60")}>
          {status.kind === "sending" ? "Sending…" : "Send message"}
        </button>
      </div>
    </form>
  );
}
