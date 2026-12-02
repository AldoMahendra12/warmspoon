import React, { useEffect, useState } from 'react';
import type { ProductSamplePage } from '../config';

interface SamplePageImageProps {
  page: ProductSamplePage;
  sizes: string;
  loading?: 'lazy' | 'eager';
  className?: string;
}

export const SamplePageImage: React.FC<SamplePageImageProps> = ({
  page,
  sizes,
  loading = 'eager',
  className,
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [page.src]);

  if (hasError || !page.src) {
    return (
      <div className="sample-page-placeholder" role="img" aria-label={page.alt}>
        <span className="sample-page-placeholder-eyebrow">SAMPLE PAGE</span>
        <strong className="sample-page-placeholder-title">{page.tab}</strong>
      </div>
    );
  }

  return (
    <img
      src={page.src}
      srcSet={
        page.src720
          ? `${page.src720} 720w, ${page.src} 1080w`
          : `${page.src} 1080w`
      }
      sizes={sizes}
      width={1080}
      height={1920}
      alt={page.alt}
      loading={loading}
      decoding="async"
      className={className}
      onError={() => setHasError(true)}
      onLoad={(e) => {
        if (e.currentTarget.naturalWidth === 0) {
          setHasError(true);
        }
      }}
    />
  );
};
