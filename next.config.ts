import type { NextConfig } from "next";

// Static export: `npm run build` writes a fully static site to ./out
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  // On ppmsai.com this site shares the domain with the PPMS app (another Next.js build), so its
  // scripts and fonts load from /site/_next instead of /_next. vercel.json maps them back here.
  assetPrefix: process.env.NODE_ENV === "production" ? "/site" : undefined,
  images: { unoptimized: true },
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
