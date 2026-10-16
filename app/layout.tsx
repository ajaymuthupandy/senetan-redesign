import type { Metadata } from "next";
import { Jost, Newsreader } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { contact } from "@/lib/data";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://senetan.villas"),
  title: {
    default: "Senetan Villas & Spa Resort | Private Pool Villas in Ubud, Bali",
    template: "%s | Senetan Villas & Spa Resort",
  },
  description:
    "Boutique jungle resort in northern Ubud with private pool villas, spa rituals and The Wilis forest-side restaurant.",
  openGraph: {
    type: "website",
    siteName: "Senetan Villas & Spa Resort",
    images: ["/images/hero.jpg"],
  },
};

/** Hotel details for search engines (shown as rich results). */
const hotelJsonLd = {
  "@context": "https://schema.org",
  "@type": "Resort",
  name: "Senetan Villas & Spa Resort",
  description:
    "Boutique jungle resort in northern Ubud with private pool villas, spa rituals and The Wilis forest-side restaurant.",
  url: "https://senetan.villas",
  image: "https://senetan.villas/images/hero.jpg",
  logo: "https://senetan.villas/images/logo.png",
  email: contact.email,
  telephone: contact.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Br. Penginyahan, Desa Puhu",
    addressLocality: "Payangan, Gianyar",
    addressRegion: "Bali",
    addressCountry: "ID",
  },
  sameAs: [contact.instagram, contact.facebook],
  amenityFeature: ["Private pool villas", "Spa", "Restaurant", "Free Wi-Fi", "Shuttle to Ubud"].map((name) => ({
    "@type": "LocationFeatureSpecification",
    name,
    value: true,
  })),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${newsreader.variable} ${jost.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelJsonLd) }} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
