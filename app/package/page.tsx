import type { Metadata } from "next";
import BookButton, { buttonClass } from "@/components/BookButton";
import ItemFeature from "@/components/ItemFeature";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import { PACKAGE_BOOK_URL, altOf, contact, packageSteps, packages } from "@/lib/data";

export const metadata: Metadata = {
  title: "Packages",
  description:
    "Yoga, honeymoon and Balinese healing packages at Senetan Villas, each with a forest stay for two and an airport pick-up included.",
  alternates: { canonical: "/package" },
};

export default function PackagePage() {
  return (
    <>
      <PageHero
        src="/images/pkg-yoga.jpg"
        alt={altOf("pkg-yoga")}
        title="Packages"
        intro="Yoga, romance and Balinese healing, each paired with a stay in the forest. Every package includes an airport pick-up, so your break starts the moment you land."
        facts={[
          { value: "3", label: "Packages" },
          { value: "2", label: "Adults each" },
          { value: "Included", label: "Airport pick-up" },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <BookButton href={PACKAGE_BOOK_URL} />
          <a href="#packages" className={buttonClass("dark")}>
            View packages
          </a>
        </div>
      </PageHero>

      {/* How it works */}
      <Section tone="ivory" title="How it works" intro="Three simple steps from choosing a package to arriving in Payangan.">
        <ol className="grid gap-4 md:grid-cols-3">
          {packageSteps.map((s, i) => (
            <li key={s.title} className="reveal flex flex-col rounded-3xl border border-sand bg-cream p-7 md:p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-terracotta font-display text-2xl text-cream">
                {i + 1}
              </span>
              <h3 className="mt-4 font-display text-[1.75rem] leading-tight">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-forest/80">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Each package */}
      <Section
        id="packages"
        title="Choose your package"
        intro="Each package is for two adults and can be matched to the villa that suits you."
      >
        <div className="flex flex-col gap-6">
          {packages.map((p, i) => (
            <ItemFeature key={p.slug} item={p} flip={i % 2 === 1} />
          ))}
        </div>
      </Section>

      {/* Tailor-made */}
      <Section tone="forest">
        <div className="reveal grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <h2 className="h2">Make it your own</h2>
            <p className="mt-5 max-w-xl text-body text-cream/80">
              Want an extra massage, a longer stay or a surprise for someone special? Tell us what you have in mind and
              we will shape a package around your dates.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className={buttonClass("solid")}>
              Chat on WhatsApp
            </a>
            <a href={`mailto:${contact.email}`} className={buttonClass("light")}>
              Email us
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}
