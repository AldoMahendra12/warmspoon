import React from 'react';
import { SITE_CONFIG } from '../config';
import { CheckIcon } from './Icons';

export const AboutNote: React.FC = () => {
  const { eyebrow, titleLines, paragraphs, chips, signoff, signoffBrand } =
    SITE_CONFIG.aboutNote;

  return (
    <section id="about" className="wrap about-wrap">
      <div className="about-card" data-reveal>
        <span className="eyebrow">{eyebrow}</span>
        <h2>
          {titleLines[0]}
          <br />
          {titleLines[1]}
        </h2>

        <div className="about-paragraphs">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="about-chips">
          {chips.map((chip) => (
            <span key={chip} className="about-chip">
              <CheckIcon className="about-chip-icon" />
              <span>{chip}</span>
            </span>
          ))}
        </div>

        <div className="about-signoff">
          <p className="about-signoff-line">{signoff}</p>
          <p className="about-signoff-brand">— {signoffBrand}</p>
        </div>
      </div>
    </section>
  );
};
