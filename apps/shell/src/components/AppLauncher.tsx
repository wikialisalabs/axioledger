'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { APP_CATEGORIES, APPS, type AppCategory } from '@/config/apps-registry';

export function AppLauncher(): React.JSX.Element {
  const [category, setCategory] = useState<AppCategory | 'All apps'>('All apps');
  const [query, setQuery] = useState('');
  const apps = useMemo(() => APPS.filter((app) => {
    const matchesCategory = category === 'All apps' || app.category === category;
    const matchesQuery = `${app.name} ${app.description} ${app.category}`.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  }), [category, query]);

  return (
    <section className="launcher" aria-label="Application launcher">
      <div className="launcher-heading">
        <div>
          <p className="eyebrow">YOUR APPS</p>
          <h2>App launcher</h2>
        </div>
        <label className="search-field">
          <span className="sr-only">Filter applications</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find an app…" />
        </label>
      </div>
      <div className="category-list" role="group" aria-label="Filter apps by category">
        {(['All apps', ...APP_CATEGORIES] as const).map((item) => (
          <button
            key={item}
            className={`category-button ${category === item ? 'selected' : ''}`}
            onClick={() => setCategory(item)}
            aria-pressed={category === item}
          >
            {item}
          </button>
        ))}
      </div>
      {apps.length ? (
        <div className="app-grid">
          {apps.map((app) => (
            <article className={`app-card ${app.href ? '' : 'unavailable'}`} key={app.id}>
              <div>
                <span className="app-icon" aria-hidden="true">{app.name.slice(0, 1)}</span>
                <span className="app-card-title">{app.name}</span>
                <span className="app-card-description">{app.description}</span>
                <span className="app-card-category">{app.category}</span>
              </div>
              <div className="app-card-actions">
                <Link className="app-shell-link" href={`/os/${app.id}`}>Open in Shell</Link>
                {app.href ? (
                  <a className="app-external-link" href={app.href} target="_blank" rel="noopener noreferrer">
                    Open separately
                  </a>
                ) : (
                  <span className="app-external-link unavailable-label">URL not configured</span>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="empty-state">No apps match this search.</p>
      )}
    </section>
  );
}
