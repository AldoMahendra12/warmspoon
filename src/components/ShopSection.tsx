import React from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG, type MoodFilter, type ProductItem } from '../config';
import type { SortOrder } from '../utils/catalog';
import { CoverArt } from './CoverArt';

interface MoodChipsProps {
  moods: MoodFilter[];
  activeMood: MoodFilter;
  onSelectMood: (mood: MoodFilter) => void;
}

export const MoodChips: React.FC<MoodChipsProps> = ({
  moods,
  activeMood,
  onSelectMood,
}) => (
  <div className="mood-chips" role="group" aria-label="Filter cookbooks by mood">
    {moods.map((mood) => (
      <button
        key={mood}
        type="button"
        className="mood-chip"
        aria-pressed={activeMood === mood}
        onClick={() => onSelectMood(mood)}
      >
        {mood}
      </button>
    ))}
  </div>
);

interface SortSelectProps {
  value: SortOrder;
  onChange: (value: SortOrder) => void;
}

export const SortSelect: React.FC<SortSelectProps> = ({ value, onChange }) => (
  <div className="sort-wrap">
    <label htmlFor="sort-cookbooks" className="sr-only">
      {SITE_CONFIG.shelf.sortLabel}
    </label>
    <select
      id="sort-cookbooks"
      className="sort-select"
      value={value}
      onChange={(e) => onChange(e.target.value as SortOrder)}
    >
      {SITE_CONFIG.shelf.sortOptions.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </div>
);

interface ShelfCardProps {
  product: ProductItem;
  revealDelay?: number;
  onAddToBag: (product: ProductItem) => void;
  onOpenPreview: (product: ProductItem) => void;
}

export const ShelfCard: React.FC<ShelfCardProps> = ({
  product,
  onAddToBag,
  onOpenPreview,
}) => (
  <article className="shelf-card">
    <Link to={`/cookbooks/${product.slug}`} className="shelf-card-cover">
      <CoverArt
        title={product.title}
        recipes={product.recipesCount}
        plateVariant={product.plateVariant}
        coverLines={product.coverLines}
        coverSrc={product.coverSrc}
      />
    </Link>

    <div className="shelf-card-body">
      <span className="mood-pill">{product.mood}</span>
      <h3 className="shelf-card-title">
        <Link to={`/cookbooks/${product.slug}`}>{product.title}</Link>
      </h3>
      <p className="shelf-card-liner">{product.oneLiner}</p>
      <p className="shelf-card-meta">
        {product.recipesCount} recipes · {product.pagesCount} pages · {product.format}
      </p>

      <div className="shelf-card-spacer" />

      <div className="shelf-card-footer">
        <span className="shelf-card-price">${product.price}</span>
        <div className="shelf-card-actions">
          <button
            type="button"
            className="link"
            onClick={() => onOpenPreview(product)}
          >
            Peek inside
          </button>
          <button
            type="button"
            className="btn sm"
            onClick={() => onAddToBag(product)}
          >
            Add to bag
          </button>
        </div>
      </div>
    </div>
  </article>
);

export const RelatedBookCard: React.FC<{ product: ProductItem }> = ({ product }) => (
  <article className="related-card" data-reveal>
    <Link to={`/cookbooks/${product.slug}`} className="related-card-cover">
      <CoverArt
        title={product.title}
        recipes={product.recipesCount}
        plateVariant={product.plateVariant}
        coverLines={product.coverLines}
        coverSrc={product.coverSrc}
      />
    </Link>
    <div className="related-card-meta">
      <h3>
        <Link to={`/cookbooks/${product.slug}`}>{product.title}</Link>
      </h3>
      <span className="related-card-price">${product.price}</span>
    </div>
  </article>
);

interface ShopSectionProps {
  products: ProductItem[];
  activeMood: MoodFilter;
  sortOrder: SortOrder;
  onSelectMood: (mood: MoodFilter) => void;
  onSortChange: (sortOrder: SortOrder) => void;
  onAddToBag: (product: ProductItem) => void;
  onOpenPreview: (product: ProductItem) => void;
}

export const ShopSection: React.FC<ShopSectionProps> = ({
  products,
  activeMood,
  sortOrder,
  onSelectMood,
  onSortChange,
  onAddToBag,
  onOpenPreview,
}) => {
  const { eyebrow, heading, moods } = SITE_CONFIG.shelf;

  return (
    <section id="shelf" className="wrap section-pad shelf-section">
      <div className="shelf-head">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h2>{heading}</h2>
        </div>
        <SortSelect value={sortOrder} onChange={onSortChange} />
      </div>

      <MoodChips
        moods={moods}
        activeMood={activeMood}
        onSelectMood={onSelectMood}
      />

      <div className="sr-only" aria-live="polite">
        {products.length} {products.length === 1 ? 'cookbook' : 'cookbooks'}
      </div>

      <div className="shelf-grid" data-testid="product-grid" data-reveal>
        {products.map((product) => (
          <ShelfCard
            key={product.slug}
            product={product}
            onAddToBag={onAddToBag}
            onOpenPreview={onOpenPreview}
          />
        ))}
      </div>
    </section>
  );
};
