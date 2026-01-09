import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // output: 'export', // Disabled for local dev/proxying
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:5000/api/:path*', // Proxy to backend
      },
    ];
  },
  // Memory optimization for 16GB VPS
  experimental: {
    parallelServerCompiles: false,
    cpus: 1,
    workerThreads: false,
  },
};

export default nextConfig;
