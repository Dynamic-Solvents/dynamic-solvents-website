import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The current hosting configuration has no image-transform binding.
  // Deliver local assets directly until approved responsive derivatives exist.
  images: { unoptimized: true },
};

export default nextConfig;
