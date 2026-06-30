import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "provamoda.ai" },
      { protocol: "https", hostname: "provamoda-seo.s3.amazonaws.com" },
      { protocol: "https", hostname: "modernminimalism.com" },
      { protocol: "https", hostname: "ethiopianlogos.com" },
    ],
  },
};

export default nextConfig;

