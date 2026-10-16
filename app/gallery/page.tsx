import type { Metadata } from "next";
import Mosaic from "@/components/Mosaic";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import { altOf, gallerySections } from "@/lib/data";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photos of Senetan Villas & Spa Resort: private pool villas, the family villa, deluxe rooms, garden bungalows, yoga and Balinese healing.",
  alternates: { canonical: "/gallery" },
};

const anchor = (title: string) => title.toLowerCase().replace(/[^a-z]+/g, "-");

export default function GalleryPage() {
  return (
    <>
      <PageHero
        src="/images/family-villa-6.jpg"
        alt={altOf("family-villa-6")}
        title="Gallery"
        intro="Villas, gardens, spa rituals and the forest of Payangan. Tap any photo to see it full size."
      >
        <nav aria-label="Gallery sections" className="grid grid-cols-2 gap-2">
          {gallerySections.map((s, i) => (
            <a
              key={s.title}
              href={`#${anchor(s.title)}`}
              className={`flex min-w-0 flex-col rounded-2xl border border-sand bg-ivory px-4 py-3 transition-colors hover:border-forest hover:bg-forest hover:text-cream ${
                i === gallerySections.length - 1 && gallerySections.length % 2 === 1 ? "col-span-2" : ""
              }`}
            >
              <span className="font-display text-xl leading-tight">{s.title}</span>
              <span className="text-sm opacity-75">{s.images.length} photos</span>
            </a>
          ))}
        </nav>
      </PageHero>

      {gallerySections.map((s, i) => (
        <Section
          key={s.title}
          id={anchor(s.title)}
          tone={i % 2 === 0 ? "ivory" : "cream"}
          title={s.title}
          intro={s.text}
          className="scroll-mt-20"
        >
          <Mosaic images={s.images} label={s.title} />
        </Section>
      ))}
    </>
  );
}
