import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for GitHub Pages (https://avinashknmr.github.io)
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
