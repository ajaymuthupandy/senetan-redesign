import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // One output format and a short list of widths keep Vercel's image cache and
    // transformation count small: each source × width × quality × format is a separate entry.
    formats: ["image/webp"],
    deviceSizes: [640, 828, 1080, 1440, 1920],
    imageSizes: [256, 384],
    qualities: [75, 90],
    minimumCacheTTL: 2678400, // 31 days; the photos rarely change
  },
};

export default nextConfig;
