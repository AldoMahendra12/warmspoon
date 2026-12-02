import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config';
import { CoverImage } from './CoverImage';
import { ArrowIcon, HeroNoteArrow } from './Icons';

const STEAM_WISPS = [
  { x: '10%', w: '15%', dur: '3.8s', delay: '-0.4s', dir: 1 },
  { x: '24%', w: '18%', dur: '4.6s', delay: '-2.2s', dir: -1 },
  { x: '37%', w: '14%', dur: '4.0s', delay: '-1.3s', dir: 1 },
  { x: '50%', w: '20%', dur: '4.9s', delay: '-3.4s', dir: -1 },
  { x: '63%', w: '15%', dur: '4.2s', delay: '-0.9s', dir: 1 },
  { x: '76%', w: '18%', dur: '4.7s', delay: '-2.7s', dir: -1 },
  { x: '88%', w: '14%', dur: '3.9s', delay: '-1.8s', dir: 1 },
] as const;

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

  const panelRef = useRef<HTMLDivElement | null>(null);
  const steamTimerRef = useRef<number | null>(null);
  const [isSteaming, setIsSteaming] = useState(false);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      !window.matchMedia('(hover: none)').matches
    ) {
      return;
    }

    const panel = panelRef.current;
    if (!panel || !('IntersectionObserver' in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsSteaming(true);
            if (steamTimerRef.current !== null) {
              window.clearTimeout(steamTimerRef.current);
            }
            steamTimerRef.current = window.setTimeout(() => {
              setIsSteaming(false);
              steamTimerRef.current = null;
            }, 6000);
          }
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(panel);

    return () => {
      observer.disconnect();
      if (steamTimerRef.current !== null) {
        window.clearTimeout(steamTimerRef.current);
        steamTimerRef.current = null;
      }
    };
  }, []);

  const handlePanelPointerDown = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (
      typeof window === 'undefined' ||
      !window.matchMedia('(hover: none)').matches
    ) {
      return;
    }
    if ((event.target as Element | null)?.closest('a')) {
      return;
    }
    if (steamTimerRef.current !== null) {
      window.clearTimeout(steamTimerRef.current);
      steamTimerRef.current = null;
    }
    setIsSteaming((prev) => !prev);
  };

  const findProduct = (slug: string) =>
    SITE_CONFIG.products.find((p) => p.slug === slug) ?? SITE_CONFIG.products[0];

  const leftBook = findProduct(featuredCovers.left);
  const centerBook = findProduct(featuredCovers.center);
  const rightBook = findProduct(featuredCovers.right);

  return (
    <div className="hero-section-wrap">
      <svg
        width="0"
        height="0"
        style={{ position: 'absolute' }}
        aria-hidden="true"
        focusable="false"
      >
        <filter id="steam-warp" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.014 0.045"
            numOctaves={2}
            seed={7}
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale={30}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>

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

        <div
          ref={panelRef}
          className={isSteaming ? 'hero-panel is-steaming' : 'hero-panel'}
          onPointerDown={handlePanelPointerDown}
        >
          <div className="hero-panel-dots" aria-hidden="true" />
          <div className="steam" aria-hidden="true">
            {STEAM_WISPS.map((wisp) => (
              <span
                key={wisp.x}
                className="wisp"
                style={
                  {
                    '--x': wisp.x,
                    '--w': wisp.w,
                    '--dur': wisp.dur,
                    '--delay': wisp.delay,
                    '--dir': wisp.dir,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>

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
