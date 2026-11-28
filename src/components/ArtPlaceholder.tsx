import React from 'react';
import { SITE_CONFIG, type ProductItem } from '../config';
import { CoverArt } from './CoverArt';

export type ArtPlaceholderKind =
  | 'poster'
  | 'page-ingredients'
  | 'page-steps'
  | 'pdf-cover'
  | 'dish'
  | 'step';

export interface ArtPlaceholderProps {
  kind: ArtPlaceholderKind;
  ratio?: string;
  src?: string;
  product: ProductItem;
  title?: string;
  stepNums?: [string, string, string];
  dishIndex?: number;
  stepNum?: string;
  className?: string;
  decorative?: boolean;
  alt?: string;
}

export const ArtPlaceholder: React.FC<ArtPlaceholderProps> = ({
  kind,
  ratio,
  src,
  product,
  title,
  stepNums = ['01', '02', '03'],
  dishIndex = 0,
  stepNum = '01',
  className = '',
  decorative = false,
  alt,
}) => {
  const effectiveSrc = src ?? (kind === 'poster' ? product.coverSrc : undefined);
  const label = alt ?? title ?? product.title;

  if (effectiveSrc) {
    return (
      <img
        src={effectiveSrc}
        alt={decorative ? '' : label}
        aria-hidden={decorative || undefined}
        className={['art-placeholder-img', className].filter(Boolean).join(' ')}
        style={ratio ? { aspectRatio: ratio } : undefined}
      />
    );
  }

  if (kind === 'poster') {
    return (
      <CoverArt
        title={product.title}
        recipes={product.recipesCount}
        plateVariant={product.plateVariant}
        coverLines={product.coverLines}
        coverSrc={product.coverSrc}
        className={className}
        decorative={decorative}
      />
    );
  }

  const navy = '#0f3473';
  const ink = '#1d2a4a';
  const muted = '#5b6580';
  const butter = '#f4dc8f';
  const butterSoft = '#fbefc4';
  const cream = '#fbf6ea';
  const cream2 = '#f4ecd8';
  const paper = '#fffdf7';
  const line = '#e3d9c1';

  const svgClasses = ['art-placeholder-svg', className].filter(Boolean).join(' ');
  const ariaProps = decorative
    ? { 'aria-hidden': true as const }
    : { role: 'img' as const, 'aria-label': label };

  if (kind === 'page-ingredients') {
    const recipeName = title ?? product.sample.title;
    return (
      <svg
        viewBox="0 0 1080 1350"
        preserveAspectRatio="xMidYMid meet"
        className={svgClasses}
        style={ratio ? { aspectRatio: ratio } : undefined}
        {...ariaProps}
      >
        <rect width="1080" height="1350" rx="28" fill={paper} />
        <rect
          x="32"
          y="32"
          width="1016"
          height="1286"
          rx="20"
          fill="none"
          stroke={navy}
          strokeOpacity="0.28"
          strokeDasharray="10 8"
          strokeWidth="3"
        />
        <text
          x="84"
          y="102"
          fill={navy}
          fontFamily="Caveat, cursive"
          fontSize="44"
          fontWeight="600"
        >
          {SITE_CONFIG.brand.name.toLowerCase()}
        </text>
        <text
          x="996"
          y="98"
          textAnchor="end"
          fill={muted}
          fontFamily="Figtree, sans-serif"
          fontSize="24"
          fontWeight="600"
          letterSpacing="4"
        >
          INGREDIENTS
        </text>
        <line x1="84" y1="128" x2="996" y2="128" stroke={line} strokeWidth="3" />

        <text
          x="84"
          y="222"
          fill={ink}
          fontFamily="Fraunces, Georgia, serif"
          fontSize="66"
          fontWeight="500"
          letterSpacing="-1"
        >
          {recipeName.slice(0, 24)}
        </text>

        <circle cx="540" cy="465" r="185" fill={cream2} stroke={navy} strokeWidth="6" />
        <circle cx="540" cy="465" r="142" fill={butter} stroke={navy} strokeWidth="4" />
        <circle cx="540" cy="465" r="95" fill={navy} />
        <circle cx="506" cy="440" r="18" fill={butter} />
        <circle cx="576" cy="478" r="15" fill={cream} />
        <circle cx="524" cy="508" r="13" fill={cream} />

        <text
          x="84"
          y="742"
          fill={navy}
          fontFamily="Fraunces, Georgia, serif"
          fontSize="48"
          fontWeight="500"
        >
          What you need
        </text>

        {[0, 1, 2, 3, 4].map((row) => {
          const y = 800 + row * 94;
          return (
            <g key={row}>
              <rect x="84" y={y} width={360 + (row % 3) * 65} height="22" rx="11" fill={cream2} />
              <rect x="786" y={y} width="210" height="22" rx="11" fill={butterSoft} />
              <line x1="84" y1={y + 52} x2="996" y2={y + 52} stroke={line} strokeWidth="2.5" />
            </g>
          );
        })}
      </svg>
    );
  }

  if (kind === 'page-steps') {
    return (
      <svg
        viewBox="0 0 1080 1350"
        preserveAspectRatio="xMidYMid meet"
        className={svgClasses}
        style={ratio ? { aspectRatio: ratio } : undefined}
        {...ariaProps}
      >
        <rect width="1080" height="1350" rx="28" fill={paper} />
        <text
          x="84"
          y="102"
          fill={navy}
          fontFamily="Caveat, cursive"
          fontSize="44"
          fontWeight="600"
        >
          {SITE_CONFIG.brand.name.toLowerCase()}
        </text>
        <text
          x="996"
          y="98"
          textAnchor="end"
          fill={muted}
          fontFamily="Figtree, sans-serif"
          fontSize="24"
          fontWeight="600"
          letterSpacing="4"
        >
          STEPS {stepNums[0]}–{stepNums[2]}
        </text>
        <line x1="84" y1="128" x2="996" y2="128" stroke={line} strokeWidth="3" />

        {stepNums.map((num, idx) => {
          const top = 175 + idx * 368;
          return (
            <g key={num}>
              <rect
                x="84"
                y={top}
                width="912"
                height="324"
                rx="22"
                fill={cream}
                stroke={navy}
                strokeOpacity="0.28"
                strokeDasharray="10 8"
                strokeWidth="3"
              />
              <rect x="116" y={top + 34} width="248" height="256" rx="16" fill={butterSoft} />
              <circle cx="240" cy={top + 160} r="72" fill={navy} />
              <circle cx="240" cy={top + 160} r="42" fill={butter} />
              <circle
                cx="446"
                cy={top + 92}
                r="40"
                fill={paper}
                stroke={navy}
                strokeWidth="4"
              />
              <text
                x="446"
                y={top + 105}
                textAnchor="middle"
                fill={navy}
                fontFamily="Fraunces, Georgia, serif"
                fontSize="36"
                fontWeight="500"
              >
                {num}
              </text>
              <rect x="520" y={top + 72} width="320" height="28" rx="12" fill={navy} opacity="0.2" />
              <rect x="410" y={top + 168} width="520" height="22" rx="10" fill={line} />
              <rect x="410" y={top + 216} width="420" height="22" rx="10" fill={line} />
            </g>
          );
        })}
      </svg>
    );
  }

  if (kind === 'pdf-cover') {
    return (
      <CoverArt
        title={product.title}
        recipes={product.recipesCount}
        plateVariant={product.plateVariant}
        coverLines={product.coverLines}
        className={className}
        decorative={decorative}
      />
    );
  }

  if (kind === 'dish') {
    const tilt = dishIndex === 1 ? 16 : dishIndex === 2 ? -14 : 0;
    const centerFill = dishIndex === 1 ? butter : navy;
    const innerDot = dishIndex === 1 ? navy : cream;

    return (
      <svg
        viewBox="0 0 600 400"
        preserveAspectRatio="xMidYMid meet"
        className={svgClasses}
        style={ratio ? { aspectRatio: ratio } : undefined}
        {...ariaProps}
      >
        <rect width="600" height="400" fill={cream2} />
        <g transform={`rotate(${tilt} 300 200)`}>
          <ellipse cx="300" cy="200" rx="136" ry="130" fill={cream} stroke={navy} strokeWidth="4" />
          <ellipse cx="300" cy="200" rx="102" ry="96" fill={butterSoft} stroke={navy} strokeWidth="2.5" />
          <ellipse cx="300" cy="200" rx="70" ry="66" fill={centerFill} />
          <circle cx="278" cy="184" r="11" fill={innerDot} />
          <circle cx="324" cy="206" r="10" fill={innerDot} />
          <circle cx="290" cy="222" r="8" fill={butter} stroke={navy} strokeWidth="2" />
          {/* Little resting spoon */}
          <ellipse cx="458" cy="144" rx="12" ry="18" fill={butter} stroke={navy} strokeWidth="3" transform="rotate(14 458 144)" />
          <rect x="440" y="160" width="7" height="72" rx="3.5" fill={navy} transform="rotate(14 440 160)" />
        </g>
      </svg>
    );
  }

  // kind === 'step' (4:3 notebook cookware illustration)
  const isPan = stepNum === '02';
  const isPour = stepNum === '03' || stepNum === '04';

  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid meet"
      className={svgClasses}
      style={ratio ? { aspectRatio: ratio } : undefined}
      {...ariaProps}
    >
      <rect width="400" height="300" fill={cream} />
      <rect x="44" y="232" width="312" height="12" rx="6" fill={line} />
      <rect x="132" y="220" width="136" height="10" rx="5" fill={navy} opacity="0.25" />

      {isPan ? (
        <g>
          <rect x="98" y="166" width="164" height="44" rx="18" fill={navy} />
          <rect x="258" y="176" width="84" height="14" rx="7" fill={navy} />
          <ellipse cx="180" cy="166" rx="82" ry="13" fill={butter} stroke={navy} strokeWidth="3" />
          <circle cx="160" cy="142" r="9" fill={butter} stroke={navy} strokeWidth="2.5" />
          <circle cx="198" cy="136" r="7" fill={navy} />
        </g>
      ) : isPour ? (
        <g>
          <rect x="116" y="142" width="168" height="78" rx="18" fill={navy} />
          <rect x="92" y="160" width="28" height="12" rx="6" fill={navy} />
          <rect x="280" y="160" width="28" height="12" rx="6" fill={navy} />
          <ellipse cx="200" cy="142" rx="84" ry="13" fill={butter} stroke={navy} strokeWidth="3" />
          <path
            d="M254 68c-18 22-30 46-40 74"
            stroke={butter}
            strokeWidth="12"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      ) : (
        <g>
          <rect x="122" y="128" width="156" height="92" rx="16" fill={navy} />
          <rect x="98" y="148" width="28" height="12" rx="6" fill={navy} />
          <rect x="274" y="148" width="28" height="12" rx="6" fill={navy} />
          <ellipse cx="200" cy="128" rx="78" ry="12" fill={butterSoft} stroke={navy} strokeWidth="3" />
          <path d="M180 76v42M200 68v50M220 78v40" stroke={navy} strokeWidth="4" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
};
