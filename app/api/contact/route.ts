import { NextResponse } from "next/server";
import { contact } from "@/lib/data";

/**
 * Sends a contact-form enquiry through Resend (https://resend.com).
 * Needs RESEND_API_KEY in the Vercel project; CONTACT_TO and CONTACT_FROM are optional.
 * Without a key it answers 503 and the form falls back to email/WhatsApp links.
 */
export async function POST(request: Request) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return NextResponse.json({ error: "Email sending is not configured" }, { status: 503 });

  const body = (await request.json().catch(() => null)) as Record<string, string> | null;
  const name = body?.name?.trim().slice(0, 120);
  const email = body?.email?.trim().slice(0, 200);
  const message = body?.message?.trim().slice(0, 5000);
  if (!name || !email || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please fill in your name, a valid email and a message" }, { status: 400 });
  }

  const details = [
    `Name: ${name}`,
    `Email: ${email}`,
    body?.arrival && `Arrival: ${body.arrival}`,
    body?.departure && `Departure: ${body.departure}`,
    body?.guests && `Guests: ${body.guests}`,
  ].filter(Boolean);

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? "Senetan Website <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO ?? contact.email],
      reply_to: email,
      subject: `Website enquiry from ${name}`,
      text: `${details.join("\n")}\n\n${message}`,
    }),
  });

  if (!res.ok) return NextResponse.json({ error: "The message could not be sent" }, { status: 502 });
  return NextResponse.json({ ok: true });
}
