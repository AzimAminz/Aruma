import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Photos are pre-sized WebP files in /public, so plain <img> tags are used.
  images: { unoptimized: true },
};

export default nextConfig;
