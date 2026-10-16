import type { Metadata } from "next";
import Image from "next/image";
import { buttonClass } from "@/components/BookButton";
import ContactForm from "@/components/ContactForm";
import Faq from "@/components/Faq";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import { altOf, contact, faqs } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Senetan Villas & Spa Resort in Payangan, Ubud by WhatsApp, phone or email, find directions, and read answers to common questions.",
  alternates: { canonical: "/contact-us" },
};

const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Senetan+Villas+%26+Spa+Resort+Payangan+Bali";

const channels = [
  { label: "WhatsApp", value: contact.whatsapp, href: contact.whatsappHref, note: "Quickest reply" },
  { label: "Phone", value: contact.phone, href: contact.phoneHref, note: "Front desk" },
  { label: "Reservations", value: contact.email, href: `mailto:${contact.email}`, note: "Bookings" },
  { label: "Instagram", value: contact.instagramHandle, href: contact.instagram, note: "Life at the resort" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        src="/images/deluxe-garden-1.jpg"
        alt={altOf("deluxe-garden-1")}
        title="Contact Us"
        intro="Questions about rooms, packages or getting here? Pick whichever suits you and our team will help you plan your stay."
      >
        <ul className="grid gap-2 sm:grid-cols-2">
          {channels.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-2xl border border-sand bg-ivory px-4 py-3 transition-colors hover:border-forest hover:bg-forest hover:text-cream"
              >
                <span className="text-sm text-forest/75 group-hover:text-cream/80">
                  {c.label} · {c.note}
                </span>
                <span className="mt-0.5 break-words font-semibold">{c.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      {/* Address beside the form */}
      <Section tone="ivory">
        <div className="grid items-stretch gap-4 lg:grid-cols-[1fr_1.4fr]">
          <div className="reveal flex flex-col rounded-3xl bg-forest p-6 text-cream md:p-8">
            <h2 className="h3">Senetan Villas & Spa Resort</h2>
            <p className="mt-4 text-cream/85">{contact.address}</p>
            <p className="mt-4 leading-relaxed text-cream/80">
              We are in Payangan, about 8 km north of central Ubud. Airport pick-up is included with every package, and
              we can arrange a car for room-only stays. Once you are here, our free shuttle runs to and from Ubud.
            </p>
            <div className="relative mt-6 min-h-44 flex-1 overflow-hidden rounded-2xl bg-forest-deep">
              <Image src="/images/deluxe-pool-1.jpg" alt={altOf("deluxe-pool-1")} fill sizes="(min-width: 1024px) 35vw, 100vw" className="object-cover" />
            </div>
            <p className="pt-6 font-display text-[1.75rem] italic text-cream/90">{contact.tagline}</p>
          </div>
          <div className="rounded-3xl border border-sand bg-cream p-6 md:p-8">
            <ContactForm />
          </div>
        </div>
      </Section>

      {/* Map */}
      <Section
        tone="sand"
        title="Find us"
        intro="Use the map for directions, or open it in Google Maps on your phone."
        action={
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className={buttonClass("dark")}>
            Open in Google Maps
          </a>
        }
      >
        <div className="relative overflow-hidden rounded-3xl border border-sand bg-ivory">
          {/* Shown behind the map while it loads, or if the embed is blocked. */}
          <p className="absolute inset-0 flex items-center justify-center px-6 text-center text-forest/75">
            Loading map… If it doesn&apos;t appear, use the “Open in Google Maps” button.
          </p>
          <iframe
            title="Senetan Villas location map"
            src={contact.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="relative block h-[360px] w-full border-0 md:h-[440px]"
          />
        </div>
      </Section>

      {/* FAQ */}
      <Section tone="ivory" title="Good to know" intro="Answers to the questions guests ask us most often.">
        <Faq items={faqs} />
      </Section>
    </>
  );
}
