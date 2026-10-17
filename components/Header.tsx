"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/data";
import BookButton from "./BookButton";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [submenu, setSubmenu] = useState<string | null>(null);

  useEffect(() => {
    setOpen(false);
    setSubmenu(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  // Slide the header away while scrolling down so it never sits over content; bring it back on scroll up.
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setHidden(y > last && y > 80);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-forest-deep text-cream shadow-[0_1px_0_rgb(245_239_228/0.08)] transition-transform duration-300 ${
        hidden && !open ? "-translate-y-full" : ""
      }`}
    >
      <div className="wrap flex h-20 items-center justify-between gap-4">
        <Link href="/" aria-label="Senetan Villas home" className="shrink-0">
          <Image
            src="/images/logo.png"
            alt="Senetan Villas & Spa Resort"
            width={192}
            height={60}
            priority
            className="h-9 w-auto sm:h-10 md:h-12"
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex xl:gap-10">
          {nav.map((item) => {
            const active = pathname === item.href || item.children?.some((c) => c.href === pathname);
            const expanded = submenu === item.href;
            return (
              <div
                key={item.href}
                className="group relative flex items-center"
                onMouseLeave={() => setSubmenu((s) => (s === item.href ? null : s))}
              >
                <Link
                  href={item.href}
                  className={`py-7 text-[19px] font-medium transition-colors hover:text-terracotta ${
                    active ? "text-terracotta" : "text-cream/85"
                  }`}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <>
                    {/* A real button so touch screens and keyboards can open the menu without following the link. */}
                    <button
                      type="button"
                      aria-label={`${item.label} menu`}
                      aria-expanded={expanded}
                      onClick={() => setSubmenu(expanded ? null : item.href)}
                      className={`ml-1 flex h-8 w-6 items-center justify-center transition-colors hover:text-terracotta ${
                        active ? "text-terracotta" : "text-cream/85"
                      }`}
                    >
                      <svg
                        width="10"
                        height="10"
                        viewBox="0 0 10 10"
                        aria-hidden
                        className={`transition-transform group-hover:rotate-180 ${expanded ? "rotate-180" : ""}`}
                      >
                        <path d="M1 3l4 4 4-4" stroke="currentColor" fill="none" strokeWidth="1.5" />
                      </svg>
                    </button>
                    <div
                      className={`absolute left-1/2 top-full w-64 -translate-x-1/2 overflow-hidden rounded-2xl bg-ivory p-2 shadow-xl transition-all duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 ${
                        expanded ? "visible translate-y-0 opacity-100" : "invisible translate-y-2 opacity-0"
                      }`}
                    >
                      {item.children.map((c) => (
                        <Link
                          key={c.href}
                          href={c.href}
                          className="block rounded-xl px-4 py-2.5 text-base text-forest transition-colors hover:bg-forest hover:text-cream"
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <BookButton className="px-4! py-2! sm:px-5! sm:py-2.5!" />
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-cream/30 lg:hidden"
          >
            <span className={`h-px w-5 bg-current transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
            <span className={`h-px w-5 bg-current transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile drawer: inert while closed so its links are skipped by keyboard and screen readers. */}
      <div
        id="mobile-menu"
        inert={!open}
        className={`overflow-y-auto bg-forest-deep transition-[max-height] duration-500 lg:hidden ${
          open ? "max-h-[calc(100svh-5rem)]" : "max-h-0"
        }`}
      >
        <nav aria-label="Mobile" className="wrap flex flex-col pb-8 pt-2">
          {nav.map((item) => (
            <div key={item.href} className="border-b border-cream/10 py-3">
              <Link href={item.href} className="font-display text-3xl">
                {item.label}
              </Link>
              {item.children && (
                <div className="mt-2 grid gap-1 pl-1">
                  {item.children.map((c) => (
                    <Link key={c.href} href={c.href} className="py-1.5 text-base text-cream/75 hover:text-cream">
                      {c.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>
    </header>
  );
}
