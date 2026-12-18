import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // premiumcabro.com's old /projects/<product> pages now live under /products
  async redirects() {
    return [
      {
        source: "/projects/:slug(cabro|culverts|kerbs-drainage)",
        destination: "/products/:slug",
        permanent: true,
      },
    ];
  },
  // Pages ported from premiumcabro.com ask for quality 80 and pull a few photos from these hosts
  images: {
    qualities: [75, 80],
    remotePatterns: [
      { protocol: "https", hostname: "images.pexels.com" },
      { protocol: "https", hostname: "upload.wikimedia.org" },
    ],
  },
  turbopack: {
    // A stray lockfile in the home folder otherwise makes Next guess C:\Users\Admin as the root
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
