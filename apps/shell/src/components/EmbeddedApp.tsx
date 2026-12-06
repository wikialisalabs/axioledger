'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { ShellApp } from '@/config/apps-registry';
import { CommandPalette } from '@/components/CommandPalette';
import { StatusDrawer } from '@/components/StatusDrawer';
import { SystemBar } from '@/components/SystemBar';

export function EmbeddedApp({ app }: { app: ShellApp }): React.JSX.Element {
  const [statusOpen, setStatusOpen] = useState(false);
  const [shellOrigin, setShellOrigin] = useState<string | null>(null);

  useEffect(() => {
    setShellOrigin(window.location.origin);
  }, []);

  const appOrigin = app.href ? new URL(app.href).origin : null;

  return (
    <main className="desktop">
      <SystemBar onToggleStatus={() => setStatusOpen((open) => !open)} />
      <section className="embedded-app-content" aria-labelledby="embedded-app-title">
        <div className="embedded-app-toolbar">
          <div>
            <p className="eyebrow">{app.category}</p>
            <h1 id="embedded-app-title">{app.name}</h1>
          </div>
          <div className="embedded-app-actions">
            <Link className="quiet-button" href="/">Back to launcher</Link>
            {app.href && (
              <a className="quiet-button" href={app.href} target="_blank" rel="noopener noreferrer">
                Open separately
              </a>
            )}
          </div>
        </div>
        {app.href ? (
          shellOrigin === null ? (
            <div className="embedded-app-unavailable" role="status">Preparing application…</div>
          ) : appOrigin === shellOrigin ? (
            <div className="embedded-app-unavailable">
              <h2>Open this app separately</h2>
              <p>Same-origin apps are opened in a separate tab to keep the Shell isolated.</p>
            </div>
          ) : (
            <iframe
              className="embedded-app-frame"
              src={app.href}
              title={`${app.name} application`}
              referrerPolicy="strict-origin-when-cross-origin"
              sandbox="allow-forms allow-scripts allow-same-origin allow-popups"
            />
          )
        ) : (
          <div className="embedded-app-unavailable">
            <h2>Application URL not configured</h2>
            <p>{app.description}</p>
            <p>Set the matching <code>NEXT_PUBLIC_APP_*_URL</code> variable to embed this application.</p>
          </div>
        )}
      </section>
      <StatusDrawer open={statusOpen} onClose={() => setStatusOpen(false)} />
      <CommandPalette />
    </main>
  );
}
