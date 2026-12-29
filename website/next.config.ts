import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { unoptimized: true }, // files in public/img are already sized webp
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
