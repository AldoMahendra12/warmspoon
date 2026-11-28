import React from 'react';
import { SITE_CONFIG } from '../config';
import { BookDeviceIcon, DownloadIcon, GridIngredientsIcon } from './Icons';

export const TrustStrip: React.FC = () => {
  const renderIcon = (id: string) => {
    if (id === 'download') return <DownloadIcon />;
    if (id === 'pictured') return <GridIngredientsIcon />;
    return <BookDeviceIcon />;
  };

  return (
    <section className="wrap trust-strip" aria-label="What makes Warmspoon cookbooks different">
      <div className="trust-grid">
        {SITE_CONFIG.trustStrip.map((item, idx) => (
          <div
            key={item.id}
            className="trust-item"
            data-reveal
            style={{ '--reveal-delay': `${idx * 80}ms` } as React.CSSProperties}
          >
            <span className="trust-icon-circle">{renderIcon(item.id)}</span>
            <p className="trust-text">
              <strong>{item.title}</strong> — {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
