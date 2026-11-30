import React, { useEffect, useRef, useState } from 'react';
import { SITE_CONFIG, type ProductItem } from '../config';
import { CoverImage } from './CoverImage';

interface PreviewModalProps {
  isOpen: boolean;
  product?: ProductItem | null;
  onClose: () => void;
}

type PreviewTab = 'cover' | 'ingredients' | 'steps';

export const PreviewModal: React.FC<PreviewModalProps> = ({
  isOpen,
  product,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [activeTab, setActiveTab] = useState<PreviewTab>('cover');

  const activeBook = product ?? SITE_CONFIG.products[0];
  const sampleTitle = activeBook.sample.title;
  const sampleSubtitle = activeBook.sample.subtitle;
  const sampleStats = activeBook.sample.stats;
  const sampleIngredients = activeBook.sample.ingredients;
  const sampleSteps = activeBook.sample.steps;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      setActiveTab('cover');
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="preview-modal"
      aria-labelledby="preview-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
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
          aria-selected={activeTab === 'cover'}
          className="preview-tab"
          onClick={() => setActiveTab('cover')}
        >
          Cover
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'ingredients'}
          className="preview-tab"
          onClick={() => setActiveTab('ingredients')}
        >
          Ingredients
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'steps'}
          className="preview-tab"
          onClick={() => setActiveTab('steps')}
        >
          Steps
        </button>
      </div>

      <div className="preview-body">
        {activeTab === 'cover' ? (
          <div className="preview-cover-view">
            <div className="preview-cover-card">
              <CoverImage
                product={activeBook}
                sizes="180px"
                priority
              />
            </div>
            <div className="preview-meta">
              <span className="eyebrow">SAMPLE RECIPE</span>
              <h3>{sampleTitle}</h3>
              <p>{sampleSubtitle}</p>
              <div className="preview-stats-row">
                {sampleStats.map((stat) => (
                  <span key={stat}>{stat}</span>
                ))}
              </div>
            </div>
          </div>
        ) : null}

        {activeTab === 'ingredients' ? (
          <div>
            <span className="eyebrow">WHAT YOU NEED</span>
            <ul className="preview-list">
              {sampleIngredients.map((item) => (
                <li key={item.name} className="preview-ing-row">
                  <span>{item.name}</span>
                  <span className="preview-ing-amount">{item.amount}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {activeTab === 'steps' ? (
          <div>
            <span className="eyebrow">HOW IT COMES TOGETHER</span>
            <ul className="preview-list">
              {sampleSteps.map((step) => (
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
};
