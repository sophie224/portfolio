import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF first: roughly half the size of JPEG/WebP for photos.
    formats: ["image/avif", "image/webp"],
    qualities: [55, 75],
  },
};

export default nextConfig;
