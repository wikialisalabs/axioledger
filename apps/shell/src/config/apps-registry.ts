export type AppCategory =
  | 'Finance & Wallet'
  | 'Explorer & Data'
  | 'Governance & DAO'
  | 'DEX & Liquidity'
  | 'Admin & Developer';

export interface ShellApp {
  id: string;
  name: string;
  category: AppCategory;
  description: string;
  href: string | null;
}

function resolveAppUrl(envUrl: string | undefined, port?: number): string | null {
  const value = envUrl || (port ? `http://localhost:${port}` : null);
  if (!value) return null;

  const url = new URL(value);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new Error(`App URL must use HTTP or HTTPS: ${value}`);
  }
  if (url.username || url.password || url.search || url.hash) {
    throw new Error(`App URL must not include credentials, query, or fragment: ${value}`);
  }
  return url.toString().replace(/\/$/, '');
}

const app = (
  id: string,
  name: string,
  category: AppCategory,
  description: string,
  envUrl: string | undefined,
  port?: number,
): ShellApp => ({
  id,
  name,
  category,
  description,
  href: resolveAppUrl(envUrl, port),
});

export const APP_CATEGORIES: AppCategory[] = [
  'Finance & Wallet',
  'Explorer & Data',
  'Governance & DAO',
  'DEX & Liquidity',
  'Admin & Developer',
];

export const APPS: ShellApp[] = [
  app('app-web', 'AXIO Web', 'Finance & Wallet', 'Main multi-chain finance workspace.', process.env.NEXT_PUBLIC_APP_WEB_URL, 3010),
  app('axiopass-wallet', 'Axiopass Wallet', 'Finance & Wallet', 'Passkey wallet and account activity.', process.env.NEXT_PUBLIC_APP_WALLET_URL, 3000),
  app('explorer-vnkrscan', 'VNKR Explorer', 'Explorer & Data', 'Blocks, transactions and ledger data.', process.env.NEXT_PUBLIC_APP_EXPLORER_URL, 3003),
  app('axq-governance-ui', 'AXQ Governance', 'Governance & DAO', 'Proposals, voting and treasury.', process.env.NEXT_PUBLIC_APP_GOVERNANCE_URL, 3001),
  app('dao-portal', 'DAO Portal', 'Governance & DAO', 'Governance workspace and community portal.', process.env.NEXT_PUBLIC_APP_DAO_PORTAL_URL, 3005),
  app('kpx-dex-frontend', 'KPX DEX', 'DEX & Liquidity', 'KPX swaps and liquidity pools.', process.env.NEXT_PUBLIC_APP_KPX_DEX_URL, 3004),
  app('swap-dex', 'Swap DEX', 'DEX & Liquidity', 'Cross-chain swap experience.', process.env.NEXT_PUBLIC_APP_SWAP_DEX_URL, 3007),
  app('holding-admin-portal', 'Holding Admin', 'Admin & Developer', 'Organization and asset administration.', process.env.NEXT_PUBLIC_APP_HOLDING_ADMIN_URL, 3006),
  app('id-fiat-gateway', 'Identity & Fiat', 'Admin & Developer', 'Identity and fiat gateway operations.', process.env.NEXT_PUBLIC_APP_ID_FIAT_URL, 3008),
  app('kyc-portal', 'KYC Portal', 'Admin & Developer', 'KYC operations and review queue.', process.env.NEXT_PUBLIC_APP_KYC_URL, 3013),
  app('merchant-portal', 'Merchant Portal', 'Admin & Developer', 'Merchant account and payment tools.', process.env.NEXT_PUBLIC_APP_MERCHANT_URL, 3011),
  app('pay-portal', 'Pay Portal', 'Finance & Wallet', 'Payments and checkout tools.', process.env.NEXT_PUBLIC_APP_PAY_URL, 3002),
  app('sandbox-dashboard', 'Developer Sandbox', 'Admin & Developer', 'Developer tools and sandbox dashboard.', process.env.NEXT_PUBLIC_APP_SANDBOX_URL, 3012),
  app('digital-twin-engine', 'Digital Twin Engine', 'Explorer & Data', 'Simulation daemon; configure a dashboard URL to launch it.', process.env.NEXT_PUBLIC_APP_DIGITAL_TWIN_URL),
  app('website', 'Project Website', 'Admin & Developer', 'AXIOLEDGER project information.', process.env.NEXT_PUBLIC_APP_WEBSITE_URL, 3020),
];
