import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Pin the project root (a stray lockfile higher up would otherwise be picked).
  turbopack: { root: path.join(__dirname) },
  images: {
    // Next.js 16 requires an explicit allowlist of qualities.
    qualities: [75, 85],
  },
  async redirects() {
    // "/" has no page of its own: send visitors to the English home page.
    return [{ source: "/", destination: "/en", permanent: false }];
  },
};

export default nextConfig;
