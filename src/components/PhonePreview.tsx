import React from 'react';
import { SITE_CONFIG, type ProductItem } from '../config';
import { ArrowIcon, CurvedNoteArrow, UpNoteArrow } from './Icons';
import { SamplePageImage } from './SamplePageImage';

interface PhonePreviewProps {
  onOpenPreview: (product?: ProductItem) => void;
}

export const PhonePreview: React.FC<PhonePreviewProps> = ({ onOpenPreview }) => {
  const { eyebrow, heading, paragraph, ctaLabel, marginNote, productSlug } =
    SITE_CONFIG.peekSection;

  const sampleProduct =
    SITE_CONFIG.products.find((p) => p.slug === productSlug) ??
    SITE_CONFIG.products[0];
  const firstPage = sampleProduct.sample?.pages[0];

  return (
    <section id="peek" className="peek-section">
      <div className="wrap peek-grid">
        <div className="peek-phone-col" data-reveal>
          <button
            type="button"
            className="phone-mockup"
            aria-label="Open a sample page"
            onClick={() => onOpenPreview(sampleProduct)}
          >
            <span className="phone-speaker" aria-hidden="true" />
            <div className="phone-screen">
              {firstPage ? (
                <SamplePageImage
                  page={firstPage}
                  sizes="(max-width:900px) 72vw, 420px"
                  loading="lazy"
                  className="phone-page-img"
                />
              ) : null}
            </div>
            <span className="phone-home-bar" aria-hidden="true" />
          </button>
        </div>

        <div
          className="peek-copy-col"
          data-reveal
          style={{ '--reveal-delay': '80ms' } as React.CSSProperties}
        >
          <span className="eyebrow peek-eyebrow">{eyebrow}</span>
          <h2>{heading}</h2>
          <p className="peek-lead">{paragraph}</p>

          <div className="peek-cta-row">
            <button
              type="button"
              className="btn butter"
              onClick={() => onOpenPreview(sampleProduct)}
            >
              <span>{ctaLabel}</span>
              <ArrowIcon />
            </button>

            <div className="peek-note-wrap" aria-hidden="true">
              <CurvedNoteArrow className="peek-note-arrow-side" />
              <UpNoteArrow className="peek-note-arrow-up" />
              <span className="margin-note peek-margin-note">{marginNote}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
