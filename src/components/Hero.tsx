import React from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config';
import { CoverImage } from './CoverImage';
import { ArrowIcon, HeroNoteArrow, SteamSquiggles } from './Icons';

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
    <div className="hero-section-wrap">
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

          <div className="hero-buttons">
            <a href={ctaHref} className="btn">
              <span>{ctaLabel}</span>
              <ArrowIcon />
            </a>
            <a href={ghostHref} className="link">
              {ghostLabel}
            </a>
          </div>

          <div className="hero-note">
            <HeroNoteArrow />
            <Link to={marginNoteHref} className="hero-note-text margin-note-link">
              {marginNote}
            </Link>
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
              <CoverImage
                product={leftBook}
                sizes="(max-width:760px) 48vw, 350px"
                decorative
              />
            </div>
            <div className="hero-cover-slot is-center">
              <CoverImage
                product={centerBook}
                sizes="(max-width:760px) 64vw, 460px"
                priority
                decorative
              />
            </div>
            <div className="hero-cover-slot is-right">
              <CoverImage
                product={rightBook}
                sizes="(max-width:760px) 48vw, 350px"
                decorative
              />
            </div>
          </a>

          <span className="hero-sticker" aria-hidden="true">
            {stickerText}
          </span>
        </div>
      </section>
    </div>
  );
};
