import type { MetadataRoute } from "next";
import { allItems } from "@/lib/data";

const BASE = "https://senetan.villas";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/room", "/package", "/gallery", "/contact-us"].map((path) => ({
    url: `${BASE}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));
  const items = allItems.map((i) => ({
    url: `${BASE}/${i.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));
  return [...pages, ...items];
}
