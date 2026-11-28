import React from 'react';
import { SITE_CONFIG } from '../config';

export const FounderNote: React.FC = () => {
  const { eyebrow, heading, body, signature } = SITE_CONFIG.founderNote;

  return (
    <section className="wrap founder-wrap">
      <div className="founder-card" data-reveal>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{heading}</h2>
        <p className="founder-body">{body}</p>
        <p className="founder-signature">{signature}</p>
      </div>
    </section>
  );
};
