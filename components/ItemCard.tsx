import Image from "next/image";
import Link from "next/link";
import { altOf, type Item } from "@/lib/data";

type Props = {
  item: Item;
  sizes?: string;
  className?: string;
  /** Taller photo for the larger cards in a grid. */
  tall?: boolean;
};

/** Compact card for a room or package: framed photo, name, key facts and a short line of copy. */
export default function ItemCard({ item, sizes = "(min-width: 1024px) 33vw, 100vw", className = "", tall }: Props) {
  return (
    <Link
      href={`/${item.slug}`}
      className={`group flex flex-col rounded-3xl border border-sand bg-ivory p-3 transition-shadow duration-300 hover:shadow-[0_18px_40px_-20px_rgb(21_41_34/0.35)] ${className}`}
    >
      <div className={`relative overflow-hidden rounded-2xl bg-forest-deep ${tall ? "aspect-[4/3] lg:aspect-[16/10]" : "aspect-[4/3]"}`}>
        <Image
          src={item.cover}
          alt={altOf(item.cover)}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col px-3 pb-3 pt-4">
        <h3 className="font-display text-[1.75rem] leading-tight">{item.name}</h3>
        <p className="mt-1 text-sm text-olive">{item.summary}</p>
        <p className="mt-3 text-base leading-relaxed text-forest/75">{item.description}</p>
        <span className="mt-auto flex items-center gap-2 pt-4 text-base font-semibold text-terracotta">
          Discover
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden className="transition-transform group-hover:translate-x-1">
            <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" fill="none" strokeWidth="1.4" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
