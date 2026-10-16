import Image from "next/image";
import Link from "next/link";
import { BOOK_URL, PACKAGE_BOOK_URL, altOf, type Item } from "@/lib/data";
import BookButton, { buttonClass } from "./BookButton";

export function Check() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden className="mt-0.5 shrink-0 text-terracotta">
      <circle cx="9" cy="9" r="8.25" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M5.5 9.2l2.3 2.3 4.7-4.9" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

/** Listing card: photo collage beside the story, key specs and the main inclusions. Full lists live on the detail page. */
export default function ItemFeature({ item, flip }: { item: Item; flip?: boolean }) {
  const photos = [item.cover, ...item.images.filter((src) => src !== item.cover)].slice(0, 3);
  const [main, ...thumbs] = photos;

  return (
    <article
      id={item.slug}
      className="reveal grid scroll-mt-24 gap-3 rounded-3xl border border-sand bg-ivory p-3 lg:grid-cols-2"
    >
      <div className={`grid grid-cols-2 gap-3 lg:min-h-[460px] lg:grid-rows-[1.6fr_1fr] ${flip ? "lg:order-last" : ""}`}>
        <Link
          href={`/${item.slug}`}
          className={`group relative overflow-hidden rounded-2xl bg-forest-deep ${
            thumbs.length ? "col-span-2 aspect-[16/10] lg:aspect-auto" : "col-span-2 aspect-[4/3] lg:row-span-2 lg:aspect-auto"
          }`}
        >
          <Image
            src={main}
            alt={altOf(main)}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
          />
        </Link>
        {thumbs.map((src) => (
          <div
            key={src}
            className={`relative overflow-hidden rounded-2xl bg-forest-deep lg:aspect-auto ${
              thumbs.length === 1 ? "col-span-2 aspect-[16/9]" : "aspect-[4/3]"
            }`}
          >
            <Image
              src={src}
              alt={altOf(src)}
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              className={`object-cover ${thumbs.length === 1 ? "object-[center_25%]" : ""}`}
            />
          </div>
        ))}
      </div>

      <div className="flex flex-col px-3 py-4 md:px-6 md:py-5">
        <h2 className="h3">{item.name}</h2>
        <p className="mt-2 text-sm text-olive">Best for {item.bestFor.toLowerCase()}</p>
        <p className="mt-3 text-body text-forest/80">{item.story}</p>

        <dl className="mt-4 grid grid-cols-2 gap-2">
          {item.specs.map((s) => (
            <div key={s.label} className="rounded-2xl bg-cream px-4 py-2.5">
              <dt className="text-xs text-forest/75">{s.label}</dt>
              <dd className="font-display text-lg leading-tight">{s.value}</dd>
            </div>
          ))}
        </dl>

        <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
          {item.features.slice(0, 4).map((f) => (
            <li key={f} className="flex items-start gap-2.5 text-base text-forest/85">
              <Check />
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-3 pt-5">
          <BookButton href={item.kind === "room" ? BOOK_URL : PACKAGE_BOOK_URL} />
          <Link href={`/${item.slug}`} className={buttonClass("dark")}>
            View details
          </Link>
        </div>
      </div>
    </article>
  );
}
