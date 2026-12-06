import type { NextConfig } from 'next';
import { createAppsRegistry } from './src/config/apps-registry';

const codespaceName = process.env.NEXT_PUBLIC_CODESPACE_NAME || process.env.CODESPACE_NAME || '';
const forwardingDomain = (
  process.env.NEXT_PUBLIC_CODESPACES_DOMAIN
  || process.env.GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN
)?.replace(/^\.+/, '') || '';
const apps = createAppsRegistry(codespaceName, forwardingDomain);

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_CODESPACE_NAME: codespaceName,
    NEXT_PUBLIC_CODESPACES_DOMAIN: forwardingDomain,
  },
  reactStrictMode: true,
  async rewrites() {
    return apps.flatMap((app) => app.href
      ? [{
          source: `/os/${app.id}/:path*`,
          destination: `${app.href}/:path*`,
        }]
      : []);
  },
};

export default nextConfig;
