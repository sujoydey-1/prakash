import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
  },
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/impact/:path*",
        destination: "/#impact",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
