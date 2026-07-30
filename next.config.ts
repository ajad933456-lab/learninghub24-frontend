import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Images from external sources
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**' },
    ],
  },

  // Suppress the "missing env var" warnings during local dev when .env.local isn't set up yet
  // All auth pages use 'use client' and are skipped during static generation via the
  // output: 'standalone' mode or force-dynamic exports on auth/dashboard layouts.
};

export default nextConfig;
