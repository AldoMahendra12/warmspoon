import React from 'react';
import type { ProductItem } from '../config';
import { CoverArt } from './CoverArt';

export type CoverImageSource = Pick<
  ProductItem,
  'title' | 'recipesCount' | 'plateVariant' | 'coverLines' | 'cover' | 'coverSrc'
>;

export interface CoverImageProps {
  product: CoverImageSource;
  sizes?: string;
  priority?: boolean;
  className?: string;
  decorative?: boolean;
  variant?: 'responsive' | 'thumb360' | 'poster1080';
  alt?: string;
}

export const CoverImage: React.FC<CoverImageProps> = ({
  product,
  sizes = '(max-width:760px) 34vw, 220px',
  priority = false,
  className = '',
  decorative = false,
  variant = 'responsive',
  alt,
}) => {
  if (!product.cover) {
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

  const { cover } = product;
  const resolvedAlt = decorative ? '' : (alt ?? cover.alt);
  const imgClass = ['cover-image', className].filter(Boolean).join(' ');

  if (variant === 'thumb360') {
    return (
      <img
        src={cover.src360}
        width={360}
        height={450}
        alt={resolvedAlt}
        aria-hidden={decorative || undefined}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={imgClass}
      />
    );
  }

  if (variant === 'poster1080') {
    return (
      <img
        src={cover.src}
        width={cover.width}
        height={cover.height}
        alt={resolvedAlt}
        aria-hidden={decorative || undefined}
        loading="eager"
        decoding="async"
        className={imgClass}
      />
    );
  }

  return (
    <img
      src={cover.src720}
      srcSet={`${cover.src360} 360w, ${cover.src720} 720w, ${cover.src} 1080w`}
      sizes={sizes}
      width={cover.width}
      height={cover.height}
      alt={resolvedAlt}
      aria-hidden={decorative || undefined}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      className={imgClass}
    />
  );
};
