import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Static export for fast global Cloudflare Pages deployment (outputs to ./out)
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  outputFileTracingRoot: path.join(__dirname, "../"),
  images: {
    // All images are pre-optimized local .webp files for zero runtime cost on Cloudflare Pages
    unoptimized: true,
  },
};

export default nextConfig;
