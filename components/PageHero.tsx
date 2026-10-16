import Image from "next/image";
import type { ReactNode } from "react";

type Props = {
  src: string;
  alt: string;
  title: string;
  intro?: string;
  /** Short value/label pairs shown as chips under the intro. */
  facts?: { value: string; label: string }[];
  /** Buttons or facts shown under the intro. */
  children?: ReactNode;
};

/** Split page opening: title and intro on the left, a framed photo on the right. */
export default function PageHero({ src, alt, title, intro, facts, children }: Props) {
  return (
    <section className="bg-cream py-5 md:py-6">
      <div className="wrap grid items-stretch gap-6 lg:grid-cols-[1fr_1.2fr] lg:gap-10">
        {/* One max width for every row, so the title, intro, chips and buttons share a right edge. */}
        <div className="hero-in flex max-w-xl flex-col justify-center gap-6 py-2">
          <h1 className="h1 text-forest">{title}</h1>
          {intro && <p className="text-body text-forest/75">{intro}</p>}
          {facts && (
            <dl className="grid grid-cols-3 gap-2">
              {facts.map((f) => (
                <div key={f.label} className="rounded-2xl bg-ivory px-3 py-3 sm:px-4">
                  <dt className="sr-only">{f.label}</dt>
                  <dd className="whitespace-nowrap font-display text-xl leading-tight lining-nums sm:text-2xl">{f.value}</dd>
                  <dd className="text-sm text-forest/75">{f.label}</dd>
                </div>
              ))}
            </dl>
          )}
          {children}
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-forest-deep lg:aspect-auto lg:min-h-[440px]">
          <Image src={src} alt={alt} fill priority sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
