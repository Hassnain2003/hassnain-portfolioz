import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  webpack(config, { dev, isServer }) {
    if (!dev && !isServer) {
      config.resolve.alias["next/dist/compiled/next-devtools$"] =
        "next/dist/next-devtools/dev-overlay.shim.js";
    }
    return config;
  },
};
export default nextConfig;
