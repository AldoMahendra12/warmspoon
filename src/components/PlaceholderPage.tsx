import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { SITE_CONFIG, type BundleItem, type ProductItem } from '../config';
import type { BagItem } from '../utils/catalog';
import { CoverArt } from './CoverArt';
import { ArrowIcon, BackArrowIcon } from './Icons';

interface BundleDetailPageProps {
  onAddToBag: (item: Omit<BagItem, 'quantity'>) => void;
}

export const BundleDetailPage: React.FC<BundleDetailPageProps> = ({
  onAddToBag,
}) => {
  const { slug } = useParams<{ slug: string }>();
  const bundle: BundleItem | undefined = SITE_CONFIG.bundles.find(
    (b) => b.slug === slug
  );

  useEffect(() => {
    if (bundle) {
      document.title = `${bundle.title} | ${SITE_CONFIG.brand.name}`;
    } else {
      document.title = `Page not found | ${SITE_CONFIG.brand.name}`;
    }
  }, [bundle]);

  if (!bundle) {
    return <NotFoundPage />;
  }

  const includedProducts = bundle.productSlugs
    .map((s) => SITE_CONFIG.products.find((p) => p.slug === s))
    .filter((p): p is ProductItem => Boolean(p));

  const leadBook = includedProducts[0] ?? SITE_CONFIG.products[0];

  const handleAddBundle = () => {
    onAddToBag({
      id: `bundle:${bundle.slug}`,
      title: bundle.title,
      price: bundle.price,
      kind: 'bundle',
      slug: bundle.slug,
      recipes: includedProducts.reduce((sum, p) => sum + p.recipesCount, 0),
      plateVariant: leadBook.plateVariant,
      coverSrc: leadBook.coverSrc,
    });
  };

  return (
    <section className="wrap bundle-detail-page">
      <Link to="/#bundles" className="back-link">
        <BackArrowIcon />
        <span>Back to the shelf</span>
      </Link>

      <div className="bundle-detail-header">
        <span className="eyebrow">STACK &amp; SAVE · {bundle.booksLabel.toUpperCase()}</span>
        <h1>{bundle.title}.</h1>
        <p className="bundle-detail-lead">{bundle.description}</p>
        <div className="bundle-detail-price-row">
          <span className="bundle-detail-price">${bundle.price}</span>
          <span className="save-pill is-navy">Save ${bundle.savingsAmount}</span>
          <span className="bundle-detail-compare">Usually ${bundle.compareAtPrice}</span>
        </div>

        <div className="bundle-detail-actions">
          <button type="button" className="btn" onClick={handleAddBundle}>
            <span>{bundle.ctaLabel} · ${bundle.price}</span>
            <ArrowIcon />
          </button>
          <Link to="/preview-details" className="link">
            About the cookbooks
          </Link>
        </div>
      </div>

      <h2 className="bundle-included-heading">Included cookbooks</h2>
      <div className="bundle-included-grid">
        {includedProducts.map((book) => (
          <Link
            key={book.slug}
            to={`/cookbooks/${book.slug}`}
            className="bundle-included-card"
          >
            <CoverArt
              title={book.title}
              recipes={book.recipesCount}
              plateVariant={book.plateVariant}
              coverLines={book.coverLines}
              coverSrc={book.coverSrc}
            />
            <strong>{book.title}</strong>
            <span>
              {book.recipesCount} recipes · ${book.price} alone
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
};

export const NotFoundPage: React.FC = () => {
  useEffect(() => {
    document.title = `Page not found | ${SITE_CONFIG.brand.name}`;
  }, []);

  return (
    <section className="wrap not-found-page">
      <h1>That page wandered off.</h1>
      <p>Let&apos;s get you back to the kitchen.</p>
      <Link to="/#shelf" className="btn">
        <span>Back to the shelf</span>
        <ArrowIcon />
      </Link>
    </section>
  );
};
