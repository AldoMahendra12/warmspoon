import React from 'react';
import { SITE_CONFIG } from '../config';

export const HowItWorks: React.FC = () => {
  const { eyebrow, heading, steps } = SITE_CONFIG.howItWorks;

  return (
    <section className="how-section">
      <div className="wrap">
        <div className="how-head" data-reveal>
          <span className="eyebrow">{eyebrow}</span>
          <h2>{heading}</h2>
        </div>

        <div className="how-steps">
          <div className="how-connector" aria-hidden="true" />
          {steps.map((step, idx) => (
            <div
              key={step.num}
              className="how-step"
              data-reveal
              style={{ '--reveal-delay': `${idx * 80}ms` } as React.CSSProperties}
            >
              <span className="how-num" aria-hidden="true">
                {step.num}
              </span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
