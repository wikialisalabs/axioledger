'use client';

import { useOs } from '@/lib/os-context';

export function StatusDrawer({ open, onClose }: { open: boolean; onClose(): void }): React.JSX.Element | null {
  const { services, serviceStatuses, refreshServices } = useOs();
  if (!open) return null;

  return (
    <aside className="status-drawer" aria-label="System services">
      <div className="drawer-heading">
        <div><p className="eyebrow">RUNTIME</p><h2>System status</h2></div>
        <button className="icon-button" onClick={onClose} aria-label="Close system status">×</button>
      </div>
      <p className="drawer-intro">Health checks refresh every 30 seconds. Set endpoint environment variables to enable checks.</p>
      <ul className="service-list">
        {services.map((service) => {
          const status = serviceStatuses[service.id] ?? { state: 'checking', message: 'Checking…' };
          return (
            <li className="service-row" key={service.id}>
              <span className={`status-dot ${status.state}`} />
              <span className="service-copy">
                <strong>{service.label}</strong>
                <small>{status.message}</small>
              </span>
            </li>
          );
        })}
      </ul>
      <button className="quiet-button" onClick={() => void refreshServices()}>Refresh status</button>
    </aside>
  );
}
