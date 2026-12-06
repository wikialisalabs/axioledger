'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export interface OsNetwork {
  id: string;
  label: string;
  chainId: number;
}

export const OS_NETWORKS: OsNetwork[] = [
  { id: 'ethereum', label: 'Ethereum Mainnet', chainId: 1 },
  { id: 'sepolia', label: 'Sepolia Testnet', chainId: 11155111 },
  { id: 'localnet', label: 'Axioledger Localnet', chainId: 31337 },
];

export interface SystemService {
  id: string;
  label: string;
  endpoint?: string;
  kind: 'http' | 'rpc';
}

export type ServiceState = 'checking' | 'online' | 'offline' | 'unconfigured';

interface ServiceStatus {
  state: ServiceState;
  message: string;
}

interface Eip1193Provider {
  request(args: { method: string; params?: unknown[] }): Promise<unknown>;
  on?(event: string, listener: (...args: unknown[]) => void): void;
  removeListener?(event: string, listener: (...args: unknown[]) => void): void;
}

declare global {
  interface Window {
    ethereum?: Eip1193Provider;
  }
}

type OsEvent =
  | { type: 'network'; networkId: string }
  | { type: 'account'; address: string | null };

interface OsContextValue {
  network: OsNetwork;
  setNetwork(networkId: string): Promise<void>;
  walletAddress: string | null;
  connectWallet(): Promise<void>;
  copyWalletAddress(): Promise<void>;
  services: SystemService[];
  serviceStatuses: Record<string, ServiceStatus>;
  refreshServices(): Promise<void>;
  commandOpen: boolean;
  setCommandOpen(open: boolean): void;
  message: string | null;
  clearMessage(): void;
}

const OSContext = createContext<OsContextValue | null>(null);
const STORAGE_EVENT = 'wikialisalabs:os-event';
const RPC_METHOD = 'eth_blockNumber';

function emitOsEvent(event: OsEvent): void {
  window.dispatchEvent(new CustomEvent<OsEvent>(STORAGE_EVENT, { detail: event }));
  if ('BroadcastChannel' in window) {
    const channel = new BroadcastChannel('wikialisalabs-os');
    channel.postMessage(event);
    channel.close();
  }
}

function getServices(networkId: string): SystemService[] {
  const rpcEndpoints: Record<string, string | undefined> = {
    ethereum: process.env.NEXT_PUBLIC_ETHEREUM_RPC_URL,
    sepolia: process.env.NEXT_PUBLIC_SEPOLIA_RPC_URL,
    localnet: process.env.NEXT_PUBLIC_LOCALNET_RPC_URL || 'http://127.0.0.1:8545',
  };

  return [
    { id: 'rpc', label: `${OS_NETWORKS.find((item) => item.id === networkId)?.label ?? 'Chain'} RPC`, endpoint: rpcEndpoints[networkId], kind: 'rpc' },
    { id: 'api-gateway', label: 'API Gateway', endpoint: process.env.NEXT_PUBLIC_API_GATEWAY_URL, kind: 'http' },
    { id: 'vpx-node', label: 'Valiprecision Node', endpoint: process.env.NEXT_PUBLIC_VALIPRECISION_NODE_URL, kind: 'http' },
    { id: 'sqx-node', label: 'Sequentichain Node', endpoint: process.env.NEXT_PUBLIC_SEQUENTICHAIN_NODE_URL, kind: 'http' },
  ];
}

async function checkService(service: SystemService): Promise<ServiceStatus> {
  if (!service.endpoint) {
    return { state: 'unconfigured', message: 'Endpoint not configured' };
  }

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 5000);
  try {
    const response = service.kind === 'rpc'
      ? await fetch(service.endpoint, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: RPC_METHOD, params: [] }),
          signal: controller.signal,
        })
      : await fetch(new URL('/health', service.endpoint), { signal: controller.signal });

    if (!response.ok) {
      return { state: 'offline', message: `Health check returned HTTP ${response.status}` };
    }
    if (service.kind === 'rpc') {
      const body: unknown = await response.json();
      if (!body || typeof body !== 'object' || !('result' in body)) {
        return { state: 'offline', message: 'RPC returned an invalid health response' };
      }
    }
    return { state: 'online', message: 'Connected' };
  } catch (error) {
    const message = error instanceof Error && error.name === 'AbortError'
      ? 'Health check timed out'
      : 'Endpoint is unreachable';
    return { state: 'offline', message };
  } finally {
    window.clearTimeout(timeout);
  }
}

function networkForChainId(value: unknown): OsNetwork | undefined {
  if (typeof value !== 'string') return undefined;
  const chainId = Number.parseInt(value, 16);
  return OS_NETWORKS.find((network) => network.chainId === chainId);
}

