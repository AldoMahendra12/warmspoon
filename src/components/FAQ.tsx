import React from 'react';
import { SITE_CONFIG } from '../config';

export const FAQ: React.FC = () => {
  const { heading, marginNote, items } = SITE_CONFIG.faq;

  return (
    <section id="faq" className="wrap faq-section">
      <div className="faq-grid">
        <div className="faq-left" data-reveal>
          <h2>{heading}</h2>
          <p className="margin-note faq-margin-note">{marginNote}</p>
        </div>

        <div className="faq-list" data-reveal style={{ '--reveal-delay': '80ms' } as React.CSSProperties}>
          {items.map((item) => (
            <details key={item.question} className="faq-item">
              <summary>
                <span>{item.question}</span>
                <span className="faq-plus" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="faq-answer">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};
