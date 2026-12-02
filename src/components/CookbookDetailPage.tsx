import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { SITE_CONFIG, type ProductItem } from '../config';
import { findProductBySlug, getRelatedProducts } from '../utils/catalog';
import { ArtPlaceholder } from './ArtPlaceholder';
import { CoverImage } from './CoverImage';
import { FAQ } from './FAQ';
import { ArrowIcon, BackArrowIcon, DownloadIcon } from './Icons';
import { ImageLightbox } from './ImageLightbox';
import { NotFoundPage } from './PlaceholderPage';
import { RelatedBookCard } from './ShopSection';

interface CookbookDetailPageProps {
  onAddToBag: (product: ProductItem) => void;
  onOpenPreview: (product: ProductItem) => void;
}

type DetailTabId = 'inside' | 'watch' | 'faq';

export const CookbookDetailPage: React.FC<CookbookDetailPageProps> = ({
  onAddToBag,
  onOpenPreview,
}) => {
  const { slug } = useParams<{ slug: string }>();
  const product = findProductBySlug(SITE_CONFIG.products, slug);

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [showAllRecipes, setShowAllRecipes] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<DetailTabId>('inside');
  const [showStickyBar, setShowStickyBar] = useState(false);

  const actionsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setSelectedIndex(0);
    setShowAllRecipes(false);
    setLightboxOpen(false);
    setActiveTab('inside');
    setShowStickyBar(false);
  }, [slug]);

  useEffect(() => {
    const descMeta = document.querySelector('meta[name="description"]');
    const ogImageMeta = document.querySelector('meta[property="og:image"]');
    if (!product) {
      document.title = `Cookbook not found | ${SITE_CONFIG.brand.name}`;
      if (descMeta) {
        descMeta.setAttribute('content', SITE_CONFIG.meta.defaultDescription);
      }
      if (ogImageMeta) {
        ogImageMeta.setAttribute('content', '/covers/twirl-and-spoon.webp');
      }
      return;
    }

    document.title = `${product.title} | Digital Cookbook | ${SITE_CONFIG.brand.name}`;
    if (descMeta && product.about[0]) {
      descMeta.setAttribute('content', product.about[0]);
    }
    if (ogImageMeta && product.cover) {
      ogImageMeta.setAttribute('content', product.cover.src);
    }
  }, [product]);

  useEffect(() => {
    const syncScrollUi = () => {
      const target = actionsRef.current;
      if (target) {
        const rect = target.getBoundingClientRect();
        setShowStickyBar(rect.bottom < 0);
      }

      const sectionIds: DetailTabId[] = ['inside', 'watch', 'faq'];
      const thresholdY = (window.innerHeight || 900) * 0.38;
      let current: DetailTabId = 'inside';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= thresholdY) {
          current = id;
        }
      }
      setActiveTab(current);
    };

    syncScrollUi();
    window.addEventListener('scroll', syncScrollUi, { passive: true });
    window.addEventListener('resize', syncScrollUi, { passive: true });
    return () => {
      window.removeEventListener('scroll', syncScrollUi);
      window.removeEventListener('resize', syncScrollUi);
    };
  }, [product?.slug]);

  if (!product) {
    return <NotFoundPage />;
  }

  const hasSrc = (src?: string): src is string =>
    Boolean(src && src.trim().length > 0);
  const visibleGallery = SITE_CONFIG.showPlaceholders
    ? product.gallery
    : product.gallery.filter((item, idx) => idx === 0 || hasSrc(item.src));

  const selectedImage = visibleGallery[selectedIndex] ?? visibleGallery[0];
  const selectedArtKind =
    selectedImage.artKind ??
    (selectedImage.kind === 'poster'
      ? 'poster'
      : selectedImage.kind === 'dish'
      ? 'dish'
      : 'page-ingredients');

  const stageClass =
    selectedImage.kind === 'poster'
      ? 'gallery-stage is-poster'
      : selectedImage.kind === 'dish'
      ? 'gallery-stage is-dish'
      : 'gallery-stage is-page';

  const hasGalleryRail = visibleGallery.length > 1;

  const relatedProducts = getRelatedProducts(
    SITE_CONFIG.products,
    product.slug,
    3
  );

  return (
    <>
      <div className="wrap">
        <Link to="/#shelf" className="back-link">
          <BackArrowIcon />
          <span>Back to the shelf</span>
        </Link>
      </div>

      {/* Product Hero */}
      <section className="wrap pdp-hero">
        <div className={hasGalleryRail ? 'pdp-gallery' : 'pdp-gallery is-single'}>
          {hasGalleryRail ? (
            <div
              className="gallery-rail"
              role="group"
              aria-label="Choose a product preview image"
              style={{ '--book-accent': product.accentColor } as React.CSSProperties}
            >
              {visibleGallery.map((item, idx) => {
                const thumbKind =
                  item.artKind ??
                  (item.kind === 'poster'
                    ? 'poster'
                    : item.kind === 'dish'
                    ? 'dish'
                    : 'page-ingredients');
                const isPosterThumb = thumbKind === 'poster' && !item.src && Boolean(product.cover);
                return (
                  <button
                    key={item.label}
                    type="button"
                    className="gallery-thumb"
                    aria-pressed={selectedIndex === idx}
                    aria-controls="product-stage"
                    onClick={() => setSelectedIndex(idx)}
                  >
                    <span className="gallery-thumb-art" aria-hidden="true">
                      {isPosterThumb ? (
                        <CoverImage
                          product={product}
                          variant="thumb360"
                          decorative
                        />
                      ) : (
                        <ArtPlaceholder
                          kind={thumbKind}
                          src={item.src}
                          product={product}
                          title={product.legacySample.title}
                          stepNums={item.stepNums}
                          decorative
                        />
                      )}
                    </span>
                    <span className="gallery-thumb-label">{item.label}</span>
                  </button>
                );
              })}
            </div>
          ) : null}

          <div className="gallery-stage-col">
            <button
              id="product-stage"
              type="button"
              className={stageClass}
              style={
                selectedImage.kind === 'poster'
                  ? undefined
                  : { background: product.bookTint }
              }
              aria-label="Enlarge selected product image"
              onClick={() => setLightboxOpen(true)}
            >
              <div key={selectedIndex} className="gallery-stage-media">
                <ArtPlaceholder
                  kind={selectedArtKind}
                  src={selectedImage.src}
                  product={product}
                  title={
                    selectedImage.kind === 'dish'
                      ? selectedImage.caption
                      : product.legacySample.title
                  }
                  stepNums={selectedImage.stepNums}
                  alt={selectedImage.caption}
                />
              </div>
              <span className="stage-badge" aria-hidden="true">
                ＋ Tap to enlarge
              </span>
            </button>

            <p className="gallery-caption" aria-live="polite">
              {selectedImage.caption}
            </p>
          </div>
        </div>

        <div className="pdp-details">
          <span className="mood-pill">
            <span
              className="mood-dot"
              style={{ backgroundColor: product.accentColor }}
              aria-hidden="true"
            />
            {product.mood}
          </span>
          <h1>{product.title}</h1>
          <p className="pdp-one-liner">{product.oneLiner}</p>

          <div className="pdp-price-row">
            <span className="pdp-price">${product.price}</span>
            <span className="pdp-facts-pill">
              {product.recipesCount} recipes · {product.pagesCount} pages · {product.format}
            </span>
          </div>

          <div ref={actionsRef} className="pdp-actions">
            <button
              type="button"
              className="btn wide"
              onClick={() => onAddToBag(product)}
            >
              <span>Add to bag · ${product.price}</span>
              <ArrowIcon />
            </button>
            <button
              type="button"
              className="btn ghost wide"
              onClick={() => onOpenPreview(product)}
            >
              <span>Peek inside</span>
              <ArrowIcon />
            </button>
          </div>

          <p className="pdp-delivery-note">
            <DownloadIcon />
            <span>Instant PDF download after payment</span>
          </p>

          <div className="glance-box stitch" aria-label="Cookbook at a glance">
            <div className="glance-grid">
              <div>
                <span className="glance-label">TIME</span>
                <strong className="glance-val">{product.fitFacts[0].value}</strong>
              </div>
              <div>
                <span className="glance-label">SERVES</span>
                <strong className="glance-val">{product.fitFacts[1].value}</strong>
              </div>
              <div>
                <span className="glance-label">YOU&apos;LL USE</span>
                <strong className="glance-val">{product.fitFacts[2].value}</strong>
              </div>
            </div>
            <p className="margin-note glance-note">check each recipe for details</p>
          </div>

          <div className="pdp-accordions">
            <details className="faq-item is-compact">
              <summary>
                <span>What&apos;s inside</span>
                <span className="faq-plus" aria-hidden="true">
                  +
                </span>
              </summary>
              <div className="pdp-accordion-body">
                <p>{product.ingredientNotes}</p>
                <p>{product.equipmentNotes}</p>
                <p className="pdp-footnote">{product.fitFootnote}</p>
              </div>
            </details>

            <details className="faq-item is-compact">
              <summary>
                <span>About this book</span>
                <span className="faq-plus" aria-hidden="true">
                  +
                </span>
              </summary>
              <div className="pdp-accordion-body">
                {product.about.map((para) => (
                  <p key={para}>{para}</p>
                ))}
                <p>
                  <Link to="/preview-details" className="link">
                    About the cookbooks
                  </Link>
                </p>
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* What's cooking */}
      <section className="wrap section-pad cooking-section">
        <div className="cooking-head" data-reveal>
          <span className="eyebrow">A FEW FAVORITES</span>
          <h2>What&apos;s cooking</h2>
        </div>

        <div className="cooking-grid">
          {product.menu.map((item, idx) => {
            const showMenuMedia = SITE_CONFIG.showPlaceholders || hasSrc(item.src);
            return (
              <article
                key={item.title}
                className="cooking-card"
                data-reveal
                style={{ '--reveal-delay': `${idx * 80}ms` } as React.CSSProperties}
              >
                {showMenuMedia ? (
                  <div className="cooking-card-media">
                    <ArtPlaceholder
                      kind="dish"
                      ratio="3 / 2"
                      src={item.src}
                      product={product}
                      dishIndex={idx}
                      alt={item.title}
                    />
                  </div>
                ) : null}
                <div className="cooking-card-body">
                  <span className="eyebrow">{item.meta}</span>
                  <h3>{item.title}</h3>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Sticky Section Tabs */}
      <nav className="pdp-tabs-bar" aria-label="Jump to cookbook section">
        <div className="wrap pdp-tabs-inner">
          <a
            href="#inside"
            className={activeTab === 'inside' ? 'pdp-tab is-active' : 'pdp-tab'}
            onClick={() => setActiveTab('inside')}
          >
            All recipes
          </a>
          <a
            href="#watch"
            className={activeTab === 'watch' ? 'pdp-tab is-active' : 'pdp-tab'}
            onClick={() => setActiveTab('watch')}
          >
            A sample, step by step
          </a>
          <a
            href="#faq"
            className={activeTab === 'faq' ? 'pdp-tab is-active' : 'pdp-tab'}
            onClick={() => setActiveTab('faq')}
          >
            Good to know
          </a>
        </div>
      </nav>

      {/* All {n} recipes */}
      <section id="inside" className="wrap section-pad inside-section">
        <div className="inside-head" data-reveal>
          <span className="eyebrow">CONTENTS</span>
          <h2>All {product.recipesCount} recipes</h2>
        </div>

        <div className="recipe-notebook stitch ruled" data-reveal>
          <ol className="recipe-list">
            {product.recipes.map((recipeName, idx) => (
              <li key={recipeName} hidden={!showAllRecipes && idx >= 8}>
                <span className="recipe-num">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{recipeName}</span>
              </li>
            ))}
          </ol>

          {product.recipes.length > 8 ? (
            <div className="recipe-toggle-row">
              <button
                type="button"
                className="link"
                aria-expanded={showAllRecipes}
                onClick={() => setShowAllRecipes((prev) => !prev)}
              >
                {showAllRecipes
                  ? 'Show fewer recipes'
                  : `Show all ${product.recipesCount} recipes`}
              </button>
            </div>
          ) : null}
        </div>
      </section>

      {/* A sample, step by step */}
      <section id="watch" className="steps-band">
        <div className="wrap">
          <div className="steps-head" data-reveal>
            <span className="eyebrow steps-eyebrow">A SAMPLE, STEP BY STEP</span>
            <h2>{product.legacySample.title}</h2>
          </div>

          <div className="steps-grid">
            {product.legacySample.steps.map((step, idx) => {
              const showStepMedia = SITE_CONFIG.showPlaceholders || hasSrc(step.src);
              return (
                <article
                  key={step.num}
                  className="step-card"
                  data-reveal
                  style={{ '--reveal-delay': `${idx * 80}ms` } as React.CSSProperties}
                >
                  {showStepMedia ? (
                    <div className="step-card-media">
                      <ArtPlaceholder
                        kind="step"
                        ratio="4 / 3"
                        src={step.src}
                        product={product}
                        stepNum={step.num}
                        alt={step.title}
                      />
                    </div>
                  ) : null}
                  <div className="step-card-body">
                    <span className="stamp step-stamp">{step.num}</span>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="steps-footer">
            <p>Full ingredients and instructions are in the sample.</p>
            <button
              type="button"
              className="btn butter"
              onClick={() => onOpenPreview(product)}
            >
              <span>Open the sample</span>
              <ArrowIcon />
            </button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQ />

      {/* Pair it with */}
      <section className="wrap section-pad pair-section">
        <div className="pair-head" data-reveal>
          <span className="eyebrow">MORE ON THE SHELF</span>
          <h2>Pair it with</h2>
        </div>

        <div className="pair-grid">
          {relatedProducts.map((rel) => (
            <RelatedBookCard key={rel.slug} product={rel} />
          ))}
        </div>
      </section>

      {/* Mobile Sticky Purchase Bar */}
      <div className="sticky-purchase-bar" hidden={!showStickyBar}>
        <div className="sticky-purchase-info">
          <strong>{product.title}</strong>
          <small>{product.recipesCount} recipes · {product.format}</small>
        </div>
        <button
          type="button"
          className="btn sm"
          onClick={() => onAddToBag(product)}
        >
          Add · ${product.price}
        </button>
      </div>

      <ImageLightbox
        isOpen={lightboxOpen}
        item={selectedImage}
        product={product}
        onClose={() => setLightboxOpen(false)}
      />
    </>
  );
};
