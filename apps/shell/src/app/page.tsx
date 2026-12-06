'use client';

import { useState } from 'react';
import { AppLauncher } from '@/components/AppLauncher';
import { CommandPalette } from '@/components/CommandPalette';
import { StatusDrawer } from '@/components/StatusDrawer';
import { SystemBar } from '@/components/SystemBar';
import { useOs } from '@/lib/os-context';

export default function DesktopPage(): React.JSX.Element {
  const [statusOpen, setStatusOpen] = useState(false);
  const { setCommandOpen } = useOs();

  return (
    <main className="desktop">
      <SystemBar onToggleStatus={() => setStatusOpen((open) => !open)} />
      <section className="desktop-content" aria-labelledby="desktop-title">
        <div className="welcome">
          <p className="eyebrow">MULTI-CHAIN FINANCIAL OPERATING SYSTEM</p>
          <h1 id="desktop-title">Your financial workspace</h1>
          <p>One shell for wallets, ledger data, governance and liquidity.</p>
          <button className="quiet-button" onClick={() => setCommandOpen(true)}>
            Search apps and commands <kbd>⌘ K</kbd>
          </button>
        </div>
        <AppLauncher />
      </section>
      <StatusDrawer open={statusOpen} onClose={() => setStatusOpen(false)} />
      <CommandPalette />
    </main>
  );
}
