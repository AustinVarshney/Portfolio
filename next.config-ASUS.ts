import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Disable features that might cause OneDrive sync issues
  experimental: {
    webpackBuildWorker: false,
  },
  // Disable webpack caching and other file system operations
  webpack: (config, { isServer }) => {
    // Disable webpack cache for OneDrive compatibility
    config.cache = false;
    return config;
  },
};

export default nextConfig;
