'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { APPS } from '@/config/apps-registry';
import { OS_NETWORKS, useOs } from '@/lib/os-context';

export function CommandPalette(): React.JSX.Element | null {
  const { commandOpen, setCommandOpen, setNetwork, walletAddress, connectWallet, copyWalletAddress } = useOs();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen(!commandOpen);
      } else if (event.key === 'Escape') {
        setCommandOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [commandOpen, setCommandOpen]);

  useEffect(() => {
    if (commandOpen) {
      setQuery('');
      inputRef.current?.focus();
    }
  }, [commandOpen]);

  const commands = useMemo(() => [
    ...APPS.map((app) => ({
      id: app.id,
      label: `Open ${app.name} in Shell`,
      detail: app.category,
      run: () => window.location.assign(`/os/${app.id}`),
    })),
    ...OS_NETWORKS.map((network) => ({ id: `network-${network.id}`, label: `Switch to ${network.label}`, detail: 'Network', run: () => void setNetwork(network.id) })),
    ...(!walletAddress ? [{ id: 'connect-wallet', label: 'Connect wallet', detail: 'Session', run: () => void connectWallet() }] : []),
    ...(walletAddress ? [{ id: 'copy-address', label: 'Copy wallet address', detail: walletAddress, run: () => void copyWalletAddress() }] : []),
  ], [walletAddress, connectWallet, copyWalletAddress, setNetwork]);
  const filtered = commands.filter((command) => `${command.label} ${command.detail}`.toLowerCase().includes(query.toLowerCase()));

  if (!commandOpen) return null;

  return (
    <div className="palette-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setCommandOpen(false); }}>
      <section className="command-palette" role="dialog" aria-modal="true" aria-label="System command palette">
        <input
          ref={inputRef}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search apps, networks, or actions…"
          aria-label="Search system commands"
        />
        <ul className="command-list">
          {filtered.map((command) => (
            <li key={command.id}>
              <button onClick={() => { command.run(); setCommandOpen(false); }}>
                <span>{command.label}</span><small>{command.detail}</small>
              </button>
            </li>
          ))}
          {!filtered.length && <li className="empty-state">No matching commands.</li>}
        </ul>
        <div className="palette-hint"><kbd>Esc</kbd> to close</div>
      </section>
    </div>
  );
}
