import Image from "next/image";
import Link from "next/link";
import { contact, nav, packages, rooms } from "@/lib/data";
import FooterHeight from "./FooterHeight";

const heading = "font-sans text-lg font-semibold tracking-normal text-terracotta";
const list = "mt-2 text-[15px] font-medium text-cream/85";
const link = "inline-block py-1.5 hover:text-terracotta";

export default function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-forest-deep text-cream">
      <FooterHeight />
      <div className="wrap grid grid-cols-1 gap-x-6 gap-y-6 py-6 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
        <div className="sm:col-span-2 lg:col-span-1">
          <Image src="/images/logo.png" alt="Senetan Villas & Spa Resort" width={192} height={60} className="h-10 w-auto" />
          <p className="mt-2 font-display text-xl italic text-cream/90">{contact.tagline}</p>
          <p className="mt-1 max-w-xs text-sm leading-relaxed text-cream/75">
            A boutique jungle resort in Payangan, 8 km north of Ubud.
          </p>
          <div className="mt-3 flex gap-3">
            <a
              href={contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/30 transition-colors hover:bg-cream hover:text-forest"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
              </svg>
            </a>
            <a
              href={contact.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/30 transition-colors hover:bg-cream hover:text-forest"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" />
              </svg>
            </a>
          </div>
        </div>

        <div>
          <h2 className={heading}>Rooms</h2>
          <ul className={list}>
            {rooms.map((r) => (
              <li key={r.slug}>
                <Link href={`/${r.slug}`} className={link}>
                  {r.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={heading}>Explore</h2>
          <ul className={list}>
            {packages.map((p) => (
              <li key={p.slug}>
                <Link href={`/${p.slug}`} className={link}>
                  {p.name}
                </Link>
              </li>
            ))}
            {nav
              .filter((n) => n.href === "/gallery" || n.href === "/contact-us")
              .map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className={link}>
                    {n.label}
                  </Link>
                </li>
              ))}
          </ul>
        </div>

        <div className="sm:col-span-2 lg:col-span-1">
          <h2 className={heading}>Contact</h2>
          <ul className={list}>
            <li className="py-1.5">{contact.address}</li>
            <li>
              <a href={`mailto:${contact.email}`} className={link}>
                {contact.email}
              </a>
            </li>
            <li>
              <a href={contact.phoneHref} className={link}>
                Phone {contact.phone}
              </a>
            </li>
            <li>
              <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className={link}>
                WhatsApp {contact.whatsapp}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <p className="wrap py-3 text-[0.8125rem] text-cream/60">
          © {new Date().getFullYear()} Senetan Villas & Spa Resort. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
