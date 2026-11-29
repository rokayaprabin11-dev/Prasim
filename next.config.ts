import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Old blog URLs → new ones (permanent: 308).
  async redirects() {
    return [{ source: "/blog/local-seo-banepa-kavre", destination: "/blog/local-seo-kailali", permanent: true }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
