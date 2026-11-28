import React from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config';
import { CoverArt } from './CoverArt';
import { ArrowIcon, CurvedNoteArrow, SteamSquiggles } from './Icons';

export const Hero: React.FC = () => {
  const {
    eyebrow,
    line1,
    line2Prefix,
    line2Mark,
    paragraph,
    ctaLabel,
    ctaHref,
    ghostLabel,
    ghostHref,
    marginNote,
    marginNoteHref,
    proofItems,
    stickerText,
    featuredCovers,
  } = SITE_CONFIG.hero;

  const findProduct = (slug: string) =>
    SITE_CONFIG.products.find((p) => p.slug === slug) ?? SITE_CONFIG.products[0];

  const leftBook = findProduct(featuredCovers.left);
  const centerBook = findProduct(featuredCovers.center);
  const rightBook = findProduct(featuredCovers.right);

  return (
    <section className="wrap hero">
      <div className="hero-copy">
        <span className="eyebrow">{eyebrow}</span>
        <h1>
          {line1}
          <br />
          {line2Prefix}
          <mark className="mark">{line2Mark}</mark>
        </h1>
        <p className="hero-lead">{paragraph}</p>

        <div className="hero-actions-row">
          <div className="hero-buttons">
            <a href={ctaHref} className="btn">
              <span>{ctaLabel}</span>
              <ArrowIcon />
            </a>
            <a href={ghostHref} className="link">
              {ghostLabel}
            </a>
          </div>

          <div className="hero-note-wrap">
            <CurvedNoteArrow aria-hidden="true" />
            <Link to={marginNoteHref} className="margin-note margin-note-link">
              {marginNote}
            </Link>
          </div>
        </div>

        <div className="hero-proof">
          {proofItems.map((item, idx) => (
            <React.Fragment key={item}>
              {idx > 0 ? <span aria-hidden="true">·</span> : null}
              <span>{item}</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="hero-panel">
        <div className="hero-panel-dots" aria-hidden="true" />
        <SteamSquiggles className="hero-steam" />

        <a
          href={ctaHref}
          className="hero-covers"
          aria-label="Browse featured illustrated cookbooks"
        >
          <div className="hero-cover-slot is-left">
            <CoverArt
              title={leftBook.title}
              recipes={leftBook.recipesCount}
              plateVariant={leftBook.plateVariant}
              coverLines={leftBook.coverLines}
              coverSrc={leftBook.coverSrc}
              decorative
            />
          </div>
          <div className="hero-cover-slot is-center">
            <CoverArt
              title={centerBook.title}
              recipes={centerBook.recipesCount}
              plateVariant={centerBook.plateVariant}
              coverLines={centerBook.coverLines}
              coverSrc={centerBook.coverSrc}
              decorative
            />
          </div>
          <div className="hero-cover-slot is-right">
            <CoverArt
              title={rightBook.title}
              recipes={rightBook.recipesCount}
              plateVariant={rightBook.plateVariant}
              coverLines={rightBook.coverLines}
              coverSrc={rightBook.coverSrc}
              decorative
            />
          </div>
        </a>

        <span className="hero-sticker" aria-hidden="true">
          {stickerText}
        </span>
      </div>
    </section>
  );
};
