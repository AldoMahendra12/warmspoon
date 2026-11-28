import React from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG, type BundleItem, type ProductItem } from '../config';
import { CoverArt } from './CoverArt';
import { ArrowIcon } from './Icons';

interface BundlesProps {
  onAddBundleToBag: (bundle: BundleItem) => void;
}

export const Bundles: React.FC<BundlesProps> = ({ onAddBundleToBag }) => {
  const { eyebrow, heading } = SITE_CONFIG.bundlesSection;

  const resolveProducts = (slugs: string[]) =>
    slugs
      .map((slug) => SITE_CONFIG.products.find((p) => p.slug === slug))
      .filter((p): p is ProductItem => Boolean(p));

  return (
    <section id="bundles" className="wrap section-pad bundles-section">
      <div className="bundles-head" data-reveal>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{heading}</h2>
      </div>

      <div className="bundles-grid">
        {SITE_CONFIG.bundles.map((bundle, idx) => {
          const covers = resolveProducts(bundle.productSlugs);
          const isTrio = bundle.variant === 'trio';

          return (
            <article
              key={bundle.slug}
              className={isTrio ? 'bundle-card is-trio' : 'bundle-card is-whole'}
              data-reveal
              style={{ '--reveal-delay': `${idx * 80}ms` } as React.CSSProperties}
            >
              <Link
                to={`/bundles/${bundle.slug}`}
                className={isTrio ? 'bundle-art is-trio-art' : 'bundle-art is-whole-art'}
                aria-label={`View ${bundle.title} bundle`}
              >
                {covers.map((item) => (
                  <div key={item.slug} className="bundle-cover-item">
                    <CoverArt
                      title={item.title}
                      recipes={item.recipesCount}
                      plateVariant={item.plateVariant}
                      coverLines={item.coverLines}
                      coverSrc={item.coverSrc}
                      decorative
                    />
                  </div>
                ))}
              </Link>

              <div className="bundle-copy">
                <div className="bundle-title-row">
                  <h3>
                    <Link to={`/bundles/${bundle.slug}`}>{bundle.title}</Link>
                  </h3>
                  <span className="bundle-price">${bundle.price}</span>
                </div>

                <p className="bundle-desc">{bundle.description}</p>

                <div className="bundle-meta-row">
                  <span>{bundle.booksLabel}</span>
                  <span className={isTrio ? 'save-pill is-butter' : 'save-pill is-navy'}>
                    Save ${bundle.savingsAmount}
                  </span>
                </div>

                <button
                  type="button"
                  className={isTrio ? 'btn butter bundle-btn' : 'btn bundle-btn'}
                  onClick={() => onAddBundleToBag(bundle)}
                >
                  <span>{bundle.ctaLabel}</span>
                  <ArrowIcon />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
