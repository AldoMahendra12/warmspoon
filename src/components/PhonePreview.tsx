import React, { useState } from 'react';
import { SITE_CONFIG, type ProductItem } from '../config';
import { ArrowIcon, CurvedNoteArrow } from './Icons';

type PeekTabId = 'ingredients' | 'steps' | 'notes';

interface PhonePreviewProps {
  onOpenPreview: (product?: ProductItem) => void;
}

export const PhonePreview: React.FC<PhonePreviewProps> = ({ onOpenPreview }) => {
  const { eyebrow, heading, paragraph, tabs, ctaLabel, marginNote, sampleProductSlug } =
    SITE_CONFIG.peekSection;

  const [activeTab, setActiveTab] = useState<PeekTabId>('ingredients');

  const sampleProduct =
    SITE_CONFIG.products.find((p) => p.slug === sampleProductSlug) ??
    SITE_CONFIG.products[0];
  const { sample } = sampleProduct;

  return (
    <section id="peek" className="peek-section">
      <div className="wrap peek-grid">
        <div className="peek-phone-col" data-reveal>
          <div className="phone-mockup" role="region" aria-label={`Sample page for ${sample.title}`}>
            <span className="phone-speaker" aria-hidden="true" />
            <div className="phone-screen">
              <div className="phone-top-bar">
                <span className="phone-masthead">{SITE_CONFIG.brand.name.toLowerCase()}</span>
                <span className="phone-tag">taste sample</span>
              </div>

              <span className="phone-eyebrow">
                {sampleProduct.title.toUpperCase()} · {activeTab.toUpperCase()}
              </span>
              <strong className="phone-recipe-title">{sample.title}</strong>

              <div className="phone-stats-row">
                {sample.stats.map((stat) => (
                  <span key={stat}>{stat}</span>
                ))}
              </div>

              {activeTab === 'ingredients' ? (
                <div className="phone-tab-body">
                  <div className="phone-dish-row">
                    <svg className="phone-mini-plate" viewBox="0 0 88 88" fill="none" aria-hidden="true">
                      <circle cx="44" cy="44" r="38" fill="#fbf6ea" stroke="#0f3473" strokeWidth="2.5" />
                      <circle cx="44" cy="44" r="28" fill="#f4dc8f" stroke="#0f3473" strokeWidth="2" />
                      <path
                        d="M28 42c6-8 14-8 20 0s12 6 16 0"
                        stroke="#0f3473"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                      <circle cx="38" cy="48" r="3.5" fill="#0f3473" />
                      <circle cx="52" cy="40" r="3.5" fill="#fffdf7" stroke="#0f3473" strokeWidth="1.5" />
                    </svg>
                    <div className="phone-ing-grid" aria-hidden="true">
                      <span className="phone-ing-chip" />
                      <span className="phone-ing-chip is-butter" />
                      <span className="phone-ing-chip is-navy" />
                      <span className="phone-ing-chip" />
                    </div>
                  </div>
                  <span className="phone-subhead">What you need</span>
                  <ul className="phone-ing-list">
                    {sample.ingredients.map((item) => (
                      <li key={item.name}>
                        <span>{item.name}</span>
                        <span className="phone-ing-amt">{item.amount}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {activeTab === 'steps' ? (
                <div className="phone-tab-body">
                  <span className="phone-subhead">Illustrated steps</span>
                  <ol className="phone-steps-list">
                    {sample.steps.map((step) => (
                      <li key={step.num} className="phone-step-row">
                        <span className="phone-step-mini-art" aria-hidden="true">
                          <span>{step.num}</span>
                        </span>
                        <div>
                          <strong>{step.title}</strong>
                          <p>{step.text}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : null}

              {activeTab === 'notes' ? (
                <div className="phone-tab-body">
                  <span className="phone-subhead">A little help</span>
                  <div className="phone-note-box">
                    <span className="phone-note-label">IF THINGS MOVE FAST</span>
                    <p>{sample.note}</p>
                  </div>
                  <div className="phone-note-swaps">
                    <strong>Simple swaps</strong>
                    <p>Out of fresh basil? Finish with finely chopped parsley or a pinch of oregano.</p>
                  </div>
                </div>
              ) : null}
            </div>
            <span className="phone-home-bar" aria-hidden="true" />
          </div>
        </div>

        <div className="peek-copy-col" data-reveal style={{ '--reveal-delay': '80ms' } as React.CSSProperties}>
          <span className="eyebrow peek-eyebrow">{eyebrow}</span>
          <h2>{heading}</h2>
          <p className="peek-lead">{paragraph}</p>

          <div className="peek-tabs" role="tablist" aria-label="Sample recipe sections">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={activeTab === tab.id ? 'peek-tab is-active' : 'peek-tab'}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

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
              <CurvedNoteArrow />
              <span className="margin-note peek-margin-note">{marginNote}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
