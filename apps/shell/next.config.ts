import type { NextConfig } from 'next';
import { APPS } from './src/config/apps-registry';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return APPS.flatMap((app) => app.href
      ? [{
          source: `/os/${app.id}/:path*`,
          destination: `${app.href}/:path*`,
        }]
      : []);
  },
};

export default nextConfig;
