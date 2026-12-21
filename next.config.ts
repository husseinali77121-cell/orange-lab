import type { NextConfig } from "next";

/**
 * The site is published on GitHub Pages as a project site, so it lives under
 * /orange-lab rather than at the domain root. basePath makes every route and
 * every Next-generated asset resolve under that subpath; assetPrefix keeps the
 * chunk, CSS and font URLs on the same prefix.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "/orange-lab";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
  assetPrefix: basePath,
};

export default nextConfig;
