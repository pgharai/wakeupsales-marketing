import type { NextConfig } from "next";

// Fully static site: `next build` writes `out/`, then Pagefind indexes it for search.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
