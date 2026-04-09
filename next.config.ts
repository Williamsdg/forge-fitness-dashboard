import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/forge-fitness",
  images: { unoptimized: true },
};

export default nextConfig;
