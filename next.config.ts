import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // 90 keeps the small text in project screenshots sharp.
  images: { qualities: [75, 90] },
  async redirects() {
    return [{ source: '/', destination: '/en', permanent: false }];
  },
};

export default nextConfig;
