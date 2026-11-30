import React from 'react';

interface IconProps {
  className?: string;
}

export const BagIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className ? `icon ${className}` : 'icon'}
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M5 8h14l1 12H4L5 8Zm3.5 0V6a3.5 3.5 0 0 1 7 0v2" />
  </svg>
);

export const MenuIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className ? `icon ${className}` : 'icon'}
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const ArrowIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className ? `icon ${className}` : 'icon'}
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M4 12h16M13 6l6 6-6 6" />
  </svg>
);

export const BackArrowIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className ? `icon ${className}` : 'icon'}
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M20 12H4M11 6l-6 6 6 6" />
  </svg>
);

export const DownloadIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className ? `icon ${className}` : 'icon'}
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M12 4v11m0 0-4-4m4 4 4-4M5 18v1a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1" />
  </svg>
);

export const GridIngredientsIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className ? `icon ${className}` : 'icon'}
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
    <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
    <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
    <circle cx="16.75" cy="16.75" r="3.25" />
  </svg>
);

export const BookDeviceIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className ? `icon ${className}` : 'icon'}
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <rect x="5" y="4" width="14" height="16" rx="2.5" />
    <path d="M9 8h6M9 12h6M9 16h3.5" />
  </svg>
);

export const CheckIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className ? `icon ${className}` : 'icon'}
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="m5 13 4.5 4.5L19 7" />
  </svg>
);

export const CurvedNoteArrow: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className ? `note-arrow ${className}` : 'note-arrow'}
    viewBox="0 0 56 36"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M50 8C34 4 19 10 8 24"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M15 26 7 25l3-8"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const HeroNoteArrow: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className ? `hero-note-arrow ${className}` : 'hero-note-arrow'}
    width="56"
    height="46"
    viewBox="0 0 56 46"
    fill="none"
    stroke="var(--navy)"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M46 40 C 22 40, 10 28, 14 8" />
    <path d="M6 16 L14 7 L22 15" />
  </svg>
);

export const SteamSquiggles: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 92 48"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M18 42c-4-7 4-13 0-21-3-6 2-11 4-15"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path
      d="M46 44c-5-8 5-15 0-24-4-7 2-12 5-16"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path
      d="M74 42c-4-7 4-13 0-21-3-6 2-11 4-15"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  </svg>
);

export const SteamingPotIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className ? `bag-empty-svg ${className}` : 'bag-empty-svg'}
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M22 18c-2-3 2-6 0-10M32 16c-2-3 2-6 0-10M42 18c-2-3 2-6 0-10"
      stroke="var(--navy)"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <rect
      x="14"
      y="26"
      width="36"
      height="24"
      rx="6"
      fill="var(--butter-soft)"
      stroke="var(--navy)"
      strokeWidth="2"
    />
    <path
      d="M9 32h5M50 32h5M16 26h32"
      stroke="var(--navy)"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M27 26a5 5 0 0 1 10 0"
      stroke="var(--navy)"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);
