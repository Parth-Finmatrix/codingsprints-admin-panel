import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    domains: [
      "picsum.photos",
      "images.unsplash.com",
      "images.pexels.com",
      "dummyimage.com",
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "utfs.io",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "cfsz0phytv.ufs.sh",
        pathname: "/**",
      },
    ],
  },
  reactCompiler: true,
};

export default nextConfig;
