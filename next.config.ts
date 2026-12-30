import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async redirects() {
    return ["commits", "projects"].map((section) => ({
      source: "/" + section,
      destination: "/2025/" + section,
      permanent: true,
    }));
  },
};

export default nextConfig;
