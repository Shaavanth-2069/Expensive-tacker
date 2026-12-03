import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/Expensive-tracker",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;