import type { NextConfig } from "next";

// Deployed on Vercel (fra1, see vercel.json). Server actions handle the waitlist.
const nextConfig: NextConfig = {
  trailingSlash: true,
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
