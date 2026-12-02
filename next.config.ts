import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Configured in production when R2 public domain / custom CDN is attached
    ],
  },
};

export default nextConfig;
