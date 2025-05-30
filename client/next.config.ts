import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true, // <--- This disables type checking during build
  },
};

export default nextConfig;