export function OsProvider({ children }: { children: ReactNode }): React.JSX.Element {
  const [networkId, setNetworkId] = useState('sepolia');
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [serviceStatuses, setServiceStatuses] = useState<Record<string, ServiceStatus>>({});
  const [commandOpen, setCommandOpen] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const network = OS_NETWORKS.find((item) => item.id === networkId) ?? OS_NETWORKS[1];
  const services = useMemo(() => getServices(networkId), [networkId]);

  const refreshServices = useCallback(async () => {
    const statuses = await Promise.all(services.map(async (service) => [
      service.id,
      await checkService(service),
    ] as const));
    setServiceStatuses(Object.fromEntries(statuses));
  }, [services]);

  useEffect(() => {
    void refreshServices();
    const interval = window.setInterval(() => void refreshServices(), 30_000);
    return () => window.clearInterval(interval);
  }, [refreshServices]);

  useEffect(() => {
    const provider = window.ethereum;
    if (!provider) return;

    const onAccountsChanged = (accounts: unknown) => {
      const address = Array.isArray(accounts) && typeof accounts[0] === 'string' ? accounts[0] : null;
      setWalletAddress(address);
      emitOsEvent({ type: 'account', address });
    };
    const onChainChanged = (chainId: unknown) => {
      const selected = networkForChainId(chainId);
      if (selected) {
        setNetworkId(selected.id);
        emitOsEvent({ type: 'network', networkId: selected.id });
      }
    };

    provider.on?.('accountsChanged', onAccountsChanged);
    provider.on?.('chainChanged', onChainChanged);
    void provider.request({ method: 'eth_accounts' }).then(onAccountsChanged).catch(() => {
      setWalletAddress(null);
    });
    void provider.request({ method: 'eth_chainId' }).then(onChainChanged).catch(() => {
      setMessage('Could not read the wallet network.');
    });

    return () => {
      provider.removeListener?.('accountsChanged', onAccountsChanged);
      provider.removeListener?.('chainChanged', onChainChanged);
    };
  }, []);

  useEffect(() => {
    const onOsEvent = (event: Event) => {
      const detail = (event as CustomEvent<OsEvent>).detail;
      if (detail.type === 'network' && OS_NETWORKS.some((item) => item.id === detail.networkId)) {
        setNetworkId(detail.networkId);
      } else if (detail.type === 'account') {
        setWalletAddress(detail.address);
      }
    };
    const onBroadcastMessage = (event: MessageEvent<OsEvent>) => {
      if (event.data?.type === 'network' && OS_NETWORKS.some((item) => item.id === event.data.networkId)) {
        setNetworkId(event.data.networkId);
      } else if (event.data?.type === 'account') {
        setWalletAddress(event.data.address);
      }
    };
    window.addEventListener(STORAGE_EVENT, onOsEvent);
    const channel = 'BroadcastChannel' in window ? new BroadcastChannel('wikialisalabs-os') : null;
    channel?.addEventListener('message', onBroadcastMessage);
    return () => {
      window.removeEventListener(STORAGE_EVENT, onOsEvent);
      channel?.removeEventListener('message', onBroadcastMessage);
      channel?.close();
    };
  }, []);

  const setNetwork = useCallback(async (nextId: string) => {
    const target = OS_NETWORKS.find((item) => item.id === nextId);
    if (!target) {
      setMessage('That network is not available.');
      return;
    }
    if (!window.ethereum) {
      setMessage('Install or unlock an EVM wallet before switching networks.');
      return;
    }
    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: `0x${target.chainId.toString(16)}` }],
      });
      setNetworkId(target.id);
      setMessage(null);
      emitOsEvent({ type: 'network', networkId: target.id });
    } catch (error) {
      setMessage(error instanceof Error ? `Network switch failed: ${error.message}` : 'Network switch failed.');
    }
  }, []);

  const connectWallet = useCallback(async () => {
    if (!window.ethereum) {
      setMessage('No EVM wallet detected. Open Axiopass Wallet or install a compatible wallet.');
      return;
    }
    try {
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      const address = Array.isArray(accounts) && typeof accounts[0] === 'string' ? accounts[0] : null;
      setWalletAddress(address);
      emitOsEvent({ type: 'account', address });
      setMessage(address ? null : 'Wallet did not return an account.');
    } catch (error) {
      setMessage(error instanceof Error ? `Wallet connection failed: ${error.message}` : 'Wallet connection failed.');
    }
  }, []);

  const copyWalletAddress = useCallback(async () => {
    if (!walletAddress) return;
    try {
      await navigator.clipboard.writeText(walletAddress);
      setMessage('Wallet address copied.');
    } catch {
      setMessage('Could not copy the wallet address. Check clipboard permissions.');
    }
  }, [walletAddress]);

  const value = useMemo<OsContextValue>(() => ({
    network,
    setNetwork,
    walletAddress,
    connectWallet,
    copyWalletAddress,
    services,
    serviceStatuses,
    refreshServices,
    commandOpen,
    setCommandOpen,
    message,
    clearMessage: () => setMessage(null),
  }), [network, setNetwork, walletAddress, connectWallet, copyWalletAddress, services, serviceStatuses, refreshServices, commandOpen, message]);

  return <OSContext.Provider value={value}>{children}</OSContext.Provider>;
}

export function useOs(): OsContextValue {
  const context = useContext(OSContext);
  if (!context) throw new Error('useOs must be used within OsProvider');
  return context;
}
