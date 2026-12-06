'use client';

import { useOs } from '@/lib/os-context';

export function SystemBar({ onToggleStatus }: { onToggleStatus(): void }): React.JSX.Element {
  const { network, setNetwork, walletAddress, connectWallet, copyWalletAddress, serviceStatuses, setCommandOpen, message, clearMessage } = useOs();
  const onlineCount = Object.values(serviceStatuses).filter((status) => status.state === 'online').length;
  const hasOfflineService = Object.values(serviceStatuses).some((status) => status.state === 'offline');
  const connectionState = onlineCount > 0 ? 'online' : hasOfflineService ? 'offline' : 'unconfigured';
  const serviceLabel = Object.keys(serviceStatuses).length
    ? `${onlineCount} services online`
    : 'Checking services';

  return (
    <header className="system-bar">
      <a className="brand" href="/" aria-label="wikialisalabs OS home">
        <span className="brand-mark">w</span>
        <span>wikialisalabs OS</span>
      </a>
      <div className="system-controls">
        <label className="network-picker">
          <span className="sr-only">Active network</span>
          <select value={network.id} onChange={(event) => void setNetwork(event.target.value)}>
            <option value="ethereum">Ethereum Mainnet</option>
            <option value="sepolia">Sepolia Testnet</option>
            <option value="localnet">Axioledger Localnet</option>
          </select>
        </label>
        <button className="status-pill" onClick={onToggleStatus} aria-label="Show system service status">
          <span className={`status-dot ${connectionState}`} />
          {serviceLabel}
        </button>
        <button className="wallet-button" onClick={() => walletAddress ? void copyWalletAddress() : void connectWallet()}>
          {walletAddress ? `${walletAddress.slice(0, 6)}…${walletAddress.slice(-4)}` : 'Connect wallet'}
        </button>
        <button className="icon-button command-trigger" onClick={() => setCommandOpen(true)} aria-label="Open command palette">
          ⌘ K
        </button>
      </div>
      {message && (
        <div className="system-message" role="status">
          {message}
          <button aria-label="Dismiss message" onClick={clearMessage}>×</button>
        </div>
      )}
    </header>
  );
}
