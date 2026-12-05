import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 90 for the full-bleed hero photo; 75 stays the default elsewhere.
  images: { qualities: [75, 90] },
};

export default nextConfig;
