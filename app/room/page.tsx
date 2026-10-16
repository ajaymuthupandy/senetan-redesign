import type { Metadata } from "next";
import Link from "next/link";
import BookButton, { buttonClass } from "@/components/BookButton";
import ItemFeature, { Check } from "@/components/ItemFeature";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import { altOf, contact, rooms } from "@/lib/data";

export const metadata: Metadata = {
  title: "Villas & Rooms",
  description:
    "Five ways to stay at Senetan in Payangan, Ubud: private pool villas, a two-bedroom family villa, deluxe rooms and garden bungalows.",
  alternates: { canonical: "/room" },
};

const atResort = [
  "Free Wi-Fi throughout the resort",
  "Free scheduled shuttle to central Ubud",
  "Spa open daily, 8am–8pm",
  "The Wilis restaurant for every meal",
  "Tropical gardens and forest walks",
  "Help with tours and transfers",
];

export default function RoomPage() {
  return (
    <>
      <PageHero
        src="/images/family-villa-3.jpg"
        alt={altOf("family-villa-3")}
        title="Villas & Rooms"
        intro="Five ways to stay in the forest, from a garden bungalow for two to a two-bedroom villa with its own pool. Every one opens onto greenery."
        facts={[
          { value: "5", label: "Room types" },
          { value: "40–240", label: "m² room sizes" },
          { value: "Up to 4", label: "Guests per villa" },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <BookButton />
          <a href="#compare" className={buttonClass("dark")}>
            Compare rooms
          </a>
        </div>
      </PageHero>

      {/* Comparison */}
      <Section
        id="compare"
        tone="ivory"
        title="Find the right fit"
        intro="A quick side-by-side. Tap any room to jump to its photos and full details."
      >
        {/* Phones: one compact row per room instead of a table that has to scroll sideways. */}
        <ul className="reveal divide-y divide-sand rounded-3xl border border-sand bg-cream md:hidden">
          {rooms.map((r) => (
            <li key={r.slug}>
              <a href={`#${r.slug}`} className="flex items-center justify-between gap-3 px-5 py-3.5">
                <span>
                  <span className="block font-display text-xl leading-tight">{r.name}</span>
                  <span className="mt-0.5 block text-sm text-forest/75">
                    {r.specs[0].value} · {r.specs[2].value} · {r.specs[3].value}
                  </span>
                </span>
                <span aria-hidden className="text-terracotta">→</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="reveal hidden overflow-x-auto rounded-3xl border border-sand bg-cream md:block">
          <table className="w-full min-w-[640px] text-left">
            <thead>
              <tr className="border-b border-sand text-sm text-forest/75">
                <th className="px-6 py-4 font-normal">Room</th>
                <th className="px-6 py-4 font-normal">Size</th>
                <th className="px-6 py-4 font-normal">Guests</th>
                <th className="px-6 py-4 font-normal">View</th>
                <th className="px-6 py-4 font-normal">Best for</th>
              </tr>
            </thead>
            <tbody>
              {rooms.map((r) => (
                <tr key={r.slug} className="border-b border-sand last:border-0">
                  <td className="px-6 py-4">
                    <a href={`#${r.slug}`} className="font-display text-xl hover:text-terracotta">
                      {r.name}
                    </a>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">{r.specs[0].value}</td>
                  <td className="whitespace-nowrap px-6 py-4">{r.specs[2].value}</td>
                  <td className="px-6 py-4">{r.specs[3].value}</td>
                  <td className="px-6 py-4 text-forest/75">{r.bestFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* Each room */}
      <Section title="Our rooms" intro="Natural stone, warm timber and Balinese textiles, with the garden or the pool always in view.">
        <div className="flex flex-col gap-6">
          {rooms.map((r, i) => (
            <ItemFeature key={r.slug} item={r} flip={i % 2 === 1} />
          ))}
        </div>
      </Section>

      {/* Included */}
      <Section tone="forest">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <div className="reveal">
            <h2 className="h2">With every stay</h2>
            <p className="mt-5 max-w-md text-body text-cream/80">
              Whichever room you choose, the whole resort is yours to enjoy. Ask us about anything you need.
            </p>
            <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className={buttonClass("light", "mt-5")}>
              Ask on WhatsApp
            </a>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {atResort.map((a) => (
              <li key={a} className="flex items-start gap-3 rounded-2xl bg-forest-deep px-5 py-5 text-cream/90">
                <Check />
                {a}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="ivory">
        <div className="reveal flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="h3">Planning something special?</h2>
            <p className="mt-2 text-forest/75">Our packages add yoga, spa and celebrations to your stay.</p>
          </div>
          <Link href="/package" className={buttonClass("dark")}>
            See packages
          </Link>
        </div>
      </Section>
    </>
  );
}
