import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "raaz-universe.vercel.app",
        pathname: "/static/media/**",
      },
    ],
  },
};

export default nextConfig;