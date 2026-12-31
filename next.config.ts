import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // The site now lives at "/". Keep the old prototype links working.
  redirects() {
    return [
      { source: "/prototype-2", destination: "/", permanent: false },
      { source: "/prototype", destination: "/", permanent: false },
      // The Artists page is hidden for now; temporary, so browsers do not remember it.
      { source: "/artists", destination: "/", permanent: false },
    ];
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
