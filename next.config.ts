import type { NextConfig } from 'next';
import path from 'path';

const nextConfig: NextConfig = {
  // In Next.js 16, turbopack config is top-level (not under experimental)
  turbopack: {
    root: path.resolve(__dirname),
  },

  images: {
    qualities: [75, 85, 90, 95],
  },
};

export default nextConfig;