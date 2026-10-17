import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BookButton, { buttonClass } from "@/components/BookButton";
import { Check } from "@/components/ItemFeature";
import ItemCard from "@/components/ItemCard";
import Section from "@/components/Section";
import { PACKAGE_BOOK_URL, altOf, experiences, facts, locationPoints, packages, rooms } from "@/lib/data";

/** One photo from each part of the resort, none of them repeated elsewhere on this page. */
const galleryPreview = ["family-villa-3", "deluxe-garden-1", "gallery-1", "villa-pool-2", "gallery-3"].map(
  (n) => `/images/${n}.jpg`,
);

export const metadata: Metadata = { alternates: { canonical: "/" } };

const welcomePoints = [
  "Private pool villas",
  "Dining at The Wilis",
  "Spa daily, 8am–8pm",
  "Free shuttle to Ubud",
];

export default function Home() {
  const [first, second, ...rest] = rooms;

  return (
    <>
      {/* Hero: edge-to-edge photo directly under the header */}
      <section className="bg-forest-deep">
        <div>
          <div className="relative h-[calc(100svh-5rem)] min-h-[480px] overflow-hidden">
            <Image src="/images/hero.jpg" alt={altOf("/images/hero.jpg")} fill priority sizes="100vw" className="object-cover object-[62%_center] md:object-center" />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/80 via-forest-deep/25 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/55 to-transparent" />
            <div className="hero-in wrap absolute inset-x-0 bottom-0 flex flex-col items-start gap-5 pb-10 md:pb-16">
              <h1 className="h1 max-w-3xl text-cream">A jungle hideaway north of Ubud</h1>
              <p className="max-w-2xl text-xl leading-relaxed text-cream/90 md:text-2xl">
                Private pool villas, Balinese spa rituals and The Wilis, our forest-side restaurant.
              </p>
              <div className="flex flex-wrap gap-3">
                <BookButton />
                <Link href="/room" className={buttonClass("light")}>
                  Explore villas
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick facts */}
      <section className="bg-cream pt-3">
        <div className="wrap">
          <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="rounded-2xl border border-sand bg-ivory px-5 py-5 md:px-7">
                <dt className="sr-only">{f.label}</dt>
                <dd className="whitespace-nowrap font-display text-3xl lining-nums md:text-5xl">{f.value}</dd>
                <dd className="mt-1 text-sm text-forest/75">{f.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Welcome */}
      <Section>
        <div className="grid items-center gap-6 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
          <div className="reveal py-2">
            <h2 className="h2">Welcome to Senetan</h2>
            <p className="mt-4 text-body text-forest/80">
              Senetan Villas & Spa Resort sits in the green hills of Payangan, where the forest runs right up to the
              villa walls. It is a small, quiet place made for slowing down: mornings by your own pool, afternoons in the
              spa and evenings over dinner at The Wilis.
            </p>
            <p className="mt-4 text-body text-forest/80">
              Ubud&apos;s temples, markets and rice terraces are a short ride away on our free shuttle, so you can explore
              by day and come back to the calm of the jungle at night.
            </p>
            <p className="mt-4 font-display text-[1.75rem] italic text-terracotta">Close your eyes and feel it.</p>
            <ul className="mt-6 hidden gap-x-6 gap-y-3 rounded-3xl border border-sand bg-ivory p-5 sm:grid sm:grid-cols-2 md:p-6">
              {welcomePoints.map((p) => (
                <li key={p} className="flex items-start gap-3 text-forest/85">
                  <Check />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <BookButton />
              <Link href="/package" className={buttonClass("dark")}>
                See packages
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="relative col-span-2 aspect-[2/1] overflow-hidden rounded-3xl">
              <Image src="/images/villa-pool-1.jpg" alt={altOf("villa-pool-1")} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="relative hidden aspect-[4/3] overflow-hidden rounded-3xl sm:block">
              <Image src="/images/family-villa-6.jpg" alt={altOf("family-villa-6")} fill sizes="25vw" className="object-cover" />
            </div>
            <div className="relative hidden aspect-[4/3] overflow-hidden rounded-3xl sm:block">
              <Image src="/images/gallery-2.jpg" alt={altOf("gallery-2")} fill sizes="25vw" className="object-cover" />
            </div>
          </div>
        </div>
      </Section>

      {/* Rooms */}
      <Section
        tone="ivory"
        title="Villas & Rooms"
        intro="Five ways to stay, from garden bungalows to a two-bedroom villa with its own pool."
        action={
          <Link href="/room" className={buttonClass("dark")}>
            All rooms
          </Link>
        }
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {[first, second].map((r) => (
            <ItemCard key={r.slug} item={r} tall sizes="(min-width: 1024px) 50vw, 100vw" className="lg:col-span-3" />
          ))}
          {rest.map((r, i) => (
            <ItemCard
              key={r.slug}
              item={r}
              className={`lg:col-span-2 ${i === rest.length - 1 ? "md:col-span-2 lg:col-span-2" : ""}`}
            />
          ))}
        </div>
      </Section>

      {/* Experiences */}
      <Section
        tone="forest"
        title="Days at Senetan"
        intro="Stay in, slow down. Everything you need for a restful break is a short walk through the garden."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {experiences.map((e) => (
            <article key={e.title} className="reveal overflow-hidden rounded-3xl bg-forest-deep">
              <div className="relative aspect-[4/3]">
                <Image src={e.image} alt={altOf(e.image)} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover object-[center_30%]" />
              </div>
              <div className="p-6 md:p-7">
                <h3 className="font-display text-[1.75rem] leading-tight">{e.title}</h3>
                <p className="mt-2 leading-relaxed text-cream/75">{e.text}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Packages */}
      <Section
        title="Packages"
        intro="Yoga, romance and Balinese healing, each paired with a stay in the forest and an airport pick-up."
        action={<BookButton href={PACKAGE_BOOK_URL} label="Book a package" />}
      >
        <div className="grid gap-4 md:grid-cols-3">
          {packages.map((p) => (
            <ItemCard key={p.slug} item={p} />
          ))}
        </div>
      </Section>

      {/* Location */}
      <Section tone="sand">
        <div className="grid items-stretch gap-4 lg:grid-cols-2">
          <div className="reveal flex flex-col justify-center rounded-3xl bg-ivory p-6 md:p-8">
            <h2 className="h2">Payangan, away from the crowds</h2>
            <p className="mt-5 text-body text-forest/80">
              We are 8 km north of central Ubud, in a village of farms and forest. Close enough for day trips, far enough
              for real quiet.
            </p>
            <ul className="mt-4 space-y-3">
              {locationPoints.map((p) => (
                <li key={p} className="flex items-start gap-3 text-forest/85">
                  <Check />
                  {p}
                </li>
              ))}
            </ul>
            <Link href="/contact-us" className={buttonClass("dark", "mt-5 self-start")}>
              Getting here
            </Link>
          </div>
          <div className="relative min-h-[320px] overflow-hidden rounded-3xl">
            <Image src="/images/sunia-2.jpg" alt={altOf("sunia-2")} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </Section>

      {/* Gallery preview; continues the location band (no top padding). On desktop it is at least a screen minus the
          footer tall, so scrolling to the end shows only the gallery and footer; the photos take the extra height. */}
      <Section
        tone="sand"
        className="pt-0! md:pt-4! md:flex md:min-h-[calc(100svh-var(--footer-h,0px))] md:flex-col md:[&>.wrap]:flex md:[&>.wrap]:flex-1 md:[&>.wrap]:flex-col"
        title="Gallery"
        intro="A look around the villas, gardens and spa."
        action={
          <Link href="/gallery" className={buttonClass("dark")}>
            View gallery
          </Link>
        }
      >
        <div className="grid grid-cols-2 gap-3 md:flex-1 md:grid-cols-5">
          {galleryPreview.map((src, i) => (
            <Link
              key={src}
              href="/gallery"
              className={`group relative aspect-[4/5] overflow-hidden rounded-2xl bg-forest md:aspect-auto md:min-h-[150px] ${i === 4 ? "hidden md:block" : ""}`}
            >
              <Image
                src={src}
                alt={altOf(src)}
                fill
                sizes="(min-width: 768px) 20vw, 50vw"
                className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
              />
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
