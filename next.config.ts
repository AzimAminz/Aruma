import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site in /out for Cloudflare Pages.
  output: "export",
  // Photos are pre-sized WebP files in /public, so plain <img> tags are used.
  images: { unoptimized: true },
};

export default nextConfig;
