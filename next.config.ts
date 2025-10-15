import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    serverActions: {
      bodySizeLimit: '10mb', // o '50mb' según lo que necesites
    },
  },
};

export default nextConfig;
