import React from 'react';
import { SITE_CONFIG, type PlateVariant } from '../config';

export interface CoverArtProps {
  title: string;
  recipes: number;
  plateVariant: PlateVariant;
  coverSrc?: string;
  coverLines?: [string, string];
  portrait?: boolean;
  className?: string;
  decorative?: boolean;
}

function splitTitleTwoLines(title: string, explicitLines?: [string, string]): [string, string] {
  if (explicitLines) return explicitLines;
  const words = title.trim().split(/\s+/);
  if (words.length <= 1) return [title, ''];
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(' '), words.slice(mid).join(' ')];
}

const PlateIllustration: React.FC<{ variant: PlateVariant }> = ({ variant }) => {
  const navy = '#0f3473';
  const butter = '#f4dc8f';
  const cream = '#fbf6ea';

  return (
    <svg
      className="cover-plate-svg"
      viewBox="0 0 220 176"
      fill="none"
      aria-hidden="true"
    >
      {/* Small spoon beside the bowl */}
      <g transform="translate(170 28) rotate(14)">
        <ellipse cx="14" cy="22" rx="11" ry="15" fill={butter} stroke={navy} strokeWidth="3.2" />
        <rect x="11" y="36" width="6" height="72" rx="3" fill={navy} />
      </g>

      {/* Top-down bowl outer & inner cream base */}
      <circle cx="96" cy="92" r="70" fill={cream} stroke={navy} strokeWidth="3.6" />
      <circle cx="96" cy="92" r="54" fill={butter} stroke={navy} strokeWidth="2.6" />

      {variant === 'noodles' && (
        <g stroke={navy} strokeWidth="3.4" strokeLinecap="round">
          <path d="M62 86c12-16 32-16 44 0s20 14 28 2" fill="none" />
          <path d="M60 100c14-14 34-12 46 2s22 10 28-4" fill="none" />
          <path d="M68 74c14-10 28-8 42 4" fill="none" />
          <circle cx="90" cy="88" r="7" fill={cream} stroke={navy} strokeWidth="2.5" />
          <circle cx="110" cy="98" r="5" fill={navy} stroke="none" />
        </g>
      )}

      {variant === 'skillet' && (
        <g>
          <ellipse cx="88" cy="88" rx="22" ry="15" fill={navy} />
          <circle cx="118" cy="78" r="11" fill={cream} stroke={navy} strokeWidth="2.8" />
          <circle cx="112" cy="108" r="10" fill={cream} stroke={navy} strokeWidth="2.8" />
          <circle cx="74" cy="112" r="6" fill={navy} />
        </g>
      )}

      {variant === 'protein' && (
        <g>
          <path d="M60 92a36 36 0 0 1 72 0Z" fill={navy} />
          <circle cx="78" cy="108" r="10" fill={cream} stroke={navy} strokeWidth="2.6" />
          <circle cx="102" cy="112" r="9" fill={cream} stroke={navy} strokeWidth="2.6" />
          <circle cx="122" cy="103" r="6" fill={navy} />
        </g>
      )}

      {variant === 'steak' && (
        <g>
          <rect
            x="64"
            y="68"
            width="62"
            height="42"
            rx="16"
            transform="rotate(-12 95 89)"
            fill={navy}
          />
          <circle cx="96" cy="90" r="11" fill={butter} stroke={cream} strokeWidth="2.6" />
          <circle cx="120" cy="110" r="6" fill={cream} stroke={navy} strokeWidth="2.4" />
        </g>
      )}

      {variant === 'sushi' && (
        <g>
          <circle cx="80" cy="80" r="15" fill={cream} stroke={navy} strokeWidth="3.2" />
          <circle cx="80" cy="80" r="6" fill={navy} />
          <circle cx="114" cy="84" r="15" fill={cream} stroke={navy} strokeWidth="3.2" />
          <circle cx="114" cy="84" r="6" fill={navy} />
          <circle cx="96" cy="112" r="15" fill={cream} stroke={navy} strokeWidth="3.2" />
          <circle cx="96" cy="112" r="6" fill={butter} stroke={navy} strokeWidth="2.2" />
        </g>
      )}

      {variant === 'glass' && (
        <g>
          <circle cx="96" cy="92" r="38" fill={navy} />
          <path
            d="M72 88c14-12 34-12 48 0"
            stroke={cream}
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="96" cy="94" r="14" fill={butter} />
          <line x1="106" y1="84" x2="128" y2="54" stroke={cream} strokeWidth="4" strokeLinecap="round" />
        </g>
      )}

      {variant === 'sweet' && (
        <g>
          <circle cx="84" cy="88" r="22" fill={navy} />
          <circle cx="78" cy="82" r="3.5" fill={butter} />
          <circle cx="92" cy="92" r="3.5" fill={butter} />
          <circle cx="80" cy="96" r="3" fill={cream} />
          <circle cx="116" cy="102" r="16" fill={cream} stroke={navy} strokeWidth="3" />
          <circle cx="116" cy="102" r="4" fill={navy} />
        </g>
      )}

      {variant === 'spoonful' && (
        <g>
          <circle cx="96" cy="92" r="34" fill={navy} />
          <circle cx="88" cy="84" r="9" fill={butter} />
          <circle cx="107" cy="96" r="7" fill={cream} />
          <circle cx="86" cy="104" r="6" fill={cream} />
        </g>
      )}
    </svg>
  );
};

export const CoverArt: React.FC<CoverArtProps> = ({
  title,
  recipes,
  plateVariant,
  coverSrc,
  coverLines,
  portrait = false,
  className = '',
  decorative = false,
}) => {
  const rootClass = [
    'cover-art',
    portrait ? 'is-portrait' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (coverSrc) {
    return (
      <div className={`${rootClass} has-image`}>
        <img
          src={coverSrc}
          alt={decorative ? '' : `${title} cookbook cover`}
          aria-hidden={decorative || undefined}
          className="cover-art-img"
        />
      </div>
    );
  }

  const [line1, line2] = splitTitleTwoLines(title, coverLines);

  return (
    <div
      className={rootClass}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : `${title} cookbook cover`}
      aria-hidden={decorative || undefined}
    >
      <div className="cover-art-frame">
        <span className="cover-art-brand">{SITE_CONFIG.brand.name.toLowerCase()}</span>
        <span className="cover-art-title">
          <span>{line1}</span>
          {line2 ? <span>{line2}</span> : null}
        </span>
        <div className="cover-art-plate-area" aria-hidden="true">
          <PlateIllustration variant={plateVariant} />
        </div>
        <span className="cover-art-sticker" aria-hidden="true">
          <span>{recipes}</span>
          <small>recipes</small>
        </span>
      </div>
    </div>
  );
};
