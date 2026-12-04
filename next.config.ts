import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Allow iPhone / LAN devices hitting the machine IP during `next dev`.
  allowedDevOrigins: [
    "192.168.1.7",
    "192.168.1.6",
    "192.168.1.11",
    "192.168.1.100",
  ],
  experimental: {
    agentUpgrade: "security",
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
