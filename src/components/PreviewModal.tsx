import React, { useEffect, useRef, useState } from 'react';
import { SITE_CONFIG, type ProductItem } from '../config';
import type { BagItem } from '../utils/catalog';
import { CoverImage } from './CoverImage';
import { ArrowIcon, BackArrowIcon } from './Icons';
import { SamplePageImage } from './SamplePageImage';

interface PreviewModalProps {
  isOpen: boolean;
  product?: ProductItem | null;
  bagItems: BagItem[];
  onAddToBag: (product: ProductItem) => void;
  onClose: () => void;
}

type LegacyPreviewTab = 'cover' | 'ingredients' | 'steps';
type SampleViewMode = 'illustrated' | 'easy';

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const PreviewModal: React.FC<PreviewModalProps> = ({
  isOpen,
  product,
  bagItems,
  onAddToBag,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const hasShownScrollHintRef = useRef(false);

  const [legacyTab, setLegacyTab] = useState<LegacyPreviewTab>('cover');
  const [pageIndex, setPageIndex] = useState(0);
  const [viewMode, setViewMode] = useState<SampleViewMode>('illustrated');
  const [scrollHintVisible, setScrollHintVisible] = useState(false);

  const activeBook = product ?? SITE_CONFIG.products[0];
  const sample = activeBook.sample;
  const legacySample = activeBook.legacySample;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      openerRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      setLegacyTab('cover');
      setPageIndex(0);
      setViewMode('illustrated');
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
      setScrollHintVisible(false);
      const opener = openerRef.current;
      openerRef.current = null;
      if (opener && opener.isConnected) {
        opener.focus();
      }
    }
  }, [isOpen]);

  // Show subtle scroll hint only on the first open of the visual sample modal
  useEffect(() => {
    if (!isOpen || !sample) {
      setScrollHintVisible(false);
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (hasShownScrollHintRef.current || prefersReducedMotion) {
      return;
    }

    hasShownScrollHintRef.current = true;
    setScrollHintVisible(true);

    const timer = window.setTimeout(() => {
      setScrollHintVisible(false);
    }, 4000);

    return () => {
      window.clearTimeout(timer);
    };
  }, [isOpen, sample]);

  // Preload next page's image when modal opens or active page changes
  useEffect(() => {
    if (!isOpen || !sample) return;
    const nextPage = sample.pages[pageIndex + 1];
    if (!nextPage || !nextPage.src) return;

    const preload = new window.Image();
    preload.srcset = nextPage.src720
      ? `${nextPage.src720} 720w, ${nextPage.src} 1080w`
      : `${nextPage.src} 1080w`;
    preload.sizes = '(max-width:760px) 100vw, 560px';
    preload.src = nextPage.src;
  }, [isOpen, sample, pageIndex]);

  useEffect(() => {
    if (stageRef.current) {
      stageRef.current.scrollTop = 0;
    }
  }, [isOpen, activeBook.slug, pageIndex, viewMode]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  const handleDialogKeyDown = (e: React.KeyboardEvent<HTMLDialogElement>) => {
    if (e.key !== 'Tab') return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const focusables = Array.from(
      dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
    ).filter((el) => el.offsetParent !== null || el === document.activeElement);

    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  if (!sample) {
    return (
      <dialog
        ref={dialogRef}
        className="preview-modal"
        aria-modal="true"
        aria-labelledby="preview-modal-title"
        onCancel={(e) => {
          e.preventDefault();
          onClose();
        }}
        onClick={handleBackdropClick}
        onKeyDown={handleDialogKeyDown}
      >
        <div className="preview-modal-header">
          <div className="preview-modal-title-wrap">
            <CoverImage
              product={activeBook}
              variant="thumb360"
              className="preview-modal-thumb"
              priority
              decorative
            />
            <h2 id="preview-modal-title">“{activeBook.title}” sample</h2>
          </div>
          <button
            type="button"
            className="dialog-close"
            onClick={onClose}
            aria-label="Close sample preview"
          >
            ×
          </button>
        </div>

        <div className="preview-tabs" role="tablist" aria-label="Sample pages">
          <button
            type="button"
            role="tab"
            aria-selected={legacyTab === 'cover'}
            className="preview-tab"
            onClick={() => setLegacyTab('cover')}
          >
            Cover
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={legacyTab === 'ingredients'}
            className="preview-tab"
            onClick={() => setLegacyTab('ingredients')}
          >
            Ingredients
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={legacyTab === 'steps'}
            className="preview-tab"
            onClick={() => setLegacyTab('steps')}
          >
            Steps
          </button>
        </div>

        <div className="preview-body">
          {legacyTab === 'cover' ? (
            <div className="preview-cover-view">
              <div className="preview-cover-card">
                <CoverImage product={activeBook} sizes="180px" priority />
              </div>
              <div className="preview-meta">
                <span className="eyebrow">SAMPLE RECIPE</span>
                <h3>{legacySample.title}</h3>
                <p>{legacySample.subtitle}</p>
                <div className="preview-stats-row">
                  {legacySample.stats.map((stat) => (
                    <span key={stat}>{stat}</span>
                  ))}
                </div>
              </div>
            </div>
          ) : null}

          {legacyTab === 'ingredients' ? (
            <div>
              <span className="eyebrow">WHAT YOU NEED</span>
              <ul className="preview-list">
                {legacySample.ingredients.map((item) => (
                  <li key={item.name} className="preview-ing-row">
                    <span>{item.name}</span>
                    <span className="preview-ing-amount">{item.amount}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {legacyTab === 'steps' ? (
            <div>
              <span className="eyebrow">HOW IT COMES TOGETHER</span>
              <ul className="preview-list">
                {legacySample.steps.map((step) => (
                  <li key={step.num} className="preview-step-item">
                    <span className="preview-step-num">{step.num}</span>
                    <div>
                      <h4>{step.title}</h4>
                      <p>{step.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </dialog>
    );
  }

  const pages = sample.pages;
  const safeIndex = Math.min(Math.max(pageIndex, 0), pages.length - 1);
  const currentPage = pages[safeIndex];
  const isInBag = bagItems.some(
    (item) => item.id === `product:${activeBook.slug}`
  );

  const selectPage = (nextIndex: number, focusTab = false) => {
    const clamped = Math.min(Math.max(nextIndex, 0), pages.length - 1);
    setPageIndex(clamped);
    if (focusTab) {
      tabRefs.current[clamped]?.focus();
    }
  };

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      selectPage((idx + 1) % pages.length, true);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      selectPage((idx - 1 + pages.length) % pages.length, true);
    } else if (e.key === 'Home') {
      e.preventDefault();
      selectPage(0, true);
    } else if (e.key === 'End') {
      e.preventDefault();
      selectPage(pages.length - 1, true);
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.changedTouches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const touch = e.changedTouches[0];
    if (!start || !touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0 && safeIndex < pages.length - 1) {
        selectPage(safeIndex + 1);
      } else if (dx > 0 && safeIndex > 0) {
        selectPage(safeIndex - 1);
      }
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="preview-modal is-sample-sheet"
      aria-modal="true"
      aria-labelledby="preview-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
      onKeyDown={handleDialogKeyDown}
    >
      <div className="sample-modal-header">
        <div className="preview-modal-title-wrap">
          <CoverImage
            product={activeBook}
            variant="thumb360"
            className="preview-modal-thumb"
            priority
            decorative
          />
          <h2 id="preview-modal-title">“{activeBook.title}” sample</h2>
        </div>
        <button
          type="button"
          className="dialog-close"
          onClick={onClose}
          aria-label="Close sample preview"
        >
          ×
        </button>
      </div>

      <div className="sample-modal-toolbar">
        <div
          className="sample-modal-tabs"
          role="tablist"
          aria-label="Sample pages"
        >
          {pages.map((page, idx) => (
            <button
              key={page.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={`sample-tab-${page.id}`}
              type="button"
              role="tab"
              aria-selected={safeIndex === idx}
              aria-controls="sample-stage-panel"
              tabIndex={safeIndex === idx ? 0 : -1}
              className="preview-tab sample-modal-tab"
              onClick={() => selectPage(idx)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
            >
              {page.tab}
            </button>
          ))}
        </div>

        <div className="sample-mode-switch" role="group" aria-label="View mode">
          <button
            type="button"
            className={
              viewMode === 'illustrated'
                ? 'sample-mode-btn is-active'
                : 'sample-mode-btn'
            }
            aria-pressed={viewMode === 'illustrated'}
            onClick={() => setViewMode('illustrated')}
          >
            Illustrated page
          </button>
          <button
            type="button"
            className={
              viewMode === 'easy'
                ? 'sample-mode-btn is-active'
                : 'sample-mode-btn'
            }
            aria-pressed={viewMode === 'easy'}
            onClick={() => setViewMode('easy')}
          >
            Easy-read text
          </button>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {currentPage.tab}, page {safeIndex + 1} of {pages.length},{' '}
        {viewMode === 'illustrated' ? 'Illustrated page' : 'Easy-read text'}
      </p>

      <div className="sample-stage-wrap">
        <div
          ref={stageRef}
          id="sample-stage-panel"
          role="tabpanel"
          aria-labelledby={`sample-tab-${currentPage.id}`}
          className="sample-stage"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onScroll={(e) => {
            if (scrollHintVisible && e.currentTarget.scrollTop > 0) {
              setScrollHintVisible(false);
            }
          }}
        >
          <div
            key={`${currentPage.id}-${viewMode}`}
            className="sample-stage-inner"
          >
            {viewMode === 'illustrated' ? (
              <div className="sample-page-frame">
                <SamplePageImage
                  page={currentPage}
                  sizes="(max-width:760px) 100vw, 560px"
                  loading="eager"
                  className="sample-page-img"
                />
              </div>
            ) : (
              <article className="sample-easy-card">
                <span className="sample-easy-eyebrow">
                  {currentPage.easy.eyebrow}
                </span>
                <h3 className="sample-easy-title">{currentPage.easy.title}</h3>

                {currentPage.easy.kind === 'ingredients' ? (
                  <>
                    <p className="sample-easy-tagline">
                      {currentPage.easy.tagline}
                    </p>
                    <div className="sample-easy-meta">
                      {currentPage.easy.meta.map((chip) => (
                        <span key={chip}>{chip}</span>
                      ))}
                    </div>

                    <ul className="sample-easy-ing-list">
                      {currentPage.easy.items.map(([ingredient, amount]) => (
                        <li key={ingredient} className="sample-easy-ing-row">
                          <span>{ingredient}</span>
                          <span className="sample-easy-ing-amt">{amount}</span>
                        </li>
                      ))}
                    </ul>

                    <dl className="sample-easy-notes">
                      {currentPage.easy.notes.map(([label, text]) => (
                        <div key={label} className="sample-easy-note-line">
                          <dt>{label}</dt>
                          <dd>{text}</dd>
                        </div>
                      ))}
                    </dl>
                  </>
                ) : (
                  <>
                    <ol className="sample-easy-steps">
                      {currentPage.easy.steps.map(([num, title, body]) => (
                        <li key={num} className="sample-easy-step">
                          <span className="sample-easy-step-num" aria-hidden="true">
                            {num}
                          </span>
                          <div>
                            <h4>{title}</h4>
                            <p>{body}</p>
                          </div>
                        </li>
                      ))}
                    </ol>

                    {currentPage.easy.tip ? (
                      <aside className="sample-easy-tip">
                        <span className="sample-easy-tip-label">
                          {currentPage.easy.tip[0]}
                        </span>
                        <p>{currentPage.easy.tip[1]}</p>
                      </aside>
                    ) : null}

                    {currentPage.easy.footerNote ? (
                      <p className="sample-easy-footer-note">
                        {currentPage.easy.footerNote}
                      </p>
                    ) : null}
                  </>
                )}
              </article>
            )}
          </div>
        </div>

        {viewMode === 'illustrated' ? (
          <div
            className={
              scrollHintVisible
                ? 'sample-scroll-hint'
                : 'sample-scroll-hint is-hidden'
            }
            aria-hidden="true"
          >
            Scroll to read ↓
          </div>
        ) : null}
      </div>

      <div className="sample-modal-footer">
        <div className="sample-pager">
          <button
            type="button"
            className="sample-nav-btn"
            aria-label="Previous sample page"
            disabled={safeIndex === 0}
            onClick={() => selectPage(safeIndex - 1)}
          >
            <BackArrowIcon />
          </button>
          <span className="sample-page-counter">
            {safeIndex + 1} of {pages.length}
          </span>
          <button
            type="button"
            className="sample-nav-btn"
            aria-label="Next sample page"
            disabled={safeIndex === pages.length - 1}
            onClick={() => selectPage(safeIndex + 1)}
          >
            <ArrowIcon />
          </button>
        </div>

        <button
          type="button"
          className="btn sample-add-btn"
          onClick={() => onAddToBag(activeBook)}
        >
          {isInBag ? (
            <span>In your bag</span>
          ) : (
            <>
              <span className="sample-add-full">
                Add to bag · ${activeBook.price}
              </span>
              <span className="sample-add-short">Add · ${activeBook.price}</span>
            </>
          )}
        </button>
      </div>
    </dialog>
  );
};
