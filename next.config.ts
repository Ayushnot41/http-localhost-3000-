import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  typescript: {
    // Set to true temporarily if you need to deploy with TS errors; false for strict checks
    ignoreBuildErrors: false,
  },
};

export default nextConfig;
