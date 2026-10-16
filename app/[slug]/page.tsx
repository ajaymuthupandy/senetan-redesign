import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BookButton, { buttonClass } from "@/components/BookButton";
import ItemCard from "@/components/ItemCard";
import { Check } from "@/components/ItemFeature";
import Mosaic from "@/components/Mosaic";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import { BOOK_URL, PACKAGE_BOOK_URL, allItems, altOf, contact, packages, rooms } from "@/lib/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return allItems.map((i) => ({ slug: i.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const item = allItems.find((i) => i.slug === slug);
  if (!item) return {};
  return {
    title: item.name,
    description: item.description,
    alternates: { canonical: `/${item.slug}` },
    openGraph: { images: [item.cover] },
  };
}

export default async function ItemPage({ params }: Params) {
  const { slug } = await params;
  const item = allItems.find((i) => i.slug === slug);
  if (!item) notFound();

  const isRoom = item.kind === "room";
  const siblings = (isRoom ? rooms : packages).filter((i) => i.slug !== item.slug).slice(0, 3);
  const backHref = isRoom ? "/room" : "/package";
  const bookHref = isRoom ? BOOK_URL : PACKAGE_BOOK_URL;
  const aboutPhotos = item.images.filter((src) => src !== item.cover).slice(0, 2);

  return (
    <>
      <PageHero src={item.cover} alt={altOf(item.cover)} title={item.name} intro={item.description}>
        <dl className="grid grid-cols-2 gap-2">
          {item.specs.map((s) => (
            <div key={s.label} className="rounded-2xl bg-ivory px-4 py-3">
              <dt className="text-xs text-forest/75">{s.label}</dt>
              <dd className="font-display text-xl leading-tight">{s.value}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap gap-3">
          <BookButton href={bookHref} />
          <Link href={backHref} className={buttonClass("dark")}>
            {isRoom ? "All rooms" : "All packages"}
          </Link>
        </div>
      </PageHero>

      {/* Overview */}
      <Section tone="ivory">
        <div className="grid items-stretch gap-4 lg:grid-cols-[1.4fr_1fr]">
          <div className="reveal flex flex-col rounded-3xl border border-sand bg-cream p-6 md:p-8">
            <h2 className="h3">{isRoom ? "About the room" : "About the package"}</h2>
            <p className="mt-5 text-body text-forest/80">{item.story}</p>
            <p className="mt-5 text-forest/75">
              Best for <span className="text-forest">{item.bestFor.toLowerCase()}</span>.
            </p>
            {aboutPhotos.length > 0 && (
              <div className={`mt-6 grid min-h-44 flex-1 gap-3 ${aboutPhotos.length > 1 ? "grid-cols-2" : ""}`}>
                {aboutPhotos.map((src) => (
                  <div key={src} className="relative min-h-44 overflow-hidden rounded-2xl bg-forest-deep">
                    <Image src={src} alt={altOf(src)} fill sizes="(min-width: 1024px) 28vw, 50vw" className="object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="reveal flex flex-col rounded-3xl bg-forest p-6 text-cream md:p-8">
            <h2 className="h3">{isRoom ? "In the room" : "What is included"}</h2>
            <ul className="mt-4 mb-6 space-y-3">
              {item.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-cream/90">
                  <Check />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-auto border-t border-cream/15 pt-5">
              <p className="text-cream/80">
                Book direct for our best rate, or message us and we will help you plan your dates.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <BookButton href={bookHref} />
                <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className={buttonClass("light")}>
                  Ask on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Photos */}
      <Section title="Photos" intro="Tap any photo to see it full size.">
        <Mosaic images={item.images} label={`${item.name} photos`} />
      </Section>

      {/* More */}
      <Section
        tone="ivory"
        title={isRoom ? "Other rooms" : "Other packages"}
        action={
          <Link href={backHref} className={buttonClass("dark")}>
            View all
          </Link>
        }
      >
        <div className={`grid gap-4 ${siblings.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
          {siblings.map((s) => (
            <ItemCard key={s.slug} item={s} />
          ))}
        </div>
      </Section>
    </>
  );
}
