import type { NextConfig } from "next";

/**
 * The site is published on GitHub Pages, which serves files and runs nothing.
 * Everything is exported at build time; there is no server, no database and no
 * API route.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
