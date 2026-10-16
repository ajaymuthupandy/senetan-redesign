"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { altOf } from "@/lib/data";

type Props = {
  images: string[];
  label: string;
};

/**
 * Whether small tile `i` (1-based, after the lead photo) spans two columns on desktop.
 * The lead photo fills a 2×2 block; the rest fill 4-column rows. Rows always end flush,
 * and no tile is ever wider than two columns, so smaller photos are never blown up into banners.
 */
function isWide(i: number, small: number) {
  if (small <= 2) return true;
  if (small === 3) return i === 1;
  if (small === 4) return false;
  const top = small % 4 === 1 ? 3 : 4;
  if (top === 3 && i === 1) return true;
  const rest = small - top;
  const pos = i - top;
  if (pos <= 0) return false;
  const lastRow = rest % 4;
  if (lastRow === 2) return pos > rest - 2;
  if (lastRow === 3) return pos === rest;
  return false;
}

function tileClass(index: number, count: number) {
  const small = count - 1;
  if (index === 0) {
    return small === 0 ? "col-span-2 aspect-[3/2] md:col-span-4 md:aspect-[21/9]" : "col-span-2 aspect-[3/2] md:row-span-2 md:aspect-auto";
  }
  const mobile = small % 2 === 1 && index === count - 1 ? "col-span-2 aspect-[3/2]" : "aspect-[4/3]";
  const desktop = isWide(index, small) ? `md:col-span-2 ${small === 1 ? "md:row-span-2" : ""}` : "";
  return `${mobile} md:aspect-auto ${desktop}`;
}

export default function Mosaic({ images, label }: Props) {
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (dir: number) => setActive((i) => (i === null ? i : (i + dir + images.length) % images.length)),
    [images.length],
  );

  const isOpen = active !== null;

  useEffect(() => {
    if (!isOpen) return;
    openerRef.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      openerRef.current?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "Tab" && dialogRef.current) {
        // Keep focus inside the dialog.
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>("button");
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, close, step]);

  return (
    <>
      <div className="reveal grid grid-flow-dense grid-cols-2 gap-3 md:auto-rows-[clamp(170px,17vw,250px)] md:grid-cols-4">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(i)}
            className={`group relative block overflow-hidden rounded-2xl bg-forest-deep ${tileClass(i, images.length)}`}
            aria-label={`Open photo ${i + 1} of ${images.length}: ${altOf(src)}`}
          >
            <Image
              src={src}
              alt={altOf(src)}
              fill
              sizes={i === 0 || isWide(i, images.length - 1) ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
              className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      {active !== null && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={label}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-forest-deep/95"
          onClick={close}
        >
          <div className="relative h-[82svh] w-[92vw]" onClick={(e) => e.stopPropagation()}>
            <Image src={images[active]} alt={altOf(images[active])} fill sizes="92vw" quality={90} className="object-contain" />
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center text-3xl text-cream"
          >
            ×
          </button>
          {images.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous photo"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-cream/40 text-cream hover:bg-cream hover:text-forest md:left-6"
              >
                ‹
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-cream/40 text-cream hover:bg-cream hover:text-forest md:right-6"
              >
                ›
              </button>
            </>
          )}
          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-sm tracking-widest text-cream/70" aria-live="polite">
            {active + 1} / {images.length}
          </p>
        </div>
      )}
    </>
  );
}
